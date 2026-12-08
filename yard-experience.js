(() => {
  const root = document.getElementById('yard-experience');
  if (!root) return;

  root.innerHTML = `
    <svg class="yard-scene" viewBox="0 0 1000 660" role="img" aria-label="Дом с воротами, шлагбаумом и парковочным блокиратором">
      <defs>
        <linearGradient id="yardSky" x2="0" y2="1"><stop stop-color="#83b3a2"/><stop offset="1" stop-color="#d0dfc5"/></linearGradient>
        <linearGradient id="yardDrive" x2="0" y2="1"><stop stop-color="#b9c3ae"/><stop offset="1" stop-color="#6d7b6e"/></linearGradient>
        <linearGradient id="yardWall" x2="0" y2="1"><stop stop-color="#f1e7d2"/><stop offset="1" stop-color="#cbbda5"/></linearGradient>
        <pattern id="yardPavers" width="48" height="26" patternUnits="userSpaceOnUse"><path d="M0 0H48M0 13H48M24 0V13M8 13V26" fill="none" stroke="#536356" stroke-opacity=".24" stroke-width="2"/></pattern>
        <filter id="yardShadow" x="-.3" y="-.3" width="1.6" height="1.8"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#14251b" flood-opacity=".28"/></filter>
      </defs>
      <rect width="1000" height="660" fill="url(#yardSky)"/><circle cx="800" cy="100" r="54" fill="#f4e8b8" opacity=".75"/>
      <path d="M0 285Q150 245 300 280T620 270T1000 260V660H0Z" fill="#738b68"/><path d="M0 350Q220 290 445 340T1000 315V660H0Z" fill="#527553"/>
      <g fill="#315b43"><circle cx="85" cy="238" r="67"/><circle cx="145" cy="254" r="51"/><circle cx="891" cy="238" r="79"/><circle cx="950" cy="267" r="58"/></g><g fill="#648c62"><circle cx="73" cy="215" r="45"/><circle cx="125" cy="232" r="38"/><circle cx="873" cy="208" r="51"/><circle cx="930" cy="239" r="42"/></g>
      <path d="M260 277 420 156 725 156 835 252 835 398 260 398Z" fill="url(#yardWall)" filter="url(#yardShadow)"/><path d="M237 278 414 136 737 136 859 252 835 272 722 174 422 174 260 300Z" fill="#394d40"/><path d="M292 282 431 193 707 193 805 275V397H292Z" fill="#e6d9c0"/>
      <rect x="482" y="270" width="194" height="128" rx="3" fill="#253d32"/><rect x="493" y="281" width="172" height="117" fill="#516d59"/><g class="yard-shutter-panels" transform-box="fill-box" transform-origin="top"><rect x="493" y="281" width="172" height="117" fill="#3d5549" stroke="#b0bda7" stroke-width="4"/><path d="M495 300H663M495 320H663M495 340H663M495 360H663M495 380H663" stroke="#96a796" stroke-width="3"/></g><rect x="425" y="255" width="37" height="84" rx="3" fill="#56745d"/><rect x="435" y="264" width="17" height="28" fill="#b9d0c4"/>
      <path d="M0 461 1000 400V660H0Z" fill="url(#yardDrive)"/><path d="M0 461 1000 400V660H0Z" fill="url(#yardPavers)" opacity=".65"/><path d="M393 399 681 399 909 660H95Z" fill="#899585" opacity=".86"/><path d="M393 399 681 399 909 660H95Z" fill="url(#yardPavers)" opacity=".78"/>
      <g fill="#d6dec5"><rect x="25" y="340" width="14" height="188"/><rect x="145" y="333" width="14" height="157"/><rect x="274" y="324" width="14" height="126"/><rect x="925" y="336" width="14" height="138"/></g><g stroke="#e0e9d6" stroke-width="8"><path d="M0 365 272 344M0 406 272 385M0 447 272 426"/><path d="M940 362 1000 359M940 404 1000 401M940 446 1000 443"/></g>
      <g class="yard-gate" filter="url(#yardShadow)"><rect x="273" y="350" width="12" height="160" rx="4" fill="#24382f"/><rect x="286" y="363" width="122" height="118" rx="3" fill="#3c5549" stroke="#d0d8c8" stroke-width="5"/><path d="M308 368V477M332 368V477M356 368V477M380 368V477" stroke="#aebcae" stroke-width="4"/><path d="M286 388H408M286 413H408M286 438H408" stroke="#859788" stroke-width="3"/></g>
      <g class="yard-boom-arm" filter="url(#yardShadow)"><rect x="603" y="438" width="20" height="61" rx="7" fill="#263c30"/><circle cx="613" cy="446" r="14" fill="#e2e8db"/><rect x="607" y="439" width="278" height="13" rx="6" fill="#f4f0dc"/><path d="M662 439h30l-8 13h-30m75-13h30l-8 13h-30m75-13h30l-8 13h-30" fill="#dc684c"/></g>
      <g class="yard-lock-arm" filter="url(#yardShadow)"><rect x="788" y="474" width="37" height="23" rx="7" fill="#24382f"/><path d="M798 482 809 482 814 450 802 450Z" fill="#dce5d8" stroke="#263d32" stroke-width="4"/></g>
      <g fill="#718d5d"><circle cx="469" cy="419" r="16"/><circle cx="455" cy="435" r="12"/><circle cx="719" cy="421" r="17"/><circle cx="738" cy="438" r="12"/><circle cx="860" cy="495" r="22"/><circle cx="884" cy="512" r="16"/></g>
      <text x="30" y="624" fill="#f5fff7" font-family="Inter,Arial,sans-serif" font-size="17" font-weight="700" opacity=".9">URBANLOCK · УМНЫЙ ДВОР</text>
    </svg>
    <span class="yard-hint">Нажмите на зелёную точку, чтобы изучить оборудование</span>
    <button class="yard-hotspot yard-hotspot-gate" data-yard-item="gate" aria-label="Въездные ворота">↗</button>
    <button class="yard-hotspot yard-hotspot-boom" data-yard-item="boom" aria-label="Шлагбаум">↗</button>
    <button class="yard-hotspot yard-hotspot-lock" data-yard-item="lock" aria-label="Парковочный блокиратор">↗</button>
    <button class="yard-hotspot yard-hotspot-shutter" data-yard-item="shutter" aria-label="Роллетные ворота">↗</button>
    <section class="yard-detail" aria-live="polite" hidden>
      <button class="yard-close" aria-label="Закрыть">×</button><h3></h3><p></p>
      <div class="yard-detail-actions"><button class="yard-toggle"></button><a class="yard-catalog" href="catalog.html">Подробнее</a></div>
    </section>`;

  const products = {
    gate: { title:'Въездные ворота', text:'Надёжная автоматизация въезда на участок. Откройте створки и посмотрите, как меняется проезд.', action:'Открыть ворота', opened:'Закрыть ворота', cls:'gate', url:'gates.html' },
    boom: { title:'Автоматический шлагбаум', text:'Контролирует въезд на территорию и быстро освобождает проезд по команде.', action:'Поднять стрелу', opened:'Опустить стрелу', cls:'boom', url:'booms.html' },
    lock: { title:'Парковочный блокиратор', text:'Автоматически перекрывает место и складывается, когда нужно освободить проезд.', action:'Сложить блокиратор', opened:'Поднять блокиратор', cls:'lock', url:'catalog.html?category=auto' },
    shutter: { title:'Роллетные ворота', text:'Компактное решение для гаража: полотно поднимается вверх, не занимая место перед проёмом.', action:'Открыть полотно', opened:'Закрыть полотно', cls:'shutter', url:'accessories.html' }
  };
  const panel = root.querySelector('.yard-detail');
  const title = panel.querySelector('h3'), text = panel.querySelector('p'), toggle = panel.querySelector('.yard-toggle'), link = panel.querySelector('.yard-catalog');
  let current = null;
  root.addEventListener('click', event => {
    const hotspot = event.target.closest('[data-yard-item]');
    if (hotspot) {
      current = products[hotspot.dataset.yardItem];
      title.textContent = current.title; text.textContent = current.text; link.href = current.url;
      toggle.textContent = root.classList.contains(`is-${current.cls}-open`) ? current.opened : current.action;
      panel.hidden = false;
      return;
    }
    if (event.target.closest('.yard-close')) { panel.hidden = true; return; }
    if (event.target.closest('.yard-toggle') && current) {
      const className = `is-${current.cls}-open`;
      root.classList.toggle(className);
      toggle.textContent = root.classList.contains(className) ? current.opened : current.action;
    }
  });
})();
