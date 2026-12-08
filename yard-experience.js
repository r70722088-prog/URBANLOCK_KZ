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
      image: 'assets/boom-asb6000-closed-v2.png',
      openImage: 'assets/boom-asb6000-open-v2.png',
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
  const overview = root.querySelector('.yard-overview');
  const homeParent = root.parentNode;
  const homeNextSibling = root.nextSibling;
  let current = null;
  let returnFocus = null;

  function closeProduct() {
    if (focus.hidden) return;
    focus.hidden = true;
    overview.inert = false;
    document.body.classList.remove('yard-modal-open');
    root.classList.remove('yard-is-focused', 'yard-device-open');
    if (root.parentNode === document.body && homeParent) {
      homeParent.insertBefore(root, homeNextSibling?.parentNode === homeParent ? homeNextSibling : null);
    }
    delete root.dataset.focus;
    current = null;
    if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
    returnFocus = null;
  }

  function openProduct(key, trigger) {
    current = products[key];
    returnFocus = trigger;
    root.dataset.focus = key;
    focus.classList.toggle('yard-gate-zoom', key === 'gate');
    focus.classList.toggle('yard-boom-zoom', key === 'boom');
    root.classList.remove('yard-device-open');
    root.classList.add('yard-is-focused');
    focus.innerHTML = `
      <div class="yard-focus-media yard-media-${current.kind.replace(/ /g, '-')}">
        <div class="yard-camera">
          <img class="yard-focus-photo" src="${current.image}" alt="${current.title}" draggable="false">
          ${current.openImage ? `<img class="yard-open-photo" src="${current.openImage}" alt="" aria-hidden="true" draggable="false">` : ''}
          ${current.kind === 'door' ? `<img class="yard-door-leaf" src="${current.image}" alt="" aria-hidden="true" draggable="false">` : ''}
          ${current.kind === 'shutter' ? '<div class="yard-door-panel" style="left:15%;top:8%;width:70%;height:84%" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><i></i></div>' : ''}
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
    focus.setAttribute('role', 'dialog');
    focus.setAttribute('aria-modal', 'true');
    focus.setAttribute('aria-label', current.title + ' — интерактивный просмотр');
    focus.setAttribute('tabindex', '-1');
    overview.inert = true;
    document.body.append(root);
    document.body.classList.add('yard-modal-open');
    focus.hidden = false;
    focus.focus({ preventScroll: true });
  }

  root.addEventListener('click', event => {
    const back = event.target.closest('.yard-back');
    if (back) {
      closeProduct();
      return;
    }
    const zone = event.target.closest('[data-yard-item]');
    if (zone) { openProduct(zone.dataset.yardItem, zone); return; }
    const hit = event.target.closest('.yard-machine-hit');
    if (!hit || !current) return;
    const open = root.classList.toggle('yard-device-open');
    hit.setAttribute('aria-pressed', String(open));
    focus.querySelector('.yard-state-text').textContent = open
      ? current.openLabel
      : current.closeLabel;
  });

  window.addEventListener('keydown', event => {
    if (!root.classList.contains('yard-is-focused')) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeProduct();
      return;
    }
    if (event.key !== 'Tab') return;
    const controls = [...focus.querySelectorAll('button:not([disabled]),a[href]')];
    if (!controls.length) return;
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && (document.activeElement === first || document.activeElement === focus)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
})();
