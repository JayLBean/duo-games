const $ = (q, p = document) => p.querySelector(q),
  $$ = (q, p = document) => Array.from(p.querySelectorAll(q));
const esc = (v) =>
  String(v ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const ico = (name, size = 22) =>
  `<svg class="icon" aria-hidden="true" width="${size}" height="${size}"><use href="#i-${name}"></use></svg>`;
const nb = (act, icon, text = '', style = 'plain', hint = '', extra = '') =>
  `<button type="button" class="${style}" data-nav="${act}" ${hint ? 'aria-label="' + esc(hint) + '" title="' + esc(hint) + '"' : ''} ${extra}>${icon ? ico(icon) : ''}${text ? '<span>' + esc(text) + '</span>' : ''}</button>`;
const main = $('#stage'),
  modal = $('#modal'),
  toastEl = $('#toast');
let toastTimer;
const defaults = ['玩家 A', '玩家 B'];
function closeDialog() {
  modal.close();
  document.body.append(toastEl);
  modal.innerHTML = '';
  modal.className = '';
}
function toast(text) {
  clearTimeout(toastTimer);
  (modal.open ? modal : document.body).append(toastEl);
  toastEl.textContent = text;
  toastEl.hidden = false;
  toastTimer = setTimeout(() => (toastEl.hidden = true), 3650);
}
function dialog(title, html, kind = '') {
  document.body.append(toastEl);
  toastEl.hidden = true;
  modal.className = kind;
  modal.innerHTML = `<div class="modalHead"><h2 id="dialog-title">${esc(title)}</h2>${nb('close', 'x', '', 'circle', '关闭')}</div>${html}`;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
modal.oncancel = (e) => {
  if (e.target !== modal) return;
  e.preventDefault();
  closeDialog();
};
modal.onclick = (e) => {
  if (e.target === modal) {
    const box = modal.getBoundingClientRect();
    if (e.clientX < box.left || e.clientY < box.top || e.clientX > box.right || e.clientY > box.bottom)
      closeDialog();
  }
};

const canonical = 'https://jaylbean.github.io/duo-games/';
const names = [...defaults];
try {
  const saved = JSON.parse(localStorage.getItem('duo-games.names'));
  if (Array.isArray(saved) && saved.length === 2 && saved.every((v) => typeof v === 'string' && v.trim()))
    names.splice(0, 2, ...saved.map((v) => v.slice(0, 10)));
} catch {}
const games = {
  acting: {
    title: '戏精对决',
    intro: '即兴接戏，猜对方演的状态',
    icon: 'mask-happy-fill',
    mount: mountActing,
  },
  sync: { title: '默契电波', intro: '各自盲选，看看有多合拍', icon: 'heart-fill', mount: mountSync },
  trap: { title: '套话陷阱', intro: '不露痕迹，让对方说出暗号', icon: 'detective-fill', mount: mountTrap },
};
let active,
  view = 'hub';
const mascot = (id) => '<span aria-hidden="true" class="buddy buddy-' + id + '"></span>';
function renderNav() {
  const game = games[view];
  const title = game ? game.title : '双人派对';
  $('.brand').innerHTML =
    '<span class="partyIcon">' +
    ico(game ? game.icon : 'game-controller-fill', 40) +
    '</span><h1>' +
    title +
    '</h1>';
  document.title = title + ' · 双人小游戏';
  const full = document.fullscreenEnabled
    ? nb(
        'screen',
        document.fullscreenElement ? 'arrows-in' : 'arrows-out',
        '',
        'navBtn paper square full',
        '切换全屏',
      )
    : '';
  $('#nav').innerHTML = game
    ? nb('hub', 'squares-four', '大厅', 'navBtn paper backHub', '返回大厅') +
      nb('rules', 'question', '玩法', 'navBtn paper', '游戏玩法') +
      nb('settings', 'gear-six', '', 'navBtn paper square', '对局设置') +
      full
    : nb('share', 'qr-code', '扫码玩', 'navBtn paper shareBtn', '扫码玩，分享游戏') +
      nb('settings', 'users-fill', '玩家设置', 'navBtn paper peopleBtn', '玩家设置') +
      full;
}
function hub() {
  const cards = Object.entries(games)
    .map(
      ([id, g]) => `<a class="panel launch launch-${id}" href="#${id}"><span class="halftone"></span>
    <span class="launchPicture">${mascot(id)}</span>
    <span class="launchText"><strong>${g.title}</strong><span>${g.intro.replace('，', '<span class="pause">，</span><wbr>')}</span></span>
    <span class="goArrow">${ico('arrow-right', 26)}</span></a>`,
    )
    .join('');
  main.innerHTML = `<section class="lobby"><h2>${ico('star-four-fill')}今天玩什么？${ico('star-four-fill')}</h2>
    <div class="selection">${cards}</div></section>`;
}
function settingsDialog() {
  dialog(
    '玩家设置',
    `<div class="body settings"><div class="cols">${names.map((name, i) => `<label>玩家 ${i ? 'B' : 'A'}<input autocomplete="off" id="duoName${i}" maxlength="10" value="${esc(name)}"></label>`).join('')}</div>
    <p class="sub">所有游戏共用昵称，记录只保存在当前浏览器。</p>${active?.settingsExtra?.() || ''}</div>
    <div class="bottom">${nb('saveNames', 'check', '保存设置', 'btn yellow')}</div>`,
  );
}
function shareDialog() {
  dialog(
    '手机扫码玩',
    `<div class="body shareBox"><img alt="双人派对网页二维码" width="210" height="210" src="data:image/svg+xml;base64,__QR__"><p>一部手机，两个人一起玩</p>
    <a href="${canonical}">${canonical}</a></div>
    <div class="bottom">${nb('copy', 'copy', '复制链接', 'btn paper')}${navigator.share ? nb('send', 'share-network', '分享', 'btn yellow') : ''}</div>`,
  );
}
function start() {
  if (modal.open) closeDialog();
  active?.destroy?.();
  active = null;
  main.replaceChildren();
  $('#score').replaceChildren();
  toastEl.hidden = true;
  const id = location.hash.slice(1);
  view = Object.hasOwn(games, id) ? id : 'hub';
  const body = document.body;
  body.dataset.view = view;
  delete body.dataset.step;
  renderNav();
  if (view === 'hub') hub();
  else active = games[view].mount({ root: main, names, ico, esc, toast, art: () => mascot(view) });
  main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}
document.addEventListener('click', async (event) => {
  const el = event.target.closest('button[data-nav]');
  if (!el || el.disabled) return;
  switch (el.dataset.nav) {
    case 'hub':
      location.hash = '';
      break;
    case 'close':
      closeDialog();
      break;
    case 'settings':
      settingsDialog();
      break;
    case 'share':
      shareDialog();
      break;
    case 'rules':
      if (active?.howTo) active.howTo();
      else
        dialog(
          games[view].title + '怎么玩？',
          `<div class="body rules"><div class="rulePic">${mascot(view)}<strong>${games[view].title}</strong></div><p class="detailRules">${esc(active.rules)}</p></div><div class="bottom">${nb('close', 'check', '知道了', 'btn yellow')}</div>`,
        );
      break;
    case 'saveNames': {
      const values = [0, 1].map((i) => $('#duoName' + i).value.trim() || defaults[i]);
      if (values[0] === values[1]) return toast('请使用不同昵称，方便区分角色。');
      names.splice(0, 2, ...values);
      try {
        localStorage.setItem('duo-games.names', JSON.stringify(names));
      } catch {}
      active?.applySettings?.();
      closeDialog();
      active?.refresh?.();
      break;
    }
    case 'screen':
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await document.documentElement.requestFullscreen();
      } catch {
        toast('此浏览器无法全屏。');
      }
      break;
    case 'copy':
      try {
        await navigator.clipboard.writeText(canonical);
        toast('游戏链接已复制。');
      } catch {
        const range = document.createRange();
        range.selectNodeContents($('.shareBox a'));
        const sel = getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        toast('已选中链接，请长按复制。');
      }
      break;
    case 'send':
      try {
        await navigator.share({ title: '双人派对', url: canonical });
      } catch (e) {
        if (e.name !== 'AbortError') toast('可以复制链接分享。');
      }
      break;
  }
});
window.addEventListener('hashchange', start);
document.addEventListener('fullscreenchange', renderNav);
start();
