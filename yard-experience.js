(() => {
  const root = document.getElementById('yard-experience');
  if (!root) return;

  const products = {
    gate: {
      title: 'Гаражные ворота',
      subtitle: 'Подъёмная секционная система',
      note: 'Нажмите прямо на створку — она поднимется по направляющим и откроет гараж.',
      image: 'assets/urbanlock-entrance-hero.webp',
      openImage: 'assets/urbanlock-open-garage.png',
      kind: 'door',
      zone: 'left:37%;top:22%;width:52%;height:49%',
      openLabel: 'Ворота подняты · нажмите на створку, чтобы закрыть',
      closeLabel: 'Ворота закрыты · нажмите на створку, чтобы открыть',
      url: 'gates.html'
    },
    boom: {
      title: 'Автоматический шлагбаум',
      subtitle: 'Контроль въезда на территорию',
      note: 'Нажмите прямо на стрелу: шлагбаум поднимется и откроет проезд.',
      image: 'assets/boom-asb6000.webp',
      kind: 'boom',
      zone: 'left:34%;top:24%;width:65%;height:72%',
      openLabel: 'Шлагбаум поднят · нажмите на стрелу, чтобы опустить',
      closeLabel: 'Шлагбаум опущен · нажмите на стрелу, чтобы поднять',
      url: 'booms.html'
    },
    lock: {
      title: 'Парковочный блокиратор',
      subtitle: 'Автоматическая защита места',
      note: 'Нажмите прямо на блокиратор: он сложится вровень с покрытием.',
      image: 'assets/pl101-11.jpg',
      kind: 'lock',
      zone: 'left:18%;top:16%;width:66%;height:76%',
      openLabel: 'Блокиратор сложен · нажмите, чтобы поднять',
      closeLabel: 'Блокиратор поднят · нажмите, чтобы сложить',
      url: 'catalog.html?category=auto'
    },
    shutter: {
      title: 'Роллетные ворота',
      subtitle: 'Компактное решение для гаража',
      note: 'Нажмите прямо на полотно: роллета плавно поднимется над проёмом.',
      image: 'assets/alutech-66872.webp',
      kind: 'shutter',
      zone: 'left:15%;top:8%;width:70%;height:84%',
      openLabel: 'Роллета поднята · нажмите на полотно, чтобы закрыть',
      closeLabel: 'Роллета закрыта · нажмите на полотно, чтобы открыть',
      url: 'accessories.html'
    }
  };

  root.innerHTML = `
    <div class="yard-overview" aria-label="Интерактивный двор URBANLOCK">
      <img class="yard-overview-photo" src="assets/urbanlock-entrance-hero.webp" alt="Современный дом с автоматическими воротами и шлагбаумом" fetchpriority="high">
      <div class="yard-overview-wash" aria-hidden="true"></div>
      <span class="yard-overview-label"><i></i> УМНЫЙ ДВОР · URBANLOCK</span>
      <p class="yard-overview-hint">Нажмите прямо на ворота или шлагбаум</p>
      <button class="yard-zone yard-zone-gate" data-yard-item="gate" aria-label="Приблизить гаражные ворота"></button>
      <button class="yard-zone yard-zone-boom" data-yard-item="boom" aria-label="Приблизить шлагбаум"></button>
      <button class="yard-zone yard-zone-lock" data-yard-item="lock" aria-label="Приблизить парковочный блокиратор"></button>
      <button class="yard-zone yard-zone-shutter" data-yard-item="shutter" aria-label="Приблизить роллетные ворота"></button>
      <div class="yard-lock-in-scene" aria-hidden="true"><span></span><i></i><b></b></div>
    </div>
    <section class="yard-focus" hidden aria-live="polite"></section>`;

  const focus = root.querySelector('.yard-focus');
  let current = null;

  function openProduct(key) {
    current = products[key];
    root.dataset.focus = key;
    focus.classList.toggle('yard-gate-zoom', key === 'gate');
    root.classList.remove('yard-device-open');
    root.classList.add('yard-is-focused');
    focus.innerHTML = `
      <div class="yard-focus-media yard-media-${current.kind.replace(/ /g, '-')}">
        <div class="yard-camera">
          <img class="yard-focus-photo" src="${current.image}" alt="${current.title}" draggable="false">
          ${current.openImage ? `<img class="yard-open-photo" src="${current.openImage}" alt="" aria-hidden="true" draggable="false">` : ''}
          ${current.kind === 'door' ? `<img class="yard-door-leaf" src="${current.image}" alt="" aria-hidden="true" draggable="false">` : ''}
          ${current.kind === 'shutter' ? '<div class="yard-door-panel" style="left:15%;top:8%;width:70%;height:84%" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><i></i></div>' : ''}
          ${current.kind === 'boom' ? '<div class="yard-boom-hinge" aria-hidden="true"><i class="yard-boom-arm"></i></div>' : ''}
          ${current.kind === 'lock' ? '<div class="yard-lock-motion" aria-hidden="true"><span></span><i></i></div>' : ''}
          <button class="yard-machine-hit" style="${current.zone}" aria-label="${current.title}: нажмите прямо на оборудование, чтобы открыть или закрыть" aria-pressed="false"></button>
        </div>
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
      root.classList.remove('yard-is-focused', 'yard-device-open');
      delete root.dataset.focus;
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
      ? current.openLabel
      : current.closeLabel;
  });
})();
