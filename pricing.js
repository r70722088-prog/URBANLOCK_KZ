/* Almaty public equipment rates. All monetary amounts returned here are in KZT. */
const URBAN_PRICING = (() => {
  const data = URBAN_RATES;
  const valid = n => Number.isFinite(n) && n > 0;
  const within = (value, [min,max] = []) => (!min || value >= min) && (!max || value <= max);
  const getCell = (table,width,height) => {
    if (!table || !valid(width) || !valid(height)) return null;
    const [columns,rows,values] = table;
    if (width < columns[0] || height < rows[0]) return null;
    const col = columns.findIndex(value => value >= width);
    const row = rows.findIndex(value => value >= height);
    const eur = values[row]?.[col];
    return valid(eur) && eur !== 9999 ? {eur,width:columns[col],height:rows[row]} : null;
  };
  const result = (cell,base) => ({cell,base,price:base,lines:[],pending:[]});
  function verifiedQuoteFor(kind,width,height,state,ignoreControl=false) {
    if (!state || typeof URBAN_VERIFIED_QUOTES==='undefined') return null;
    return URBAN_VERIFIED_QUOTES.find(item=>item.family===kind&&item.width===width&&item.height===height&&
      Object.entries(item.fields).every(([key,value])=>ignoreControl&&key==='control'||String(state[key]||'')===String(value)));
  }
  function hasGateOption(state) {
    return Object.entries(state).some(([key,value])=>data.gateOptions[value]?.group===key);
  }
  function applyVerifiedGateQuote(kind,width,height,state,quote) {
    if (!quote) return quote;
    const source=verifiedQuoteFor(kind,width,height,state);
    if (!source || hasGateOption(state)) return quote;
    return {...quote,base:source.price,price:source.price,lines:[],pending:[],sourceNote:source.note,sourceUrl:source.source};
  }
  function add(quote,label,amount) {
    if (Number.isFinite(amount)) {
      quote.lines.push({label,amount});
      quote.price += amount;
    } else if (!quote.pending.includes(label)) quote.pending.push(label);
  }
  function gateGrid(series,mount,panel,width,height,wood=false) {
    const table = data.gates[series]?.find(group => group.mounts.includes(mount))?.grids.find(grid => grid.panels.includes(panel));
    if (!table || (wood && !table.wood)) return null;
    return getCell(wood ? [...table.base.slice(0,2),table.wood] : table.base,width,height);
  }
  function driveChoices(kind,width,height,state) {
    const seen = new Set();
    const choices=Object.entries(data.drives[kind] || {}).filter(([,drive]) => {
      const {label,minW,maxW,minH,maxH,minS,maxS} = drive;
      if (seen.has(label) || !within(width/1000,[minW,maxW]) || !within(height/1000,[minH,maxH]) ||
        !within(width*height/1e6,[minS,maxS])) return false;
      seen.add(label);
      return true;
    });
    const exact=verifiedQuoteFor(kind,width,height,state,true);
    if (exact && !hasGateOption(state)) {
      const id=exact.fields.control,drive=data.drives[kind]?.[id];
      if (drive && !choices.some(([choice])=>choice===id)) choices.push([id,drive]);
    }
    return choices;
  }
  function gateOptionAvailable(option,kind,state,width,height) {
    const rules = option.dependencies || {};
    const limits = rules[kind] || {};
    if (!within(width,limits.width) || !within(height,limits.height)) return false;
    if (rules.series && !rules.series.includes(state.series)) return false;
    if (rules.panels && !rules.panels.includes(state.panel)) return false;
    const mounts = rules.MountTypes;
    if (mounts && !mounts.includes(state.mount) && kind === 'gateGarage') return false;
    if (rules.options?.includes('wicket') && !state.wicket) return false;
    if (rules.options?.includes('panoramic_window') && kind !== 'gatePanoramic' && !state.panoramic_window) return false;
    return true;
  }
  function gateOptionPrice(option,state,width,height,base) {
    if (option.mode === 'percent') return option.eur * base / 100;
    const glazingHeight = ['s_alu','micro_alu'].includes(state.panel) ? height - 500 : height;
    const area = width * (state.panoramic_window ? 500 : glazingHeight) / 1e6;
    if (option.mode === 'm2') return option.eur * area;
    if (option.mode === 'linear') return option.eur * (width + 2*height) / 1000;
    if (option.group === 'panoramic_window') return option.eur * width * (option.fill === 'combi' ? 500 : height) / 1e6;
    if (option.group === 'hangers') return option === data.gateOptions['CS-2'] && state.mount === 'high_cls' ? 0 :
      option.eur * (height < 3000 ? 4 : 6);
    return option.eur;
  }
  function gate(kind,width,height,state) {
    const {series,panel,mount} = state;
    const spec = data.mounts[mount];
    if (!spec?.factor || !within(width,spec.bounds.width) || !within(height,spec.bounds.height)) return null;
    if (mount === 'stnd_stnd' && (width > 3500 || height > 3085)) return null;
    const mounted = gateGrid(series,mount,panel,width,height);
    if (!mounted) return null;
    const baseline = gateGrid(series,kind==='gateGarage'?'stnd_stnd':'stnd_p',panel,width,height) || mounted;
    const factor = data.rate.sectional_doors * data.sectionalFactor * data.seriesFactor[series];
    const base = Math.round(baseline.eur * factor);
    const quote = result(mounted,base);
    const mountedPrice = mounted.eur * factor * spec.factor;
    add(quote,'Тип монтажа',Math.round(mountedPrice)-base);
    const wood = ['gouk','douk'].includes(state.color);
    const woodCell = wood && gateGrid(series,mount,panel,width,height,true);
    if (wood) add(quote,'Отделка под дерево',woodCell ? Math.round(woodCell.eur*factor*spec.factor)-Math.round(mountedPrice) : null);
    const panelEur = woodCell?.eur || mounted.eur;
    const cycles = data.cycles[series.toLowerCase()]?.[state.cycles];
    if (state.cycles && state.cycles !== '25000') add(quote,'Ресурс циклов',cycles ?
      Math.round(panelEur*factor*spec.factor*cycles)-Math.round(panelEur*factor*spec.factor) : null);
    for (const [key,side,label] of [['color','OUT','Наружная окраска'],['inside','IN','Внутренняя окраска']]) {
      const paint = {custom_ral:'RAL',custom_db:'DB'}[state[key]];
      if (!paint) continue;
      const rate = data.gateOptions[paint+'-'+side]?.eur;
      const areaHeight = kind === 'gatePanoramic' && panel !== 'no_panel' && key==='inside' ? 500 : height;
      add(quote,label,valid(rate) ? Math.round(rate*width*areaHeight/1e6*factor) : null);
    }
    if (state.control !== 'manual') {
      const option = driveChoices(kind,width,height,state).find(([id]) => id === state.control)?.[1];
      add(quote,'Привод',option ? Math.round(option.eur*data.rate.auto_gates) : null);
    }
    let options = 0;
    for (const [group,id] of Object.entries(state)) {
      const option = data.gateOptions[id];
      if (!option || option.group !== group) continue;
      if (!gateOptionAvailable(option,kind,state,width,height)) {
        add(quote,option.name,null);
        continue;
      }
      const prior = Math.round(options*factor);
      const count = option.counted ? Number(state[group+'Qty'] || 1) : 1;
      options += gateOptionPrice(option,state,width,height,panelEur*spec.factor)*count;
      add(quote,option.name,Math.round(options*factor)-prior);
    }
    return applyVerifiedGateQuote(kind,width,height,state,quote);
  }

  const slideDrives = Object.fromEntries(['500','500M','1000','1000M','2000','2000M','500M-Sm','1000M-Sm','2000M-Sm']
    .map(model => ['RTO-'+model.replace(/-Sm$/,'')+'KIT'+(model.endsWith('-Sm')?'-Sm':''),'Roteo '+model.replace('-Sm',' Smart')+' с зубчатой рейкой']));
  slideDrives['RDC-600MKIT-Sm'] = 'RDC Smart с зубчатой рейкой';
  const swingDrives = {
    ambo:'Ambo · CUSD-1N',ambo_new:'Ambo · CU-AM',ambo_smart:'Ambo · CU-AM-Sm',
    twisto:'Twisto · CUSD-1N',twisto_new:'Twisto · CU-AM',twisto_smart:'Twisto · CU-AM-Sm'
  };
  function entryDrive(kind,width,control) {
    let id=control;
    if (kind==='swing') {
      if (control.startsWith('twisto') && width>4000) return null;
      const base=control.startsWith('ambo') ? 'AM-'+(width>3000 ? '5000':'3000')+'KIT' : 'TW-4000SKIT';
      id=base+(control.endsWith('_smart')?'-N-Sm':control.endsWith('_new')?'-N':'');
    }
    const eur=data.auto[id];
    if (!valid(eur)) return null;
    const rack=kind==='sliding' ? Math.ceil((width+1000)/1011)*data.entryOptions['automatic-addons'].eur*data.entry.sliding.factor : 0;
    const module=id.endsWith('-Sm') ? data.auto['WM-Sm'] : 0;
    return Math.round((Number(eur.toFixed(2))+rack+module)*data.rate.auto_gates);
  }

  function entry(kind,width,height,state) {
    const plan=data.entry[kind];
    const frames=state.frame==='auto' ? ['68','96'] : [state.frame];
    const frame=frames.find(size => getCell(plan.frames[size]?.grid,width,height));
    if (!frame) return null;
    const config=plan.frames[frame];
    const cell=getCell(config.grid,width,height);
    const factor=data.rate.entrance_gates*plan.factor;
    const base=Math.floor(cell.eur*config.fill.no_fill*factor);
    const quote=result(cell,base);
    quote.frame=frame;
    const color=plan.colors[state.infill]?.[state.color];
    if (state.infill==='no_fill') add(quote,'Цвет рамы',color===undefined ? null : Math.round(base*color)-base);
    else {
      const amount=Math.floor(cell.eur*config.fill[state.infill]*factor);
      add(quote,'Заполнение',amount-base);
      add(quote,'Цвет или печать',color===undefined ? null : color==='Print-OUT' ?
        Math.round(data.entryOptions['Print-OUT'].eur*width*height/1e6*data.rate.entrance_gates) :
        Math.floor(cell.eur*config.fill[state.infill]*color*factor)-amount);
    }
    if (state.control!=='manual') add(quote,'Комплект автоматики',entryDrive(kind,width,state.control));
    for (const group of ['wicket','support_frame','holding_post','split','chambers']) {
      if (!state[group]) continue;
      const id = group==='holding_post' ? height<=2000?'holding_post_0802':height<=2500?'holding_post_0804':'holding_post_0812' : state[group];
      const option=data.entryOptions[id];
      const limits=option?.limits[kind];
      let eur=option?.eur;
      if (limits && (!within(width,limits.width) || !within(height,limits.height) || frame!=='96' || state.infill!=='panel' || state.control!=='manual')) eur=null;
      if (option?.limits.thickness && !option.limits.thickness.includes(frame+'mm')) eur=null;
      if (group==='split' && !state.holding_post) eur=null;
      if (group==='chambers' && option) eur=eur*height/1000+data.entryOptions['chambers-addons'].eur;
      add(quote,option?.label || group,valid(eur) ? Math.round(eur*factor) : null);
    }
    return quote;
  }

  function rolling(width,height,state) {
    const profile=state.series;
    if (width > (profile==='AR/555N' ? 2900 : 3750)) return null;
    const manual=state.control==='manual';
    const radio=!manual && state.remote!=='KU/0';
    const motor=manual?'pim':radio?'Alutech Radio':'Alutech';
    const cell=getCell(data.roller[profile]?.[state.control+'|'+motor],width,height);
    if (!cell) return null;
    const factor=data.rate.rolling_systems*.69*1.02;
    const [mount,byControl]=data.rollerMounts[state.mount];
    const variant=manual?'manual':state.control==='nhk'?(radio?'automatic3':'automatic2'):(radio?'automatic2':'automatic1');
    const mounted=cell.eur*factor*(1+mount)*(1+(byControl[variant]?.[profile] || 0));
    const quote=result(cell,Math.round(cell.eur*factor));
    add(quote,'Тип монтажа',Math.round(mounted)-quote.base);
    if (!manual) add(quote,radio?'Пульт '+state.remote:'Выключатель KU/0',Math.round(data.rollerParts[state.remote]*factor));
    if (state.box!=='45') add(quote,'Доступность короба',null);
    for (const [field,label] of [['color','Цвет полотна'],['boxColor','Цвет короба']]) {
      if (!['white','brown','gray','beige','anthracite'].includes(state[field])) add(quote,label,null);
    }
    return quote;
  }

  return {gate,entry,rolling,driveChoices,gateOptionAvailable,slideDrives,swingDrives};
})();
