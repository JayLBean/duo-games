// Each round stays in memory. Only settings, scores and used questions survive a refresh.
function mountActing({ names }) {
  const btn = (...args) => nb(...args).replace('data-nav=', 'data-act=');
  const controller = new AbortController();
  const { signal } = controller;
  const moods = __MOODS__,
    scenes = __SCENES__;
  const types = [...new Set(scenes.map((row) => row[0]))];
  const key = 'duo-games.acting.v2';
  const fresh = () => ({
    round: 1,
    turn: 0,
    scores: [0, 0],
    autoSwap: true,
    categories: [...types],
    seenMoods: [],
    seenScenes: [],
  });
  const match = fresh();
  try {
    Object.assign(match, JSON.parse(localStorage.getItem(key)) || {});
  } catch {}
  if (!match.categories?.some((cat) => types.includes(cat))) match.categories = [...types];
  match.categories = types.filter((t) => match.categories.includes(t));
  const name = (i) => names[i];
  let step = 'ready',
    word = null,
    scene = null,
    roleIndex = -1,
    choices = [],
    chosen = -1;
  const actor = () => esc(name(match.turn)),
    partner = () => esc(name(1 - match.turn));
  function save() {
    // A refresh at the result should retain the point without offering a second submission.
    const data = { ...match };
    if (step === 'result') {
      data.round++;
      if (data.autoSwap) data.turn = 1 - data.turn;
    }
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch {}
  }
  const nextButton = (act, text, icon = 'arrow-right', disabled = false) =>
    btn(act, icon, text, 'btn yellow primary', '', disabled ? 'disabled' : '');
  const tile = (i = 0) => '<span aria-hidden="true" class="actorArt' + (i ? ' detective' : '') + '"></span>';
  const fill = '<span class="halftone" aria-hidden="true"></span>';
  const categoryName = () =>
    match.categories.length === types.length
      ? '全部情景'
      : match.categories.length === 1
        ? match.categories[0] + '情景'
        : '已选 ' + match.categories.length + ' 类情景';
  const scenePool = () => scenes.filter((s) => match.categories.includes(s[0]));
  function navigation() {
    const score = $('#score');
    const player = (i) => {
      const perform = i === match.turn;
      return `<div class="person p${i}"><span class="face">${ico(i ? 'smiley' : 'smiley-wink', 50)}</span><div class="personText"><strong>${esc(name(i))}</strong><small>${ico(perform ? 'mask-happy-fill' : 'detective-fill', 17)}${perform ? '表演' : '猜词'}</small></div></div>`;
    };
    const stages = {
      secret: '看词',
      cover: '看词',
      cast: '选角',
      perform: '表演中',
      guess: '猜词',
      result: '已揭晓',
    };
    score.classList.toggle('many', match.round > 9 || match.scores.some((x) => x >= 10));
    score.innerHTML = `${player(0)}<div class="points" aria-label="第 ${match.round} 轮，比分 ${match.scores[0]} 比 ${match.scores[1]}"><em>${match.scores[0]}</em><div class="round"><b>第 ${match.round} 轮</b>${step === 'ready' ? btn('swap', 'arrows-left-right', '', 'swap', '交换角色') : '<small>' + stages[step] + '</small>'}</div><em>${match.scores[1]}</em></div>${player(1)}`;
  }
  function ticket(content, side = 0, extra = '') {
    return `<section class="panel ticket ${extra}">${fill}<div class="ticketArt">${tile(side)}</div><div class="ticketMain">${content}</div></section>`;
  }
  const tag = (icon, text) => `<div class="actTag">${ico(icon, 19)}${text}</div>`;
  function readyMarkup() {
    const deck = step === 'cover';
    return (
      ticket(
        `${tag('eye-slash', '仅表演者可见')}
      <h2>${actor()}<br>请单独看屏幕</h2>
      <p>${partner()} 先转身，等词藏好再一起选角。</p>
      ${nextButton(deck ? 'uncover' : 'deal', deck ? '继续看词' : '抽取状态词', deck ? 'eye' : 'cards-three-fill')}`,
        0,
        'welcomeTicket',
      ) +
      (deck
        ? ''
        : `<div class="footline actFilter">${btn('filter', 'film-slate-fill', categoryName(), 'plain modeButton')}<span class="divider"></span><span>${scenePool().length} 个情景 · ${moods.length} 种状态</span></div>`)
    );
  }
  function secretMarkup() {
    return (
      ticket(
        `${tag('lock-key-fill', actor() + ' 的秘密状态')}
      <h2 class="secretWord">${esc(word[0])}</h2><p class="tipLine">${esc(word[1])}</p>
      <div class="actRow">${btn('changeWord', 'arrows-clockwise', '换个词', 'btn paper')}${nextButton('conceal', '藏好词，抽情景', 'eye-slash')}</div>`,
        0,
        'secretTicket',
      ) + '<p class="stageHint">记住这个状态，接下来用动作和语气演出来。</p>'
    );
  }
  function roleMarkup(i, live) {
    const picked = roleIndex === i;
    const assigned = picked ? actor() : partner();
    const cls =
      roleIndex < 0 ? 'waitingRole' : (picked ? match.turn : 1 - match.turn) === 0 ? 'roleA' : 'roleB';
    const open = live
      ? '<div class="rolePick ' + cls + '">'
      : '<button type="button" class="rolePick ' +
        cls +
        '" data-act="role" data-value="' +
        i +
        '" aria-pressed="' +
        picked +
        '">';
    const caption = roleIndex < 0 ? '选这个角色' : assigned + (picked ? ' · 表演' : ' · 搭档');
    return `${open}${roleIndex < 0 ? '<span class="unsetRole">' + ico('hand-pointing-fill', 22) + '</span>' : tile(!picked)}
       <span class="roleCopy"><small>${caption}</small><strong>${esc(scene[2 + i])}</strong></span>
       ${!live && picked ? ico('check-circle-fill', 24) : ''}${live ? '</div>' : '</button>'}`;
  }
  function sceneMarkup() {
    const live = step === 'perform';
    return `<section class="panel sceneBoard ${live ? 'onAir' : ''}">${fill}
      <div class="sceneTop">${tag(live ? 'film-slate-fill' : 'ticket-fill', live ? '即兴表演中' : esc(scene[0]) + '情景')}
      ${live ? btn('recast', 'arrows-left-right', '重新选角', 'plain compact') : btn('changeScene', 'arrows-clockwise', '换个情景', 'plain compact')}</div>
      <div class="sceneInfo"><h2>${esc(scene[1])}</h2><p>${esc(scene[4])}</p></div>
      <div class="casting"><div class="castInstruction">${live ? '各自代入角色，自由接戏' : actor() + '，你想演谁？'}</div>
      <div class="roleDuo">${roleMarkup(0, live)}${roleMarkup(1, live)}</div></div>
    </section>
    <div class="actRow">${live ? nextButton('finish', '演完了，开始猜词', 'flag-checkered-fill') : nextButton('perform', '开始表演', 'film-slate-fill', roleIndex < 0)}</div>
    <p class="stageHint">${live ? '不限时。表演者别说出状态词，搭档照常接戏。' : '状态词已藏好，两个人可以一起看屏幕了。'}</p>`;
  }
  function guessMarkup() {
    const buttons = choices
      .map(
        (label, i) =>
          `<button type="button" class="optionPick" data-act="option" aria-pressed="${i === chosen}" data-value="${i}"><span class="letter" aria-hidden="true">${'ABCDEF'[i]}</span><strong>${esc(label)}</strong><span class="optionMark">${ico('check-circle-fill', 23)}</span></button>`,
      )
      .join('');
    return `<section class="panel guessBoard">${fill}
      <div class="guessHeading">${tile(1)}<div>${tag('detective-fill', partner() + ' 来猜')}<h2>对方演的是什么状态？</h2></div></div>
      <div class="optionGrid">${buttons}</div>
    </section><div class="actRow">${nextButton('submit', '确认答案', 'check-fat-fill', chosen === -1)}</div>`;
  }
  function resultMarkup() {
    const win = choices[chosen] === word[0];
    return (
      ticket(
        `${tag(win ? 'confetti-fill' : 'lightbulb-fill', win ? partner() + ' 猜对了，＋1 分！' : '这次没猜中')}
      <div class="answerCaption">${win ? '表演的状态是' : '正确答案是'}</div>
      <h2 class="revealedWord">${esc(word[0])}</h2>
      ${win ? '' : '<p class="wrongWord">' + partner() + ' 选了「' + esc(choices[chosen]) + '」</p>'}
      <p class="tipLine">${esc(word[1])}</p>`,
        win ? 0 : 1,
        'winTicket ' + (win ? 'victory' : 'nearly'),
      ) +
      `<div class="actRow">${nextButton('next', '下一轮', 'arrow-right')}</div>
      <p class="stageHint">下一轮由 ${match.autoSwap ? partner() : actor()} 表演</p>`
    );
  }
  function paint(focus = true) {
    document.body.dataset.step = step;
    navigation();
    const markup = {
      ready: readyMarkup,
      secret: secretMarkup,
      cover: readyMarkup,
      cast: sceneMarkup,
      perform: sceneMarkup,
      guess: guessMarkup,
      result: resultMarkup,
    };
    main.innerHTML = `<div class="actPage">${markup[step]()}</div>`;
    if (focus) main.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  function clearStep() {
    step = 'ready';
    word = scene = null;
    choices = [];
    chosen = roleIndex = -1;
  }
  function advanceRound() {
    match.round++;
    if (match.autoSwap) match.turn = 1 - match.turn;
    clearStep();
    save();
  }
  function drawFrom(pool, usedKey, previous) {
    const seen = match[usedKey],
      key = usedKey === 'seenMoods' ? 0 : 1;
    let fresh = pool.filter((row) => !seen.includes(row[key]) && row !== previous);
    if (!fresh.length) {
      match[usedKey] = seen.filter((label) => !pool.some((row) => row[key] === label));
      fresh = pool.filter((s) => s !== previous);
    }
    const item = fresh[Math.floor(Math.random() * fresh.length)];
    match[usedKey].push(item[key]);
    save();
    return item;
  }
  function drawScene() {
    const safe = scenePool().filter((row) => row.slice(1).every((s) => !s.includes(word[0])));
    scene = drawFrom(safe, 'seenScenes', scene);
    roleIndex = -1;
  }
  function shuffle(items) {
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  }
  function howTo() {
    dialog(
      '戏精对决怎么玩？',
      `<div class="body rules actRules"><div class="rulePic">${tile()}<strong>一个演，另一个猜</strong>${tile(1)}</div>
    <p><b>单独看词</b>猜词的人先转身，表演者独自抽取状态词。记住它，别在表演时直接说出来。</p>
    <p><b>一起选角</b>藏好词后，两人一起看情景。表演者先选一个角色，搭档演另一个。</p>
    <p><b>自由接戏</b>表演者把抽到的状态演出来，搭档自然回应。不限时，演尽兴了再结束。</p>
    <p><b>六选一</b>表演结束后才出现选项。猜词的人选一个并确认，猜对得 1 分。默认下一轮交换分工。</p></div>
    <div class="bottom">${nb('close', 'check', '知道了', 'btn yellow')}</div>`,
    );
  }
  function settingsExtra() {
    return `<label class="toggle"><input type="checkbox" id="actSwap" ${match.autoSwap ? 'checked' : ''}>每轮自动交换表演和猜词角色</label>
       ${btn('reset', 'arrow-counter-clockwise', '重置比分和抽题记录', 'plain warn')}`;
  }
  function filterDialog() {
    dialog(
      '想演哪类情景？',
      `<div class="body">
      <div class="filterIntro"><span>可多选，至少保留一类</span>${btn('allCats', 'check', '全选', 'plain')}</div>
      <div class="categoryGrid">${types.map((cat, i) => `<label><input type="checkbox" data-cat="${i}" ${match.categories.includes(cat) ? 'checked' : ''}><span>${esc(cat)}</span><small>${scenes.filter((s) => s[0] === cat).length} 个</small></label>`).join('')}</div>
      </div><div class="bottom"><span class="selectedCount" aria-live="polite"></span>${btn('saveCats', 'check', '确定', 'btn yellow')}</div>`,
    );
    for (const el of $$('[data-cat]', modal)) el.onchange = updateCategories;
    updateCategories();
  }
  function updateCategories() {
    const checked = $$('[data-cat]:checked', modal).map((el) => types[+el.dataset.cat]);
    $('[data-act=allCats] span', modal).textContent = checked.length === types.length ? '清空选择' : '全选';
    $('[data-act=saveCats]', modal).disabled = !checked.length;
    $('.selectedCount', modal).textContent =
      '已选 ' + scenes.filter((s) => checked.includes(s[0])).length + ' 个情景';
  }
  function confirmReset() {
    dialog(
      '重新计分？',
      `<div class="body"><p>清空双方比分和抽题记录，回到第 1 轮。昵称和情景分类会保留。</p></div>
    <div class="bottom">${nb('close', '', '取消', 'btn paper')}${btn('clear', 'check', '清零', 'btn yellow')}</div>`,
    );
  }
  document.addEventListener(
    'click',
    (e) => {
      const el = e.target.closest('button[data-act]');
      if (!el || el.disabled) return;
      const action = el.dataset.act,
        i = Number(el.dataset.value);
      if (e.detail > 1 && ['finish', 'deal', 'submit', 'perform', 'next'].includes(action)) return;
      switch (action) {
        case 'reset':
          confirmReset();
          return;
        case 'clear':
          closeDialog();
          clearStep();
          Object.assign(match, { scores: [0, 0], turn: 0, round: 1, seenMoods: [], seenScenes: [] });
          save();
          break;
        case 'filter':
          if (step === 'ready') filterDialog();
          return;
        case 'allCats': {
          const cats = $$('[data-cat]', modal);
          const value = !cats.every((c) => c.checked);
          cats.forEach((c) => (c.checked = value));
          updateCategories();
          return;
        }
        case 'saveCats': {
          const selected = $$('[data-cat]:checked', modal).map((el) => types[+el.dataset.cat]);
          if (!selected.length) return toast('至少选一类情景吧。');
          match.categories = selected;
          save();
          closeDialog();
          break;
        }
        case 'swap':
          if (step !== 'ready') return;
          match.turn = 1 - match.turn;
          save();
          break;
        case 'deal':
        case 'changeWord':
          if (step !== (action === 'deal' ? 'ready' : 'secret')) return;
          word = drawFrom(moods, 'seenMoods', word);
          step = 'secret';
          break;
        case 'uncover':
          if (step !== 'cover') return;
          step = 'secret';
          break;
        case 'conceal':
          if (step !== 'secret') return;
          drawScene();
          step = 'cast';
          break;
        case 'changeScene':
          if (step !== 'cast') return;
          drawScene();
          break;
        case 'role':
          if (step !== 'cast' || ![0, 1].includes(i)) return;
          roleIndex = i;
          $('.roleDuo').innerHTML = roleMarkup(0, false) + roleMarkup(1, false);
          $('[data-act=perform]').disabled = false;
          $$('[data-act=role]')[i].focus({ preventScroll: true });
          return;
        case 'perform':
          if (step !== 'cast' || roleIndex < 0) return;
          step = 'perform';
          break;
        case 'recast':
          if (step !== 'perform') return;
          step = 'cast';
          break;
        case 'finish':
          if (step !== 'perform') return;
          choices = shuffle([word[0], ...word[2]]);
          step = 'guess';
          chosen = -1;
          break;
        case 'option':
          if (step !== 'guess' || !choices[i]) return;
          chosen = i;
          $$('[data-act=option]', main).forEach((o, j) => o.setAttribute('aria-pressed', String(j === i)));
          $('[data-act=submit]', main).disabled = false;
          return;
        case 'submit':
          if (step !== 'guess' || chosen < 0) return;
          if (choices[chosen] === word[0]) match.scores[1 - match.turn]++;
          step = 'result';
          save();
          break;
        case 'next':
          if (step !== 'result') return;
          advanceRound();
          break;
        default:
          return;
      }
      paint();
    },
    { signal },
  );
  function shield() {
    if (step !== 'secret') return;
    step = 'cover';
    paint(false);
  }
  document.addEventListener(
    'visibilitychange',
    () => {
      if (document.hidden) shield();
    },
    { signal },
  );
  window.addEventListener('pagehide', shield, { signal });
  paint(false);
  return {
    howTo,
    settingsExtra,
    applySettings() {
      match.autoSwap = $('#actSwap').checked;
      save();
    },
    refresh() {
      paint();
    },
    destroy() {
      controller.abort();
      clearStep();
    },
  };
}
