/* Shared fallback translations for text added outside the keyed site dictionary. */
(() => {
  const EXTRA = {
    'pick.industry':'Өнеркәсіптік қақпалар','pick.industry.desc':'Қоймаларға, өндіріс орындарына және қызмет көрсету нысандарына арналған.',
    'Мы продаём не просто оборудование — мы решаем задачу под ключ. Бесплатная консультация, выезд на объект, монтаж в течение 24 часов по Алматы и поддержка после установки.': ['Біз жай ғана жабдық сатпаймыз — мәселені толық шешеміз. Тегін кеңес береміз, нысанға барамыз, Алматыда 24 сағат ішінде орнатамыз және кейін де қолдау көрсетеміз.', 'We do more than sell equipment: we deliver a complete solution. Free consultation, site visit, installation in Almaty within 24 hours and support afterwards.'],
    'Работает от батареек — без проводки и подключения к электросети. Дистанционное управление пультом, нагрузка до 2000 кг. Подходит для жилых и коммерческих парковок.': ['Батареямен жұмыс істейді — сым тарту немесе электр желісіне қосу қажет емес. Пультпен басқарылады, 2000 кг-ға дейінгі жүктемеге шыдайды. Тұрғын және коммерциялық тұрақтарға жарамды.', 'Battery-powered, with no wiring or mains connection required. Remote control and load capacity up to 2,000 kg. Suitable for residential and commercial parking.'],
    'Усовершенствованная модификация автоматического парковочного блокиратора. Электромеханический привод, дистанционное управление, усиленная конструкция.': ['Автоматты тұрақ бөгегішінің жетілдірілген үлгісі. Электромеханикалық жетегі, қашықтан басқаруы және күшейтілген құрылымы бар.', 'An upgraded automatic parking lock with an electromechanical drive, remote control and reinforced construction.'],
    'Широкий П-образный ручной парковочный шлагбаум. Утолщённая сталь, антивандальный замок. Для коммерческих объектов с активным трафиком.': ['Кең П-тәрізді, қолмен басқарылатын тұрақ шлагбаумы. Қалың болаттан жасалған, құлыпы бұзақылықтан қорғалған. Қозғалысы қарқынды коммерциялық нысандарға арналған.', 'A wide U-shaped manual parking barrier made of thickened steel, with a vandal-resistant lock. Designed for busy commercial sites.'],
    'П-образный ручной парковочный шлагбаум. Прочная стальная конструкция, складная механика, замковый механизм для защиты от посторонних.': ['П-тәрізді, қолмен басқарылатын тұрақ шлагбаумы. Берік болат құрылымы, жиналмалы механизмі және бөгде адамдардан қорғайтын құлпы бар.', 'A U-shaped manual parking barrier with a durable steel frame, folding mechanism and lock to deter unauthorised use.'],
    'Расскажите задачу — куда нужно поставить, сколько мест, какой бюджет. Подберём подходящие модели и подготовим расчёт под ваш объект.': ['Қажеттілігіңізді айтыңыз: жабдық қайда орнатылады, неше орын керек және бюджетіңіз қандай? Сәйкес үлгілерді таңдап, нысаныңызға арналған есеп дайындаймыз.', 'Tell us what you need, where the equipment will go, how many spaces you have and your budget. We’ll recommend suitable models and prepare an estimate.'],
    'Парковочный барьер с винтовым креплением. Габариты 1500 × 250 мм. Для разделения парковочных рядов и защиты пешеходных зон.': ['Бұрандамен бекітілетін тұрақ тосқауылы. Өлшемі — 1500 × 250 мм. Тұрақ қатарларын бөлуге және жаяу жүргіншілер аймағын қорғауға арналған.', 'A screw-mounted parking barrier, 1,500 × 250 mm, for separating parking rows and protecting pedestrian areas.'],
    'Треугольный складной ручной парковочный шлагбаум. Самое доступное решение для базовой защиты парковочного места.': ['Үшбұрышты, жиналмалы тұрақ шлагбаумы. Тұрақ орнын қорғаудың қарапайым әрі қолжетімді шешімі.', 'A triangular folding manual parking barrier and an affordable way to secure a parking space.'],
    'Парковочный барьер-ограничитель с винтовым креплением. Жёлто-чёрная сигнальная окраска для лучшей видимости.': ['Бұрандамен бекітілетін тұрақ шектеуіші. Көзге анық көрінуі үшін сары-қара түске боялған.', 'A screw-mounted parking barrier with high-visibility yellow and black paint.'],
    'Доставка по Казахстану · 12 месяцев гарантии на автоматические блокираторы': ['Қазақстан бойынша жеткізу · Автоматты бөгегіштерге 12 ай кепілдік', 'Delivery across Kazakhstan · 12-month warranty on automatic parking locks'],
    'Организация въезда и парковки для арендаторов, сотрудников и посетителей.': ['Жалға алушыларға, қызметкерлер мен келушілерге арналған кіру және тұрақ тәртібін ұйымдастыру.', 'Organised access and parking for tenants, employees and visitors.'],
    'Ворота для гаража и двора, блокираторы для личного парковочного места.': ['Гараж бен аулаға арналған қақпалар, жеке тұрақ орнына арналған бөгегіштер.', 'Gates for garages and courtyards, and locks for private parking spaces.'],
    'Ворота для рабочих проездов и оборудование для клиентской парковки.': ['Қызметтік өткелдерге арналған қақпалар және клиенттер тұрағына арналған жабдық.', 'Gates for service entrances and equipment for customer parking.'],
    'Въезд на закрытую территорию и закреплённые места для жильцов.': ['Жабық аумаққа кіру және тұрғындарға бекітілген тұрақ орындары.', 'Controlled entry and assigned parking spaces for residents.'],
    'Установка блокираторов и монтаж парковки в Алматы — Urban Lock': ['Алматыда тұрақ бөгегіштерін орнату және тұрақ аймағын жабдықтау — Urban Lock', 'Parking lock installation and parking-area setup in Almaty — Urban Lock'],
    'Откроется WhatsApp с готовым сообщением — нажмите «Отправить»': ['WhatsApp дайын хабарламамен ашылады — «Жіберу» түймесін басыңыз.', 'WhatsApp will open with a ready-to-send message. Tap “Send”.'],
    'Парковочные замки, шлагбаумы и барьеры — автоматические и ручные, для частных и коммерческих объектов. Выберите подходящий вариант или закажите консультацию по подбору.': ['Тұрақ құлыптары, шлагбаумдар мен тосқауылдар: жеке және коммерциялық нысандарға арналған автоматты және қолмен басқарылатын үлгілер. Қолайлы нұсқаны таңдаңыз немесе жабдықты таңдау бойынша кеңес алыңыз.', 'Automatic and manual parking locks, boom barriers and bollards for private and commercial properties. Choose a suitable option or ask us for help selecting equipment.'],
    'Стоимость монтажа рассчитывается отдельно по объекту. Цена за партию свыше 100 единиц — индивидуально, в рамках проектного коммерческого предложения. НДС включён.': ['Орнату құны нысанның ерекшеліктеріне қарай бөлек есептеледі. 100 данадан асатын тапсырыстың бағасы жобаға арналған коммерциялық ұсыныста жеке көрсетіледі. ҚҚС бағаға қосылған.', 'Installation is priced separately for each site. Pricing for orders over 100 units is quoted individually as part of a project proposal. VAT is included.'],
    'Подберём место установки, проверим основание, закрепим блокиратор и настроим пульты. Проверим подъём и опускание, покажем, как пользоваться оборудованием.': ['Орнату орнын таңдап, негізін тексереміз, бөгегішті бекітіп, пульттерді баптаймыз. Жабдықтың көтерілуі мен түсуін тексеріп, оны қалай пайдалану керегін көрсетеміз.', 'We’ll choose the installation point, inspect the surface, secure the parking lock and configure the remotes. Then we’ll test its movement and show you how to use it.'],
    'Организуем комплексное оснащение: блокираторы, барьеры E и F, шлагбаумы и разметка. Учтём рельеф, покрытие, объём работ и очередность монтажа.': ['Нысанды толық жабдықтаймыз: бөгегіштер, E және F тосқауылдары, шлагбаумдар мен тұрақ белгілері. Жер бедерін, жабындыны, жұмыс көлемі мен орнату ретін ескереміз.', 'We can supply a complete setup: parking locks, E and F bollards, boom barriers and markings. We’ll account for the terrain, surface, scope and installation sequence.'],
    'Оценим ширину въезда и интенсивность движения. Подберём оборудование, согласуем питание, установку и способ управления доступом.': ['Кіреберістің енін және қозғалыс қарқынын бағалаймыз. Жабдықты таңдап, қуат көзін, орнату тәсілін және кіруді басқару жолын келісеміз.', 'We’ll assess the entrance width and traffic volume, then recommend equipment and agree on power, installation and access control.'],
    'Определим состав работ: монтаж блокираторов, оснащение въезда, барьеры и разметка. Учтём действующий режим работы бизнес-центра.': ['Жұмыс құрамын анықтаймыз: тұрақ бөгегіштерін орнату, кіреберісті жабдықтау, тосқауылдар мен жол белгілерін салу. Бизнес-орталықтың жұмыс тәртібін ескереміз.', 'We’ll define the scope, from parking locks and entrance equipment to bollards and markings, while working around the business centre’s operating hours.'],
    'Установим замок на личное или выделенное место. Согласуем положение с учётом габаритов автомобиля, проходов и удобства подъезда.': ['Құлыпты жеке немесе бекітілген тұрақ орнына орнатамыз. Орнын көліктің өлшеміне, өту жолдарына және кіріп-шығу ыңғайына қарай келісеміз.', 'We’ll install a lock in your personal or assigned parking space and agree on its position based on vehicle size, walkways and access.'],
    'Оставьте заявку — наш инженер свяжется с вами в течение 2 часов для обсуждения задачи и составления коммерческого предложения.': ['Өтінім қалдырыңыз — инженеріміз мәселені талқылау және коммерциялық ұсыныс дайындау үшін 2 сағат ішінде хабарласады.', 'Submit a request and our engineer will contact you within two hours to discuss the project and prepare a proposal.'],
    'Осмотрим территорию, выполним замеры и обсудим ограничения. Подготовим рекомендации по оборудованию и расчёт стоимости работ.': ['Аумақты қарап, өлшемдерін аламыз және шектеулерді талқылаймыз. Жабдық бойынша ұсыныстар мен жұмыс құнын есептеп береміз.', 'We’ll inspect the site, take measurements and review any constraints, then recommend equipment and estimate the work.'],
    'Смонтируем складные блокираторы, проверим фиксацию и работу ключевого механизма. Подберём крепёж под бетон или асфальт.': ['Жиналмалы бөгегіштерді орнатып, бекітпесі мен құлып механизмін тексереміз. Бетонға немесе асфальтқа сай бекіткіш таңдаймыз.', 'We’ll install the folding locks, check their anchors and locking mechanism, and choose fixings for concrete or asphalt.'],
    'Учтём условия подземного паркинга, наземной площадки или уличной парковки: покрытие, влажность и возможность крепления.': ['Жерасты тұрағының, ашық алаңның немесе көше тұрағының жағдайын ескереміз: жабындысын, ылғалдылығын және бекіту мүмкіндігін.', 'We’ll account for the conditions in an underground garage, open lot or street parking area, including the surface, moisture and mounting options.'],
    'Подберём удобный способ управления личным местом: пульт автоматического блокиратора или механический замок с ключом.': ['Жеке тұрақ орнын басқарудың ыңғайлы жолын ұсынамыз: автоматты бөгегіштің пульті немесе кілтпен ашылатын механикалық құлып.', 'Choose a convenient way to secure your space: a remote-controlled automatic lock or a manual lock with a key.'],
    'Предложим автоматические или механические блокираторы, шлагбаумы и барьеры в зависимости от сценариев использования.': ['Пайдалану мақсатына қарай автоматты немесе механикалық бөгегіштерді, шлагбаумдар мен тосқауылдарды ұсынамыз.', 'We’ll recommend automatic or manual parking locks, boom barriers and bollards to suit how the site will be used.'],
    'Разграничим клиентские места, зоны персонала и участки разгрузки. Согласуем схему с учётом движения посетителей.': ['Клиенттерге, қызметкерлерге және жүк түсіруге арналған аймақтарды бөлеміз. Келушілер қозғалысын ескеріп, сызбасын келісеміз.', 'We’ll separate customer parking, staff areas and loading zones, and plan the layout around visitor traffic.'],
    'Автоматическая модель управляется с пульта. Механическая поднимается и опускается вручную, фиксируется ключом.': ['Автоматты үлгі пультпен басқарылады. Механикалық үлгіні қолмен көтеріп-түсіріп, кілтпен бекітеді.', 'The automatic model is operated by remote. The manual model is raised and lowered by hand and secured with a key.'],
    'Учтём низкий клиренс автомобиля, уклон, расположение соседних мест и другие особенности. Укажите их в заявке.': ['Көліктің клиренсін, еңісті, көрші тұрақ орындарының орналасуын және басқа да ерекшеліктерді ескереміз. Оларды өтінімде көрсетіңіз.', 'We’ll account for low vehicle clearance, slopes, neighbouring spaces and other site details. Please include them in your request.'],
    'Оценим уклоны, перепады высот, состояние асфальта или бетона. Способ крепления определим после обследования.': ['Еңістерді, биіктік айырмасын және асфальт не бетонның күйін бағалаймыз. Бекіту тәсілін нысанды тексергеннен кейін анықтаймыз.', 'We’ll assess slopes, level changes and the condition of the asphalt or concrete, then choose the mounting method after inspection.'],
    'При необходимости технического обслуживания по желанию клиента стоимость выезда мастера и выполнения работ —': ['Клиенттің өтініші бойынша техникалық қызмет көрсету қажет болса, маманның келуі мен жұмыстың құны —', 'If you request maintenance, the technician’s call-out and labour cost is'],
    'Оптимальное соотношение цены и качества, энергоэффективность, элементы безопасности в стандартном комплекте.': ['Баға мен сапаның тиімді үйлесімі, энергияны үнемдеу және стандартты жинақтағы қауіпсіздік элементтері.', 'A strong balance of price and quality, energy efficiency and standard safety features.'],
    'Согласуем количество оборудования, разметку и очередность монтажа. Рассчитаем стоимость по вашему объекту.': ['Жабдық санын, жол белгілерін және орнату кезегін келісеміз. Нысаныңызға арналған құнын есептейміз.', 'We’ll agree on equipment quantities, markings and installation order, then prepare a project estimate.'],
    'Согласуем схему размещения, порядок доступа и объём работ. При необходимости выедем на объект для замеров.': ['Орналастыру сызбасын, кіру тәртібі мен жұмыс көлемін келісеміз. Қажет болса, өлшем алу үшін нысанға барамыз.', 'We’ll agree on the layout, access rules and scope of work. If needed, we’ll visit the site to take measurements.'],
    'Актуальные розничные цены на всё оборудование. Для оптовых заказов от 10 единиц действуют скидки до 25%.': ['Барлық жабдықтың қолданыстағы бөлшек бағалары. 10 данадан басталатын көтерме тапсырыстарға 25%-ға дейін жеңілдік бар.', 'Current retail prices for all equipment. Bulk orders of 10 units or more qualify for discounts of up to 25%.'],
    'Начальные цены приведены по данным производителя. Стоимость выбранной комплектации уточните в URBANLOCK.': ['Бастапқы бағалар өндіруші деректері бойынша берілген. Таңдалған жинақтың нақты құнын URBANLOCK маманынан анықтаңыз.', 'Starting prices are based on manufacturer data. Contact URBANLOCK to confirm the price of your chosen configuration.'],
    'Согласуем схему движения и размеры мест. Нанесём линии, номера и обозначения на подготовленное покрытие.': ['Қозғалыс сызбасы мен тұрақ орындарының өлшемдерін келісеміз. Дайын жабынға сызықтарды, нөмірлер мен белгілерді саламыз.', 'We’ll agree on the traffic plan and space dimensions, then mark lines, numbers and symbols on the prepared surface.'],
    'Повышенная энергоэффективность, уникальные конструкторские решения, неограниченные варианты оформления.': ['Энергияны үнемдейтін жетілдірілген жүйелер, арнайы инженерлік шешімдер және әрлеудің кең таңдауы.', 'High energy efficiency, distinctive engineering solutions and a wide range of finish options.'],
    'Осмотрим основание и въездную зону. После согласования объёма подготовим расчёт оборудования и монтажа.': ['Негізі мен кіреберіс аймағын тексереміз. Жұмыс көлемін келіскен соң жабдық пен орнату құнын есептейміз.', 'We’ll inspect the surface and entrance area, then estimate equipment and installation once the scope is agreed.'],
    'Сравните ворота бюджетной серии Trend и премиальной серии Prestige, чтобы выбрать подходящее решение.': ['Өзіңізге лайық шешімді таңдау үшін қолжетімді Trend сериясы мен жоғары санаттағы Prestige сериясының қақпаларын салыстырыңыз.', 'Compare the value-focused Trend range with the premium Prestige range to find the right option.'],
    'Бесплатно по Алматы и области. Замер, консультация и монтаж — в течение 24 часов после согласования.': ['Алматы мен облыста тегін. Өлшеу, кеңес беру және орнату келісілгеннен кейін 24 сағат ішінде орындалады.', 'Free service in Almaty and the surrounding region. Measurements, consultation and installation are available within 24 hours of confirmation.'],
    'Объясним отличия моделей, согласуем монтаж и покажем, как пользоваться установленным оборудованием.': ['Модельдердің айырмашылығын түсіндіріп, орнатуды келісеміз және жабдықты пайдалану жолын көрсетеміз.', 'We’ll explain the model differences, agree on installation and show you how to use the equipment.'],
    'Уточним расположение, размеры места и состояние основания. Поможем выбрать удобную точку установки.': ['Орналасуын, тұрақ орнының өлшемін және негіздің күйін анықтаймыз. Орнатуға қолайлы орынды таңдауға көмектесеміз.', 'We’ll confirm the location, space dimensions and surface condition, and help choose a suitable installation point.'],
    'Рассчитаем оснащение одного места, группы мест или всей территории. Обсудим поэтапную установку.': ['Бір тұрақ орнын, бірнеше орынды немесе бүкіл аумақты жабдықтау құнын есептейміз. Орнатуды кезең-кезеңімен орындауды талқылаймыз.', 'We’ll estimate equipment for one space, a group of spaces or the entire site, and can plan installation in stages.'],
    'Стоимость оборудования и работ рассчитаем после уточнения задачи. Заявка ни к чему не обязывает.': ['Жабдық пен жұмыстың құнын қажеттіліктеріңізді нақтылағаннан кейін есептейміз. Өтінім беру міндеттеме жүктемейді.', 'We’ll estimate equipment and labour after discussing your needs. Submitting a request does not commit you to a purchase.'],
    'Учтём места сотрудников, арендаторов и посетителей. Согласуем резервирование и гостевой доступ.': ['Қызметкерлерге, жалға алушыларға және келушілерге арналған орындарды ескереміз. Брондау мен қонақтардың кіру тәртібін келісеміз.', 'We’ll plan for staff, tenants and visitors, including reserved spaces and guest access.'],
    'Ручное управление без электроники — классический вариант. Простой, надёжный, без обслуживания.': ['Электроникасыз қолмен басқару — қарапайым әрі сенімді классикалық шешім. Арнайы қызмет көрсетуді қажет етпейді.', 'A classic manual option with no electronics: simple, reliable and maintenance-free.'],
    'Для въездов со средней и небольшой нагрузкой. Память до 500 пультов, ресурс до 2,5 млн циклов.': ['Қозғалыс қарқыны орташа және төмен кіреберістерге арналған. 500 пультке дейін жад және 2,5 млн циклге дейінгі ресурс.', 'For entrances with light to moderate traffic. Stores up to 500 remotes and is rated for up to 2.5 million cycles.'],
    'Автоматические модели для въезда на парковку, во двор или на территорию предприятия.': ['Тұраққа, аулаға немесе кәсіпорын аумағына кіретін жерлерге арналған автоматты үлгілер.', 'Automatic models for entrances to parking areas, courtyards and business premises.'],
    'Заявка направляется в WhatsApp Urban Lock. После открытия чата нажмите «Отправить».': ['Өтінім WhatsApp арқылы Urban Lock компаниясына жіберіледі. Чат ашылғанда «Жіберу» түймесін басыңыз.', 'Your request will open in WhatsApp addressed to Urban Lock. Tap “Send” in the chat to submit it.'],
    'Подберём блокираторы и ограничители для закреплённых мест, гостевых зон и въезда.': ['Бекітілген тұрақ орындарына, қонақ аймақтарына және кіреберіске арналған бөгегіштер мен шектеуіштерді таңдаймыз.', 'We’ll recommend parking locks and barriers for assigned spaces, visitor areas and entrances.'],
    'Стрела от 4 до 6 м. До 200 циклов в час. Рабочий диапазон напряжения 180–270 В.': ['Жебе ұзындығы — 4–6 м. Сағатына 200 циклге дейін. Жұмыс кернеуі — 180–270 В.', 'Arm length: 4–6 m. Up to 200 cycles per hour. Operating voltage: 180–270 V.'],
    'До 250 циклов в час. Класс защиты IP54. Для въездов с интенсивным движением.': ['Сағатына 250 циклге дейін. Қорғаныс деңгейі — IP54. Қозғалысы қарқынды кіреберістерге арналған.', 'Up to 250 cycles per hour. IP54 protection. Designed for busy entrances.'],
    'Подготовим текст заявки для WhatsApp. Отправку сообщения подтверждаете вы.': ['WhatsApp-қа жіберілетін өтінім мәтінін дайындаймыз. Хабарламаны жіберуді өзіңіз растайсыз.', 'We’ll prepare your request in WhatsApp. You review and send the message yourself.'],
    'Откроется WhatsApp с готовым сообщением — вам останется нажать «Отправить»': ['WhatsApp дайын хабарламамен ашылады — тек «Жіберу» түймесін басыңыз.', 'WhatsApp will open with a message ready to send. Just tap “Send”.'],
    'Четыре канала, динамический код, рабочая частота 433,92 МГц. Корпус IP40.': ['Төрт арна, динамикалық код, 433,92 МГц жұмыс жиілігі. Корпус қорғанысы — IP40.', 'Four channels, rolling code, 433.92 MHz operating frequency and an IP40-rated enclosure.'],
    'Управление четырьмя устройствами. Частота 433,92 МГц, динамический код.': ['Төрт құрылғыны басқару. Жиілігі — 433,92 МГц, динамикалық код.', 'Controls up to four devices. 433.92 MHz frequency with rolling-code security.'],
    'Фотоэлементы со светодиодной индикацией. Рабочая дальность — от 12 м.': ['Жарықдиодты индикаторы бар фотоэлементтер. Жұмыс қашықтығы — 12 м-ден бастап.', 'Photocells with LED indicators and an operating range of 12 m or more.'],
    'Фотоэлементы с беспроводным передатчиком для обнаружения препятствий.': ['Кедергілерді анықтауға арналған сымсыз таратқышы бар фотоэлементтер.', 'Photocells with a wireless transmitter for detecting obstacles.'],
    'Соберите комплектацию и передайте её менеджеру для расчёта стоимости.': ['Қажетті жинақты таңдаңыз да, құнын есептеу үшін менеджерге жіберіңіз.', 'Choose your configuration and send it to our manager for a price estimate.'],
    'Не требуют обслуживания — нет батареек и электроники. Срок службы': ['Батареясы мен электроникасы жоқ, арнайы қызмет көрсетуді қажет етпейді. Қызмет ету мерзімі', 'No batteries or electronics, so no regular maintenance is needed. Service life:'],
    'Один канал управления и память на 500 пультов. Питание 12–24 В.': ['Бір басқару арнасы, 500 пультке дейін жад. Қуат көзі — 12–24 В.', 'One control channel and memory for up to 500 remotes. Power supply: 12–24 V.'],
    'На все автоматические парковочные блокираторы предоставляется': ['Барлық автоматты тұрақ бөгегіштеріне беріледі', 'All automatic parking locks come with'],
    'Заполните форму — отправим заявку в WhatsApp нашему менеджеру': ['Пішінді толтырыңыз — өтінімді WhatsApp арқылы менеджерімізге жібереміз.', 'Fill out the form and we’ll send your request to our manager on WhatsApp.'],
    'Односекционный светофор для управления движением на объекте.': ['Нысандағы қозғалысты басқаруға арналған бір секциялы бағдаршам.', 'Single-section traffic light for managing vehicle movement on site.'],
    'Уличная сигнальная лампа с постоянным или мигающим светом.': ['Тұрақты немесе жыпылықтайтын жарығы бар сыртқы сигнал шамы.', 'Outdoor signal light with steady or flashing illumination.'],
    'Питание 230 В. Поддерживает постоянное свечение и мигание.': ['Қуат көзі — 230 В. Тұрақты және жыпылықтайтын режимдері бар.', '230 V power supply. Supports steady and flashing modes.'],
    'Двухсекционный светофор для регулирования въезда и выезда.': ['Кіру мен шығуды реттеуге арналған екі секциялы бағдаршам.', 'Two-section traffic light for regulating entry and exit.'],
    'Для проездов на складах, СТО и производственных объектах.': ['Қоймалардағы, автосервистердегі және өндірістік нысандардағы өткелдерге арналған.', 'For access lanes at warehouses, auto repair shops and industrial sites.'],
    'Двухканальная клавиатура для управления воротами по коду.': ['Қақпаларды кодпен басқаруға арналған екі арналы пернетақта.', 'Two-channel keypad for operating gates with an access code.'],
    'Релейный выход NC/NO и светодиодная индикация состояния.': ['NC/NO релелік шығысы және күйді көрсететін жарықдиодты индикаторы бар.', 'NC/NO relay output with LED status indication.'],
    'Модуль Wi-Fi для подключения совместимых приводов Roteo.': ['Үйлесімді Roteo жетектерін қосуға арналған Wi-Fi модулі.', 'Wi-Fi module for connecting compatible Roteo drives.'],
    'Металлическая зубчатая рейка для привода откатных ворот.': ['Жылжымалы қақпаның жетегіне арналған металл тісті рейка.', 'Metal gear rack for sliding gate operators.'],
    'Пластиковая зубчатая рейка для привода откатных ворот.': ['Жылжымалы қақпаның жетегіне арналған пластик тісті рейка.', 'Plastic gear rack for sliding gate operators.'],
    'Подбор оборудования · Расчёт сметы · Комплексный монтаж': ['Жабдық таңдау · Сметаны есептеу · Толық орнату', 'Equipment selection · Cost estimate · Complete installation'],
    'Крепление к основанию · Настройка · Проверка работы': ['Негізге бекіту · Баптау · Жұмысын тексеру', 'Mounting · Configuration · Operational check'],
    'Схема парковки · Подготовка поверхности · Нумерация': ['Тұрақ сызбасы · Бетті дайындау · Нөмірлеу', 'Parking layout · Surface preparation · Numbering'],
    'Складные модели · Анкерный монтаж · Проверка замка': ['Жиналмалы үлгілер · Анкермен бекіту · Құлыпты тексеру', 'Folding models · Anchor mounting · Lock check'],
    'Оценка основания · Замеры · Индивидуальный расчёт': ['Негізді бағалау · Өлшеу · Жеке есеп', 'Surface assessment · Measurements · Custom estimate'],
    'Обследование въезда · Монтаж · Настройка доступа': ['Кіреберісті тексеру · Орнату · Кіруді баптау', 'Entrance assessment · Installation · Access setup'],
    'Выбор места · Крепёж · Инструктаж': ['Орын таңдау · Бекіткіштер · Пайдалану нұсқаулығы', 'Site selection · Fixings · User guidance'],
    'Напишите прямо сейчас — отвечаем за 10 минут': ['Қазір жазыңыз — 10 минут ішінде жауап береміз.', 'Message us now — we reply within 10 minutes.'],
    'Позвоните — ответим в течение 15 минут': ['Қоңырау шалыңыз — 15 минут ішінде жауап береміз.', 'Call us and we’ll respond within 15 minutes.'],
    'Отвечаем быстро. Консультируем бесплатно.': ['Жылдам жауап береміз. Кеңес беру тегін.', 'Fast replies. Free consultation.'],
    'Выберите тип ворот или оборудования': ['Қақпа немесе жабдық түрін таңдаңыз', 'Choose a gate or equipment type'],
    'Настроить ворота и проверить цену': ['Қақпаны баптап, бағасын есептеу', 'Configure your gate and check the price'],
    'Узнать цену секционных ворот': ['Секциялық қақпалардың бағасын білу', 'Get a price for sectional doors'],
    'Из чего складывается цена': ['Баға неден құралады', 'How the price is calculated'],
    'Что учесть при подборе': ['Таңдау кезінде нені ескеру керек', 'What to consider when choosing'],
    'Выберите тип объекта': ['Нысан түрін таңдаңыз', 'Choose a property type'],
    'Выберите тип объекта...': ['Нысан түрін таңдаңыз...', 'Choose a property type...'],
    'Нужен выезд на объект?': ['Нысанға маманның барғаны қажет пе?', 'Do you need a site visit?'],
    'Город и расположение объекта': ['Қала және нысанның орналасқан жері', 'City and site location'],
    'Количество парковочных мест': ['Тұрақ орындарының саны', 'Number of parking spaces'],
    'Особенности и объём работ': ['Ерекшеліктері мен жұмыс көлемі', 'Site details and scope of work'],
    'Необходимое оборудование': ['Қажетті жабдық', 'Required equipment'],
    'Адрес доставки / монтажа': ['Жеткізу / орнату мекенжайы', 'Delivery / installation address'],
    'Подготовить заявку на выезд': ['Нысанға баруға өтінім дайындау', 'Request a site visit'],
    'Заказать выезд на объект': ['Нысанға маман шақыру', 'Book a site visit'],
    'Запросить расчёт проекта': ['Жоба құнын есептеуді сұрау', 'Request a project estimate'],
    'Выезд и расчёт стоимости': ['Нысанға бару және құнын есептеу', 'Site visit and cost estimate'],
    'Подобрать комплектацию': ['Жинақты таңдау', 'Choose a configuration'],
    'Подобрать по размерам': ['Өлшемдері бойынша таңдау', 'Choose by dimensions'],
    'Подобрать исполнение': ['Орындау түрін таңдау', 'Choose a configuration'],
    'Подходящее оборудование': ['Қолайлы жабдық', 'Suitable equipment'],
    'Консультация по подбору': ['Жабдық таңдау бойынша кеңес', 'Equipment selection advice'],
    'Консультация и установка': ['Кеңес беру және орнату', 'Consultation and installation'],
    'Монтаж парковочного замка': ['Тұрақ құлпын орнату', 'Parking lock installation'],
    'Установка автоматического парковочного блокиратора': ['Автоматты тұрақ бөгегішін орнату', 'Automatic parking lock installation'],
    'Установка и монтаж механических блокираторов': ['Механикалық тұрақ бөгегіштерін орнату', 'Manual parking lock installation'],
    'Аксессуары для ворот и шлагбаумов — Urban Lock': ['Қақпалар мен шлагбаумдарға арналған керек-жарақтар — Urban Lock', 'Gate and boom barrier accessories — Urban Lock'],
    'Аксессуары для шлагбаумов': ['Шлагбаумдарға арналған керек-жарақтар', 'Boom barrier accessories'],
    'Аксессуары для ворот': ['Қақпаларға арналған керек-жарақтар', 'Gate accessories'],
    'Главная / Для клиентов / Частные клиенты': ['Басты бет / Клиенттерге / Жеке клиенттер', 'Home / Customers / Private clients'],
    'Главная / Для клиентов / Жилые комплексы': ['Басты бет / Клиенттерге / Тұрғын үй кешендері', 'Home / Customers / Residential complexes'],
    'Главная / Для клиентов / Бизнес-центры': ['Басты бет / Клиенттерге / Бизнес-орталықтар', 'Home / Customers / Business centres'],
    'Главная / Для клиентов / Коммерческие объекты': ['Басты бет / Клиенттерге / Коммерциялық нысандар', 'Home / Customers / Commercial properties'],
    'Парковочные решения для бизнес-центров в Алматы — Urban Lock': ['Алматыдағы бизнес-орталықтарға арналған тұрақ шешімдері — Urban Lock', 'Parking solutions for business centres in Almaty — Urban Lock'],
    'Оснащение коммерческих парковок в Алматы — Urban Lock': ['Алматыдағы коммерциялық тұрақтарды жабдықтау — Urban Lock', 'Commercial parking equipment in Almaty — Urban Lock'],
    'Парковочные блокираторы для ЖК в Алматы — Urban Lock': ['Алматыдағы тұрғын үй кешендеріне арналған тұрақ бөгегіштері — Urban Lock', 'Parking locks for residential complexes in Almaty — Urban Lock'],
    'Блокиратор на личное парковочное место — Urban Lock, Алматы': ['Жеке тұрақ орнына арналған бөгегіш — Urban Lock, Алматы', 'Parking lock for a private space — Urban Lock, Almaty'],
    'Каталог парковочных блокираторов и барьеров — Urban Lock': ['Тұрақ бөгегіштері мен тосқауылдарының каталогы — Urban Lock', 'Parking locks and bollards catalogue — Urban Lock'],
    'Цены на парковочные блокираторы в Алматы — Urban Lock': ['Алматыдағы тұрақ бөгегіштерінің бағасы — Urban Lock', 'Parking lock prices in Almaty — Urban Lock'],
    'Контакты Urban Lock — парковочные блокираторы, Алматы': ['Urban Lock байланыстары — Алматыдағы тұрақ бөгегіштері', 'Contact Urban Lock — parking locks in Almaty'],
    'Калькулятор ворот и парковочного оборудования · URBANLOCK': ['Қақпалар мен тұрақ жабдығының калькуляторы · URBANLOCK', 'Gate and parking equipment calculator · URBANLOCK'],
    'Оборудование для парковок и комплексные решения под ключ в Казахстане': ['Қазақстандағы тұрақ жабдықтары және толық дайын шешімдер', 'Parking equipment and complete turnkey solutions in Kazakhstan'],
    'Напишите или позвоните': ['Жазыңыз немесе қоңырау шалыңыз', 'Message or call us'],
    'Открыть на 2GIS →': ['2GIS картасында ашу →', 'Open in 2GIS →'],
    'Мы в Instagram ↗': ['Біз Instagram желісіндеміз ↗', 'Find us on Instagram ↗'],
    'Выберите вариант': ['Нұсқаны таңдаңыз', 'Choose an option'],
    'Выбрать модель': ['Модель таңдау', 'Choose a model'],
    'Выбрать оборудование': ['Жабдық таңдау', 'Choose equipment'],
    'Все типы ворот': ['Қақпалардың барлық түрі', 'All gate types'],
    'Все ворота': ['Барлық қақпа', 'All gates'],
    'Все аксессуары': ['Барлық керек-жарақтар', 'All accessories'],
    'Пока только расчёт': ['Әзірге тек есептеу', 'Estimate only for now'],
    'Да, нужен выезд': ['Иә, маманның келгені қажет', 'Yes, I need a site visit'],
    'Личное парковочное место': ['Жеке тұрақ орны', 'Private parking space'],
    'В подземном паркинге': ['Жерасты тұрағында', 'In an underground parking garage'],
    'На открытой парковке': ['Ашық тұрақта', 'In an outdoor parking area'],
    'Наземный паркинг': ['Жерүсті тұрағы', 'Surface parking'],
    'Уличная парковка': ['Көше тұрағы', 'Street parking'],
    'Гаражные секционные ворота': ['Гаражға арналған секциялық қақпалар', 'Sectional garage doors'],
    'Промышленные и специальные ворота': ['Өнеркәсіптік және арнайы қақпалар', 'Industrial and specialist doors'],
    'Коммерческий объект': ['Коммерциялық нысан', 'Commercial property'],
    'Офисное здание / БЦ': ['Кеңсе ғимараты / Бизнес-орталық', 'Office building / Business centre'],
    'Больница / учреждение': ['Аурухана / мекеме', 'Hospital / institution'],
    'Торговые центры и магазины': ['Сауда орталықтары мен дүкендер', 'Shopping centres and stores'],
    'Для управляющих компаний': ['Басқарушы компанияларға', 'For property management companies'],
    'Другая коммерческая территория': ['Басқа коммерциялық аумақ', 'Other commercial site'],
    'Другая территория': ['Басқа аумақ', 'Other site'],
    'Частная территория': ['Жеке аумақ', 'Private property'],
    'Жилой комплекс': ['Тұрғын үй кешені', 'Residential complex'],
    'Бизнес-центр': ['Бизнес-орталық', 'Business centre'],
    'Офисное здание': ['Кеңсе ғимараты', 'Office building'],
    'Торговый центр': ['Сауда орталығы', 'Shopping centre'],
    'Магазин': ['Дүкен', 'Store'],
    'Объект': ['Нысан', 'Site'],
    'Для жильцов': ['Тұрғындарға', 'For residents'],
    'Арендаторы': ['Жалға алушылар', 'Tenants'],
    'Сотрудники': ['Қызметкерлер', 'Employees'],
    'Посетители': ['Келушілер', 'Visitors'],
    'Назначение мест': ['Орындардың мақсаты', 'Space allocation'],
    'Расположение места': ['Орынның орналасуы', 'Space location'],
    'Рельеф и покрытие': ['Жер бедері мен жабындысы', 'Terrain and surface'],
    'Описание задачи': ['Міндеттің сипаттамасы', 'Project details'],
    'Ваши нюансы': ['Қосымша талаптарыңыз', 'Additional requirements'],
    'Комментарий к заказу': ['Тапсырысқа түсініктеме', 'Order comments'],
    'Смешанная парковка': ['Аралас тұрақ', 'Mixed parking area'],
    'Запросить расчёт': ['Есеп сұрату', 'Request an estimate'],
    'По запросу': ['Сұраныс бойынша', 'On request'],
    'Наличие уточняется': ['Бар-жоғын нақтылау қажет', 'Availability to be confirmed'],
    'Фото уточняется': ['Фото кейінірек қосылады', 'Photo to be confirmed'],
    'Рекомендованные цены': ['Ұсынылатын бағалар', 'Suggested prices'],
    'Длина 1,5 м · высота 25 см': ['Ұзындығы 1,5 м · биіктігі 25 см', 'Length 1.5 m · height 25 cm'],
    'Длина 2 м · высота 8 см': ['Ұзындығы 2 м · биіктігі 8 см', 'Length 2 m · height 8 cm'],
    'Цены действительны до 31.12.2026.': ['Бағалар 31.12.2026 дейін жарамды.', 'Prices are valid until 31 December 2026.'],
    'ул. Желтоксан, 115, офис 301': ['Желтоқсан көшесі, 115, 301-кеңсе', 'Office 301, 115 Zheltoksan Street'],
    'Вход для администратора': ['Әкімшіге кіру', 'Administrator sign-in'],
    '© 2024 Urban Lock Kazakhstan. Все права защищены.': ['© 2024 Urban Lock Kazakhstan. Барлық құқықтар қорғалған.', '© 2024 Urban Lock Kazakhstan. All rights reserved.'],
    'Автоматический · с пультом ДУ': ['Автоматты · қашықтан басқару пультімен', 'Automatic · remote controlled'],
    'Ручной шлагбаум · треугольный': ['Қолмен басқарылатын шлагбаум · үшбұрышты', 'Manual boom barrier · triangular'],
    'Ручной шлагбаум · П-образный': ['Қолмен басқарылатын шлагбаум · П-тәрізді', 'Manual boom barrier · U-shaped'],
    'Ручной шлагбаум · усиленный': ['Қолмен басқарылатын шлагбаум · күшейтілген', 'Manual boom barrier · reinforced'],
    'Промышленные ворота URBANLOCK ProFire Max': ['URBANLOCK ProFire Max өнеркәсіптік қақпалары', 'URBANLOCK ProFire Max industrial doors'],
    'Противопожарные ворота URBANLOCK ProFire': ['URBANLOCK ProFire өртке қарсы қақпалары', 'URBANLOCK ProFire fire doors'],
    'Промышленные ворота URBANLOCK ProPlus Fast': ['URBANLOCK ProPlus Fast өнеркәсіптік қақпалары', 'URBANLOCK ProPlus Fast industrial doors'],
    'Панорамные ворота URBANLOCK AluTherm Fast': ['URBANLOCK AluTherm Fast панорамалық қақпалары', 'URBANLOCK AluTherm Fast panoramic doors'],
    'Панорамные ворота URBANLOCK AluPro Fast': ['URBANLOCK AluPro Fast панорамалық қақпалары', 'URBANLOCK AluPro Fast panoramic doors'],
    'Скоростные ворота URBANLOCK TurboFlex': ['URBANLOCK TurboFlex жоғары жылдамдықты қақпалары', 'URBANLOCK TurboFlex high-speed doors'],
    'Скоростные ворота URBANLOCK TurboRoll': ['URBANLOCK TurboRoll жоғары жылдамдықты қақпалары', 'URBANLOCK TurboRoll high-speed doors'],
    'Автоматический шлагбаум AN-Motors ASB6000': ['AN-Motors ASB6000 автоматты шлагбаумы', 'AN-Motors ASB6000 automatic boom barrier'],
    'Автоматический шлагбаум AN-Motors ASB6': ['AN-Motors ASB6 автоматты шлагбаумы', 'AN-Motors ASB6 automatic boom barrier'],
    'Автоматический шлагбаум BRAVO BV-5': ['BRAVO BV-5 автоматты шлагбаумы', 'BRAVO BV-5 automatic boom barrier'],
    'Универсальный радиоприёмник AR-1-500N': ['AR-1-500N әмбебап радиоқабылдағышы', 'AR-1-500N universal radio receiver'],
    'Радиоприёмник AR-1-500N': ['AR-1-500N радиоқабылдағышы', 'AR-1-500N radio receiver'],
    'Пульт дистанционного управления 4к. AT-4': ['AT-4 төрт арналы қашықтан басқару пульті', 'AT-4 four-channel remote control'],
    'Радиокодовая клавиатура DIP-N': ['DIP-N радиокодты пернетақтасы', 'DIP-N radio-code keypad'],
    'Светофор двухсекционный ATS2-230': ['ATS2-230 екі секциялы бағдаршамы', 'ATS2-230 two-section traffic light'],
    'Светофор односекционный ATS1-230': ['ATS1-230 бір секциялы бағдаршамы', 'ATS1-230 single-section traffic light'],
    'Выносная антенна для шлагбаумов серии BRAVO.': ['BRAVO сериялы шлагбаумдарға арналған сыртқы антенна.', 'External antenna for BRAVO boom barriers.'],
    'Выносная антенна для улучшения радиоприёма.': ['Радиосигналды жақсырақ қабылдауға арналған сыртқы антенна.', 'External antenna for improved radio reception.'],
    'Антивандальная сборка. Возможен индивидуальный цвет по': ['Бұзақылық әрекеттерге төзімді құрылым. RAL каталогы бойынша жеке түске бояуға болады.', 'Vandal-resistant construction. Custom RAL colours are available.'],
    'Пульт AT-4L': ['AT-4L пульті', 'AT-4L remote control'],
    'Пульт ДУ AT-4L': ['AT-4L қашықтан басқару пульті', 'AT-4L remote control'],
    'Рейка ROA8': ['ROA8 рейкасы', 'ROA8 rack'],
    'Рейка ROA8-PL': ['ROA8-PL рейкасы', 'ROA8-PL rack'],
    'Аксессуары для ворот и шлагбаумов — Urban Lock': ['Қақпалар мен шлагбаумдарға арналған керек-жарақтар — Urban Lock', 'Gate and boom barrier accessories — Urban Lock'],
    'Автоматические шлагбаумы — Urban Lock': ['Автоматты шлагбаумдар — Urban Lock', 'Automatic boom barriers — Urban Lock'],
    'Ворота — Urban Lock': ['Қақпалар — Urban Lock', 'Gates — Urban Lock'],
    'URBANLOCK — ворота, шлагбаумы и монтаж в Алматы': ['URBANLOCK — Алматыдағы қақпалар, шлагбаумдар және орнату', 'URBANLOCK — gates, boom barriers and installation in Almaty'],
    'Блокиратор на личное парковочное место — Urban Lock, Алматы': ['Жеке тұрақ орнына арналған бөгегіш — Urban Lock, Алматы', 'Parking lock for a private space — Urban Lock, Almaty'],
    'Аксессуары для ворот и шлагбаумов — Urban Lock': ['Қақпалар мен шлагбаумдарға арналған керек-жарақтар — Urban Lock', 'Gate and boom barrier accessories — Urban Lock'],
    'Пульты, фотоэлементы, антенны, рейки и другие аксессуары для автоматики.': ['Пульттер, фотоэлементтер, антенналар, рейкалар және автоматикаға арналған басқа керек-жарақтар.', 'Remotes, photocells, antennas, racks and other automation accessories.'],
    'Автоматические шлагбаумы и аксессуары для управления въездом. Характеристики, подбор и расчёт цены в Алматы.': ['Кіруді басқаруға арналған автоматты шлагбаумдар мен керек-жарақтар. Алматыда сипаттамалар, таңдау және баға есебі.', 'Automatic boom barriers and access-control accessories. Specifications, selection and pricing in Almaty.'],
    'Оснащение парковок бизнес-центров: блокираторы, подбор оборудования, выезд на объект и расчёт монтажа. Urban Lock, Алматы.': ['Бизнес-орталықтардың тұрақтарын жабдықтау: бөгегіштер, жабдық таңдау, нысанға бару және орнату құнын есептеу. Urban Lock, Алматы.', 'Parking equipment for business centres: parking locks, equipment selection, site visits and installation estimates. Urban Lock, Almaty.'],
    'Подберите оборудование URBANLOCK, настройте размеры и комплектацию, рассчитайте стоимость в тенге.': ['URBANLOCK жабдығын таңдап, өлшемі мен жинағын баптап, құнын теңгемен есептеңіз.', 'Choose URBANLOCK equipment, set its dimensions and configuration, and calculate the price in tenge.'],
    'Цены, фотографии и характеристики автоматических и механических парковочных замков, барьеров E и F. Подбор оборудования в Алматы.': ['Автоматты және механикалық тұрақ құлыптарының, E және F тосқауылдарының бағалары, фотосуреттері мен сипаттамалары. Алматыда жабдық таңдау.', 'Prices, photos and specifications for automatic and manual parking locks and E and F bollards. Equipment selection in Almaty.'],
    'Блокираторы, барьеры и монтаж для торговых центров, магазинов и офисных зданий. Подбор с учётом рельефа и объёма работ.': ['Сауда орталықтары, дүкендер мен кеңсе ғимараттарына арналған бөгегіштер, тосқауылдар және орнату. Жер бедері мен жұмыс көлемін ескеріп таңдау.', 'Parking locks, bollards and installation for shopping centres, stores and office buildings. Recommendations account for terrain and scope.'],
    'Свяжитесь с Urban Lock для подбора парковочного оборудования, консультации и выезда на объект в Алматы. WhatsApp +7 777 412 75 55.': ['Тұрақ жабдығын таңдау, кеңес алу немесе Алматыдағы нысанға маман шақыру үшін Urban Lock компаниясына хабарласыңыз. WhatsApp: +7 777 412 75 55.', 'Contact Urban Lock for parking equipment advice, a consultation or a site visit in Almaty. WhatsApp: +7 777 412 75 55.'],
    'Гаражные, въездные и промышленные ворота. Выберите тип конструкции и комплектацию.': ['Гаражға, кіреберіске және өндірістік нысандарға арналған қақпалар. Құрылым түрі мен жинағын таңдаңыз.', 'Garage, entrance and industrial doors. Choose a design and configuration.'],
    'Гаражные и въездные ворота, шлагбаумы и парковочные блокираторы URBANLOCK. Подбор оборудования, расчёт стоимости, доставка и монтаж.': ['URBANLOCK гараж және кіреберіс қақпалары, шлагбаумдары мен тұрақ бөгегіштері. Жабдық таңдау, құнын есептеу, жеткізу және орнату.', 'URBANLOCK garage and entrance gates, boom barriers and parking locks. Equipment selection, estimates, delivery and installation.'],
    'Актуальные цены оборудования Urban Lock: автоматические замки PL101, механические PL105 и барьеры. Стоимость монтажа рассчитывается отдельно.': ['Urban Lock жабдығының қолданыстағы бағалары: PL101 автоматты құлыптары, PL105 механикалық құлыптары және тосқауылдар. Орнату құны бөлек есептеледі.', 'Current prices for Urban Lock equipment: PL101 automatic locks, PL105 manual locks and bollards. Installation is priced separately.'],
    'Подбор и установка автоматического или механического блокиратора на личное парковочное место в Алматы. Консультация и расчёт стоимости.': ['Алматыда жеке тұрақ орнына автоматты немесе механикалық бөгегіш таңдау және орнату. Кеңес беру және құнын есептеу.', 'Selection and installation of an automatic or manual parking lock for a private space in Almaty. Consultation and cost estimate.'],
    'Решения для жильцов и управляющих компаний: подземный, наземный и уличный паркинг. Консультация, подбор и монтаж Urban Lock.': ['Тұрғындар мен басқарушы компанияларға арналған шешімдер: жерасты және жерүсті тұрақтары, көше тұрақтары. Urban Lock кеңесі, жабдық таңдауы және орнатуы.', 'Solutions for residents and property managers: underground garages, surface lots and street parking. Urban Lock consultation, selection and installation.'],
    'Монтаж автоматических и механических блокираторов, парковочных замков, шлагбаумов и разметка мест. Выезд и консультация Urban Lock.': ['Автоматты және механикалық бөгегіштерді, тұрақ құлыптары мен шлагбаумдарды орнату, тұрақ орындарын белгілеу. Urban Lock маманының баруы және кеңесі.', 'Installation of automatic and manual parking locks and boom barriers, plus parking-space markings. Site visits and consultations by Urban Lock.'],
    'Сигнальная лампа F5002': ['F5002 сигнал шамы', 'F5002 signal light'],
    'Сигнальная лампа SL-U': ['SL-U сигнал шамы', 'SL-U signal light'],
    'Фотоэлементы P5103': ['P5103 фотоэлементтері', 'P5103 photocells'],
    'Фотоэлементы LM-LB': ['LM-LB фотоэлементтері', 'LM-LB photocells'],
    'Фотоэлементы LM-L': ['LM-L фотоэлементтері', 'LM-L photocells'],
    'Модуль Wi-Fi Wm-Sm': ['Wm-Sm Wi-Fi модулі', 'Wm-Sm Wi-Fi module'],
    'Антенна внешняя EX-A': ['EX-A сыртқы антеннасы', 'EX-A external antenna'],
    'Антенна внешняя BV-A': ['BV-A сыртқы антеннасы', 'BV-A external antenna'],
    'Рейка ROA8-PL': ['ROA8-PL рейкасы', 'ROA8-PL rack'],
    'Роллетные ворота · PD/77': ['Роллетті қақпалар · PD/77', 'Roller shutters · PD/77'],
    'Роллетные ворота · AG/77': ['Роллетті қақпалар · AG/77', 'Roller shutters · AG/77'],
    'Промышленные ворота': ['Өнеркәсіптік қақпалар', 'Industrial doors'],
    'Секционные ворота': ['Секциялық қақпалар', 'Sectional doors'],
    'Откатные ворота': ['Жылжымалы қақпалар', 'Sliding gates'],
    'Распашные ворота': ['Айқара ашылатын қақпалар', 'Swing gates'],
    'Роллетные ворота': ['Роллетті қақпалар', 'Roller shutters'],
    'Панорамные ворота': ['Панорамалық қақпалар', 'Panoramic doors'],
    'Противопожарные ворота': ['Өртке қарсы қақпалар', 'Fire doors'],
    'Скоростные ворота': ['Жоғары жылдамдықты қақпалар', 'High-speed doors'],
    'Автоматические шлагбаумы': ['Автоматты шлагбаумдар', 'Automatic boom barriers'],
    'Автоматические шлагбаумы — Urban Lock': ['Автоматты шлагбаумдар — Urban Lock', 'Automatic boom barriers — Urban Lock'],
    'Автоматические блокираторы': ['Автоматты тұрақ бөгегіштері', 'Automatic parking locks'],
    'Механические блокираторы': ['Механикалық тұрақ бөгегіштері', 'Manual parking locks'],
    'Парковочные барьеры': ['Тұрақ тосқауылдары', 'Parking bollards'],
    'Ручные шлагбаумы': ['Қолмен басқарылатын шлагбаумдар', 'Manual boom barriers'],
    'Автоматика и аксессуары': ['Автоматика мен керек-жарақтар', 'Automation and accessories'],
    'Для ворот и шлагбаумов': ['Қақпалар мен шлагбаумдарға арналған', 'For gates and boom barriers'],
    'Для шлагбаумов': ['Шлагбаумдарға арналған', 'For boom barriers'],
    'Для ворот': ['Қақпаларға арналған', 'For gates'],
    'Промышленные': ['Өнеркәсіптік', 'Industrial'],
    'Панорамные': ['Панорамалық', 'Panoramic'],
    'Роллетные': ['Роллетті', 'Roller shutters'],
    'Скоростные': ['Жоғары жылдамдықты', 'High-speed'],
    'Противопожарные': ['Өртке қарсы', 'Fire-rated'],
    'Все позиции (232)': ['Барлық позиция (232)', 'All items (232)'],
    'УСЛУГА / 01': ['ҚЫЗМЕТ / 01', 'SERVICE / 01'], 'УСЛУГА / 02': ['ҚЫЗМЕТ / 02', 'SERVICE / 02'],
    'УСЛУГА / 03': ['ҚЫЗМЕТ / 03', 'SERVICE / 03'], 'УСЛУГА / 04': ['ҚЫЗМЕТ / 04', 'SERVICE / 04'],
    'УСЛУГА / 05': ['ҚЫЗМЕТ / 05', 'SERVICE / 05'], 'УСЛУГА / 06': ['ҚЫЗМЕТ / 06', 'SERVICE / 06'],
    'УСЛУГА / 07': ['ҚЫЗМЕТ / 07', 'SERVICE / 07'],
    'Выезд на объект': ['Нысанға бару', 'Site visit'], 'Выезд на объект и консультация': ['Нысанға бару және кеңес беру', 'Site visit and consultation'],
    'Проект под ключ': ['Толық дайын жоба', 'Turnkey project'], 'Комплексное оснащение': ['Кешенді жабдықтау', 'Complete equipment package'],
    'Быстрая заявка': ['Жылдам өтінім', 'Quick request'], 'Оставить заявку': ['Өтінім қалдыру', 'Submit a request'],
    'Закрыть': ['Жабу', 'Close'], 'Назад': ['Артқа', 'Back'], 'Далее': ['Келесі', 'Next'], 'Поделиться': ['Бөлісу', 'Share'],
    'Имя': ['Аты', 'Name'], 'Количество мест': ['Орын саны', 'Number of spaces'], 'Количество парковочных мест': ['Тұрақ орындарының саны', 'Number of parking spaces'],
    'Кол-во, шт': ['Саны, дана', 'Quantity'], 'Стоимость оборудования': ['Жабдық құны', 'Equipment cost'],
    'Расположение места': ['Орынның орналасуы', 'Space location'], 'Рельеф и покрытие': ['Жер бедері мен жабындысы', 'Terrain and surface'],
    'Описание задачи': ['Міндеттің сипаттамасы', 'Project details'], 'Ваши нюансы': ['Қосымша талаптарыңыз', 'Additional requirements'],
    'Наличие уточняется': ['Бар-жоғын нақтылау қажет', 'Availability to be confirmed'], 'Фото уточняется': ['Фото кейінірек қосылады', 'Photo to be confirmed'],
    'В наличии: 35 шт.': ['Қоймада: 35 дана', 'In stock: 35 units'], '15+ лет': ['15 жылдан астам', '15+ years'],
    'гарантия 12 месяцев': ['12 ай кепілдік', '12-month warranty'], 'с момента покупки.': ['сатып алған күннен бастап.', 'from the date of purchase.'],
    'от 358 206 ₸': ['358 206 ₸ бастап', 'from ₸358,206'], 'от 407 650 ₸': ['407 650 ₸ бастап', 'from ₸407,650'],
    'Створка сдвигается вдоль ограждения, освобождая въезд.': ['Қақпа қоршау бойымен сырғып, кіреберісті ашады.', 'The gate slides along the fence to clear the entrance.'],
    'Две створки для въезда во двор или на территорию.': ['Аулаға немесе аумаққа кіретін қос жармалы қақпа.', 'Two leaves open to provide access to a courtyard or property.'],
    'Уточним задачу, согласуем время и условия выезда.': ['Міндетті нақтылап, бару уақытын және шарттарын келісеміз.', 'We’ll clarify the requirements and agree on the site-visit time and arrangements.'],
    '@urbanlock_kz — удобно для документов и фото': ['@urbanlock_kz — құжаттар мен фотоларға ыңғайлы', '@urbanlock_kz — handy for documents and photos'],
    'Коммерческое предложение — обсудим скидку': ['Коммерциялық ұсыныс — жеңілдікті талқылаймыз', 'Request a quote — ask us about bulk discounts'],
    'Управление парковочным местом с пульта.': ['Тұрақ орнын пультпен басқару.', 'Control your parking space with a remote.'],
    'Полотно поднимается под потолок гаража.': ['Қақпа төсемі гараж төбесінің астына көтеріледі.', 'The door panel lifts beneath the garage ceiling.'],
    'Складные модели с фиксацией на ключ.': ['Кілтпен бекітілетін жиналмалы үлгілер.', 'Folding models secured with a key.'],
    'Готовые решения для защиты парковки': ['Тұрақты қорғауға арналған дайын шешімдер', 'Ready-made parking protection solutions'],
    'Не знаете, какую модель выбрать?': ['Қай үлгіні таңдарыңызды білмейсіз бе?', 'Not sure which model to choose?'],
    'Изготовление по размерам проёма': ['Өткел өлшеміне қарай дайындау', 'Made to fit the opening'],
    'Выезд на объект и консультация': ['Нысанға бару және кеңес беру', 'Site visit and consultation'],
    'Разметка парковочных мест': ['Тұрақ орындарын белгілеу', 'Parking-space marking'],
    'Обсудить на консультации': ['Кеңес кезінде талқылау', 'Discuss during a consultation'],
    'Ручной парковочный замок': ['Қолмен басқарылатын тұрақ құлпы', 'Manual parking lock'],
    'Гарантия и обслуживание': ['Кепілдік және қызмет көрсету', 'Warranty and service'],
    'Стоимость оборудования': ['Жабдық құны', 'Equipment cost'],
    'Серии секционных ворот': ['Секциялық қақпа сериялары', 'Sectional door ranges'],
    'Комплексное оснащение': ['Кешенді жабдықтау', 'Complete equipment package'],
    'Отправить в WhatsApp': ['WhatsApp арқылы жіберу', 'Send via WhatsApp'],
    'Что вас интересует?': ['Сізді не қызықтырады?', 'What are you interested in?'],
    'Электромеханический': ['Электромеханикалық', 'Electromechanical'],
    'Широкий П-образный': ['Кең П-тәрізді', 'Wide U-shaped'],
    'Подбор блокиратора': ['Тұрақ бөгегішін таңдау', 'Choose a parking lock'],
    'Комплексный проект': ['Кешенді жоба', 'Complete project'],
    'Подземный паркинг': ['Жерасты тұрағы', 'Underground parking'],
    'Ручное управление': ['Қолмен басқару', 'Manual operation'],
    'Монтаж шлагбаумов': ['Шлагбаумдарды орнату', 'Boom barrier installation'],
    'Вид оборудования': ['Жабдық көрінісі', 'Equipment view'],
    'Свяжитесь с нами': ['Бізбен байланысыңыз', 'Contact us'],
    'ОЦЕНКА НА МЕСТЕ': ['НЫСАНДА БАҒАЛАУ', 'ON-SITE ASSESSMENT'],
    'Характеристики': ['Сипаттамалары', 'Specifications'],
    'Доступная цена': ['Қолжетімді баға', 'Affordable price'],
    'Антивандальный': ['Бұзақылықтан қорғалған', 'Vandal-resistant'],
    'Офисные здания': ['Кеңсе ғимараттары', 'Office buildings'],
    'Все модели (8)': ['Барлық үлгі (8)', 'All models (8)'],
    '1500 × 250 мм': ['1500 × 250 мм', '1500 × 250 mm'],
    'Наименование': ['Атауы', 'Item'],
    'Тип парковки': ['Тұрақ түрі', 'Parking type'],
    'Комментарий': ['Түсініктеме', 'Comment'],
    'Объём работ': ['Жұмыс көлемі', 'Scope of work'],
    'Без батарей': ['Батареясыз', 'No batteries'],
    'Треугольный': ['Үшбұрышты', 'Triangular'],
    'П-образный': ['П-тәрізді', 'U-shaped'],
    'Питание AA': ['AA батареяларымен жұмыс істейді', 'AA battery powered'],
    'С винтами': ['Бұрандамен бекітіледі', 'Screw-mounted'],
    'По звонку': ['Қоңырау шалу арқылы', 'Call for pricing'],
    'В наличии': ['Қоймада бар', 'In stock'],
    'Стальной': ['Болаттан жасалған', 'Steel'],
    'Складной': ['Жиналмалы', 'Folding'],
    'Алматы': ['Алматы', 'Almaty'],
    'Другое': ['Басқа', 'Other'],
    '15+ лет': ['15 жылдан астам', '15+ years'],
    '2000 кг': ['2000 кг', '2,000 kg'],
    '1500 мм': ['1500 мм', '1,500 mm'],
    'Хит': ['Хит', 'Popular'],
    'Сэндвич-панель 40 мм, оцинкованные комплектующие и однолепестковые EPDM-уплотнители. Базовая комплектация с хорошей теплоизоляцией.': ['40 мм сэндвич-панель, мырышталған бөлшектер және бір жапырақты EPDM тығыздағыштар. Жылу оқшаулауы жақсы базалық жинақ.', '40 mm sandwich panel, galvanised components and single-lip EPDM seals. A standard configuration with good thermal insulation.'],
    'Подходит для большинства отапливаемых и неотапливаемых гаражей.': ['Жылытылатын және жылытылмайтын гараждардың көбіне жарайды.', 'Suitable for most heated and unheated garages.'],
    'Больше комфорта и вариантов': ['Қолайлылығы мен нұсқалары көбірек', 'More comfort and options'],
    'Панель 45 мм, комплектующие из нержавеющей стали, двухлепестковые EPDM-уплотнители и кронштейны с двойными роликами.': ['45 мм панель, тот баспайтын болат бөлшектер, қос жапырақты EPDM тығыздағыштар және қос роликті кронштейндер.', '45 mm panel, stainless-steel components, double-lip EPDM seals and brackets with twin rollers.'],
    'Доплата — за усиленную теплоизоляцию, защиту от коррозии, герметичность и более плавный ход.': ['Қосымша ақы күшейтілген жылу оқшаулау, тоттан қорғау, тығыз жабылу және бірқалыпты жұмыс үшін алынады.', 'The upgrade adds better insulation, corrosion protection, a tighter seal and smoother operation.'],
    'Почему это лучше?': ['Несімен тиімді?', 'Why is this a better option?'], 'Зачем эта опция?': ['Бұл опция не үшін қажет?', 'What does this option do?'],
    'Поиск по модели, размеру или артикулу': ['Үлгі, өлшем немесе артикул бойынша іздеу', 'Search by model, size or item number'],
    'Нет моделей по этому запросу.': ['Бұл сұраныс бойынша үлгі табылмады.', 'No models match this search.'],
    'Укажите фактический проём. Если цена берётся из строки ближайшего большего размера, тарифный размер указан в разбивке.': ['Өткелдің нақты өлшемін көрсетіңіз. Баға жақынырақ үлкен өлшем жолынан алынған болса, есепте тарифтік өлшем көрсетіледі.', 'Enter the actual opening size. If pricing uses the next larger size, the priced size is shown in the breakdown.'],
    'Калитка недоступна с пружинами растяжения. Монтаж, доставка и замер рассчитываются отдельно.': ['Созылмалы серіппелермен бірге кіріктірме есік орнатылмайды. Жеткізу, өлшеу және орнату бөлек есептеледі.', 'A wicket door is not available with extension springs. Delivery, measurements and installation are priced separately.'],
    'Чтобы предварительно проверить монтаж': ['Орнату мүмкіндігін алдын ала тексеру үшін', 'Check installation feasibility'],
    'Снимите проём и место установки': ['Өткел мен орнатылатын орынды фотоға түсіріңіз', 'Photograph the opening and installation area'],
    'Фото и короткое видео помогут оценить конструкцию до выезда. Снимайте при хорошем освещении, приложите рулетку к ключевым размерам.': ['Фото мен қысқа видео маман бармай тұрып құрылымды бағалауға көмектеседі. Жақсы жарықта түсіріп, маңызды өлшемдерге рулетканы қойып көрсетіңіз.', 'Photos and a short video help us assess the installation before a site visit. Use good lighting and show a tape measure at key dimensions.'],
    'Для секционных ворот снимайте проём изнутри. Замерьте ширину и высоту в трёх местах, а также притолоку, оба боковых простенка и глубину помещения. Размеры монтажа зависят от серии, пружин и привода — окончательно их подтвердит специалист.': ['Секциялық қақпа үшін өткелді ішкі жағынан түсіріңіз. Ені мен биіктігін үш жерден, маңдайша биіктігін, екі бүйір жақтауын және бөлме тереңдігін өлшеңіз. Орнату өлшемдері серияға, серіппелерге және жетекке байланысты; соңғысын маман растайды.', 'For sectional doors, photograph the opening from inside. Measure the width and height in three places, plus the headroom, both side clearances and room depth. Final installation dimensions depend on the range, springs and operator and must be confirmed by a specialist.'],
    'Видео не загружается на сайт. Оно останется у вас на телефоне и будет отправлено только после того, как вы сами прикрепите его в WhatsApp.': ['Видео сайтқа жүктелмейді. Ол телефоныңызда қалады және WhatsApp-та өзіңіз тіркегеннен кейін ғана жіберіледі.', 'The video is not uploaded to this website. It stays on your phone and is sent only if you choose to attach it in WhatsApp.'],
    'Помощник подбора': ['Таңдау көмекшісі', 'Selection assistant'], 'Помощник URBANLOCK': ['URBANLOCK көмекшісі', 'URBANLOCK assistant'],
    'Помощник печатает ответ': ['Көмекші жауап жазып жатыр', 'The assistant is typing'], 'Ответ помощника: ': ['Көмекшінің жауабы: ', 'Assistant response: '],
    'Свернуть': ['Жию', 'Collapse'], 'Свернуть помощника подбора': ['Таңдау көмекшісін жию', 'Collapse selection assistant'],
    'Напишите вопрос помощнику': ['Көмекшіге сұрақ жазыңыз', 'Ask the assistant a question'], 'Отправить вопрос': ['Сұрақты жіберу', 'Send question'],
    'Передать подбор менеджеру в WhatsApp': ['Таңдауды WhatsApp арқылы менеджерге жіберу', 'Send your selection to a manager on WhatsApp'],
    'Например: RAL 7016': ['Мысалы: RAL 7016', 'For example: RAL 7016'], 'Например, RAL 7016': ['Мысалы, RAL 7016', 'For example, RAL 7016'],
    'Код DB': ['DB коды', 'DB code'], 'Код оттенка': ['Түс коды', 'Colour code'],
    'Показать крупную схему': ['Сызбаны үлкейтіп көрсету', 'Enlarge the diagram'], 'Увеличить текущий вид': ['Ағымдағы көріністі үлкейту', 'Enlarge current view'],
    'Открыть помощника подбора': ['Таңдау көмекшісін ашу', 'Open selection assistant'], 'Помощь с выбором': ['Таңдауға көмек', 'Help choosing'],
    'Например: чем отличаются Trend и Prestige?': ['Мысалы: Trend пен Prestige серияларының айырмашылығы неде?', 'For example: what is the difference between Trend and Prestige?'],
    'Предыдущее фото': ['Алдыңғы фото', 'Previous photo'], 'Следующее фото': ['Келесі фото', 'Next photo'],
    'Сравнение серий секционных ворот': ['Секциялық қақпа серияларын салыстыру', 'Compare sectional door ranges'],
    'Недоступно при этих параметрах': ['Бұл параметрлермен қолжетімсіз', 'Unavailable with these settings'],
    'Отправить заявку в WhatsApp': ['Өтінімді WhatsApp арқылы жіберу', 'Send request via WhatsApp'],
    'Отправить расчёт в WhatsApp': ['Есепті WhatsApp арқылы жіберу', 'Send estimate via WhatsApp'],
    'Чем отличаются серии Trend и Prestige?': ['Trend пен Prestige серияларының айырмашылығы неде?', 'What is the difference between the Trend and Prestige ranges?'],
    'Выберите модель': ['Үлгіні таңдаңыз', 'Choose a model'], 'К оборудованию': ['Жабдыққа оралу', 'Back to equipment'],
    'Купить в Kaspi': ['Kaspi арқылы сатып алу', 'Buy with Kaspi'], 'Получить консультацию': ['Кеңес алу', 'Get a consultation'],
    'Рассчитать стоимость': ['Құнын есептеу', 'Calculate price'], 'Написать в WhatsApp': ['WhatsApp-қа жазу', 'Message us on WhatsApp'],
    'Гарантия': ['Кепілдік', 'Warranty'], 'Описание': ['Сипаттамасы', 'Description'], 'Характеристики': ['Сипаттамалары', 'Specifications'],
    'Электроникасыз': ['Электроникасыз', 'No electronics'], 'Усиленная': ['Күшейтілген', 'Reinforced'], 'Жёлто-чёрный': ['Сары-қара', 'Yellow and black'],
    'Сталь 1,5 мм': ['1,5 мм болат', '1.5 mm steel'], 'С момента покупки': ['Сатып алған күннен бастап', 'From the date of purchase'],
    'Скидки обсуждаются индивидуально': ['Жеңілдік жеке келісіледі', 'Discounts are discussed individually'],
    'Заявка на выезд': ['Нысанға баруға өтінім', 'Site visit request'],
    'Выберите тип ворот или оборудования': ['Қақпа немесе жабдық түрін таңдаңыз', 'Choose a gate or equipment type'],
    'Адрес объекта': ['Нысан мекенжайы', 'Site address'], 'Количество': ['Саны', 'Quantity'],
    'Модель': ['Үлгі', 'Model'], 'Итог': ['Қорытынды', 'Summary'], 'Подбор': ['Таңдау', 'Selection'],
    'Гаражные ворота': ['Гараж қақпалары', 'Garage doors'],
    'Практичный выбор': ['Тиімді таңдау', 'Practical choice'],
    'Серия': ['Серия', 'Range'], 'Полотно': ['Қақпа төсемі', 'Door panel'], 'Толщина рамы': ['Жақтау қалыңдығы', 'Frame thickness'],
    'Цвет снаружи': ['Сыртқы түсі', 'Exterior colour'], 'Цвет изнутри': ['Ішкі түсі', 'Interior colour'], 'Цвет короба': ['Қорап түсі', 'Box colour'],
    'Тип монтажа': ['Орнату түрі', 'Installation type'], 'Ресурс, циклов': ['Жұмыс ресурсы, цикл', 'Rated cycles'], 'Управление': ['Басқару', 'Control'],
    'Пульт или выключатель': ['Пульт немесе қосқыш', 'Remote or switch'], 'Тип короба': ['Қорап түрі', 'Box type'], 'Заполнение': ['Толтырмасы', 'Infill'],
    'Направление заполнения': ['Толтырма бағыты', 'Infill direction'], 'Встроенная калитка': ['Кіріктірме есік', 'Built-in wicket door'],
    'Опорная рама': ['Тірек жақтауы', 'Support frame'], 'Удерживающий столб': ['Тірек бағана', 'Retaining post'], 'Столб притвора': ['Жабу бағаны', 'Closing post'],
    'Раскос': ['Қиғаш тіреу', 'Brace'], 'Торсионный': ['Торсиондық', 'Torsion'], 'Ширина': ['Ені', 'Width'], 'Высота': ['Биіктігі', 'Height'],
    'Длина': ['Ұзындығы', 'Length'], 'Цвет': ['Түсі', 'Colour'], 'Монтаж': ['Орнату', 'Installation'], 'Размер': ['Өлшемі', 'Size'],
    'Наружный': ['Сыртқы', 'Exterior'], 'Внутренний': ['Ішкі', 'Interior'], 'Снаружи': ['Сыртынан', 'Outside'], 'Изнутри': ['Ішінен', 'Inside'],
    'Полотно поднимается под потолок гаража.': ['Қақпа төсемі гараж төбесінің астына көтеріледі.', 'The door panel lifts beneath the garage ceiling.'],
    'Наименование': ['Атауы', 'Item'], 'Артикул': ['Артикул', 'Item number'], 'Цена': ['Бағасы', 'Price'], 'Действие': ['Әрекет', 'Action'],
    'Установка': ['Орнату', 'Installation'], 'Ручные': ['Қолмен басқарылатын', 'Manual'], 'Автоматические': ['Автоматты', 'Automatic'],
    'Промышленные и специальные ворота': ['Өнеркәсіптік және арнайы қақпалар', 'Industrial and specialist doors'],
    'Код DB': ['DB коды', 'DB code'], 'RAL 7016': ['RAL 7016', 'RAL 7016'],
    'Подтверждённая часть': ['Расталған бөлігі', 'Confirmed portion'], 'Подтверждённая часть: ': ['Расталған бөлігі: ', 'Confirmed portion: '],
    'Базовая стоимость': ['Бастапқы құны', 'Base price'], 'Стоимость комплектации': ['Жинақ құны', 'Configuration price'],
    'Укажите количество': ['Санын көрсетіңіз', 'Enter a quantity'], 'Укажите размеры проёма.': ['Өткел өлшемдерін көрсетіңіз.', 'Enter the opening dimensions.'],
    'Для указанных размеров нет подтверждённого тарифа. Нужен индивидуальный расчёт; отправить параметры менеджеру можно на последнем шаге.': ['Көрсетілген өлшемдерге расталған тариф жоқ. Жеке есеп қажет; параметрлерді соңғы қадамда менеджерге жіберуге болады.', 'There is no confirmed price for these dimensions. A custom estimate is required; you can send the specifications to a manager on the final step.'],
    'Ссылка скопирована.': ['Сілтеме көшірілді.', 'Link copied.'], 'Ссылка на конфигурацию': ['Жинақ сілтемесі', 'Configuration link'],
    'Гаражные ворота': ['Гараж қақпалары', 'Garage doors'], 'Секционные': ['Секциялық', 'Sectional'], 'Промышленные': ['Өнеркәсіптік', 'Industrial'],
    'Панорамные': ['Панорамалық', 'Panoramic'], 'Откатные': ['Жылжымалы', 'Sliding'], 'Распашные': ['Айқара ашылатын', 'Swing'],
    'Роллетные': ['Роллетті', 'Roller shutters'], 'Противопожарные': ['Өртке қарсы', 'Fire-rated'], 'Скоростные': ['Жоғары жылдамдықты', 'High-speed'],
    'Шлагбаумы': ['Шлагбаумдар', 'Boom barriers'], 'Автоматические блокираторы': ['Автоматты тұрақ бөгегіштері', 'Automatic parking locks'],
    'Механические блокираторы': ['Механикалық тұрақ бөгегіштері', 'Manual parking locks'], 'Парковочные барьеры': ['Тұрақ тосқауылдары', 'Parking bollards'],
    'Автоматика и аксессуары': ['Автоматика мен керек-жарақтар', 'Automation and accessories'], 'Настроить': ['Баптау', 'Configure'],
    'Итог': ['Қорытынды', 'Summary'], 'Модель': ['Үлгі', 'Model'], 'Крепление': ['Бекіту', 'Mounting'], 'Направляющие': ['Бағыттауыштар', 'Rails'],
    'Вид изнутри': ['Ішкі көрініс', 'Inside view'], 'Схема монтажа сбоку': ['Бүйірден орнату сызбасы', 'Side installation view'], 'Вид снаружи': ['Сыртқы көрініс', 'Outside view'],
    'Цвет снаружи': ['Сыртқы түсі', 'Exterior colour'], 'Цвет изнутри': ['Ішкі түсі', 'Interior colour'], 'Цвет короба': ['Қорап түсі', 'Box colour'],
    'Тип монтажа': ['Орнату түрі', 'Installation type'], 'Ресурс, циклов': ['Жұмыс ресурсы, цикл', 'Rated cycles'], 'Управление': ['Басқару', 'Control'],
    'Пульт или выключатель': ['Пульт немесе қосқыш', 'Remote or switch'], 'Тип короба': ['Қорап түрі', 'Box type'], 'Толщина рамы': ['Жақтау қалыңдығы', 'Frame thickness'],
    'Заполнение': ['Толтырмасы', 'Infill'], 'Направление заполнения': ['Толтырма бағыты', 'Infill direction'], 'Встроенная калитка': ['Кіріктірме есік', 'Built-in wicket door'],
    'Опорная рама': ['Тірек жақтауы', 'Support frame'], 'Удерживающий столб': ['Тірек бағана', 'Retaining post'], 'Раскос': ['Қиғаш тіреу', 'Brace'], 'Столб притвора': ['Жабу бағаны', 'Closing post'],
    'Горизонтальное': ['Көлденең', 'Horizontal'], 'Вертикальное': ['Тік', 'Vertical'], 'Накладной': ['Жапсырмалы', 'Surface-mounted'], 'Встроенный': ['Кіріктірілген', 'Built-in'], 'Скрытый': ['Жасырын', 'Concealed'],
    'Автоматическое': ['Автоматты', 'Automatic'], 'Ручное': ['Қолмен басқарылатын', 'Manual'], 'Автоматическое с ручным подъёмом': ['Қолмен көтеру мүмкіндігі бар автоматты', 'Automatic with manual override'],
    'Сэндвич-панель': ['Сэндвич-панель', 'Sandwich panel'], 'Без заполнения': ['Толтырмасыз', 'Without infill'], 'Алюминиевый профиль': ['Алюминий профиль', 'Aluminium profile'], 'Роллетный профиль': ['Роллет профилі', 'Roller shutter profile'],
    'Комбинированное заполнение': ['Аралас толтырма', 'Combined infill'], 'Жалюзи': ['Жалюзи', 'Louvres'], '45-градусный': ['45 градустық', '45-degree'], 'Круглый': ['Дөңгелек', 'Round'], 'Полукруглый': ['Жартылай дөңгелек', 'Half-round'],
    'Код оттенка': ['Түс коды', 'Colour code'],
  };

  const BASE = { kz: new Map(), en: new Map() };
  if (typeof I18N === 'object' && I18N.ru) {
    for (const [key, value] of Object.entries(I18N.ru)) {
      const source = String(value).replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
      if (!source) continue;
      for (const lang of ['kz', 'en']) if (I18N[lang]?.[key] !== undefined) BASE[lang].set(source, String(I18N[lang][key]).replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim());
    }
  }

  const KZ_FIXES = [
    ['парковка блокираторларына','тұрақ бөгегіштеріне'],['парковка блокираторларының','тұрақ бөгегіштерінің'],['парковка блокираторларына','тұрақ бөгегіштеріне'],
    ['парковка блокираторлары','тұрақ бөгегіштері'],['парковка блокираторының','тұрақ бөгегішінің'],['парковка блокираторын','тұрақ бөгегішін'],['парковка блокираторы','тұрақ бөгегіші'],
    ['парковка құлпылары','тұрақ құлыптары'],['парковка құлпын','тұрақ құлпын'],['парковка құлпы','тұрақ құлпы'],['парковка орныңызды','тұрақ орныңызды'],
    ['парковка орындарын','тұрақ орындарын'],['парковка орындары','тұрақ орындары'],['парковка орнына','тұрақ орнына'],['парковка орнын','тұрақ орнын'],['парковка орын','тұрақ орны'],
    ['парковкаға','тұраққа'],['парковкада','тұрақта'],['парковкаларға','тұрақтарға'],['парковкалар','тұрақтар'],['парковканың','тұрақтың'],['парковкасын','тұрағын'],['парковка','тұрақ'],
    ['блокираторларына','бөгегіштеріне'],['блокираторлардан','бөгегіштерден'],['блокираторларға','бөгегіштерге'],['блокираторлардың','бөгегіштердің'],['блокираторлары','бөгегіштері'],['блокираторлар','бөгегіштер'],['блокираторын','бөгегішін'],['блокиратора','бөгегіштің'],['блокираторы','бөгегіші'],['блокиратор','бөгегіш'],
    ['қол парковка шлагбауы','қолмен басқарылатын тұрақ шлагбаумы'],['қол парковка құлпы','қолмен басқарылатын тұрақ құлпы'],['парковка барьері','тұрақ тосқауылы'],['барьерлер','тосқауылдар'],['барьерлерді','тосқауылдарды'],['барьер','тосқауыл'],
    ['кілт астында','толық дайын күйде'],['қол жетімді','қолжетімді'],['монтаждау','орнату'],['монтаж','орнату'],['сервис','қызмет көрсету'],['СОО','сауда орталықтары'],['ЖО','автосервистер']
  ];
  const polish = (text, lang) => {
    if (typeof text !== 'string') return text;
    let result = text;
    if (lang === 'kz') for (const [from, to] of KZ_FIXES) result = result.replaceAll(from, to);
    if (lang === 'en') {
      result = result.replaceAll('Pricelist', 'Price list').replaceAll('parking blockers', 'parking locks').replaceAll('Parking blockers', 'Parking locks').replaceAll('parking bollards', 'parking barriers');
    }
    return result;
  };

  const translatePattern = (source, lang) => {
    const exact = EXTRA[source];
    if (exact) return exact[lang === 'kz' ? 0 : 1];
    const dictionary = BASE[lang];
    if (dictionary?.has(source)) return dictionary.get(source);
    const title = source.match(/^(Промышленные|Секционные|Откатные|Распашные|Роллетные|Панорамные) ворота (URBANLOCK .+?) (\d+[×x]\d+ · \d+)$/);
    if (title) {
      const type = EXTRA[title[1] + ' ворота']?.[lang === 'kz' ? 0 : 1] || translateGateTerm(title[1] + ' ворота', lang);
      return `${type} ${title[2]} ${title[3]}`;
    }
    const modelTitle = source.match(/^(Промышленные|Секционные|Откатные|Распашные|Роллетные|Панорамные) ворота (URBANLOCK .+)$/);
    if (modelTitle) return `${translateGateTerm(modelTitle[1] + ' ворота', lang)} ${modelTitle[2]}`;
    const parts = source.split(' · ');
    if (parts.length > 1) {
      const translated = parts.map(part => EXTRA[part]?.[lang === 'kz' ? 0 : 1] || BASE[lang]?.get(part) || translateGateTerm(part, lang));
      if (translated.every(Boolean)) return translated.join(' · ');
    }
    return null;
  };
  function translateGateTerm(value, lang) {
    const translations = {
      'Промышленные ворота':['Өнеркәсіптік қақпалар','Industrial doors'], 'Секционные ворота':['Секциялық қақпалар','Sectional doors'],
      'Откатные ворота':['Жылжымалы қақпалар','Sliding gates'], 'Распашные ворота':['Айқара ашылатын қақпалар','Swing gates'],
      'Роллетные ворота':['Роллетті қақпалар','Roller shutters'], 'Панорамные ворота':['Панорамалық қақпалар','Panoramic doors'],
      'Противопожарные ворота':['Өртке қарсы қақпалар','Fire doors'], 'Скоростные ворота':['Жоғары жылдамдықты қақпалар','High-speed doors'],
      'Гаражные секционные ворота':['Гаражға арналған секциялық қақпалар','Sectional garage doors'],
      'Со встроенной калиткой':['Кіріктірме есігі бар','With a built-in wicket door'], 'Сэндвич-панель':['Сэндвич-панель','Sandwich panel'],
      'Без заполнения':['Толтырмасыз','Without infill'], 'Торсионные пружины':['Торсиондық серіппелер','Torsion springs'],
      'Пружины растяжения':['Кергіш серіппелер','Extension springs'], 'Разреженный профиль':['Сирек профиль','Open-profile infill'],
      'Комбинированное заполнение':['Аралас толтырма','Combined infill'], 'Автоматический':['Автоматты','Automatic'],
      'Ручной':['Қолмен басқарылатын','Manual'], 'Усиленный':['Күшейтілген','Reinforced'], 'треугольный':['үшбұрышты','triangular'],
      'П-образный':['П-тәрізді','U-shaped'], 'RAL':['RAL','RAL']
    };
    if (translations[value]) return translations[value][lang === 'kz' ? 0 : 1];
    for (const [from, pair] of Object.entries(translations)) value = value.replaceAll(from, pair[lang === 'kz' ? 0 : 1]);
    return value;
  }

  const originals = new WeakMap();
  const attributeOriginals = new WeakMap();
  let applying = false;
  const whitespace = value => [(value.match(/^\s*/) || [''])[0], (value.match(/\s*$/) || [''])[0]];
  function currentLang() {
    const param = new URL(location.href).searchParams.get('lang');
    let stored = '';
    try { stored = localStorage.getItem('urbanlock_lang') || ''; } catch (_) {}
    const browser = (navigator.language || '').toLowerCase().slice(0,2);
    const lang = param || stored || (browser === 'kk' ? 'kz' : browser) || document.documentElement.lang || 'ru';
    return lang === 'kk' ? 'kz' : ['kz','en'].includes(lang) ? lang : 'ru';
  }
  function translatePage(lang = currentLang(), scope = document.body) {
    if (applying || !document.body) return;
    applying = true;
    scope = scope?.nodeType === Node.TEXT_NODE ? scope.parentElement : scope;
    if (!scope) { applying = false; return; }
    const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      const parent = node.parentElement;
      if (!parent || parent.closest('script,style,noscript,textarea,[contenteditable="true"]')) continue;
      const original = originals.get(node) ?? node.nodeValue;
      const trimmed = original.trim();
      if (!trimmed) continue;
      let output = original;
      if (lang !== 'ru') {
        const target = translatePattern(trimmed, lang);
        if (target) {
          originals.set(node, original);
          const [leading, trailing] = whitespace(original);
          output = leading + polish(target, lang) + trailing;
        } else if (lang === 'kz' && parent.closest('[data-i18n],[data-i18n-html]')) {
          output = original;
        }
      }
      if (lang === 'ru' && originals.has(node)) output = originals.get(node);
      else if (lang === 'kz' && parent.closest('[data-i18n],[data-i18n-html]')) output = polish(node.nodeValue, lang);
      if (output !== node.nodeValue) node.nodeValue = output;
    }
    const attributeElements = [];
    if (scope.matches?.('[placeholder],[title],[aria-label],[alt]')) attributeElements.push(scope);
    attributeElements.push(...scope.querySelectorAll('[placeholder],[title],[aria-label],[alt]'));
    for (const element of attributeElements) {
      if (element.matches('[data-i18n-placeholder],[data-i18n-label]')) continue;
      let values = attributeOriginals.get(element);
      if (!values) { values = new Map(); attributeOriginals.set(element, values); }
      for (const attr of ['placeholder','title','aria-label','alt']) {
        if (!element.hasAttribute(attr)) continue;
        const original = values.has(attr) ? values.get(attr) : element.getAttribute(attr);
        const target = lang === 'ru' ? original : translatePattern(original.trim(), lang);
        if (target && target !== original) values.set(attr, original);
        const output = lang === 'ru' && values.has(attr) ? values.get(attr) : target ? polish(target, lang) : original;
        if (element.getAttribute(attr) !== output) element.setAttribute(attr, output);
      }
    }
    const title = scope === document.body ? document.querySelector('title') : null;
    if (title) {
      if (!title.dataset.urbanlockOriginal) title.dataset.urbanlockOriginal = title.textContent;
      const translated = lang === 'ru' ? title.dataset.urbanlockOriginal : translatePattern(title.dataset.urbanlockOriginal.trim(), lang);
      if (translated) title.textContent = polish(translated, lang);
    }
    for (const meta of scope === document.body ? document.querySelectorAll('meta[name="description"],meta[property="og:description"],meta[property="og:title"]') : []) {
      if (!meta.dataset.urbanlockOriginal) meta.dataset.urbanlockOriginal = meta.getAttribute('content') || '';
      const source = meta.dataset.urbanlockOriginal;
      const translated = lang === 'ru' ? source : translatePattern(source.trim(), lang);
      if (translated) meta.setAttribute('content', polish(translated, lang));
    }
    applying = false;
  }

  function setCalculatorLang(lang) {
    if (!['ru','kz','en'].includes(lang)) return;
    document.documentElement.lang = lang;
    try { localStorage.setItem('urbanlock_lang', lang); } catch (_) {}
    const url = new URL(location.href); url.searchParams.set('lang', lang); history.replaceState(null, '', url);
    document.querySelectorAll('[data-site-lang]').forEach(button => button.classList.toggle('active', button.dataset.siteLang === lang));
    translatePage(lang);
    document.dispatchEvent(new CustomEvent('urbanlock:language', {detail:{lang}}));
  }
  document.addEventListener('DOMContentLoaded', () => {
    const lang = currentLang();
    document.documentElement.lang = lang;
    if (document.querySelector('[data-site-lang]')) {
      document.querySelectorAll('[data-site-lang]').forEach(button => button.classList.toggle('active', button.dataset.siteLang === lang));
      document.querySelectorAll('[data-site-lang]').forEach(button => button.addEventListener('click', () => setCalculatorLang(button.dataset.siteLang)));
    }
    translatePage(lang);
  });
  document.addEventListener('click', event => {
    const button = event.target.closest('.lang-btn[data-lang]');
    if (button) queueMicrotask(() => translatePage(button.dataset.lang));
  });
  let translationTimer = 0;
  const pendingRoots = new Set();
  new MutationObserver(records => {
    for (const record of records) for (const node of record.addedNodes) {
      if (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE) pendingRoots.add(node);
    }
    if (!pendingRoots.size || translationTimer) return;
    translationTimer = window.setTimeout(() => {
      translationTimer = 0;
      const lang = currentLang();
      for (const root of pendingRoots) translatePage(lang, root);
      pendingRoots.clear();
    }, 120);
  }).observe(document.body, {subtree:true,childList:true});
  window.translateUrbanlockText = translatePage;
  window.polishUrbanlockTranslation = polish;
  window.translateUrbanlockValue = (value, lang = currentLang()) => {
    if (Array.isArray(value)) return value.map(item => window.translateUrbanlockValue(item, lang));
    if (value && typeof value === 'object') return value.map ? value.map(item => window.translateUrbanlockValue(item, lang)) : value;
    if (typeof value !== 'string' || lang === 'ru') return value;
    const target = translatePattern(value, lang);
    return polish(target || value, lang);
  };
})();
