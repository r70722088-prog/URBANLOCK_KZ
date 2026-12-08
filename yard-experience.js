(() => {
  const root = document.getElementById('yard-experience');
  if (!root) return;

  const products = {
    gate: {
      title: 'Гаражные ворота',
      subtitle: 'Подъёмная секционная система',
      note: 'Полотно плавно уходит под потолок, освобождая проезд.',
      image: 'assets/alutech-21122.webp',
      aperture: 'left:32%;top:34%;width:52%;height:34%',
      kind: 'door',
      zone: 'left:32%;top:34%;width:52%;height:34%',
      url: 'gates.html'
    },
    boom: {
      title: 'Автоматический шлагбаум',
      subtitle: 'Контроль въезда на территорию',
      note: 'Нажмите прямо на стрелу: она поднимется, открывая проезд.',
      image: 'assets/boom-asb6000.webp',
      kind: 'boom',
      zone: 'left:60%;top:48%;width:40%;height:48%',
      url: 'booms.html'
    },
    lock: {
      title: 'Парковочный блокиратор',
      subtitle: 'Автоматическая защита места',
      note: 'Блокиратор складывается вровень с покрытием и снова перекрывает место.',
      image: 'assets/pl101-11.jpg',
      kind: 'lock',
      zone: 'left:18%;top:16%;width:66%;height:76%',
      url: 'catalog.html?category=auto'
    },
    shutter: {
      title: 'Роллетные ворота',
      subtitle: 'Компактное решение для гаража',
      note: 'Полотно собирается в короб над проёмом. Нажмите на него, чтобы проверить ход.',
      image: 'assets/alutech-66872.webp',
      aperture: 'left:15%;top:8%;width:70%;height:84%',
      kind: 'door shutter',
      zone: 'left:15%;top:8%;width:70%;height:84%',
      url: 'accessories.html'
    }
  };

  root.innerHTML = `
    <div class="yard-overview" aria-label="Интерактивный двор URBANLOCK">
      <img class="yard-overview-photo" src="assets/urbanlock-entrance-hero.webp" alt="Современный дом с автоматическими воротами и шлагбаумом" fetchpriority="high">
      <div class="yard-overview-wash" aria-hidden="true"></div>
      <span class="yard-overview-label"><i></i> УМНЫЙ ДВОР · URBANLOCK</span>
      <p class="yard-overview-hint">Нажмите на оборудование, чтобы приблизить</p>
      <button class="yard-zone yard-zone-gate" data-yard-item="gate" aria-label="Открыть обзор гаражных ворот"></button>
      <button class="yard-zone yard-zone-boom" data-yard-item="boom" aria-label="Открыть обзор шлагбаума"></button>
      <button class="yard-zone yard-zone-lock" data-yard-item="lock" aria-label="Открыть обзор блокиратора"></button>
      <button class="yard-zone yard-zone-shutter" data-yard-item="shutter" aria-label="Открыть обзор роллетных ворот"></button>
      <div class="yard-lock-in-scene" aria-hidden="true"><span></span><i></i><b></b></div>
    </div>
    <section class="yard-focus" hidden aria-live="polite"></section>`;

  const focus = root.querySelector('.yard-focus');
  let current = null;

  function openProduct(key) {
    current = products[key];
    root.classList.add('yard-is-focused');
    focus.innerHTML = `
      <div class="yard-focus-media yard-media-${current.kind.replace(' ', '-')}">
        <img class="yard-focus-photo" src="${current.image}" alt="${current.title}" draggable="false">
        ${current.kind.includes('door') ? `
          <div class="yard-garage-opening" style="${current.aperture}" aria-hidden="true">
            <div class="yard-garage-glow"></div>
            <svg class="yard-car" viewBox="0 0 280 100" aria-hidden="true"><path d="M32 67 45 42q6-12 20-14l39-5 28-19q7-5 18-5h42q11 0 18 9l24 29 15 7q10 4 10 15v13H25V61q0-8 7-11Z" fill="#17231c"/><path d="m111 32 27-19q5-3 13-3h38q8 0 13 6l17 20-108-4Z" fill="#a9c5b1" opacity=".64"/><path d="M36 60h198" stroke="#71d37b" stroke-width="3" opacity=".8"/><circle cx="76" cy="76" r="17" fill="#101812" stroke="#a4b8a4" stroke-width="5"/><circle cx="202" cy="76" r="17" fill="#101812" stroke="#a4b8a4" stroke-width="5"/></svg>
          </div>
          <div class="yard-door-panel" style="${current.aperture}" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><i></i></div>` : ''}
        ${current.kind === 'boom' ? '<div class="yard-boom-hinge" aria-hidden="true"><i class="yard-boom-arm"></i></div>' : ''}
        ${current.kind === 'lock' ? '<div class="yard-lock-motion" aria-hidden="true"><span></span><i></i></div>' : ''}
        <button class="yard-machine-hit" style="${current.zone}" aria-label="${current.title}: нажмите, чтобы открыть или закрыть" aria-pressed="false"></button>
        <button class="yard-back" type="button" aria-label="Вернуться к общему виду"><span aria-hidden="true">←</span> ВЕСЬ ДВОР</button>
        <span class="yard-scene-mark">${current.title}</span>
      </div>
      <div class="yard-focus-copy">
        <div class="yard-focus-index">ОБОРУДОВАНИЕ <span>·</span> URBANLOCK</div>
        <h2>${current.title}</h2>
        <p class="yard-focus-subtitle">${current.subtitle}</p>
        <p class="yard-focus-note">${current.note}</p>
        <p class="yard-touch-state"><span class="yard-state-dot"></span><span class="yard-state-text">Нажмите прямо на оборудование, чтобы запустить</span></p>
        <a class="yard-catalog-link" href="${current.url}">Смотреть модели <span aria-hidden="true">↗</span></a>
      </div>`;
    focus.hidden = false;
  }

  root.addEventListener('click', event => {
    const back = event.target.closest('.yard-back');
    if (back) {
      focus.hidden = true;
      root.classList.remove('yard-is-focused');
      current = null;
      return;
    }
    const zone = event.target.closest('[data-yard-item]');
    if (zone) { openProduct(zone.dataset.yardItem); return; }
    const hit = event.target.closest('.yard-machine-hit');
    if (!hit || !current) return;
    const open = root.classList.toggle('yard-device-open');
    hit.setAttribute('aria-pressed', String(open));
    focus.querySelector('.yard-state-text').textContent = open
      ? 'Открыто · нажмите на оборудование, чтобы закрыть'
      : 'Закрыто · нажмите на оборудование, чтобы открыть';
  });
})();
