const URBAN_CALCULATOR = (() => {
  const size = [2625,2375];
  const colors = {
    RAL9016:['Белый','#eeeee7'], RAL9002:['Светло-серый','#c6c8c4'], RAL7016:['Серый антрацит','#383f43'],
    ADS703:['Антрацит','#55585b'], ADS704:['Графит','#2d3336'], RAL7024:['Графитовый серый','#484b53'],
    RAL8017:['Шоколадный','#4b352b'], RAL8014:['Коричневый','#554639'], RAL1015:['Слоновая кость','#e5d1a8'],
    RAL3004:['Пурпурно-красный','#702033'], RAL5010:['Синий','#235583'], RAL6005:['Зелёный мох','#214937'],
    RAL9006:['Серебристый металлик','#a8b0b3'], RAL9007:['Серо-алюминиевый','#9b9a95'], RAL7004:['Сигнальный серый','#969899'],
    RAL9005:['Чёрный','#232526'], RAL8019:['Серо-коричневый','#444145'], RAL7016M:['Антрацит муар','#404548'],
    RAL7039M:['Кварцевый муар','#70695d'], RAL9005M:['Чёрный муар','#303233'], A00D6:['Серебристый','#bdc0c2'],
    gouk:['Золотой дуб','#b0672d'], douk:['Тёмный дуб','#705039'], gorn_sosna:['Горная сосна','#aa7545'],
    list_med:['Листовая медь','#aa5430'], mramor:['Натуральный мрамор','#a49181'],
    custom_ral:['Цвет по каталогу RAL','#a99f92'], custom_db:['Цвет по каталогу DB','#818981'],
    white:['Белый','#efeee9'],brown:['Коричневый','#554439'],gray:['Серый','#a1a5a9'],beige:['Бежевый','#d2bd9e'],
    anthracite:['Антрацит','#3f4548'],silver:['Серебристый металлик','#b9bdbd'],spruce:['Зелёная ель','#344b3c'],
    oak:['Золотой дуб','#ad7139'],cream:['Кремовый','#e5cfab'],darkbrown:['Тёмно-коричневый','#473126'],
    ivory:['Слоновая кость','#e6dbbe'],ruby:['Красный рубин','#713341'],black:['Чёрный','#25292a'],
    moss:['Зелёный мох','#374a40'],navy:['Тёмно-синий','#203e56'],cherry:['Вишня','#6a382d'],
    nut:['Орех','#765238'],chocolate:['Шоколадно-коричневый','#4b372f']
  };
  const gatePanels = {s:'S-гофр под дерево',l:'L-гофр под дерево',m:'M-гофр под дерево',micro:'Микроволна',fill:'Филёнка',
    s_smooth:'S-гофр гладкий',l_smooth:'L-гофр гладкий',m_smooth:'M-гофр гладкий',
    s_alu:'Панорамные секции и нижняя панель S-гофр',micro_alu:'Панорамные секции и нижняя панель «Микроволна»',
    no_panel:'Полностью панорамное полотно'};
  const series = {trend:'Trend',prestige:'Prestige',proTrend:'ProTrend',proPlus:'ProPlus',
    aluTrend:'AluTrend',aluPro:'AluPro',aluTherm:'AluTherm',proFire:'ProFire',proFireMax:'ProFire Max',turboFlex:'TurboFlex',turboRoll:'TurboRoll',
    'PD/77':'Trend · PD/77','AR/555N':'Prestige · AR/555N'};
  const gateOptions = {
    painting_frame:'Покраска рамы ворот',wicket:'Калитка',painting_profiles:'Покраска обрамления калитки',
    emergency:'Экстренное открывание',lock:'Ригельный замок',system_lock:'Защита от взлома',
    lifting:'Блок ручного подъёма',reduce:'Цепной редуктор',unlock:'Разблокировка электропривода',
    panoramic_window:'Панорамное остекление',window:'Окна',grates:'Вентиляционные решётки',
    decorative:'Декоративные вставки',handle:'Двусторонняя ручка',hangers:'Телескопические подвесы',
    wet_rooms:'Комплект для влажных помещений',scratch_resistant:'Стойкое к царапинам покрытие',tintedGlazing:'Тонированное остекление',
    glazing_1:'Одинарное остекление',glazing_3:'Тройное остекление',circuit:'Дополнительный контур герметизации'
  };
  const defaultGate = {series:'trend',panel:'s',color:'RAL9016',inside:'RAL9002',mount:'stnd_stnd',control:'manual',cycles:'25000'};
  const options = (...keys) => keys;
  const groups = {
    sectional:{label:'Гаражные ворота',type:'Секционные',kind:'gateGarage',shape:'sectional',size,
      initial:defaultGate, panels:['s','l','m','micro','fill','s_smooth','l_smooth','m_smooth'],series:['trend','prestige'],
      options:Object.keys(gateOptions).slice(0,15)},
    industrial:{label:'Промышленные ворота',type:'Промышленные',kind:'gateIndustrial',shape:'sectional',size:[4875,4375],
      initial:{...defaultGate,series:'proTrend',mount:'stnd_p'},panels:['s','micro'],series:['proTrend','proPlus'],
      options:options('wicket','painting_profiles','emergency','lock','reduce','window','grates','wet_rooms')},
    panoramic:{label:'Панорамные ворота',type:'Панорамные',kind:'gatePanoramic',shape:'panoramic',size:[4500,3875],
      initial:{...defaultGate,series:'aluTrend',panel:'s_alu',mount:'stnd_p'},panels:['s_alu','micro_alu','no_panel'],series:['aluTrend','aluPro','aluTherm'],
      options:options('wicket','painting_profiles','wet_rooms','scratch_resistant','tintedGlazing','glazing_1','glazing_3','circuit')},
    sliding:{label:'Откатные ворота',type:'Откатные',shape:'sliding',size:[4000,2000],
      initial:{frame:'auto',infill:'panel',direction:'horizontal',color:'RAL7016',control:'manual'}, options:options('wicket','support_frame','holding_post','split','chambers')},
    swing:{label:'Распашные ворота',type:'Распашные',shape:'swing',size:[4000,2000],
      initial:{frame:'auto',infill:'panel',direction:'vertical',color:'RAL8017',control:'manual'},options:options('wicket')},
    rolling:{label:'Роллетные ворота',type:'Роллетные',shape:'rolling',size:[2700,2400],
      initial:{series:'AR/555N',mount:'out',box:'45',color:'white',boxColor:'white',control:'automatic',remote:'AT-1(S)'}},
    fire:{label:'Противопожарные ворота',type:'Противопожарные',shape:'sectional',size:[3000,2500],initial:{series:'proFire',color:'RAL9016',control:'auto'}},
    fast:{label:'Скоростные ворота',type:'Скоростные',shape:'rolling',size:[3000,2500],initial:{series:'turboFlex',color:'RAL9016',control:'auto'}},
    boom:{label:'Шлагбаумы',categories:['booms']},automatic:{label:'Автоматические блокираторы',ids:['pl101-1','pl101-11-auto']},
    manual:{label:'Механические блокираторы',ids:['pl105-10','pl105-11','pl105-13','pl105-16']},
    barrier:{label:'Парковочные барьеры',ids:['barrier-e','barrier-f']},accessories:{label:'Автоматика и аксессуары',categories:['boom-parts','gate-parts','shared-parts']}
  };
  const known = {
    'pl101-1':['PL 101.JPG','PL101-1'],'pl101-11-auto':['pl101-11real.JPG','PL101-11 Auto'],
    'pl105-10':['pl105-10full.JPG','PL105-10'],'pl105-11':['pl105-11full.JPG','PL105-11'],
    'pl105-13':['pl105-13full.JPG','PL105-13'],'pl105-16':['pl105-16full.JPG','PL105-16'],
    'barrier-e':['barier-e.JPG','Барьер E'],'barrier-f':['','Барьер F']
  };
  return {groups,colors,gatePanels,series,gateOptions,known};
})();
