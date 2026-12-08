/* Common configuration and quoting for the storefront and the sales desk. */
const URBAN_CALC_MODEL = (() => {
  const {groups,known,colors,series,gatePanels,gateOptions} = URBAN_CALCULATOR;
  const rates = URBAN_RATES;
  const engine = URBAN_PRICING;
  const products = Object.entries(URBAN_CONFIG.customProducts || {}).map(([id,item])=>({...item,id,price:URBAN_CONFIG.prices[id]}));
  const entryFamily = family => family === 'sliding' || family === 'swing';
  const fields = {series:'Серия',panel:'Полотно',color:'Цвет снаружи',inside:'Цвет изнутри',boxColor:'Цвет короба',
    mount:'Тип монтажа',cycles:'Ресурс, циклов',control:'Управление',remote:'Пульт или выключатель',box:'Тип короба',
    frame:'Толщина рамы',infill:'Заполнение',direction:'Направление заполнения'};
  const entranceOptions = {wicket:'Встроенная калитка',support_frame:'Опорная рама',holding_post:'Удерживающий столб',split:'Раскос',chambers:'Столб притвора'};
  const boxes = {'45':'45-градусный',round:'Круглый',half:'Полукруглый'};
  const fills = {panel:'Сэндвич-панель',no_fill:'Без заполнения',alu:'Алюминиевый профиль',roll:'Роллетный профиль',combi:'Комбинированное заполнение',blinds:'Жалюзи'};
  const directions = {horizontal:'Горизонтальное',vertical:'Вертикальное'};
  const rollingMounts = {out:'Накладной',ins:'Встроенный',hidden:'Скрытый'};
  const rollingControls = {automatic:'Автоматическое',manual:'Ручное',nhk:'Автоматическое с ручным подъёмом'};
  const money = value => Number.isFinite(value) ? new Intl.NumberFormat('ru-KZ').format(value)+' ₸' : 'По запросу';
  const dimensionValid = value => Number.isInteger(Number(value)) && Number(value)>0 && Number(value)<=12000;
  const quantityValid = value => Number.isInteger(Number(value)) && Number(value)>0 && Number(value)<=1000;
  const allowedGroups = Object.values(groups);

  function productsFor(group) {
    if (!allowedGroups.includes(group)) return [];
    return [
      ...products.filter(item=>group.type ? item.gateType===group.type : group.categories?.includes(item.category)),
      ...(group.ids || []).map(id=>({id,image:known[id][0],name:known[id][1],price:URBAN_CONFIG.prices[id]}))
    ];
  }

  function inventory(family) {
    const base = productsFor(groups[family]);
    if (family!=='boom') return base;
    return base.flatMap(item=>(URBAN_BOOM_RATES[item.id] || []).map((variant,index)=>({
      ...item,model:item.id,id:index ? item.id+':'+variant.id : item.id,
      variant,price:index ? variant.price : item.price ?? variant.price
    })));
  }

  function normalize(family,params=new URLSearchParams()) {
    const group = groups[family];
    if (!Object.hasOwn(groups,family)) return {};
    const state = {width:String(group.size?.[0] || ''),height:String(group.size?.[1] || ''),quantity:'1',...group.initial};
    for (const [key,raw] of params) {
      const value=String(raw);
      const qtyBase=key.endsWith('Qty') && group.options?.includes(key.slice(0,-3));
      const option=group.options?.includes(key);
      if (!(Object.hasOwn(state,key) || qtyBase || option || key==='colorCode' || key==='insideCode') || value.length>60) continue;
      if (['width','height','quantity'].includes(key) && !/^\d{0,5}$/.test(value)) continue;
      if (qtyBase && !/^[1-4]$/.test(value)) continue;
      if (key==='panel' && !group.panels?.includes(value)) continue;
      if (key==='series' && ((group.series && !group.series.includes(value)) ||
        (family==='rolling' && !Object.hasOwn(rates.roller,value)) ||
        (!group.series && family!=='rolling' && !Object.hasOwn(series,value)))) continue;
      if (key==='mount' && !Object.hasOwn(family==='rolling'?rates.rollerMounts:rates.mounts,value)) continue;
      if (key==='remote' && !Object.hasOwn(rates.rollerParts,value)) continue;
      if (key==='infill' && !Object.hasOwn(rates.entry[family]?.colors || {},value)) continue;
      if (key==='frame' && !['auto','68','96'].includes(value)) continue;
      if (key==='box' && !Object.hasOwn(boxes,value)) continue;
      if (key==='direction' && !Object.hasOwn(directions,value)) continue;
      if (['color','inside','boxColor'].includes(key) && !Object.hasOwn(colors,value)) continue;
      if (option && value && (entryFamily(family) ? rates.entryOptions[value]?.group!==key : rates.gateOptions[value]?.group!==key)) continue;
      state[key]=value;
    }
    return state;
  }

  function estimate(family,state) {
    const group=groups[family];
    if (!group || !dimensionValid(state.width) || !dimensionValid(state.height)) return null;
    const w=Number(state.width), h=Number(state.height);
    if (group.kind) return engine.gate(group.kind,w,h,state);
    if (family==='rolling') return engine.rolling(w,h,state);
    if (entryFamily(family)) return engine.entry(family,w,h,state);
    return null;
  }

  function controls(family,state) {
    const group=groups[family];
    const manual=['manual','Ручное'];
    if (group.kind) return [manual,...engine.driveChoices(group.kind,Number(state.width),Number(state.height),state).map(([id,drive])=>[id,drive.label])];
    if (family==='rolling') return Object.entries(rollingControls);
    if (entryFamily(family)) return [manual,...Object.entries(family==='sliding'?engine.slideDrives:engine.swingDrives)];
    return [['auto','Автоматическое управление']];
  }

  function display(family,state,key,value) {
    if (['color','inside','boxColor'].includes(key)) return [colors[value]?.[0],value?.startsWith('custom_') && state[key+'Code']].filter(Boolean).join(' · ') || 'Уточняется';
    if (key==='control') return (family==='rolling'?rollingControls[value]:null) ||
      rates.drives[groups[family].kind]?.[value]?.label || engine.slideDrives[value] || engine.swingDrives[value] ||
      ({manual:'Ручное',auto:'Автоматическое'})[value] || value;
    if (key==='mount') return (family==='rolling'?rollingMounts[value]:rates.mounts[value]?.label) || value;
    if (key==='frame') return value==='auto' ? 'По размеру' : value+' мм';
    if (key==='box') return boxes[value] || 'Уточняется';
    if (key==='series') return series[value] || 'Уточняется';
    if (key==='infill') return fills[value] || 'Уточняется';
    if (key==='direction') return directions[value] || 'Уточняется';
    if (key==='panel') return gatePanels[value] || 'Уточняется';
    return value || 'Уточняется';
  }

  function summary(family,state,item) {
    if (item) return [['Модель',item.name],...(item.article?[['Артикул',item.article]]:[]),
      ...(item.variant ? [['Комплектация',item.variant.package],['Стрела',item.variant.arm],['Опора',item.variant.support],['Код комплектации',item.variant.id]] : [])];
    const labels=Object.keys(fields).filter(key=>state[key] && !(key==='remote' && state.control==='manual') &&
      !(key==='inside' && state.panel==='no_panel') && !(key==='direction' && state.infill==='no_fill'));
    return [['Проём',state.width+' × '+state.height+' мм'],...labels.map(key=>[fields[key],display(family,state,key,state[key])]),
      ...(groups[family].options || []).filter(key=>state[key]).map(key=>[gateOptions[key]||entranceOptions[key],
        rates.gateOptions[state[key]]?.name || rates.entryOptions[state[key]]?.label || 'Выбрано'])];
  }

  function href(family,state,item) {
    const params=new URLSearchParams({family,mode:item?'ready':'custom'});
    if (item) params.set('item',item.id);
    for (const [key,value] of Object.entries(state)) if (value && (!item || key==='quantity')) params.set(key,value);
    return '/calculator.html?'+params.toString();
  }

  return {productsFor,inventory,normalize,estimate,controls,display,summary,href,fields,entranceOptions,
    boxes,fills,directions,rollingMounts,rollingControls,money,dimensionValid,quantityValid,entryFamily};
})();
