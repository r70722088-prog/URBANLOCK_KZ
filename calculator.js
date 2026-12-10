(() => {
  const {groups,colors,gatePanels,series,gateOptions} = URBAN_CALCULATOR;
  const rates=URBAN_RATES, price=URBAN_PRICING, model=URBAN_CALC_MODEL;
  const $=id=>document.getElementById('uc-'+id);
  const url=new URL(location.href);
  const family=url.searchParams.get('family') || (url.searchParams.get('wizard')==='sectional' ? 'sectional' : '');
  const group=Object.hasOwn(groups,family)&&groups[family];
  const {money}=model, visuals=URBAN_CALC_VISUALS;
  const delta=value=>value ? (value>0?'+':'−')+money(Math.abs(value)) : 'Без доплаты';
  const make=(tag,text,cls)=>{
    const node=document.createElement(tag);
    if (text) node.textContent=text;
    if (cls) node.className=cls;
    return node;
  };
  const routes=(key,mode)=>'calculator.html?'+new URLSearchParams({family:key,...(mode ? {mode} : {})});
  if (!group) {
    $('categories').replaceChildren();
    for (const [key,config] of Object.entries(groups)) {
      const link=make('a','','uc-category');
      link.href=routes(key);
      const first=model.productsFor(config).find(item=>item.image);
      if (first) {
        const image=make('img');
        image.src=first.image;
        image.alt='';
        image.loading='lazy';
        link.append(image);
      }
      link.append(make('strong',config.label),make('span',config.initial?'Настроить':'Выбрать модель'));
      $('categories').append(link);
    }
    return;
  }

  $('categories').replaceChildren();
  $('title').textContent=group.label;
  document.title=group.label+' · Калькулятор URBANLOCK';
  $('workspace').hidden=false;
  const inventoryRows=model.inventory(family);
  const itemFromLink=url.searchParams.get('item') || url.searchParams.get('product');
  let ready=!group.initial || url.searchParams.get('mode')==='ready' || Boolean(itemFromLink);
  let selected=inventoryRows.find(item=>item.id===itemFromLink) || inventoryRows[0];
  let filter='';
  const state=model.normalize(family,url.searchParams);
  let stage=0,side=ready?'photo':'outside',highlight='',lastVisualSignature='',visualChangeTimer=0,widthPreviewTimer=0,lintelMeasure='',activeOptionKey='';
  const sizes=()=>[Number(state.width),Number(state.height)];
  const fullSize=()=>sizes().every(model.dimensionValid);
  const count=()=>Number(state.quantity);
  const quantityValid=()=>model.quantityValid(count());
  const allowedStage=()=>ready||fullSize();
  const resolveMode = () => ready ? ['Модель','Итог'] : group.kind ?
    ['Размеры','Панель и цвет','Серия','Монтаж','Управление','Опции','Итог'] :
    family==='rolling' ? ['Размеры','Серия и монтаж','Цвет и короб','Управление','Итог'] :
    ['sliding','swing'].includes(family) ? ['Размеры','Рама и заполнение','Опции','Управление','Итог'] :
    ['Размеры','Исполнение','Итог'];
  const {fields:fieldnames,entranceOptions:orderNames,boxes:boxNames,fills:fillNames,
    directions,rollingMounts:rollMounts,rollingControls:rollControls}=model;
  const colorFields=new Set(['color','inside','boxColor']);
  const names=(labels,keys=Object.keys(labels))=>keys.filter(key=>labels[key]).map(key=>[key,labels[key]]);
  const colorPairs=keys=>[...new Set(keys)].filter(key=>colors[key]).map(key=>[key,colors[key][0]]);
  const partMessages={
    panel:'На полотне меняются рельеф, количество видимых секций и фактура. Выбранный тип указан в подписи.',
    mount:'Боковой вид показывает выбранную траекторию полотна и положение направляющих. Монтажный размер проверяется по замеру.',
    control:'На виде изнутри отображаются привод и его соединение с полотном. Точную модель привода подтверждает расчёт.',
    box:'На схеме меняются цвет и форма короба, а также точка установки полотна.',
    wicket:'На полотне показана встроенная дверь с фактической относительно проёма шириной и порогом выбранного типа.',
    glazing:'Стеклянные секции, цвет стекла, делители и число выбранных окон отображаются на полотне.',
    frame:'Сечение рамы и заполнение отображаются на створке; введённый размер профиля подписан отдельно.',
    direction:'Рисунок заполнения развёрнут в выбранном направлении.',
    decorative:'Декоративный рисунок нанесён на выбранную часть полотна.',
    emergency:'На внутренней стороне показана ручка аварийного выхода или замок выбранного типа.',
    reduce:'На боковом виде добавлены ручная цепь и редуктор.',
    lifting:'На внутренней стороне показан узел ручного подъёма.',
    unlock:'На наружной стороне выделен узел разблокировки привода.',
    lock:'На полотне показаны ручка и механическая задвижка.',
    system_lock:'На схеме выделен узел защиты от взлома. Сертифицированный класс относится к выбранному артикулу.',
    circuit:'Контур уплотнения выделен по периметру проёма.',
    wet_rooms:'Это комплект покрытия и деталей для влажной среды; он указан в модели как защитная комплектация, хотя не меняет форму полотна.',
    scratch_resistant:'Защитное покрытие обозначено в модели отдельной меткой. Сам слой не меняет геометрию ворот.',
    tintedGlazing:'Стекло меняет оттенок по выбранной опции.',
    glazing_1:'На стеклопакете показан одинарный слой.',
    glazing_3:'На стеклопакете показаны три слоя.',
    cycles:'Ресурс отображён отдельной меткой, так как число циклов не меняет внешний контур ворот.'
  };
  function seriesImage(id) {
    const title=series[id]?.split(' · ')[0];
    return inventoryRows.find(item=>item.image&&title&&item.name.toLowerCase().includes(title.toLowerCase()));
  }

  function quote(draft=state) {
    return ready ? null : model.estimate(family,draft);
  }
  function alternative(draft) {
    const current=quote();
    const next=quote(draft);
    if (!next || next.pending.some(label=>!current?.pending.includes(label))) return 'По запросу';
    return current ? delta(next.price-current.price) : money(next.price);
  }
  function changed(key,value) {
    const draft={...state,[key]:value};
    if (key==='panel') {
      const palette=rates.gateColors[value]?.[0] || [];
      if (!palette.includes(draft.color) && value!=='no_panel') draft.color='RAL9016';
    }
    if (['sliding','swing'].includes(family) && key==='infill' &&
      !Object.hasOwn(rates.entry[family].colors[value],draft.color)) {
      draft.color=Object.keys(rates.entry[family].colors[value]).find(code=>colors[code]);
    }
    if (key==='control' && family==='rolling' && value!=='manual' && !draft.remote) draft.remote='AT-1(S)';
    if (key==='wicket' && !value) draft.painting_profiles='';
    return draft;
  }
  function whyFor(key,value,name='') {
    const text={
      series:{
        trend:'Базовая серия для повседневного использования. Панель 40 мм и стандартный набор комплектующих помогают держать цену ниже.',
        prestige:'Доплата за панель 45 мм, нержавеющие комплектующие, двухлепестковые уплотнители и двойные ролики: больше теплоизоляции, стойкости к коррозии и плавности хода.',
        proTrend:'Промышленная серия для более интенсивного режима работы и крупных проёмов. Подбор пружин и ресурса зависит от размеров и частоты циклов.',
        proPlus:'Усиленная промышленная комплектация для интенсивной эксплуатации. Доплата связана с конструкцией и требуемым ресурсом; точную спецификацию подтвердит менеджер.',
        proFire:'Противопожарное исполнение подбирают по требуемому классу и проекту объекта. Сверьте подтверждающие документы до заказа.',
        proFireMax:'Расширенное противопожарное исполнение. Состав системы и допустимые параметры нужно подтвердить по проекту и документации.',
        aluTrend:'Панорамная серия с алюминиевыми секциями — больше света и обзорности, чем у закрытого полотна.',
        aluPro:'Панорамное алюминиевое исполнение с выбором заполнения. Доплата зависит от конструкции и выбранного остекления.',
        aluTherm:'Тёплая панорамная система. Выбирайте её, если важны светопрозрачность и более комфортный температурный режим; характеристики уточняются по выбранной конфигурации.',
        automatic:'Автоматический привод открывает ворота без ручного подъёма. Удобен при ежедневном использовании и въезде прямо из автомобиля.',
        manual:'Ручной подъём не требует электропривода. Это самый простой вариант, если ворота открывают нечасто или электропитание не подведено.',
        wicket:'Отдельный проход через ворота: можно войти, не поднимая всё полотно. Совместимость зависит от размеров и выбранной системы пружин.',
        panoramic_window:'Остекление добавляет дневной свет в гараж. Размер и расположение влияют на цену и должны подходить выбранной панели.',
        window:'Окна дают естественное освещение без открытия ворот. Число и размер окон меняют стоимость.',
        grates:'Вентиляционные решётки помогают воздухообмену в закрытом помещении.',
        emergency:'Разблокировка позволяет открыть ворота вручную при отключении электричества.',
        lock:'Ригельный замок добавляет механическое запирание полотна.',
        system_lock:'Дополнительная защита от взлома. Выбирайте её, если важна повышенная защищённость гаража; применимость зависит от серии.',
        reduce:'Цепной редуктор помогает вручную поднимать ворота при тяжёлом полотне или отсутствии питания.',
        unlock:'Наружная разблокировка нужна, когда привод установлен внутри, а попасть в гараж при отключении питания можно только с улицы.',
        decorative:'Декоративные вставки меняют внешний вид полотна и помогают согласовать его с фасадом.',
        handle:'Двусторонняя ручка упрощает ручное открывание с обеих сторон.',
        glazing_1:'Одинарное остекление пропускает свет и сохраняет более простую конфигурацию.',
        glazing_3:'Тройное остекление выбирают, когда важны более прочная многослойная конструкция и дополнительная изоляция; итог зависит от конкретного исполнения.',
        scratch_resistant:'Покрытие с повышенной стойкостью помогает дольше сохранять внешний вид при обычных царапинах и касаниях.',
        tintedGlazing:'Тонировка уменьшает прозрачность остекления и меняет внешний вид ворот.'
      }
    };
    if(text[key]?.[value])return text[key][value];
    if(key==='panel')return value==='no_panel'?'Максимум естественного света и открытый обзор. Это панорамное заполнение, поэтому меняются внешний вид и стоимость.':value.includes('alu')?'Панорамные секции пропускают дневной свет; цена зависит от площади и вида заполнения.':'Выбор профиля меняет рисунок и фактуру полотна. Теплоизоляцию определяют толщина и серия панели, а не один только рисунок.';
    if(key==='mount')return family==='rolling'?rollingMountInfo(value,name):'Тип монтажа выбирают по высоте перемычки, потолку и препятствиям. Более дорогой вариант решает задачу конкретного проёма, а не является универсально лучшим.';
    if(key==='remote')return remoteInfo(value,name);
    if(key==='infill')return value==='no_fill'?'Открытая рама без заполнения. Можно подобрать собственное заполнение, но его вес и крепление должны соответствовать требованиям системы.':'Заполнение определяет приватность, внешний вид и ветровую нагрузку; совместимость проверяется для выбранной рамы.';
    if(key==='box')return 'Форма короба влияет на внешний вид и доступное место над проёмом. Выбирайте её с учётом монтажа и фасада.';
    if(key==='frame')return 'Размер рамы влияет на жёсткость и условия крепления. Автоматический подбор помогает начать с подходящего сечения по размерам.';
    if(key==='control')return controlInfo(value,name);
    if(key==='series')return name+' — вариант конструкции с характеристиками и ценой, рассчитанными по выбранным размерам. Сравните состав и цену перед выбором.';
    if(name)return `Опция «${name}» добавляет эту функцию в комплектацию. Она повышает цену на показанную сумму; выбирайте её, если вам нужна именно эта возможность. Совместимость проверяется по размерам и конструкции.`;
    return '';
  }
  function controlInfo(value,name='') {
    if(value==='manual')return 'Полотно открывают вручную. Электропривод и подключение питания не нужны.';
    if(group.kind==='gateGarage'){
      const area=(Number(state.width||group.size?.[0]||2700)*Number(state.height||group.size?.[1]||2400)/1e6);
      const driveFacts=[
        {pattern:/LG-500/i,area:8.4,note:'Базовая версия: производитель указывает упрощённый набор отдельных функций и настроек.'},
        {pattern:/LG-600F/i,area:8.4,force:600,speed:.20},
        {pattern:/LG-800/i,area:11.2,force:800,speed:.15},
        {pattern:/LG-1000F/i,area:16,force:1000,speed:.20},
        {pattern:/LG-1200/i,area:18.6,force:1200,speed:.15},
        {pattern:/ASG600/i,area:8.4,height:2.7,force:600,speed:.07},
        {pattern:/ASG1000/i,area:16.2,height:3.4,force:1000,speed:.06}
      ].find(item=>item.pattern.test(name));
      if(!driveFacts)return 'Совместимость проверяется по площади, высоте и массе сбалансированного полотна.';
      const fitsArea=area<=driveFacts.area, fitsHeight=!driveFacts.height||Number(state.height||group.size?.[1]||2400)/1000<=driveFacts.height;
      const sizeLine=`Площадь ${area.toFixed(2).replace('.',',')} / ${String(driveFacts.area).replace('.',',')} м² · ${fitsArea&&fitsHeight?'по размеру подходит':'нужна проверка'}${driveFacts.height?` · высота до ${String(driveFacts.height).replace('.',',')} м`:''}`;
      const performance=[driveFacts.force?`Тяга ${driveFacts.force} Н`:null,driveFacts.speed?`Скорость ${String(driveFacts.speed).replace('.',',')} м/с*`:null].filter(Boolean).join(' · ');
      const rail=/ременной/i.test(name)?'Ременная рейка':/цепной/i.test(name)?'Цепная рейка':'';
      const smart=/-Sm\b/i.test(value)||/Smart/i.test(name)?'Для приложения нужен WM‑Sm':'';
      const note=driveFacts.note?'Функций меньше':'';
      return [sizeLine,performance,rail,smart,note].filter(Boolean).join(' · ');
    }
    if(['gateIndustrial','gatePanoramic'].includes(group.kind)){
      const model=(String(name)+' '+String(value)).toUpperCase().replace(/_/g,'-');
      const torque=model.includes('TR-3019')?30:model.includes('TR-3531')?35:model.includes('TR-5024')?50:model.includes('TR-10024')?100:model.includes('TR-13018')?130:null;
      const door=model.includes('TR-3019')?{width:6,weight:145}:model.includes('TR-3531')?{area:12,weight:180}:model.includes('TR-5024')?{area:18,weight:260}:model.includes('TR-10024')?{area:30,weight:500}:model.includes('TR-13018')?{area:42,weight:650}:null;
      const voltage=/400/.test(model)?'400 В · 3 фазы':/230/.test(model)?'230 В · 1 фаза':'';
      const area=Number(state.width||w)*Number(state.height||h)/1e6;
      const spec=door?`${door.area?`Площадь ${area.toFixed(1).replace('.',',')} / ${door.area} м²`:`Ширина до ${door.width} м`} · Масса до ${door.weight} кг · Тяга ${torque} Н·м${voltage?' · '+voltage:''}`:'Паспортный предел сверяется по модели и полотну';
      return spec;
    }
    if(family==='rolling')return value==='manual'?'Ручное управление без электропривода.':`${name||'Автоматическое управление'} для подъёма роллетного полотна. Тип управления связан с выбранным монтажом и комплектом автоматики.`;
    if(['sliding','swing'].includes(family))return `${name||'Электропривод'} перемещает створку автоматически. Список ограничен совместимыми приводами для выбранного типа ворот и размера.`;
    return `${name||'Электропривод'} подобран для ворот этого типа. Точную модель и подключение подтвердит замерщик.`;
  }
  function remoteInfo(value,name='') {
    if(value==='KU/0')return 'Проводной выключатель на стене. Подходит, если удобно запускать ворота из помещения; место установки и подключение проверяются на объекте.';
    return `${name||'Пульт управления'} запускает привод дистанционно. Модель выбирают по совместимости с приёмником; число и назначение кнопок сверяйте по паспорту конкретного артикула.`;
  }
  function rollingMountInfo(value,name='') {
    const details={out:'Короб и направляющие устанавливаются снаружи проёма; конструкция остаётся видимой на фасаде.',ins:'Система располагается внутри проёма. Перед выбором проверьте, что короб и направляющие не уменьшают нужный световой проём.',hidden:'Короб прячется в подготовленной нише. Для такого вида монтажа место под конструкцию нужно предусмотреть заранее.'};
    return details[value]||`${name||'Вариант монтажа'} влияет на положение короба и направляющих относительно проёма.`;
  }
  function mountFacts(id) {
    if(family==='sectional'){
      const min=(state.control==='manual'?100:140);
      const facts={
        stnd_stnd:{label:'Пружины растяжения',description:'Пружины идут вдоль боковых направляющих; над проёмом остаётся меньше деталей.',minimum:min,diagram:'Пружинный механизм по бокам.'},
        stnd_cls:{label:'Стандартный',description:'Балансировочный вал расположен над полотном, направляющие плавно уходят к потолку.',minimum:210,diagram:'Вал над проёмом.'},
        low_cls:{label:'Низкий',description:'Компактная схема для гаража с небольшой перемычкой над проёмом.',minimum:min,diagram:'Низкое расположение вала.'},
        high_cls:{label:'Высокий',description:'Полотно сначала поднимается выше проёма; вал расположен ближе к потолку.',minimum:500,diagram:'Удлинённый вертикальный участок.'}
      };
      return facts[id]||{label:rates.mounts[id]?.label||id,description:'Схема монтажа зависит от проёма и выбранной серии.',minimum:null,diagram:'Монтажная схема'};
    }
    const industrial={
      stnd_p:{description:'Обычный горизонтальный потолок; балансировочный вал над полотном.',minimum:410},
      low_p:{description:'Сниженная траектория для проёма с небольшой перемычкой.',minimum:state.wicket?250:230},
      high_top_p:{description:'Удлинённый вертикальный подъём; вал закреплён высоко.',minimum:900},
      high_low_p:{description:'Высокий подъём с валом в нижнем положении.',minimum:1795},
      vert_low_p:{description:'Полотно поднимается почти вертикально; требуется большая свободная высота.',minimum:1795},
      nakl_p:{description:'Направляющие повторяют наклон крыши.',minimum:490},
      nakl_low_p:{description:'Наклонный потолок и уменьшенная высота перемычки.',minimum:275},
      nakl_high_top_p:{description:'Наклонная траектория с высоким расположением вала.',minimum:900},
      nakl_high_low_p:{description:'Наклонная траектория с валом в нижнем положении.',minimum:1795}
    };
    const item=industrial[id];
    return item?{label:rates.mounts[id]?.label||id,...item,diagram:'Боковой разрез по выбранному варианту.'}:{label:rates.mounts[id]?.label||id,description:'Положение направляющих и вала подбирается по геометрии проёма.',minimum:null,diagram:'Монтажная схема'};
  }
  function mountGuide(parent) {
    const guide=make('section','','uc-mount-guide');
    guide.append(make('strong','Сначала проверьте место над проёмом'),make('p','H — свободная высота от верхнего края проёма до потолка. Также нужны глубина гаража и свободные боковые стены. Если не уверены в размере, пропустите поле — монтаж подтвердит специалист по фото и замеру.'));
    const sketch=make('div','','uc-mount-sketch');
    sketch.innerHTML='<svg viewBox="0 0 640 205" role="img" aria-label="Боковой разрез: высота перемычки H, высота проёма RM, глубина помещения ET"><defs><linearGradient id="mount-wall" x2="0" y2="1"><stop stop-color="#718078"/><stop offset="1" stop-color="#34433a"/></linearGradient></defs><path d="M96 24H614M96 24V186M96 105V186M96 186H614" fill="none" stroke="#a8b6aa" stroke-width="10" stroke-linecap="round"/><path d="M84 105H145V177Q145 183 153 183H460" fill="none" stroke="#dce8d8" stroke-width="5"/><path d="M99 108H138M99 181H142" stroke="#9fd49b" stroke-width="3"/><path d="M60 24V105M54 24H66M54 105H66" stroke="#b8e9a8" stroke-width="2"/><path d="M42 27L60 24L57 42M42 102L60 105L57 87" fill="none" stroke="#b8e9a8" stroke-width="2"/><text x="36" y="72" fill="#e8f1e4" font-size="15" font-weight="700">H</text><path d="M75 105V186M69 105H81M69 186H81" stroke="#d0dfce" stroke-width="2"/><text x="52" y="151" fill="#e8f1e4" font-size="14" font-weight="700">RM</text><path d="M153 55H470M153 49V61M470 49V61" stroke="#d0dfce" stroke-width="2"/><text x="300" y="46" fill="#e8f1e4" font-size="14" font-weight="700">ET · глубина помещения</text><rect x="96" y="24" width="518" height="12" rx="4" fill="url(#mount-wall)" opacity=".8"/><circle cx="146" cy="105" r="6" fill="#b8e9a8"/><text x="176" y="131" fill="#aebcaf" font-size="12">Боковая схема ворот</text></svg>';
    const input=make('input');input.type='number';input.min='0';input.max='3000';input.inputMode='numeric';input.value=lintelMeasure;input.placeholder='Например, 210';
    input.setAttribute('aria-label','Высота перемычки H в миллиметрах');
    const field=make('label','Высота перемычки H, мм','uc-mount-measure');field.append(input);
    const note=make('small','Число необязательно. Подсказка сравнит его с минимальным значением для выбранного монтажа.','uc-mount-measure-note');
    input.addEventListener('input',()=>{lintelMeasure=input.value;refreshMountFit(parent);side='mount';highlight='mount';preview();});
    guide.append(sketch,field,note);parent.append(guide);
  }
  function refreshMountFit(root) {
    const value=Number(lintelMeasure);
    root.querySelectorAll('[data-mount-id]').forEach(button=>{
      const facts=mountFacts(button.dataset.mountId),badge=button.querySelector('.uc-mount-fit');
      if(!badge)return;
      const minimum=facts.minimum;
      const passes=value>0&&minimum!==null&&value>=minimum;
      badge.textContent=value>0?(minimum===null?'Требует проверки':passes?'Подходит по H':'Ниже минимума H'):(minimum===null?'Нужен замер':`От ${minimum} мм`);
      button.classList.toggle('is-fit',passes);button.classList.toggle('is-below',value>0&&minimum!==null&&!passes);
      badge.classList.toggle('is-fit',passes);badge.classList.toggle('is-below',value>0&&minimum!==null&&!passes);
    });
  }
  function mountChoice(parent,mounts) {
    mountGuide(parent);
    const experience={inline:true,describe:(id)=>mountFacts(id).description,mount:true};
    const pairs=Object.entries(mounts);
    if(!['industrial','panoramic'].includes(family)){
      choice(parent,'mount','Выберите тип монтажа',pairs,true,experience);refreshMountFit(parent);return;
    }
    const groups=[
      {title:'Потолок ровный',ids:['stnd_p','low_p','high_top_p','high_low_p']},
      {title:'Вертикальный подъём',ids:['vert_low_p']},
      {title:'Потолок наклонный',ids:['nakl_p','nakl_low_p','nakl_high_top_p','nakl_high_low_p']}
    ].map((section,index)=>({...section,items:pairs.filter(([id])=>section.ids.includes(id)),index})).filter(section=>section.items.length);
    const selectedGroup=groups.find(section=>section.items.some(([id])=>id===state.mount));
    for(const section of groups){
      const details=make('details','', 'uc-mount-group');details.open=selectedGroup?selectedGroup===section:section.index===0;
      details.append(make('summary',`${section.title} · ${section.items.length} вариантов`));
      choice(details,'mount',section.title,section.items,true,experience);parent.append(details);
    }
    refreshMountFit(parent);
  }
  function choice(parent,key,label,choices,showPrice=true,experience={}) {
    if (!choices.length) return;
    const field=make('fieldset','','uc-field');
    field.append(make('legend',label));
    const grid=make('div','','uc-options');
    grid.dataset.field=key;
    for (const [value,name] of choices) {
      const button=make('button','','uc-choice');
      button.type='button';
      button.dataset.choice=key+'='+value;
      const active=state[key]===value;
      button.setAttribute('aria-pressed',String(active));
      if (colorFields.has(key)) {
        const swatch=make('i','','uc-swatch');
        swatch.style.backgroundColor=colors[value]?.[1];
        button.append(swatch);
      } else if (['mount','panel','infill','control','box','remote'].includes(key)) {
        button.append(visuals.tile(key,value,group.shape,state,family));
      } else if (key==='series') {
        const example=seriesImage(value);
        if (example) {
          const img=make('img','','uc-component-photo');
          img.src=example.image;img.alt='';img.loading='lazy';
          button.append(img);
        }
      }
      button.append(make('span',name));
      const draft=changed(key,value);
      if (showPrice) button.append(make('small',active ? 'Выбрано' : alternative(draft)));
      if(experience.mount){button.dataset.mountId=value;button.append(make('small','','uc-mount-fit'));}
      button.addEventListener('click',()=>{
        Object.assign(state,draft);
        highlight='';
        if (key==='mount') {side='mount';highlight='mount';}
        if (['control','inside'].includes(key)) {side='inside';highlight='control';}
      if(key==='inside'){side='inside';highlight='color';}
      if (['color','series','panel','infill','direction','box','boxColor','remote'].includes(key)) side='outside';
        render();
        [...$('controls').querySelectorAll('[data-choice]')].find(n=>n.dataset.choice===button.dataset.choice)?.focus({preventScroll:true});
      });
      const why=experience.describe?experience.describe(value,name):whyFor(key,value,name);
      if(why){
        const wrap=make('div','','uc-choice-wrap');wrap.append(button);
        if(experience.inline&&experience.facts){
          const facts=make('div','','uc-choice-facts');
          for(const fact of why.split(' · ').filter(Boolean))facts.append(make('span',fact));
          wrap.append(facts);
        }
        else if(experience.inline)wrap.append(make('p',why,'uc-choice-description'));
        else{const details=make('details','','uc-why'),summary=make('summary','Почему это лучше?'),copy=make('p',why);details.append(summary,copy);wrap.append(details);}
        grid.append(wrap);
      } else grid.append(button);
    }
    field.append(grid);
    if (colorFields.has(key) && state[key]?.startsWith('custom_')) {
      const input=make('input');
      input.value=state[key+'Code'] || '';
      input.maxLength=24;
      input.placeholder=state[key]==='custom_db'?'Код DB':'Например, RAL 7016';
      const wrapper=make('label','Код оттенка','uc-input');
      input.addEventListener('input',()=> { state[key+'Code']=input.value; update(); });
      wrapper.append(input);
      field.append(wrapper);
    }
    parent.append(field);
    if(experience.mount)refreshMountFit(parent);
  }

  function optionIntro(key) {
    return ({
      painting_frame:'Меняет цвет металлической рамы вокруг ворот.',painting_profiles:'Подбирает цвет профилей встроенной калитки отдельно от полотна.',
      wicket:'Отдельная дверь для входа без подъёма всего полотна.',painting_panels:'Покраска полотна или индивидуальный рисунок.',emergency:'Способ выйти или разблокировать ворота при отключении питания.',
      lock:'Механическое запирание полотна.',system_lock:'Дополнительная защита, если она предусмотрена выбранной серией.',lifting:'Ручной подъём полотна при отключении автоматики.',reduce:'Цепной редуктор для ручного подъёма тяжёлого полотна.',unlock:'Разблокировка привода снаружи, когда внутрь нельзя попасть.',
      panoramic_window:'Стеклянная секция на полотне; добавляет свет и меняет внешний вид.',window:'Размер окна и их количество влияют на рисунок ворот и стоимость.',grates:'Решётки для вентиляции закрытого помещения.',decorative:'Декоративный мотив на полотне.',handle:'Ручка для ручного открывания.',hangers:'Подвесы и крепления направляющих.',
      wet_rooms:'Комплект для условий повышенной влажности; точную среду и химические воздействия нужно сверить со спецификацией.',scratch_resistant:'Дополнительная стойкость поверхности к царапинам.',tintedGlazing:'Меняет оттенок стекла и степень прозрачности.',glazing_1:'Одинарное остекление.',glazing_3:'Многослойное остекление; состав зависит от артикула.',circuit:'Дополнительный контур уплотнения.',
      support_frame:'Усиливает раму ворот.',holding_post:'Опорная стойка для закрытого положения створки.',split:'Диагональный раскос для жёсткости створки.',chambers:'Столб притвора у края проёма.'
    })[key]||`Выберите, нужна ли вам опция «${label}». Сумма доплаты и изменение схемы появятся сразу после выбора.`;
  }
  function optionRow(container,key,label,options,counted=false,firstOption=false) {
    const selected=options.find(([id])=>id===state[key]);
    const firstSelected=(group.options||[]).find(id=>state[id]);
    const card=make('details','','uc-option-group');
    card.open=activeOptionKey?activeOptionKey===key:firstSelected?firstSelected===key:firstOption;
    const header=make('summary','','uc-option-summary');
    header.append(make('strong',label),make('span',selected?selected[1]:'Не выбрано','uc-option-state'));
    const body=make('div','','uc-option-body');
    body.append(make('p',optionIntro(key),'uc-option-intro'));
    const content=make('div','','uc-option-content');
    const select=make('select');select.setAttribute('aria-label',label);
    select.append(new Option('Без опции',''));
    for (const [id,name] of options) {
      const cost=alternative(changed(key,id));
      select.append(new Option(name+' · '+(state[key]===id?'выбрано':cost),id));
    }
    if (state[key] && !options.some(([id])=>id===state[key])) select.append(new Option('Ранее выбрано · проверить совместимость',state[key]));
    select.value=state[key]||'';select.disabled=!options.length&&!state[key];
    if(select.disabled)select.options[0].textContent='Нет совместимых вариантов при текущих параметрах';
    select.addEventListener('change',()=>{Object.assign(state,changed(key,select.value));side=['emergency','lock','system_lock','lifting','reduce'].includes(key)?'inside':key==='hangers'?'mount':'outside';highlight=key;activeOptionKey=key;render();});
    const visual=make('div','','uc-option-preview');
    if(options.length){
      const previewId=state[key]||options[0][0];
      visual.append(visuals.tile(key,previewId,group.shape,state,family));
      visual.append(make('small',state[key]?'Так опция отмечена на модели':'Пример выбранного элемента'));
    }else visual.append(make('span','Совместимых вариантов пока нет','uc-option-none'));
    const controls=make('div','','uc-option-select-wrap');
    controls.append(make('label','Вариант комплектации','uc-option-label'),select);
    if(state[key]){
      const current=quote(),without=quote(changed(key,''));
      const amount=current&&without&&!current.pending.some(item=>!without.pending.includes(item))?delta(current.price-without.price):'Цена уточняется';
      controls.append(make('strong','Доплата: '+amount,'uc-option-price'));
    }
    const selectedName=selected?.[1]||label;
    const why=state[key]?whyFor(key,state[key],selectedName):'';
    controls.append(make('p',why||'После выбора схема ворот и расчёт обновятся.','uc-option-explain'));
    content.append(visual,controls);body.append(content);
    if(counted&&state[key]&&rates.gateOptions[state[key]]?.counted){
      const countField=make('label','Количество · '+label,'uc-input'),countSelect=make('select');
      for(let n=1;n<=4;n++)countSelect.append(new Option(n+' шт.',String(n)));
      countSelect.value=state[key+'Qty']||'1';countSelect.addEventListener('change',()=>{state[key+'Qty']=countSelect.value;activeOptionKey=key;highlight=key;render();});
      countField.append(countSelect);body.append(countField);
    }
    card.append(header,body);container.append(card);
  }
  function numeric(container,key,label,max) {
    const wrapper=make('label',label,'uc-input');
    const input=make('input');
    input.type='number';
    input.inputMode='numeric';
    input.min='1';
    input.max=String(max);
    input.value=state[key];
    input.addEventListener('input',()=>{
      state[key]=input.value;
      if(key==='width'||key==='height'){
        update(true);window.clearTimeout(widthPreviewTimer);widthPreviewTimer=window.setTimeout(()=>{widthPreviewTimer=0;preview();},140);
      }else update();
    });
    if(key==='width'||key==='height')input.addEventListener('change',()=>{window.clearTimeout(widthPreviewTimer);widthPreviewTimer=0;update();});
    wrapper.append(input);
    container.append(wrapper);
  }

  function boomChoices(parent) {
    const levels=[
      ['model','Модель',item=>item.model,item=>item.name],
      ['package','Комплектация',item=>item.variant.package,item=>item.variant.package],
      ['arm','Стрела',item=>item.variant.arm,item=>item.variant.arm],
      ['support','Опора',item=>item.variant.support,item=>item.variant.support]
    ];
    let available=inventoryRows;
    for (const [field,label,key,caption] of levels) {
      const section=make('fieldset','','uc-field');
      const options=make('div','','uc-options');
      section.append(make('legend',label),options);
      const variants=available;
      const active=key(selected);
      for (const [value,name] of new Map(variants.map(item=>[key(item),caption(item)]))) {
        const matching=variants.filter(item=>key(item)===value);
        const exact=matching.find(item=>levels.every(([other,,read])=>other===field || read(item)===read(selected)));
        const candidate=exact || matching.find(item=>item.variant.arm===selected.variant.arm && item.variant.package===selected.variant.package) || matching[0];
        const button=make('button','','uc-choice');
        button.type='button';
        button.dataset.choice=field+'='+value;
        button.setAttribute('aria-pressed',String(value===active));
        button.append(make('span',name),make('small',value===active?'Выбрано':delta(candidate.price-selected.price)));
        button.addEventListener('click',()=>{
          selected=candidate;
          render();
          [...$('controls').querySelectorAll('[data-choice]')].find(n=>n.dataset.choice===button.dataset.choice)?.focus({preventScroll:true});
        });
        options.append(button);
      }
      parent.append(section);
      available=variants.filter(item=>key(item)===active);
    }
  }

  function listProducts(parent) {
    const wrapper=make('label','Поиск по модели, размеру или артикулу','uc-input');
    const search=make('input');
    search.type='search';
    search.value=filter;
    const grid=make('div','','uc-products');
    function fill() {
      const term=filter.toLowerCase().replace(/[\s×х]/g,'');
      const found=inventoryRows.filter(item=>(item.name+' '+(item.article || '')).toLowerCase().replace(/[\s×х]/g,'').includes(term));
      grid.replaceChildren();
      if (!found.length) grid.append(make('p','Нет моделей по этому запросу.'));
      for (const item of found) {
        const button=make('button','','uc-choice uc-product');
        button.type='button';
        button.setAttribute('aria-pressed',String(selected?.id===item.id));
        if (item.image) {
          const image=make('img'); image.src=item.image;image.alt=''; image.loading='lazy';
          button.append(image);
        }
        button.append(make('strong',item.name),make('small',money(item.price)));
        button.addEventListener('click',()=>{
          selected=item;
          side='photo';
          grid.querySelectorAll('button').forEach(n=>n.setAttribute('aria-pressed',String(n===button)));
          update();
        });
        grid.append(button);
      }
    }
    search.addEventListener('input',()=>{filter=search.value;fill();});
    wrapper.append(search);parent.append(wrapper,grid);fill();
  }

  function stageControls(parent,title) {
    const [w,h]=sizes();
    const options=(key,labels,keys,show=true,experience={})=>choice(parent,key,fieldnames[key],names(labels,keys),show,experience);
    const palette=(key,values)=>choice(parent,key,fieldnames[key],colorPairs(values));
    if (title==='Модель') { if (family==='boom') boomChoices(parent); else listProducts(parent); }
    if (title==='Размеры') {
      const fields=make('div','','uc-size');
      numeric(fields,'width','Ширина проёма, мм',12000);
      numeric(fields,'height','Высота проёма, мм',12000);
      numeric(fields,'quantity','Количество',1000);
      parent.append(fields,make('p','Укажите фактический проём. Если цена берётся из строки ближайшего большего размера, тарифный размер указан в разбивке.','uc-help'));
    }
    if (title==='Панель и цвет') {
      options('panel',gatePanels,group.panels);
      const paint=rates.gateColors[state.panel] || [[],[],{}];
      palette('color',state.panel==='no_panel' ? paint[2][state.series] || [] : paint[0]);
      if (state.panel!=='no_panel') palette('inside',paint[1]);
    }
    if (title==='Серия') {
      if (family==='sectional') {
        const compare=make('div','','uc-series-compare');
        compare.setAttribute('aria-label','Сравнение серий секционных ворот');
        const offers=[
          {id:'trend',title:'Trend',tag:'Практичный выбор',text:'Сэндвич-панель 40 мм, оцинкованные комплектующие и однолепестковые EPDM-уплотнители. Базовая комплектация с хорошей теплоизоляцией.',why:'Подходит для большинства отапливаемых и неотапливаемых гаражей.'},
          {id:'prestige',title:'Prestige',tag:'Больше комфорта и вариантов',text:'Панель 45 мм, комплектующие из нержавеющей стали, двухлепестковые EPDM-уплотнители и кронштейны с двойными роликами.',why:'Доплата — за усиленную теплоизоляцию, защиту от коррозии, герметичность и более плавный ход.'}
        ];
        for (const offer of offers) {
          const button=make('button','','uc-series-card'+(state.series===offer.id?' is-selected':''));
          button.type='button';button.setAttribute('aria-pressed',String(state.series===offer.id));
          button.append(make('span',offer.tag,'uc-series-tag'),make('strong',offer.title),make('span',offer.text,'uc-series-copy'),make('small',offer.why,'uc-series-why'));
          const base=quote(changed('series',offer.id)),current=quote();
          if(base&&current)button.append(make('small',offer.id===state.series?'Выбрано':delta(base.price-current.price),'uc-series-delta'));
          button.addEventListener('click',()=>{Object.assign(state,changed('series',offer.id));highlight='panel';side='outside';render();});
          compare.append(button);
        }
        parent.append(compare);
      }
      options('series',series,group.series);
    }
    if (title==='Монтаж') {
      const ids=rates.gates[state.series]?.flatMap(entry=>entry.mounts) || [];
      const mounts=Object.fromEntries(ids.filter(id=>rates.mounts[id]?.factor).map(id=>[id,rates.mounts[id].label]));
      mountChoice(parent,mounts);
      if (family!=='sectional') options('cycles',{'25000':'25 000','35000':'35 000','50000':'50 000','75000':'75 000','100000':'100 000'},undefined,true,{inline:true,describe:(value)=>value==='25000'?'Базовый ресурс для редкого использования. Более высокий ресурс выбирают при частых циклах; точное соответствие режиму сверяется со специалистом.':'Повышенный ресурс пружин для более частого открывания. Укажите примерное число циклов в день для окончательного подбора.'});
      if (family==='sectional') parent.append(make('p','Встроенная калитка совместима не со всеми схемами монтажа. Итоговую возможность подтвердят по размерам проёма и выбранной комплектации.','uc-help'));
    }
    if (title==='Управление') {
      if (group.kind) {
        const controls=[['manual','Ручное'],...price.driveChoices(group.kind,w,h,state).map(([key,item])=>[key,item.label])];
        if (!controls.some(([key])=>key===state.control)) controls.push([state.control,'Ранее выбранный привод · нужна проверка']);
        choice(parent,'control',fieldnames.control,controls,true,{inline:true,facts:true,describe:controlInfo});
      } else if (family==='rolling') {
        options('control',rollControls,undefined,true,{inline:true,describe:controlInfo});
        if (state.control!=='manual') options('remote',{'AT-1(S)':'Пульт AT-1(S)','AT-15(S)':'Пульт AT-15(S)','AT-4L':'Пульт AT-4L','KU/0':'Проводной выключатель KU/0'},undefined,true,{inline:true,describe:remoteInfo});
      } else options('control',{manual:'Ручное',...(family==='sliding'?price.slideDrives:price.swingDrives)},undefined,true,{inline:true,describe:controlInfo});
    }
    if (title==='Рама и заполнение') {
      options('frame',{auto:'Подобрать по размеру','68':'68 мм','96':'96 мм'});
      options('infill',fillNames);
      if (state.infill!=='no_fill') options('direction',directions,undefined,false);
      palette('color',Object.keys(rates.entry[family].colors[state.infill] || {}));
    }
    if (title==='Серия и монтаж') {
      options('series',series,['AR/555N','PD/77']);
      options('mount',rollMounts,undefined,true,{inline:true,describe:rollingMountInfo});
    }
    if (title==='Цвет и короб') {
      options('box',boxNames);
      palette('color',['white','brown','gray','beige','anthracite','silver','spruce','oak','cream','darkbrown','ivory']);
      palette('boxColor',['white','brown','gray','beige','anthracite','silver','ruby','black','spruce','oak','cream','darkbrown','moss','navy','cherry','nut','chocolate']);
    }
    if (title==='Опции') {
      const list=make('div','','uc-extras');
      const optionGroups=[
        {title:'Вход и ручное управление',help:'Для прохода пешком, разблокировки или подъёма ворот вручную.',keys:['wicket','emergency','lifting','reduce','unlock','handle']},
        {title:'Защита и запирание',help:'Механическое запирание и дополнительные элементы защиты.',keys:['lock','system_lock']},
        {title:'Свет и вентиляция',help:'Остекление, окна и приток воздуха в помещение.',keys:['panoramic_window','window','grates','tintedGlazing','glazing_1','glazing_3']},
        {title:'Внешний вид и покрытие',help:'Цветовые решения, декоративные элементы и специальные покрытия.',keys:['painting_frame','painting_profiles','painting_panels','decorative','wet_rooms','scratch_resistant','circuit']},
        {title:'Крепление и усиление',help:'Подвесы, опоры и элементы жёсткости конструкции.',keys:['hangers','support_frame','holding_post','split','chambers']}
      ];
      let firstOption=true;
      const availableOptions=(key)=>{
        if (group.kind) {
          const available=Object.entries(rates.gateOptions).filter(([,option])=>option.group===key && price.gateOptionAvailable(option,group.kind,state,w,h));
          return available.map(([id,item])=>[id,item.name]);
        } else {
          const current=quote();
          let available=Object.entries(rates.entryOptions).filter(([,item])=>item.group===key);
          if (key==='support_frame') available=available.filter(([,item])=>item.limits.thickness.includes(current?.frame+'mm'));
          if (key==='holding_post') available=available.slice(0,1);
          if (key==='wicket' && (current?.frame!=='96' || state.infill!=='panel' || state.control!=='manual')) available=[];
          if (key==='split' && !state.holding_post) available=[];
          return available.map(([id,item])=>[id,item.label]);
        }
      };
      for(const category of optionGroups){
        const keys=category.keys.filter(key=>group.options.includes(key));
        if(!keys.length)continue;
        const section=make('section','','uc-option-section');
        section.append(make('h3',category.title,'uc-option-section-title'),make('p',category.help,'uc-option-section-help'));
        const rows=make('div','','uc-option-section-rows');
        for(const key of keys){
          optionRow(rows,key,gateOptions[key]||orderNames[key]||key,availableOptions(key),Boolean(group.kind),firstOption);
          firstOption=false;
        }
        section.append(rows);list.append(section);
      }
      parent.append(list);
    }
    if (title==='Исполнение') {
      options('series',series,family==='fire'?['proFire','proFireMax']:['turboFlex','turboRoll'],false);
      options('control',{auto:'Автоматическое',manual:'Ручное'},undefined,false);
      choice(parent,'color',fieldnames.color,colorPairs(['RAL9016','RAL7024','custom_ral']),false);
    }
    if (title==='Итог') {
      const dl=make('dl','','uc-breakdown');
      fillList(dl,configuration());
      parent.append(dl);
      if (ready) numeric(parent,'quantity','Количество',1000);
      const media=make('section','','uc-media-request');
      media.setAttribute('aria-labelledby','uc-media-title');
      media.append(make('span','Чтобы предварительно проверить монтаж','uc-media-kicker'));
      const heading=make('h3','Снимите проём и место установки','');heading.id='uc-media-title';media.append(heading);
      const intro=make('p','Фото и короткое видео помогут оценить конструкцию до выезда. Снимайте при хорошем освещении, приложите рулетку к ключевым размерам.','uc-help');media.append(intro);
      const checklist=make('ul','','uc-media-list');
      const items=family==='sectional'||family==='industrial'||family==='panoramic' ? [
        ['Фасад снаружи','Весь проём прямо, включая пол и стену над ним.'],
        ['Проём изнутри','Ширина сверху, посередине и снизу; высота слева, по центру и справа.'],
        ['Место монтажа','Притолока над проёмом, левый и правый простенки, потолок и глубина помещения.'],
        ['Препятствия','Трубы, балки, светильники и уклон пола; снимите потолок по всей глубине.']
      ] : [
        ['Въезд целиком','Снимите проём прямо с улицы, включая опоры, покрытие и свободное место за воротами.'],
        ['Траектория движения','Для откатных ворот покажите место отката створки и линию движения; для распашных — пространство открывания.'],
        ['Опоры и покрытие','Крупно снимите столбы, петли или направляющую, основание и заметный уклон.'],
        ['Подключение','Покажите доступ к электропитанию и препятствия рядом с зоной установки.']
      ];
      for(const [label,detail] of items){const li=make('li');li.append(make('strong',label),make('span',detail));checklist.append(li);}media.append(checklist);
      if(family==='sectional'||family==='industrial'||family==='panoramic'){
        const dims=make('p','Для секционных ворот снимайте проём изнутри. Замерьте ширину и высоту в трёх местах, а также притолоку, оба боковых простенка и глубину помещения. Размеры монтажа зависят от серии, пружин и привода — окончательно их подтвердит специалист.','uc-media-note');media.append(dims);
      }
      const steps=make('ol','','uc-video-steps');
      for(const text of ['Снимите одним коротким видео весь проём и место вокруг него.','Покажите проём снаружи и изнутри, потолок, боковые стены и подъезд к воротам.','Нажмите «Отправить расчёт в WhatsApp» и прикрепите видео в открывшемся чате.'])steps.append(make('li',text));
      media.append(steps,make('p','Видео не загружается на сайт. Оно останется у вас на телефоне и будет отправлено только после того, как вы сами прикрепите его в WhatsApp.','uc-media-privacy'));
      parent.append(media);
    }
  }

  function configuration() {
    return model.summary(family,state,ready?selected:null);
  }
  function fillList(list,pairs) {
    list.replaceChildren(...pairs.flatMap(([label,value])=>[make('dt',label),make('dd',value || 'Уточняется')]));
  }
  function share() {
    const path=model.href(family,state,ready?selected:null);
    return new URL(path.slice(1),location.href).href;
  }

  function draw(canvas,angle=side) {
    visuals.draw(canvas,{shape:group.shape,family,state,side:angle,highlight,lintelMeasure,controlLabel:model.display(family,state,'control',state.control)});
  }

  const visualWhy={
    painting_frame:'На модели выделена окрашенная рама. Точный оттенок нужно сверить с выбранным кодом RAL/DB и спецификацией.',
    painting_profiles:'Цветом обведены профили встроенной калитки. Это отдельная покраска профиля, не изменение полотна.',
    wicket:'Отдельная дверь встроена в выбранное полотно. Порог и доступность зависят от артикула и конструкции ворот.',
    emergency:'На внутреннем виде показан механизм выхода и ручка выбранного типа. Это полезно для безопасного выхода при закрытых воротах.',
    lock:'На створке показана механическая задвижка; она запирает полотно вручную.',
    system_lock:'На модели отмечен усиленный запорный узел выбранной системы. Класс защиты относится к изделию из спецификации, а не к условной графике.',
    lifting:'Внутри показан ручной подъёмный узел. Он помогает открывать ворота вручную.',
    reduce:'Показана цепь редуктора для ручного подъёма тяжёлого полотна.',
    unlock:'Снаружи показан узел разблокировки привода на случай отключения электропитания.',
    panoramic_window:'Стеклянные панели занимают часть полотна; схема учитывает выбранное исполнение остекления.',
    window:'Окна показаны выбранного габарита и в выбранном количестве. Их фактическое размещение проверяется по технической карте.',
    grates:'В нижней части полотна показаны вентиляционные решётки.',
    decorative:'На полотне показан выбранный декоративный мотив.',
    handle:'На полотне показана двусторонняя ручка.',
    wet_rooms:'Защитный комплект показан как метка комплектации: сам по себе он не меняет геометрию полотна.',
    scratch_resistant:'Стойкое покрытие отмечено в перечне модели. Его эффект не искажает внешний вид ворот.',
    tintedGlazing:'Стёкла затемнены или осветлены в соответствии с выбранным оттенком.',
    glazing_1:'Показан одинарный слой остекления.',
    glazing_3:'Показана многослойная конструкция остекления.',
    circuit:'На модели выделен дополнительный уплотняющий контур.',
    support_frame:'На створке показано усиление рамы диагональным профилем.',
    holding_post:'У проёма показана дополнительная опорная стойка.',
    split:'На полотне показан выбранный раскос.',
    chambers:'У края проёма показан столб притвора.'
  };
  function readoutRows(){
    const rows=[];
    const width=Number(state.width),height=Number(state.height);
    if(width>0&&height>0){
      const scale=visuals.scaleFor(family,width,height);
      const cssWidth=$('drawing').getBoundingClientRect().width||420;
      const perCm=scale*10*cssWidth/840;
      const change=scale*150*cssWidth/840;
      const leafNote=family==='sectional'?` Для гаражных секционных ворот схема также учитывает размер полотна ${width+30} × ${height+15} мм: по технической документации ALUTECH оно шире проёма на 30 мм и выше на 15 мм.`:'';
      const pixelNote=perCm<1?`Один сантиметр соответствует ${perCm.toFixed(2)} пикселя на текущем экране; увеличение на 15 см — примерно ${change.toFixed(1)} пикселя. Точное значение при этом сразу указано в размере.`:`Один сантиметр соответствует примерно ${perCm.toFixed(1)} пикселя; увеличение на 15 см — ${change.toFixed(1)} пикселя.`;
      rows.push({key:'size',label:'Размер проёма',value:width+' × '+height+' мм',view:'outside',kind:'Пропорции сохранены',detail:`Для ширины и высоты используется одна постоянная шкала. ${pixelNote}${leafNote}`});
    }
    if(state.series){
      const seriesName=model.display(family,state,'series',state.series);
      const seriesFacts={trend:'Панель 40 мм и базовые комплектующие.',prestige:'Панель 45 мм, двойные EPDM-уплотнители и комплектующие из нержавеющей стали.',proTrend:'Промышленная серия; монтаж и ресурс зависят от проёма и режима работы.',proPlus:'Усиленное промышленное исполнение; состав сверяется с артикулом.',aluTrend:'Алюминиевые панорамные секции.',aluPro:'Алюминиевое панорамное исполнение.',aluTherm:'Панорамное исполнение с терморазрывом — по выбранной спецификации.',proFire:'Противопожарное исполнение по проекту и подтверждённому классу.',proFireMax:'Расширенное противопожарное исполнение по проектной документации.',turboFlex:'Скоростное полотно; скорость зависит от выбранного привода.',turboRoll:'Скоростное рулонное исполнение.'};
      rows.push({key:'series',label:'Серия и конструкция',value:seriesName,view:'inside',kind:'Показано на модели',detail:seriesFacts[state.series]||whyFor('series',state.series,seriesName)});
    }
    if(state.panel){const name=model.display(family,state,'panel',state.panel);rows.push({key:'panel',label:'Полотно',value:name,view:'outside',kind:'Рельеф показан',detail:partMessages.panel});}
    if(state.color){const code=String(state.colorCode||'').trim();const name=code?'RAL '+code:model.display(family,state,'color',state.color);const exact=Boolean(colors['RAL'+code.replace(/[^0-9]/g,'')]);rows.push({key:'color',label:'Цвет снаружи',value:name,view:'outside',kind:code&&!exact?'Код введён · цвет на схеме приблизительный':'Цветовой образец',detail:code&&!exact?'Введённый код RAL показан в подписи, но его оттенка нет в экранной палитре. Для точного совпадения сверяйте физический образец.':'Оттенок применён к полотну. Экран может отличаться от физического образца из-за цветопередачи.'});}
    if(state.inside){const code=String(state.insideCode||'').trim();const name=code?'RAL '+code:model.display(family,state,'inside',state.inside);const exact=Boolean(colors['RAL'+code.replace(/[^0-9]/g,'')]);rows.push({key:'inside',label:'Цвет изнутри',value:name,view:'inside',kind:code&&!exact?'Код введён · цвет на схеме приблизительный':'Цветовой образец',detail:code&&!exact?'Введённый код RAL указан рядом с моделью, но оттенка нет в экранной палитре. Для точного совпадения сверяйте физический образец.':'Выберите «Изнутри», чтобы увидеть оттенок внутренней поверхности; цветопередача экрана может отличаться.'});}
    if(state.mount){rows.push({key:'mount',label:group.shape==='rolling'?'Крепление':'Тип подъёма',value:model.display(family,state,'mount',state.mount),view:'mount',kind:'Траектория показана сбоку',detail:partMessages.mount});}
    if(state.frame){rows.push({key:'frame',label:'Рама',value:model.display(family,state,'frame',state.frame),view:'outside',kind:'Сечение отмечено',detail:partMessages.frame});}
    if(state.infill){rows.push({key:'infill',label:'Заполнение',value:model.display(family,state,'infill',state.infill),view:'outside',kind:'Материал показан',detail:whyFor('infill',state.infill,model.display(family,state,'infill',state.infill))});}
    if(state.direction){rows.push({key:'direction',label:'Направление рисунка',value:model.display(family,state,'direction',state.direction),view:'outside',kind:'Показано на створке',detail:partMessages.direction});}
    if(state.control){rows.push({key:'control',label:'Управление',value:model.display(family,state,'control',state.control),view:'inside',kind:state.control==='manual'?'Ручное управление':'Привод показан изнутри',detail:partMessages.control});}
    if(state.box){rows.push({key:'box',label:'Короб',value:model.display(family,state,'box',state.box),view:'outside',kind:'Форма показана',detail:partMessages.box});}
    if(state.boxColor){rows.push({key:'boxColor',label:'Цвет короба',value:model.display(family,state,'boxColor',state.boxColor),view:'outside',kind:'Цветовой образец',detail:'Оттенок применён к видимой крышке короба.'});}
    if(state.remote){rows.push({key:'remote',label:'Пульт или выключатель',value:state.remote,view:'inside',kind:'Аксессуар комплектации',detail:whyFor('remote',state.remote,model.display(family,state,'remote',state.remote))});}
    if(state.cycles){rows.push({key:'cycles',label:'Ресурс пружин',value:Number(state.cycles).toLocaleString('ru-RU')+' циклов',view:'inside',kind:'Технический параметр',detail:partMessages.cycles});}
    for(const {key,value,meta} of visuals.optionEntries(family,state)){
      const name=meta?.name||gateOptions[key]||model.entranceOptions[key]||key;
      const detail=visualWhy[key]||whyFor(key,value,name)||`${name} добавлено в состав заказа. Подробности артикула указаны рядом с выбором.`;
      const view=['emergency','lock','system_lock','lifting','reduce','wet_rooms','circuit','hangers'].includes(key)?'inside':'outside';
      const shown=['wet_rooms','scratch_resistant'].includes(key)?'Опция отмечена в модели':`Изображено: ${name}`;
      const optionCount=state[key+'Qty'];
      rows.push({key,label:gateOptions[key]||model.entranceOptions[key]||'Дополнение',value:optionCount?name+' · '+optionCount+' шт.':name,view,kind:shown,detail});
    }
    if(Number(state.quantity)>1)rows.push({key:'quantity',label:'Количество комплектов',value:state.quantity+' шт.',view:'outside',kind:'Влияет на расчёт',detail:'Количество меняет итоговую стоимость. На схеме показан один комплект в выбранном размере.'});
    return rows;
  }
  function visualReadout(){
    const root=$('visual-readout');root.replaceChildren();root.hidden=false;
    if(root.hidden)return;
    const heading=make('div','','uc-visual-head');heading.append(make('strong','Изменения на модели'),make('span',side==='photo'?'Фото из каталога — похожий пример. Выберите пункт, чтобы увидеть вашу сборку на схеме.':'Нажмите на пункт, чтобы подсветить его на подходящем виде.'));root.append(heading);
    const list=make('div','','uc-visual-list');
    for(const row of readoutRows()){
      const button=make('button','','uc-visual-row');button.type='button';button.dataset.visualPart=row.key;
      const title=make('strong',row.label),value=make('span',row.value,'uc-visual-value'),kind=make('span',row.kind,'uc-visual-kind'),detail=make('small',row.detail);
      button.append(title,value,kind,detail);
      button.addEventListener('click',()=>{side=row.view;highlight=row.key;preview();$('visual-readout').querySelector('[data-visual-part="'+row.key+'"]')?.focus({preventScroll:true});});
      list.append(button);
    }
    root.append(list);
  }

  function componentDetails() {
    const parts=$('components');
    parts.replaceChildren();
    $('component-note').hidden=true;
    if (ready||side==='photo') return;
    const options=[['panel','Полотно','outside'],['mount',group.shape==='rolling'?'Крепление':'Направляющие','mount']];
    if (state.control && state.control!=='manual') options.push(['control','Привод','inside']);
    if (group.shape==='rolling') options.push(['box','Короб','outside']);
    if (state.wicket) options.push(['wicket','Калитка','outside']);
    if (state.panoramic_window||state.window||group.shape==='panoramic') options.push(['glazing','Остекление','outside']);
    for (const [id,label,angle] of options) {
      const button=make('button',label);
      button.type='button';button.dataset.detail=id;
      button.setAttribute('aria-pressed',String(highlight===id));
      button.addEventListener('click',()=>{
        side=angle;highlight=highlight===id?'':id;preview();
        parts.querySelector('[data-detail="'+id+'"]')?.focus({preventScroll:true});
      });
      parts.append(button);
    }
    if (highlight && partMessages[highlight]) {
      $('component-note').textContent=partMessages[highlight];
      $('component-note').hidden=false;
    }
  }

  function preview() {
    const visualSignature=JSON.stringify({family,side,highlight,state,lintelMeasure});
    if(lastVisualSignature&&visualSignature!==lastVisualSignature){
      const card=$('preview');card.classList.remove('is-changing');void card.offsetWidth;card.classList.add('is-changing');
      window.clearTimeout(visualChangeTimer);visualChangeTimer=window.setTimeout(()=>card.classList.remove('is-changing'),420);
    }
    lastVisualSignature=visualSignature;
    const sample=ready?selected:seriesImage(state.series) || inventoryRows.find(item=>item.image);
    if (side==='photo' && !sample?.image) side='outside';
    $('view').replaceChildren();
    const entries=[['outside','Схема снаружи'],['inside','Изнутри'],['mount','Вид сбоку'],...(sample?.image?[[ 'photo',ready?'Фото модели':'Фото похожей модели']]:[])];
    for (const [key,label] of entries) {
      const b=make('button',label);
      b.type='button';
      b.setAttribute('aria-pressed',String(key===side));
      b.addEventListener('click',()=>{side=key;highlight='';preview();[...$('view').children].find(n=>n.textContent===label)?.focus();});
      $('view').append(b);
    }
    const showingPhoto=side==='photo'&&Boolean(sample?.image);
    $('photo').hidden=!showingPhoto;
    if (showingPhoto) {
      $('photo').src=sample.image;
      $('photo').alt=sample.name;
    }
    const drawing=!showingPhoto;
    $('drawing').hidden=!drawing;
    const caption=showingPhoto ? (ready?sample.name+' · фото модели из каталога':'Фото похожей модели из каталога — не визуализация выбранной сборки') :
      ({inside:'Вид изнутри',mount:'Схема монтажа сбоку',outside:'Вид снаружи'})[side]+' · '+(fullSize()?state.width+' × '+state.height+' мм':'укажите размеры')+' · схема по выбранным параметрам; точную монтажную спецификацию подтверждает замер';
    $('caption').textContent=caption;
    $('mini').hidden=ready;
    $('enlarge').hidden=!(showingPhoto||drawing);
    componentDetails();
    if (drawing) {
      $('drawing').setAttribute('aria-label',caption);
      draw($('drawing'));
    }
    if (!ready && window.matchMedia('(max-width:740px)').matches) draw($('mini').querySelector('canvas'));
    visualReadout();
  }
  function update(deferPreview=false) {
    const calc=quote();
    const partial=Boolean(calc?.pending.length);
    const unit=ready?selected?.price:calc?.price;
    const total=Number.isFinite(unit)&&quantityValid()?unit*count():null;
    $('price-label').textContent=partial?'Подтверждённая часть':'Стоимость оборудования';
    $('price').textContent=quantityValid()?money(total):'Укажите количество';
    $('note').textContent=[
      quantityValid()&&count()>1&&Number.isFinite(unit)?count()+' шт. × '+money(unit)+'.':'',
      partial?'Требуется уточнить: '+calc.pending.join(', ')+'.':'',
      calc?.sourceNote||'',
      !ready&&!fullSize()?'Укажите размеры проёма.':'',
      !calc&&!ready&&fullSize()?'Для указанных размеров нет подтверждённого тарифа. Нужен индивидуальный расчёт; отправить параметры менеджеру можно на последнем шаге.':'',
      'Доставка и монтаж рассчитываются отдельно.'
    ].filter(Boolean).join(' ');
    $('price-details').hidden=!calc;
    if (calc) fillList($('breakdown'),[
      ['Тарифный размер',calc.cell.width+' × '+calc.cell.height+' мм'],
      ...(calc.frame?[['Рама',calc.frame+' мм']]:[]),
      ...(calc.sourceUrl?[['Источник цены','Подтверждённая комплектация ALUTECH']]:[]),
      [calc.sourceUrl?'Стоимость комплектации':'Базовая стоимость',money(calc.base)],...calc.lines.filter(line=>line.amount!==0).map(line=>[line.label,delta(line.amount)]),
      ...calc.pending.map(label=>[label,'По запросу'])
    ]);
    const contact=new URL('https://wa.me/'+URBAN_CONFIG.whatsapp);
    contact.searchParams.set('text',['Здравствуйте! Нужна консультация URBANLOCK. '+group.label+'.',
      ...configuration().map(([label,value])=>label+': '+value),
      'Для заявки при необходимости добавлю имя, телефон для ответа, район или адрес объекта, нужен ли монтаж и дополнительные пожелания.',
      'Чтобы вы могли предварительно оценить монтаж без выезда, при необходимости прикреплю короткое видео проёма и места установки. На видео покажу объект снаружи и изнутри, потолок, боковые стены и подъезд. Размеры проёма, притолоки, простенков и глубины помещения готов(а) уточнить.',
      'Количество: '+state.quantity, (partial?'Подтверждённая часть: ':'Стоимость оборудования: ')+money(total),share()].join('\n'));
    $('contact').href=contact.href;
    $('contact').textContent=ready && Number.isFinite(total) ? 'Отправить заявку в WhatsApp' : 'Отправить расчёт в WhatsApp';
    $('contact').hidden=stage!==resolveMode().length-1;
    $('next').disabled=!allowedStage()||!quantityValid();
    [...$('steps').querySelectorAll('button')].forEach((button,index)=>{button.disabled=index>0&&!allowedStage();});
    if(!deferPreview)preview();
    updateAdvisor();
  }
  function render() {
    const stages=resolveMode();
    $('steps').replaceChildren();
    for (const [index,label] of stages.entries()) {
      const li=make('li'),b=make('button',label);
      b.type='button';
      if (stage===index) b.setAttribute('aria-current','step');
      b.addEventListener('click',()=>go(index));
      li.append(b);$('steps').append(li);
    }
    $('stage').textContent=stages[stage];
    $('back').disabled=stage===0;
    $('next').hidden=stage===stages.length-1;
    $('controls').replaceChildren();
    stageControls($('controls'),stages[stage]);
    update();
  }
  function initAdvisor(){
    const shell=make('aside','','uc-advisor');
    const root=document.querySelector('.uc');
    let transferContext=null;
    try { transferContext=JSON.parse(sessionStorage.getItem('urbanlock:assistant-context')||'null'); } catch (_) {}
    if (!transferContext || Date.now()-Number(transferContext.createdAt||0)>45*60*1000) transferContext=null;
    let hasPageContext=Boolean(transferContext&&url.searchParams.get('context')==='1');
    const toggle=make('button','','uc-advisor-toggle');toggle.type='button';toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls','uc-advisor-panel');
    toggle.setAttribute('aria-label','Открыть помощника подбора; перетащите, чтобы переместить');toggle.dataset.tooltip='Нажмите, чтобы открыть · перетащите, чтобы переместить';toggle.title='Нажмите, чтобы открыть; перетащите, чтобы переместить';
    const avatar=make('span','','uc-advisor-avatar');
    const people=[['#dfa47e','#57362d','#253e35'],['#9d694c','#1d1d1d','#354747']];
    const person=people[Math.floor(Math.random()*people.length)];
    avatar.innerHTML=`<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="#e3f0df"/><path d="M10 64c1-14 9-21 22-21s21 7 22 21" fill="${person[2]}"/><ellipse cx="32" cy="28" rx="15" ry="18" fill="${person[0]}"/><path d="M17 27c-2-14 5-21 16-21s17 8 15 22c-3-7-7-10-14-11-6 6-11 8-17 10" fill="${person[1]}"/><circle cx="27" cy="29" r="1.4" fill="#17231e"/><circle cx="38" cy="29" r="1.4" fill="#17231e"/><path d="M28 37q4 3 8 0" fill="none" stroke="#854d3e" stroke-width="1.5" stroke-linecap="round"/></svg>`;
    toggle.append(avatar,make('span','Помощник подбора','uc-advisor-toggle-copy'),make('span','⌃','uc-advisor-chevron'));
    const panel=make('section','','uc-advisor-panel');panel.id='uc-advisor-panel';panel.hidden=true;panel.setAttribute('aria-label','Помощник подбора оборудования');
    const head=make('header','','uc-advisor-head');head.title='Перетащите помощника в удобное место';head.setAttribute('aria-label','Перетащите помощника за верхнюю полоску');head.append(avatar.cloneNode(true));
    const labels=make('div'),subtitle=make('span');
    labels.append(make('strong','Помощник URBANLOCK'),subtitle);head.append(labels);
    const close=make('button','Свернуть','uc-advisor-close');close.type='button';close.setAttribute('aria-label','Свернуть помощника подбора');head.append(close);panel.append(head);
    let contextCard=null;
    if (hasPageContext) {
      panel.classList.add('has-context');
      contextCard=make('div','','uc-advisor-context');
      if (transferContext.image) {
        const image=make('img');image.src=transferContext.image;image.alt='';image.loading='lazy';contextCard.append(image);
      }
      const copy=make('div','','uc-advisor-context-copy');
      copy.append(make('span','Вы смотрите','uc-advisor-context-label'));
      copy.append(make('strong',transferContext.title||'Выбранное оборудование'));
      if (transferContext.description) copy.append(make('small',transferContext.description));
      contextCard.append(copy);
      const clear=make('button','×','uc-advisor-context-clear');clear.type='button';clear.setAttribute('aria-label','Убрать выбранный товар из контекста');clear.title='Убрать выбранный товар';
      clear.addEventListener('click',()=>{
        transferContext=null;
        hasPageContext=false;
        try { sessionStorage.removeItem('urbanlock:assistant-context'); } catch (_) {}
        contextCard.remove();contextCard=null;panel.classList.remove('has-context');
        say('Контекст товара убран. Я продолжу подбор по вашим пожеланиям.');
      });
      contextCard.append(clear);panel.append(contextCard);
    }
    const log=make('div','','uc-advisor-log');log.setAttribute('aria-live','off');
    const status=make('span','','uc-advisor-status');status.setAttribute('role','status');status.setAttribute('aria-live','polite');status.setAttribute('aria-atomic','true');
    function contextualGreeting(){
      const title=transferContext.title||'оборудование';
      const lower=title.toLowerCase();
      if(family==='sectional'&&/prestige/.test(lower)){
        return 'Вижу выбранную модель Prestige. У серии панель 45 мм, двойные EPDM-уплотнители и комплектующие из нержавеющей стали. Сначала проверим проём: какая ширина и высота, и сколько места сверху? Затем подберу подъём и привод.';
      }
      if(family==='sectional'&&/trend/.test(lower)){
        return 'Вижу выбранную модель Trend с панелью 40 мм. Проверим, подойдёт ли она вашему гаражу: какая ширина и высота проёма, и сколько места остаётся сверху? После этого подберу схему подъёма и привод.';
      }
      const shortTitle=title.length>90?title.slice(0,87)+'…':title;
      return 'Вижу ваш выбор: «'+shortTitle+'». Сначала проверим размеры проёма и место для монтажа, затем подберу управление и нужные опции. Где будут стоять ворота и что важнее: тепло, частое открывание, автоматика или цена?';
    }
    const hello=hasPageContext ? contextualGreeting() :
      'Здравствуйте! Подберу ворота или шлагбаум под место и задачу. Напишите, например: «в гараж», «на проезд» или «для ЖК» — можно своими словами, даже с опечатками.';
    let greeted=false;
    const replies=make('div','','uc-advisor-replies');replies.id='uc-advisor-replies';
    const composer=make('form','','uc-advisor-composer');
    const input=make('input');input.type='text';input.maxLength=500;input.placeholder='Например: чем отличаются Trend и Prestige?';
    input.setAttribute('aria-label','Напишите вопрос помощнику');
    const send=make('button','Отправить');send.type='submit';send.setAttribute('aria-label','Отправить вопрос');
    composer.append(input,send);panel.append(log,status,replies,composer);
    const resizeHandle=make('button','','uc-advisor-resize-handle');resizeHandle.type='button';resizeHandle.setAttribute('aria-label','Изменить размер чата; стрелки меняют ширину и высоту');resizeHandle.title='Потяните за угол, чтобы изменить размер';panel.append(resizeHandle);
    shell.append(panel,toggle);document.body.append(shell);
    const positionKey='urbanlock:advisor-position';
    const sizeKey='urbanlock:advisor-size';
    let dragState=null,dragFrame=0,suppressToggleClick=false,resizeState=null,resizeFrame=0;
    const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
    function applyPanelSize(width,height){
      const minWidth=Math.min(280,Math.max(220,window.innerWidth-16));
      const maxWidth=Math.max(minWidth,Math.min(600,window.innerWidth-16));
      const minHeight=Math.min(300,Math.max(220,window.innerHeight-16));
      const maxHeight=Math.max(minHeight,Math.min(780,window.innerHeight-16));
      panel.style.width=clamp(width,minWidth,maxWidth)+'px';
      panel.style.height=clamp(height,minHeight,maxHeight)+'px';
    }
    function savePanelSize(){
      const bounds=panel.getBoundingClientRect();
      try{localStorage.setItem(sizeKey,JSON.stringify({width:Math.round(bounds.width),height:Math.round(bounds.height)}));}catch(_){}
    }
    try{
      const saved=JSON.parse(localStorage.getItem(sizeKey)||'null');
      if(Number.isFinite(saved?.width)&&Number.isFinite(saved?.height))applyPanelSize(saved.width,saved.height);
    }catch(_){}
    function setShellPosition(left,top){
      const bounds=shell.getBoundingClientRect();
      shell.style.right='auto';shell.style.bottom='auto';
      shell.style.left=clamp(left,8,Math.max(8,window.innerWidth-bounds.width-8))+'px';
      shell.style.top=clamp(top,8,Math.max(8,window.innerHeight-bounds.height-8))+'px';
    }
    function saveShellPosition(){
      const bounds=shell.getBoundingClientRect();
      try{localStorage.setItem(positionKey,JSON.stringify({left:Math.round(bounds.left),top:Math.round(bounds.top)}));}catch(_){}
    }
    try{
      const saved=JSON.parse(localStorage.getItem(positionKey)||'null');
      if(Number.isFinite(saved?.left)&&Number.isFinite(saved?.top)){
        shell.style.right='auto';shell.style.bottom='auto';shell.style.left=saved.left+'px';shell.style.top=saved.top+'px';
      }
    }catch(_){}
    function endResize(event){
      if(!resizeState)return;
      if(resizeFrame)window.cancelAnimationFrame(resizeFrame);
      resizeFrame=0;
      applyPanelSize(resizeState.nextWidth,resizeState.nextHeight);
      if(resizeHandle.hasPointerCapture?.(event.pointerId))resizeHandle.releasePointerCapture(event.pointerId);
      panel.classList.remove('uc-advisor-resizing');
      document.documentElement.style.userSelect='';
      resizeState=null;
      savePanelSize();
      const bounds=shell.getBoundingClientRect();setShellPosition(bounds.left,bounds.top);saveShellPosition();
    }
    resizeHandle.addEventListener('pointerdown',event=>{
      if(event.button!==0)return;
      event.preventDefault();event.stopPropagation();
      const panelBounds=panel.getBoundingClientRect(),shellBounds=shell.getBoundingClientRect();
      shell.style.right='auto';shell.style.bottom='auto';shell.style.left=shellBounds.left+'px';shell.style.top=shellBounds.top+'px';
      resizeState={pointerId:event.pointerId,startX:event.clientX,startY:event.clientY,width:panelBounds.width,height:panelBounds.height,nextWidth:panelBounds.width,nextHeight:panelBounds.height};
      try{resizeHandle.setPointerCapture(event.pointerId);}catch(_){}
    });
    resizeHandle.addEventListener('pointermove',event=>{
      if(!resizeState||resizeState.pointerId!==event.pointerId)return;
      resizeState.nextWidth=resizeState.width+(event.clientX-resizeState.startX);
      resizeState.nextHeight=resizeState.height+(event.clientY-resizeState.startY);
      event.preventDefault();panel.classList.add('uc-advisor-resizing');document.documentElement.style.userSelect='none';
      if(!resizeFrame)resizeFrame=window.requestAnimationFrame(()=>{resizeFrame=0;if(resizeState)applyPanelSize(resizeState.nextWidth,resizeState.nextHeight);});
    });
    resizeHandle.addEventListener('pointerup',endResize);
    resizeHandle.addEventListener('pointercancel',endResize);
    resizeHandle.addEventListener('keydown',event=>{
      const bounds=panel.getBoundingClientRect(),step=24;
      let width=bounds.width,height=bounds.height;
      if(event.key==='ArrowLeft')width-=step;
      else if(event.key==='ArrowRight')width+=step;
      else if(event.key==='ArrowUp')height+=step;
      else if(event.key==='ArrowDown')height-=step;
      else return;
      event.preventDefault();applyPanelSize(width,height);savePanelSize();
      const shellBounds=shell.getBoundingClientRect();setShellPosition(shellBounds.left,shellBounds.top);saveShellPosition();
    });
    function endDrag(event){
      if(!dragState)return;
      const captureTarget=dragState.captureTarget;
      if(dragFrame)window.cancelAnimationFrame(dragFrame);
      dragFrame=0;
      if(dragState.moved){
        setShellPosition(dragState.nextLeft,dragState.nextTop);
        saveShellPosition();
      }
      if(captureTarget.hasPointerCapture?.(event.pointerId))captureTarget.releasePointerCapture(event.pointerId);
      if(captureTarget===toggle&&dragState.moved){
        suppressToggleClick=true;
        window.setTimeout(()=>{suppressToggleClick=false;},0);
      }
      panel.classList.remove('uc-advisor-moving');shell.classList.remove('uc-advisor-moving');
      document.documentElement.style.userSelect='';
      dragState=null;
    }
    function beginDrag(event,captureTarget){
      if(event.button!==0)return;
      if(captureTarget===panel&&event.target.closest('button,a,input,textarea,select,summary,.uc-advisor-log,.uc-advisor-composer,.uc-advisor-bubble,.uc-advisor-resize-handle'))return;
      if(captureTarget===panel&&event.pointerType==='touch'&&!event.target.closest('.uc-advisor-head'))return;
      const bounds=shell.getBoundingClientRect();
      dragState={captureTarget,pointerId:event.pointerId,startX:event.clientX,startY:event.clientY,left:bounds.left,top:bounds.top,nextLeft:bounds.left,nextTop:bounds.top,moved:false};
      try{captureTarget.setPointerCapture(event.pointerId);}catch(_){}
    }
    function moveDrag(event){
      if(!dragState||dragState.pointerId!==event.pointerId)return;
      const dx=event.clientX-dragState.startX,dy=event.clientY-dragState.startY;
      if(!dragState.moved&&Math.hypot(dx,dy)<5)return;
      dragState.moved=true;
      dragState.nextLeft=dragState.left+dx;dragState.nextTop=dragState.top+dy;
      event.preventDefault();
      panel.classList.add('uc-advisor-moving');shell.classList.add('uc-advisor-moving');
      document.documentElement.style.userSelect='none';
      if(!dragFrame)dragFrame=window.requestAnimationFrame(()=>{dragFrame=0;if(dragState)setShellPosition(dragState.nextLeft,dragState.nextTop);});
    }
    for(const target of [panel,toggle]){
      target.addEventListener('pointerdown',event=>beginDrag(event,target));
      target.addEventListener('pointermove',moveDrag);
      target.addEventListener('pointerup',endDrag);
      target.addEventListener('pointercancel',endDrag);
    }
    window.addEventListener('resize',()=>{
      if(!shell.style.left)return;
      const bounds=shell.getBoundingClientRect();setShellPosition(bounds.left,bounds.top);saveShellPosition();
    });
    function setOpen(open){
      panel.hidden=!open;
      root?.classList.toggle('uc-advisor-open',open);
      toggle.setAttribute('aria-expanded',String(open));
      if(open){
        if(shell.style.left)window.requestAnimationFrame(()=>{const bounds=shell.getBoundingClientRect();setShellPosition(bounds.left,bounds.top);});
        if(!greeted){greeted=true;say(hello);actions();}
        input.focus();
      }else toggle.focus();
    }
    toggle.addEventListener('click',event=>{
      if(suppressToggleClick){event.preventDefault();event.stopImmediatePropagation();return;}
      setOpen(panel.hidden);
    });
    close.addEventListener('click',()=>setOpen(false));
    panel.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();setOpen(false);}});
    const typingQueue=[];
    let typingActive=false;
    function say(answer){
      if(!answer)return;
      const p=make('p','','uc-advisor-bubble uc-advisor-answer uc-advisor-typing');
      p.setAttribute('aria-live','off');
      const dots=make('span','','uc-advisor-dots');dots.setAttribute('aria-hidden','true');p.append(dots);
      log.append(p);typingQueue.push({node:p,text:String(answer)});log.scrollTop=log.scrollHeight;
      typeNextAnswer();
    }
    function userSaid(question){
      const p=make('p',question,'uc-advisor-bubble uc-advisor-user');
      log.append(p);log.scrollTop=log.scrollHeight;
    }
    function priceAnswer(){
      if(ready&&selected){
        const unit=Number.isFinite(selected.price)?selected.price:null;
        const total=unit!==null&&quantityValid()?money(unit*count()):'уточняется';
        return 'В режиме «Из каталога» выбрана модель «'+selected.name+'». Цена за штуку: '+money(selected.price)+'; за '+count()+' шт. — '+total+'. Итоговую комплектацию и стоимость монтажа подтвердим после уточнения условий объекта.';
      }
      const calc=quote();
      if(!calc)return 'Чтобы показать расчёт, заполните ширину и высоту проёма на шаге «Размеры». Если для выбранного оборудования нужна отдельная смета, я отмечу это отдельно.';
      const breakdown=(calc.lines||[]).filter(line=>Number(line.amount)).map(line=>line.label+' '+delta(line.amount)).join('; ');
      const pending=calc.pending?.length?' Отдельно нужно уточнить: '+calc.pending.join(', ')+'.':'';
      const total=quantityValid()?money(calc.price*count()):'проверьте количество';
      return 'Предварительная цена за единицу по текущим параметрам — '+money(calc.price)+'; за '+count()+' шт. — '+total+'. '+(breakdown?'В расчёт вошли: '+breakdown+'. ':'')+pending+' Монтаж и особенности объекта могут потребовать отдельного подтверждения.';
    }
    function seriesAnswer(){
      const current=state.series?model.display(family,state,'series',state.series):'';
      if(family==='sectional'){
        return 'Для гаражных секционных ворот Trend — базовая серия с панелью 40 мм. Prestige дороже: панель 45 мм, нержавеющие комплектующие, более герметичные уплотнители и двойные ролики. Выбирайте по условиям гаража и бюджету. '+(current?'Сейчас выбрана серия '+current+'.':'');
      }
      if(state.series){
        const detail=whyFor('series',state.series,current);
        return 'Сейчас выбрана серия '+current+'. '+(detail||'Сравните её состав и доплату на текущем шаге — цена обновляется вместе с параметрами.');
      }
      return 'У этого типа оборудования важнее сравнить конструкцию и назначение моделей. Откройте варианты на текущем шаге: рядом будут показаны состав и доплата, если она известна.';
    }
    const actionSpecs=[];
    let unresolvedTurns=0,lastActionStage=stage,pendingScenario=null,greetingTurns=0,discountRequests=0,priorObjectProfile=null;
    const knowledge=URBAN_ADVISOR_KNOWLEDGE;
    function routeUrl(target,overrides={}){
      const params=new URLSearchParams({family:target,mode:'custom'});
      if(target===family)for(const [key,value] of Object.entries(state))if(value)params.set(key,value);
      for(const [key,value] of Object.entries(overrides))if(value)params.set(key,value);
      return 'calculator.html?'+params.toString();
    }
    function addAction(label,href,kind='route'){
      actionSpecs.push({label,href,kind});
    }
    function actions(){
      if(stage!==lastActionStage){actionSpecs.length=0;lastActionStage=stage;}
      subtitle.textContent=group.label+' · шаг: '+(resolveMode()[stage]||'подбор');
      replies.classList.toggle('is-typing',typingActive);
      replies.replaceChildren();
      const instructionGroups={sectional:'garazhnye',industrial:'promyshlennye',panoramic:'panoramnye',sliding:'otkatnye',swing:'raspashnye',rolling:'rolletnye-vorota',fire:'vorota-profire',fast:'vorota-turboflex',boom:'asb6000',accessories:'aksessuary'};
      if(hasPageContext&&!actionSpecs.some(action=>action.label==='Инструкции для этой группы')){
        const target=instructionGroups[family]||'garazhnye';
        addAction('Инструкции для этой группы','instructions.html?category='+encodeURIComponent(target));
      }
      const contextOptions=hasPageContext?['Подойдёт ли эта модель моему проёму?','Что измерить для этих ворот?','Как подобрать привод?']:[];
      const options=[
        ...contextOptions,
        'Подберите ворота в гараж',
        'Нужен въезд на участок',
        'Ворота или шлагбаум для ЖК',
        'Ворота на склад',
        'Фура и сохранение тепла',
        'Нужны быстрые ворота',
        ...(group.series||group.initial?.series?['Trend и Prestige']:[]),
        'Как замерить проём?',
        'Мало места над проёмом',
        'Какой привод выбрать?',
        'Опции и безопасность',
        'Гарантия и сроки?'
      ];
      for(const label of options){
        const button=make('button',label);button.type='button';
        button.disabled=typingActive;
        button.addEventListener('click',()=>handleQuestion(label));
        replies.append(button);
      }
      for(const action of actionSpecs){
        const link=make('a',action.label,action.kind==='source'?'uc-advisor-source':'uc-advisor-route');
        link.href=typeof action.href==='function'?action.href():action.href;
        if(typingActive){link.setAttribute('aria-disabled','true');link.tabIndex=-1;link.addEventListener('click',event=>event.preventDefault());}
        if(action.kind==='source'){link.target='_blank';link.rel='noopener';}
        replies.append(link);
      }
      if(stage===resolveMode().length-1){
        const link=make('a','Передать подбор менеджеру в WhatsApp','uc-advisor-wa');
        link.href=$('contact').href;link.target='_blank';link.rel='noopener';
        replies.append(link);
      }
    }
    function typeNextAnswer(){
      if(typingActive||!typingQueue.length)return;
      typingActive=true;
      const item=typingQueue.shift();
      const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const dots=item.node.querySelector('.uc-advisor-dots');
      const textNode=document.createTextNode('');
      const caret=make('span','','uc-advisor-caret');caret.setAttribute('aria-hidden','true');
      status.textContent='Помощник печатает ответ';
      replies.classList.add('is-typing');
      const characters=Array.from(item.text);
      let index=0;
      const finish=()=>{
        caret.remove();item.node.classList.remove('uc-advisor-typing');
        typingActive=false;
        log.scrollTop=log.scrollHeight;
        status.textContent='Ответ помощника: '+item.text;
        if(typingQueue.length)typeNextAnswer();
        else actions();
      };
      const typeCharacter=()=>{
        if(index>=characters.length){finish();return;}
        const character=characters[index++];textNode.data+=character;
        if(index%4===0||index===characters.length)log.scrollTop=log.scrollHeight;
        const pause=/[.!?…]/.test(character)?68:/[,;:]/.test(character)?36:/\s/.test(character)?3:10;
        window.setTimeout(typeCharacter,pause);
      };
      const begin=()=>{
        dots?.remove();item.node.append(textNode,caret);
        if(reducedMotion){textNode.data=item.text;finish();return;}
        typeCharacter();
      };
      window.setTimeout(begin,reducedMotion?0:220);
    }
    const typoLexicon=[...new Set([
      ...knowledge.typoWords,
      ...knowledge.objectProfiles.flatMap(profile=>profile.aliases.flatMap(alias=>alias.split(/\s+/))),
      ...knowledge.intentRules.flatMap(rule=>(rule.examples||[]).flatMap(example=>example.split(/\s+/)))
    ].map(word=>word.toLowerCase().replace(/ё/g,'е').replace(/[^a-zа-я0-9+]/g,'' )).filter(word=>word.length>=4))];
    const stopWords=new Set(['хочу','хотим','хотел','хотела','нужны','нужно','нужна','подобрать','подберите','выбрать','выберите','поставить','установить','установить','ворота','ворот','какие','какой','какая','подскажите','посоветуйте','помогите','пожалуйста','можно','себе','нам','мне','для','на','в','во','к','из','у','и','а','или','что','это','моя','мой','наша','наш','про','есть','будет','бы','ли','вариант','тип','комплектацию','расчет','расчёт','с','по','как','где','чтобы','такой','такого','под','мне']);
    let questionVariantIndex;
    function getQuestionVariantIndex(){
      if(questionVariantIndex)return questionVariantIndex;
      questionVariantIndex=new Map();
      for(const variant of [...URBAN_ADVISOR_QUESTION_VARIANTS,...URBAN_ADVISOR_FOLLOWUP_VARIANTS]){
        const tokens=new Set(variant.text.toLowerCase().replace(/ё/g,'е').replace(/[^a-zа-я0-9+]+/g,' ').trim().split(/\s+/).filter(word=>word&&!stopWords.has(word)));
        if(!questionVariantIndex.has(variant.profile))questionVariantIndex.set(variant.profile,[]);
        questionVariantIndex.get(variant.profile).push(tokens);
      }
      return questionVariantIndex;
    }
    function editDistance(left,right,limit=1){
      if(Math.abs(left.length-right.length)>limit)return limit+1;
      let previous=Array.from({length:right.length+1},(_,index)=>index);
      for(let i=1;i<=left.length;i++){
        const current=[i];let rowMin=i;
        for(let j=1;j<=right.length;j++){
          current[j]=Math.min(current[j-1]+1,previous[j]+1,previous[j-1]+(left[i-1]===right[j-1]?0:1));
          rowMin=Math.min(rowMin,current[j]);
        }
        if(rowMin>limit)return limit+1;
        previous=current;
      }
      return previous[right.length];
    }
    function normalizeQuestion(value){
      const clean=value.toLowerCase().replace(/ё/g,'е').replace(/[^a-zа-я0-9+]+/g,' ').replace(/(^|\s)ж\s+к(?=\s|$)/g,'$1жк').trim();
      return clean.split(/\s+/).map(token=>{
        if(!token)return token;
        const explicit=knowledge.typoAliases[token];
        if(explicit)return explicit;
        if(token.length<4||typoLexicon.includes(token))return token;
        const limit=token.length>=8?2:1;
        let bestDistance=limit+1,best=[];
        for(const candidate of typoLexicon){
          if(Math.abs(candidate.length-token.length)>limit)continue;
          const distance=editDistance(token,candidate,limit);
          if(distance<bestDistance){bestDistance=distance;best=[candidate];}
          else if(distance===bestDistance)best.push(candidate);
        }
        return bestDistance<=limit&&best.length===1?best[0]:token;
      }).join(' ');
    }
    function resolveObjectProfile(rawText){
      const text=normalizeQuestion(rawText);
      const gateIntent=/ворот|шлагбаум|блокиратор|барьер|проезд|въезд|заезд|огражд|пропуск|автостоянк/.test(text);
      if(!gateIntent)return null;
      const ranked=knowledge.objectProfiles.map(profile=>{
        const matchedPatterns=profile.patterns.filter(pattern=>pattern.test(text)).length;
        const matchedAliases=profile.aliases.reduce((sum,alias)=>{
          const terms=normalizeQuestion(alias).split(/\s+/).filter(word=>word&&!stopWords.has(word));
          return sum+(terms.length&&terms.every(term=>text.includes(term))?1:0);
        },0);
        let specific=0;
        if(profile.id==='residentialComplex'&&/(?:^|\s)жк(?:\s|$)|жил.{0,12}комплекс|многоквартир|жил.{0,12}квартал/.test(text))specific=5;
        if(profile.id==='parking'&&/парковк|паркинг|автостоянк|стоянк/.test(text))specific=3;
        if(profile.id==='driveway'&&/участ|двор|коттедж|дач|на проезд/.test(text))specific=3;
        if(profile.id==='garage'&&/гараж|автогараж|гаражн/.test(text))specific=3;
        if(profile.id==='warehouse'&&/склад|логист|производств|рамп|цех|ангар|промышленн/.test(text))specific=3;
        if(profile.id==='privateHome'&&/частн.{0,12}дом|загородн.{0,12}дом|коттедж|дачн.{0,12}дом/.test(text))specific=3;
        if(profile.id==='carWash'&&/автомой|моечн|мойк/.test(text))specific=4;
        if(profile.id==='retail'&&/магазин|торгов.{0,12}центр|супермаркет|павильон/.test(text))specific=3;
        if(profile.id==='farm'&&/ферм|коровник|свинарник|сельхоз|зернохранил|животноводч/.test(text))specific=4;
        if(profile.id==='publicFacility'&&/офис|бизнес.{0,8}центр|школ|больниц|детсад|предприят|кампус/.test(text))specific=3;
        return {profile,score:matchedPatterns*2+matchedAliases*4+specific};
      }).filter(item=>item.score>0).sort((a,b)=>b.score-a.score);
      if(ranked.length&&ranked[0].score>=4)return ranked[0].profile;
      const queryTokens=text.split(/\s+/).filter(word=>word&&!stopWords.has(word));
      if(queryTokens.length<2)return null;
      let bestProfile=null,bestScore=0;
      for(const profile of knowledge.objectProfiles){
        const aliasTokens=[...new Set(profile.aliases.flatMap(alias=>normalizeQuestion(alias).split(/\s+/)).filter(word=>word&&!stopWords.has(word)))];
        const profileTokenMatched=queryTokens.some(query=>aliasTokens.some(alias=>query===alias||(query.length>=4&&editDistance(query,alias,1)<=1)));
        if(!profileTokenMatched)continue;
        let maxScore=0;
        for(const variant of getQuestionVariantIndex().get(profile.id)||[]){
          const matches=queryTokens.filter(query=>{for(const word of variant){if(query===word||(query.length>=4&&editDistance(query,word,1)<=1))return true;}return false;}).length;
          maxScore=Math.max(maxScore,matches/queryTokens.length);
        }
        if(maxScore>bestScore){bestScore=maxScore;bestProfile=profile;}
      }
      return bestScore>=0.55?bestProfile:null;
    }
    function dimensionAnswer(question=''){
      if(/фур|грузов|автобус|погруз|высок.{0,8}маш|больш.{0,8}маш|ворот.{0,18}(больш|шир|высок)|почему.{0,18}(больш|шир|высок)|проем.{0,14}(мал|узк|низк)|не помещает|не проходит|задева|габарит/.test(question.toLowerCase())){
        return 'Размер проёма выбирают по габаритам самого крупного транспорта и его маршруту, а не увеличивают «на глаз». Проверьте ширину и высоту машины с грузом и зеркалами, ширину проезда и место для поворота. Слишком большой проём может увеличить стоимость и время теплообмена; необходимый монтажный зазор зависит от системы и объекта.';
      }
      const guidance={
        sectional:'Измерьте ширину и высоту проёма, высоту перемычки над ним, левый и правый простенки, а также глубину гаража. Эти размеры помогают проверить тип подъёма и место для направляющих.',
        industrial:'Нужны ширина и высота проёма, свободное место над ним и по сторонам, глубина помещения и примерная интенсивность работы.',
        panoramic:'Снимите ширину и высоту проёма, притолоку, боковые простенки и свободное место внутри для направляющих.',
        sliding:'Измерьте ширину и высоту проезда, длину свободного участка вдоль забора и место для отката створки.',
        swing:'Измерьте ширину и высоту проёма, размеры и прочность опор, а также свободное место для открывания створок.',
        rolling:'Нужны ширина и высота проёма, свободное пространство над ним и по бокам для короба и направляющих.',
        fire:'Нужны размеры проёма, тип стены и требования по огнестойкости из проекта. Класс системы следует сверить с проектной документацией.',
        fast:'Измерьте проём и свободное место по сторонам и сверху. Также подготовьте сведения о частоте проездов и условиях помещения.',
        boom:'Для подбора шлагбаума укажите ширину проезда, место установки тумбы и направление въезда.',
        automatic:'Для парковочного блокиратора важны тип основания, место установки и способ управления.',
        manual:'Для механического блокиратора подготовьте размеры парковочного места и фото основания.',
        barrier:'Для парковочного барьера измерьте место установки и проверьте, из чего сделано основание.',
        accessories:'Подготовьте модель основного оборудования и задачу, которую должна решить автоматика или аксессуар.'
      };
      return guidance[family]||'Начните с ширины и высоты проёма. Точный список зависит от выбранного типа оборудования и условий монтажа.';
    }
    function thermalAnswer(){
      const facts=knowledge.technologies.garage;
      const current=state.series;
      if(family==='sectional'){
        return 'Для гаражных ворот тепло зависит от панели, уплотнений, примыкания и монтажа. Trend: панель '+facts.trend.panel+' и '+facts.trend.seal+'. Prestige: панель '+facts.prestige.panel+', '+facts.prestige.seal+' и регулируемые роликовые кронштейны для плотного примыкания. '+facts.note+(current?' Сейчас выбрана серия '+model.display(family,state,'series',current)+'.':'');
      }
      if(family==='fast'){
        return 'Скоростные ворота помогают сократить время открытого проёма, но скорость — не коэффициент теплоизоляции. Для точного ответа нужны температура внутри, частота открываний и характеристики полотна для выбранной конфигурации.';
      }
      return 'Теплоизоляция зависит от конструкции, полотна, уплотнений, примыкания и монтажа. Для отапливаемого помещения нужны целевая температура, ширина и высота проёма и частота открывания; без спецификации я не буду обещать конкретное снижение теплопотерь.';
    }
    function speedTrafficAnswer(withHeat,hasTraffic,hasTruck){
      const facts=knowledge.technologies.turboFlex;
      let intro;
      if(withHeat&&hasTraffic){
        const trafficPhrase=hasTruck?'Фуры часто проходят через проём':'Транспорт проходит через проём часто';
        intro='Понял задачу: '+trafficPhrase+', и важно не держать его открытым. Стоит рассмотреть скоростные рулонные ворота '+facts.name+'. Производитель указывает открывание '+facts.maxOpeningSpeed+', ресурс '+facts.ratedCycles+' и применение при интенсивном движении. Быстрое открывание сокращает время открытого проёма, но само по себе не гарантирует заданную температуру и не заменяет теплотехнический расчёт. Для тёплого помещения нужно сравнить скорость с герметичностью полотна и всего узла.';
      }else if(withHeat){
        intro='Понял: важны и скорость, и сохранение тепла'+(hasTruck?', а через проём должна проходить фура':'')+'. '+facts.name+' стоит рассмотреть, если проём часто открывают: производитель указывает скорость до '+facts.maxOpeningSpeed+' и ресурс '+facts.ratedCycles+'. Если открывания редкие, теплоизоляция полотна и уплотнений может быть важнее скорости. Точный тепловой результат зависит от проёма и монтажа.';
      }else{
        intro=(hasTruck?'Для проезда фуры стоит проверить габариты проёма и режим работы. ':'Если транспорт проходит часто или важно быстро открывать проём, ')+(hasTruck?'скоростную систему '+facts.name+' имеет смысл сравнить по скорости, размерам и интенсивности. ':'стоит рассмотреть '+facts.name+'. ')+'По данным производителя, скорость открывания — '+facts.maxOpeningSpeed+', ресурс — '+facts.ratedCycles+'. Серия предназначена для объектов с интенсивным движением.';
      }
      const question=withHeat
        ?'Чтобы проверить подбор, напишите ширину и высоту проёма, число открываний за час и целевую температуру внутри.'
        :'Подскажите ширину и высоту проёма, тип транспорта и примерное число открываний за час — по этим данным можно сузить подбор.';
      return intro+' '+question;
    }
    function spaceAnswer(){
      const tips={
        sectional:'Секционное полотно уходит под потолок и не требует свободной зоны перед гаражом. Если мало места сверху, важны притолока, боковые простенки и выбранный тип подъёма.',
        sliding:'Откатной створке нужен свободный участок вдоль забора. Если его мало, сравните распашную схему и проверьте, хватает ли места для открывания створок.',
        swing:'Распашным створкам нужна свободная зона перед проёмом или внутри участка. Если её нет, сравните откатный вариант и проверьте длину участка вдоль забора.',
        rolling:'Роллетное полотно сворачивается в короб над проёмом. Оно может освободить пространство перед проёмом, но нужно проверить высоту короба и боковые направляющие.',
        panoramic:'Для панорамной системы нужно проверить свободное место под направляющие и подходящий тип подъёма.',
        industrial:'Для промышленной системы измерьте перемычку, боковые простенки и глубину помещения: монтажная схема зависит от этих размеров.',
        fast:'Для скоростной системы проверьте место над проёмом, боковые направляющие и доступ к приводу.'
      };
      return tips[family]||knowledge.familyAdvice[family]||'Скажите, где именно ограничено место — сверху, сбоку или перед проёмом. От этого зависит подходящий тип ворот.';
    }
    function recommendationAnswer(){
      return knowledge.familyAdvice[family]||'Чтобы рекомендовать подходящий вариант, уточните место установки, транспорт, частоту проездов и приоритет: тепло, скорость, свободное место или бюджет.';
    }
    function answerFor(topic,question){
      if(topic==='manager'){
        return stage===resolveMode().length-1
          ?'Подбор завершён. Нажмите кнопку WhatsApp ниже — менеджеру будут переданы собранные параметры.'
          :'Понял, вы хотите поговорить с человеком. Завершите подбор, и на последнем шаге появится переход к менеджеру с параметрами заказа. Пока я отвечу на вопросы и помогу собрать конфигурацию.';
      }
      if(topic==='discount'){
        const replies=[
          'Индивидуальные скидки, цены за несколько комплектов и специальные условия подтверждает менеджер. Я не буду обещать скидку без согласования. Завершите подбор — на последнем шаге сможете отправить в WhatsApp параметры заказа и попросить менеджера проверить условия.',
          'По скидке и особой цене решение принимает менеджер. Я не могу подтвердить её сам. Когда соберёте размеры и комплектацию, добавьте этот вопрос к заявке в WhatsApp.',
          'Скидку, оплату за несколько комплектов и другие индивидуальные условия нужно согласовать с менеджером. Я зафиксирую для вас состав подбора; запрос цены можно отправить вместе с ним после завершения калькулятора.'
        ];
        return replies[discountRequests++%replies.length];
      }
      if(topic==='payment')return 'Способ оплаты и размер предоплаты зависят от состава заказа и подтверждаются менеджером. Я не буду обещать рассрочку или конкретный способ без проверки. После подбора можно отправить комплектацию в WhatsApp и уточнить доступные условия.';
      if(topic==='order')return stage===resolveMode().length-1
        ?'Комплектация собрана. Проверьте размеры и опции, затем нажмите «Отправить заявку в WhatsApp». Сообщение с параметрами подготовится для вас, но отправится только после вашего подтверждения в WhatsApp.'
        :'Чтобы не потерять детали, сначала завершите подбор размеров и комплектации. На последнем шаге появится кнопка WhatsApp с готовым резюме — сообщение отправите вы сами.';
      if(topic==='objection')return 'Понимаю, с воротами легко переплатить за неподходящие опции. Давайте сверим только то, что влияет на вашу задачу: размеры, место монтажа, частоту открываний и нужное управление. Необязательные позиции можно убрать; цены показываются только там, где они подтверждены.';
      if(topic==='price')return priceAnswer();
      if(topic==='series')return seriesAnswer();
      if(topic==='measure'||topic==='vehicle')return dimensionAnswer(question);
      if(topic==='drive'){
        if(family==='fast'){
          const controls=knowledge.technologies.turboFlex.controls.join(', ');
          return 'Для TurboFlex доступны варианты управления: '+controls+'. Для потока фур радар может запускать открывание автоматически, но место установки и совместимость нужно сверить на объекте.';
        }
        const manual=state.control==='manual';
        return manual
          ?'Сейчас выбрано ручное управление. Привод удобен, если хотите открывать ворота кнопкой, не выходя из машины; совместимость и мощность проверяют по размеру и весу полотна.'
          :'Электропривод позволяет открывать ворота кнопкой. Подходящую мощность выбирают по размеру и весу полотна; способ разблокировки при отключении питания зависит от комплектации.';
      }
      if(topic==='installation')return 'Для монтажа важны материал стен и опор, свободное место, электропитание и точные размеры. Состав работ и стоимость подтверждают по условиям объекта.';
      if(topic==='thermal')return thermalAnswer();
      if(topic==='space')return spaceAnswer();
      if(topic==='noise'){
        if(family==='sectional'){
          const facts=knowledge.technologies.garage;
          return 'Для секционных ворот Prestige использует '+facts.prestige.rollers+', Trend — '+facts.trend.rollers+'. Это влияет на плавность и шумность хода. Также проверьте балансировку, монтаж и состояние направляющих.';
        }
        return 'Шумность зависит от выбранного привода, полотна, роликов и качества монтажа. Напишите, какой тип ворот и привод рассматриваете, — тогда сравню конкретные параметры.';
      }
      if(topic==='light')return 'Если нужен дневной свет и обзор, сравните панорамные секции и варианты остекления. Уточните, где важнее сохранить приватность и тепло: площадь и тип заполнения влияют на стоимость и характеристики.';
      if(topic==='safety')return 'Безопасность зависит от конкретного привода, датчиков и комплектации. Напишите, что именно нужно защитить — людей, автомобиль или само полотно — и я объясню подходящие опции. Совместимость проверяется для выбранной модели.';
      if(topic==='appearance'){
        const color=state.color?model.display(family,state,'color',state.color):'';
        return 'Цвет и внешний вид выбираются в параметрах оборудования. '+(color?'Сейчас указан вариант «'+color+'». ':'')+'Для ворот также можно сравнить рисунок панели, остекление и доступные декоративные опции.';
      }
      if(topic==='options'){
        const chosen=(group.options||[]).filter(key=>state[key]).map(key=>gateOptions[key]||model.entranceOptions[key]||key);
        return 'Опции меняют удобство и состав комплектации. '+(chosen.length?'Сейчас отмечено: '+chosen.join(', ')+'. ':'')+'Откройте «Почему это лучше?» рядом с вариантом: там объяснено назначение и показана доплата, если она рассчитана.';
      }
      if(topic==='availability')return 'Наличие и сроки зависят от модели, комплектации и адреса доставки. В этой подборке нет живого остатка склада, поэтому точную дату я не буду придумывать.';
      if(topic==='warranty')return 'Гарантийные условия зависят от выбранной модели и производителя. Я не буду называть срок без актуальной спецификации; его можно сверить после выбора модели и условий монтажа.';
      if(topic==='environment'&&/мороз|холодиль|камера/.test(question.toLowerCase()))return 'Для холодильной или морозильной камеры нельзя обещать сохранение температуры только по типу ворот. Сверьте температурный диапазон, герметичность и риск конденсата для конкретной модели и монтажа. Укажите целевую температуру, размеры проёма и число открываний в час.';
      if(topic==='environment')return (group.options||[]).includes('wet_rooms')?'Для этой промышленной конфигурации предусмотрен комплект для влажных помещений. Для автомойки, пищевого производства или химически активной среды всё равно нужно уточнить влажность, мойку и применяемые средства — покрытие и уплотнения проверяются по спецификации.':'Для влажного, запылённого или холодного помещения нужно сверить характеристики привода, покрытия и уплотнений с условиями эксплуатации. Опишите температуру, влажность и способ мойки — я уточню, какие параметры смотреть.';
      if(topic==='recommend'||topic==='family')return recommendationAnswer();
      return 'Я пока не распознал тему. Могу помочь с задачами по скорости, сохранению тепла, размерам, цене, месту монтажа, приводу, опциям, срокам и гарантии. Переформулируйте вопрос или добавьте цель: что должно быть удобнее после установки?';
    }
    function scenarioDetailsFrom(text){
      const details={};
      const toMm=(value,unit)=>{
        const u=(unit||'').toLowerCase();
        if(u==='мм'||u==='mm')return Math.round(value);
        if(u==='см'||u==='cm')return Math.round(value*10);
        if(u==='м'||u.startsWith('метр'))return Math.round(value*1000);
        return value>=50?Math.round(value):null;
      };
      const size=text.match(/(\d+(?:[.,]\d+)?)\s*(мм|mm|см|cm|м|метр(?:а|ов)?)?\s*(?:x|х|×|на)\s*(\d+(?:[.,]\d+)?)\s*(мм|mm|см|cm|м|метр(?:а|ов)?)?/i);
      if(size){
        const first=Number(size[1].replace(',','.')),second=Number(size[3].replace(',','.'));
        const commonUnit=size[2]||size[4]||'';
        const unit1=size[2]||commonUnit,unit2=size[4]||commonUnit;
        const width=toMm(first,unit1),height=toMm(second,unit2);
        if(width&&height&&width<=12000&&height<=12000){details.width=String(width);details.height=String(height);}
        else details.openingText=size[1]+' × '+size[3]+(commonUnit?' '+commonUnit:' (уточните единицы)');
      }
      if(!details.width||!details.height){
        const widthMatch=text.match(/ширин[а-я]*\s*(?:проем[а-я]*\s*)?(?:около\s*)?(\d+(?:[.,]\d+)?)\s*(мм|mm|см|cm|м|метр(?:а|ов)?)?/i);
        const heightMatch=text.match(/высот[а-я]*\s*(?:проем[а-я]*\s*)?(?:около\s*)?(\d+(?:[.,]\d+)?)\s*(мм|mm|см|cm|м|метр(?:а|ов)?)?/i);
        const sharedUnit=(widthMatch&&widthMatch[2])||(heightMatch&&heightMatch[2])||'';
        const width=widthMatch&&toMm(Number(widthMatch[1].replace(',','.')),widthMatch[2]||sharedUnit);
        const height=heightMatch&&toMm(Number(heightMatch[1].replace(',','.')),heightMatch[2]||sharedUnit);
        if(width&&height&&width<=12000&&height<=12000){details.width=String(width);details.height=String(height);}
        else if(widthMatch&&heightMatch)details.openingText='ширина '+widthMatch[1]+' '+(widthMatch[2]||sharedUnit||'единицы не указаны')+', высота '+heightMatch[1]+' '+(heightMatch[2]||sharedUnit||'единицы не указаны');
      }
      const flow=text.match(/(\d+(?:[.,]\d+)?)\s*(?:фур[а-я]*|грузовик[а-я]*|грузов[а-я]*|машин[а-я]*|рейс[а-я]*|заезд[а-я]*|открыван[а-я]*|циклов[а-я]*)\s*(?:в|за|\/)?\s*(час|смен[а-я]*|день|сутк[а-я]*)/i)||
        text.match(/(\d+(?:[.,]\d+)?)\s*(?:раз|раза|разов|проездов|открываний)?\s*(?:в|за)\s*(час|смен[а-я]*|день|сутк[а-я]*)/i);
      const reverseFlow=text.match(/(?:за|в течение)\s*(час|смен[а-я]*|день|сутк[а-я]*)\s*(?:проходит|проезжает|заезжает|бывает)?\s*(\d+(?:[.,]\d+)?)\s*(?:фур[а-я]*|грузовик[а-я]*|грузов[а-я]*|машин[а-я]*|рейс[а-я]*|заезд[а-я]*)/i);
      const interval=text.match(/(?:кажд(?:ые|ую)|раз в)\s*(\d+(?:[.,]\d+)?)\s*минут/i);
      if(flow)details.flow=flow[1]+' за '+flow[2];
      else if(reverseFlow)details.flow=reverseFlow[2]+' за '+reverseFlow[1];
      else if(interval){
        const minutes=Number(interval[1].replace(',','.'));
        if(minutes>0&&minutes<=1440)details.flow='примерно '+Math.round(60/minutes)+' проездов в час (каждые '+interval[1]+' мин.)';
      }
      const tempWithUnit=text.match(/([+-]?\d{1,2}(?:[.,]\d+)?)\s*(?:°|градус(?:а|ов)?)/i);
      const tempNearLocation=text.match(/(?:внутри|в помещении|на улице|снаружи)\s*(плюс|минус)?\s*([+-]?\d{1,2}(?:[.,]\d+)?)/i);
      const tempAfterLabel=text.match(/температур[а-я]*\s*(?:около|будет)?\s*(плюс|минус)?\s*([+-]?\d{1,2}(?:[.,]\d+)?)/i);
      const temp=tempWithUnit||tempNearLocation||tempAfterLabel;
      if(temp){
        const hasSignWord=temp===tempNearLocation||temp===tempAfterLabel;
        const rawValue=hasSignWord?temp[2]:temp[1];
        const sign=hasSignWord?temp[1]:'';
        const value=Number(rawValue.replace(',','.'));
        details.temperature=(sign==='минус'?-Math.abs(value):sign==='плюс'?Math.abs(value):value)+' °C';
      }
      return details;
    }
    function acceptScenarioReply(raw){
      if(!pendingScenario)return false;
      const captured=scenarioDetailsFrom(raw);
      if(!Object.keys(captured).length)return false;
      const scenario=pendingScenario;
      unresolvedTurns=0;
      Object.assign(scenario.details,captured);
      const details=scenario.details;
      const summary=[];
      if(details.width&&details.height)summary.push('проём '+details.width+' × '+details.height+' мм');
      else if(details.openingText)summary.push('размеры '+details.openingText);
      if(details.flow)summary.push('поток '+details.flow);
      if(details.temperature)summary.push('температура '+details.temperature);
      say('Принял'+(summary.length?': '+summary.join('; '):' эту информацию')+'.');
      const missing=[];
      if(!details.width||!details.height)missing.push('ширину и высоту проёма с единицами измерения');
      if(scenario.withTraffic&&!details.flow)missing.push('примерное число проездов в час');
      if(scenario.withHeat&&!details.temperature)missing.push('целевую температуру внутри помещения');
      if(missing.length)say('Для более точного подбора ещё нужно: '+missing.join('; ')+'.');
      else{
        say('Эти данные помогут сравнить скорость открывания и тепловой режим. Числовой теплотехнический расчёт зависит от объекта и характеристик всей системы.');
        pendingScenario=null;
      }
      const target=scenario.targetFamily||'fast';
      const overrides={};
      if(details.width&&details.height){overrides.width=details.width;overrides.height=details.height;}
      if(scenario.series)overrides.series=scenario.series;
      addAction('Продолжить подбор с этими параметрами',()=>routeUrl(target,overrides));
      if(target==='fast')addAction('Характеристики TurboFlex на сайте ALUTECH',knowledge.technologies.turboFlex.source,'source');
      else if(target==='sectional')addAction('Сравнение серий ALUTECH',knowledge.technologies.garage.source,'source');
      actions();
      return true;
    }
    function familyMentions(text){
      const terms=[
        ['sectional',/секционн|гаражн/],['industrial',/промышленн/],['panoramic',/панорам/],
        ['sliding',/откатн/],['swing',/распашн/],['rolling',/роллет|рулонн/],
        ['fire',/противопожарн/],['fast',/скоростн|turboflex|turboroll|турбофлекс|турборолл/],
        ['boom',/шлагбаум/],['automatic',/автоматическ.{0,12}блокиратор|автоматическ.{0,12}замок/],
        ['manual',/механическ.{0,12}блокиратор|механическ.{0,12}замок/],['barrier',/парковочн.{0,12}барьер/]
      ];
      return [...new Set(terms.filter(([,pattern])=>pattern.test(text)).map(([key])=>key))];
    }
    function handleQuestion(question){
      const raw=question.trim();
      if(!raw)return;
      userSaid(raw);
      const text=normalizeQuestion(raw);
      actionSpecs.length=0;
      if(text.length<2){
        if(acceptScenarioReply(raw))return;
        unresolvedTurns++;
        say('Напишите вопрос чуть подробнее — например, где будут установлены ворота и что для вас важнее.');
        actions();return;
      }
      if(acceptScenarioReply(raw))return;
      const hits=URBAN_ADVISOR_ENGINE.classify(text);
      const selectedReference=hasPageContext&&/(?:\bэти\b|\bэтот\b|\bэта\b|\bэто\b|\bвыбранн\w*\b|\bтакие\b|\bэту модель\b|\bэтот вариант\b|\bподойд.{0,18}(?:она|он|они|мне|про[её]м))/i.test(text);
      const specificContextTopics=hits.filter(hit=>!['offtopic','incomplete','followup','family','place','recommend','greeting'].includes(hit));
      if(selectedReference&&!specificContextTopics.length){
        say(contextualGreeting());
        actions();return;
      }
      if(hits.includes('offtopic')){
        unresolvedTurns++;
        const redirect=[
          'Я специализируюсь на воротах и парковочном оборудовании URBANLOCK. По другим темам не хочу гадать. Могу помочь с выбором модели, размерами, комплектацией, стоимостью или монтажом.',
          'Этот помощник разбирается в воротах, автоматике и парковочном оборудовании. Если расскажете, где нужен проезд и что для вас важно, продолжим подбор.',
          'Похоже, это вопрос вне моей специализации. Я могу подсказать по воротам, приводам, шлагбаумам, комплектации и расчёту для вашего объекта.'
        ];
        say(unresolvedTurns>=3
          ?'Не хочу угадывать ответ. Я могу передать вопрос менеджеру вместе с подбором после заполнения калькулятора. До этого помогу с воротами, автоматикой, шлагбаумами или монтажом.'
          :redirect[(unresolvedTurns-1)%redirect.length]);
        actions();return;
      }
      const substantive=hits.filter(hit=>!['greeting','followup','incomplete'].includes(hit));
      if(hits.includes('greeting')&&!substantive.length){
        const greetings=[
          'Здравствуйте! Помогу подобрать ворота или парковочное оборудование. Напишите, где будет установлен проём: гараж, участок, ЖК или склад.',
          'Добрый день! Давайте подберём подходящий вариант. Что нужно закрыть или организовать: въезд на участок, гаражный проём, склад или парковку?',
          'Здравствуйте! Можно описать задачу своими словами — например, что за объект, какой транспорт проходит и что важнее: тепло, скорость, место или бюджет.'
        ];
        say(greetings[greetingTurns++%greetings.length]);
        actions();return;
      }
      if(hits.includes('incomplete')&&!substantive.length){
        unresolvedTurns++;
        say('Конечно, помогу. Напишите, пожалуйста, где нужны ворота и что хотите узнать: выбрать модель, проверить размеры, узнать цену или монтаж. Если размеров пока нет, можно начать с назначения объекта.');
        actions();return;
      }
      if(hits.includes('discount')){
        say(answerFor('discount',raw));
        if(hits.includes('manager'))say(answerFor('manager',raw));
        actions();return;
      }
      if(!hits.length){
        unresolvedTurns++;
        say('Я понял часть сообщения, но не хочу угадывать. Подскажите, пожалуйста, что именно нужно узнать: цену, размеры, монтаж, сроки, автоматику или подходящий тип ворот?');
        actions();return;
      }
      unresolvedTurns=0;
      if(hits.includes('manager')){
        say(answerFor('manager',raw));
        actions();return;
      }
      if(hits.includes('payment')){
        say(answerFor('payment',raw));
        actions();return;
      }
      if(hits.includes('order')){
        say(answerFor('order',raw));
        actions();return;
      }
      if(hits.includes('objection')){
        say(answerFor('objection',raw));
        actions();return;
      }
      if(hits.includes('followup')&&substantive.length===0){
        say(priorObjectProfile
          ?'Продолжаем подбор для объекта «'+priorObjectProfile.aliases[0]+'». Уточните, пожалуйста, что изменилось: размеры, место монтажа, частота проездов или приоритет по теплу и скорости?'
          :'Продолжим. Напомните, пожалуйста, какой вариант или объект вы имеете в виду — тогда я свяжу вопрос с предыдущим шагом.');
        actions();return;
      }
      const hasHeat=hits.includes('thermal'),hasFast=hits.includes('speed'),hasTraffic=hits.includes('traffic');
      const hasTruck=/фур|грузов|погруз/.test(text);
      if((hasFast||hasTraffic)&&hasHeat){
        pendingScenario={targetFamily:'fast',withHeat:true,withTraffic:true,details:{}};
        say(speedTrafficAnswer(true,hasTraffic,hasTruck));
        if(family!=='fast')addAction('Открыть подбор скоростных ворот',()=>routeUrl('fast'));
        addAction('Характеристики TurboFlex на сайте ALUTECH',knowledge.technologies.turboFlex.source,'source');
        actions();return;
      }
      if(hasFast||hasTraffic){
        pendingScenario={targetFamily:'fast',withHeat:false,withTraffic:true,details:{}};
        say(speedTrafficAnswer(false,hasTraffic,hasTruck));
        if(family!=='fast')addAction('Открыть подбор скоростных ворот',()=>routeUrl('fast'));
        addAction('Характеристики TurboFlex на сайте ALUTECH',knowledge.technologies.turboFlex.source,'source');
        actions();return;
      }
      if(hasHeat&&hits.includes('industrialContext')){
        pendingScenario={targetFamily:'industrial',withHeat:true,withTraffic:true,details:{}};
        say('Для склада или производства с приоритетом сохранения температуры нельзя выбирать только по скорости. Нужны характеристики полотна и уплотнений для заданной температуры и режима открываний. Если фуры проходят часто, сравним скоростную систему и тепловой барьер как отдельные требования.');
        say('Укажите размеры проёма, температуру внутри и снаружи, а также примерное число проездов в час.');
        if(family!=='industrial')addAction('Открыть промышленный подбор',()=>routeUrl('industrial'));
        actions();return;
      }
      if(hits.includes('environment')){
        say(answerFor('environment',raw));
        if(hits.includes('thermal'))say('Для точного подбора добавьте целевую температуру и частоту открывания.');
        if(!['industrial','fast'].includes(family))addAction('Открыть промышленный подбор',()=>routeUrl('industrial'));
        actions();return;
      }
      if(hasHeat){
        const heatTarget=family==='sectional'||['sliding','swing','rolling','panoramic'].includes(family)?'sectional':family;
        pendingScenario={targetFamily:heatTarget,series:heatTarget==='sectional'?'prestige':'',withHeat:true,withTraffic:true,details:{}};
        say(thermalAnswer());
        say('Чтобы привязать этот совет к объекту, укажите размеры проёма, как часто он открывается и какую температуру нужно поддерживать.');
        if(family==='sectional'&&state.series!=='prestige')addAction('Рассмотреть комплектацию Prestige',()=>routeUrl('sectional',{series:'prestige'}));
        else if(['sliding','swing','rolling','panoramic'].includes(family))addAction('Рассмотреть тёплую серию Prestige',()=>routeUrl('sectional',{series:'prestige'}));
        addAction(family==='fast'?'Характеристики TurboFlex на сайте ALUTECH':'Сравнение серий ALUTECH',family==='fast'?knowledge.technologies.turboFlex.source:knowledge.technologies.garage.source,'source');
        actions();return;
      }
      const detectedObjectProfile=resolveObjectProfile(text);
      if(detectedObjectProfile)priorObjectProfile=detectedObjectProfile;
      const objectProfile=detectedObjectProfile || (hits.includes('recommend')?priorObjectProfile:null);
      const productTopics=hits.filter(topic=>!['family','recommend','place','industrialContext'].includes(topic));
      if(objectProfile&&!productTopics.length){
        say(objectProfile.answer);
        say(objectProfile.question);
        for(const target of [objectProfile.primary,...objectProfile.alternatives].slice(0,3)){
          if(groups[target])addAction('Подобрать: '+groups[target].label,()=>routeUrl(target));
        }
        actions();return;
      }
      const requestedFamilies=familyMentions(text);
      if(requestedFamilies.length>1){
        const first=requestedFamilies[0],second=requestedFamilies[1];
        say(knowledge.familyAdvice[first]+' '+knowledge.familyAdvice[second]+' Сравните доступное место и режим использования — это решает выбор.');
        for(const target of requestedFamilies.slice(0,2))addAction('Подобрать: '+groups[target].label,()=>routeUrl(target));
        actions();return;
      }
      const hasSpecificQuestion=hits.some(topic=>!['family','recommend'].includes(topic));
      if(requestedFamilies.length===1&&!hasSpecificQuestion){
        const target=requestedFamilies[0];
        say(knowledge.familyAdvice[target]||'Этот тип есть в подборе URBANLOCK. Сначала проверим условия проёма и монтажа.');
        if(target!==family)addAction('Открыть подбор: '+groups[target].label,()=>routeUrl(target));
        actions();return;
      }
      if(hits.includes('industrialContext')&&!requestedFamilies.length){
        say('Для склада или производства сначала сравните промышленные ворота по размеру проёма и режиму работы. Если проездов много, проверьте скоростной вариант; если важно сохранять тепло, нужны характеристики полотна и уплотнений. Скажите, сколько проездов в час и какую температуру нужно поддерживать.');
        if(family!=='industrial')addAction('Открыть подбор промышленных ворот',()=>routeUrl('industrial'));
        actions();return;
      }
      const priority=['space','vehicle','measure','price','series','drive','installation','noise','light','safety','environment','appearance','options','availability','warranty','recommend','family'];
      let topics=priority.filter(topic=>hits.includes(topic));
      if(topics.includes('vehicle'))topics=topics.filter(topic=>topic!=='measure');
      topics=topics.slice(0,2);
      if(!topics.length){
        unresolvedTurns++;
        say('Я понял часть вопроса, но не могу уверенно выбрать ответ. Добавьте, пожалуйста, размеры проёма или опишите, какой результат нужен.');
      }else topics.forEach(topic=>say(answerFor(topic,raw)));
      actions();
    }
    composer.addEventListener('submit',event=>{
      event.preventDefault();
      const question=input.value;
      input.value='';
      handleQuestion(question);
      input.focus();
    });
    shell.update=actions;actions();
    if (url.searchParams.get('openAssistant')==='1') window.setTimeout(()=>setOpen(true),0);
  }
  function updateAdvisor(){document.querySelector('.uc-advisor')?.update?.();}
  function go(index) {
    stage=Math.max(0,Math.min(index,resolveMode().length-1));
    const title=resolveMode()[stage];
    if(title==='Монтаж'){side='mount';highlight='mount';}
    else if(title==='Управление'){side='inside';highlight='control';}
    render();
    $('stage').focus({preventScroll:true});
    if (window.matchMedia('(max-width: 740px)').matches) $('stage').scrollIntoView({block:'start'});
  }
  if (group.initial) {
    const tabs=$('modes');
    for (const [isReady,label] of [[false,'По размерам'],[true,'Из каталога']]) {
      const b=make('button',label);
      b.type='button';
      b.dataset.mode=String(isReady);
      b.setAttribute('aria-pressed',String(ready===isReady));
      b.addEventListener('click',()=>{
        ready=isReady;side=ready?'photo':'outside';highlight='';
        [...tabs.children].forEach(n=>n.setAttribute('aria-pressed',String(n===b)));
        go(0);
      });
      tabs.append(b);
    }
  }
  $('enlarge').addEventListener('click',()=>{
    const dialog=$('viewer'),photo=$('photo'),enlarged=$('viewer-photo'),canvas=$('viewer-drawing');
    const photoMode=!photo.hidden;
    enlarged.hidden=!photoMode;canvas.hidden=photoMode;
    if (photoMode) {enlarged.src=photo.src;enlarged.alt=photo.alt;}
    else {draw(canvas);canvas.setAttribute('aria-label',$('caption').textContent);}
    $('viewer-caption').textContent=$('caption').textContent;
    dialog.showModal();
  });
  $('mini').addEventListener('click',()=>{
    if (side==='photo') {side='outside';preview();}
    $('preview').scrollIntoView({block:'start'});
    $('view').querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
  });
  window.matchMedia('(max-width:740px)').addEventListener('change',preview);
  $('back').addEventListener('click',()=>go(stage-1));
  $('next').addEventListener('click',()=>go(stage+1));
  $('share').addEventListener('click',async()=>{
    const link=share();
    try {await navigator.clipboard.writeText(link);$('shared').textContent='Ссылка скопирована.';}
    catch {
      const input=make('input');
      input.value=link;input.readOnly=true;input.setAttribute('aria-label','Ссылка на конфигурацию');
      $('shared').replaceChildren(input);input.select();
    }
  });
  initAdvisor();render();
})();
