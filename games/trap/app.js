function mountTrap({ root, names, ico, esc, art }) {
  const topics = __TOPICS__;
  const key = 'duo-games.trap.v1';
  const clean = () => ({ round: 1, scores: [0, 0], used: [] });
  let record = clean();
  try {
    Object.assign(record, JSON.parse(localStorage.getItem(key)) || {});
  } catch {}
  const save = () => {
    try {
      localStorage.setItem(key, JSON.stringify(record));
    } catch {}
  };
  let stage = 'topic',
    position = 0,
    index = -1,
    targets = [],
    winner = -1,
    confirming = false;
  const person = (i) => esc(names[i]);
  const first = () => (record.round - 1) % 2;
  const holder = () => (first() + position) % 2;
  const button = (id, title, icon = 'arrow-right', cls = 'btn yellow primary') =>
    `<button type="button" class="${cls}" data-trap="${id}">${ico(icon, 21)}<span>${title}</span></button>`;
  function deal() {
    const last = index;
    let pool = topics.map((_, i) => i).filter((i) => !record.used.includes(i));
    if (!pool.length) {
      record.used = [];
      pool = topics.map((_, i) => i).filter((i) => i !== last);
    }
    index = pool[Math.floor(Math.random() * pool.length)];
    record.used.push(index);
    save();
    targets = topics[index].slice(1);
    if (Math.random() > 0.5) targets.reverse();
    position = 0;
    winner = -1;
    stage = 'topic';
  }
  const badge = (text, icon = 'chats-circle-fill') => `<div class="trapBadge">${ico(icon, 19)}${text}</div>`;
  const topic = () => esc(topics[index][0]);
  function scene() {
    const who = holder();
    if (confirming)
      return [
        badge('重新开始', 'arrow-counter-clockwise'),
        '清空本局记录？',
        '双方的比分和话题记录都会清空。',
        button('cancel', '取消', 'x', 'btn paper') + button('clear', '清空', 'check'),
      ];
    switch (stage) {
      case 'topic':
        return [
          badge('本轮话题'),
          topic(),
          '各自偷看一个词。聊天时，让对方先说出你拿到的词。',
          button('start', person(who) + ' 先看词', 'lock-key-fill'),
        ];
      case 'cover':
        return [
          badge('秘密交接', 'eye-slash'),
          '请交给 ' + person(who),
          '请另一位玩家转身。看完自己的词，再把屏幕给对方看。',
          button('open', '单独看词', 'eye'),
        ];
      case 'secret':
        return [
          badge(person(who) + ' 的秘密任务', 'lock-key-fill'),
          esc(targets[who]),
          '想办法让 ' + person(1 - who) + ' 说出上面这个词。自己不能直接说，也不能拆字提示。',
          button('hide', position ? '藏好，开始聊天' : '藏好，交给对方', 'eye-slash'),
        ];
      case 'chat':
        return [
          badge('两人一起聊'),
          topic(),
          person(first()) + ' 先开口。听到对方说出你的词就喊「中招」，然后一起核对。',
          button('reveal', '揭晓双方任务', 'eye'),
        ];
      case 'judge':
        return [
          badge('核对结果', 'detective-fill'),
          '谁先完成了任务？',
          '点选成功引出目标词的人。都没得手就选平局。',
          targets
            .map((s, i) =>
              button(
                'win' + i,
                person(i) + ' 让 ' + person(1 - i) + ' 说了「' + esc(s) + '」',
                'check',
                'btn paper vote',
              ),
            )
            .join('') + button('tie', '平局，都不加分', 'arrows-left-right', 'plain'),
        ];
      case 'result':
        return [
          badge(winner < 0 ? '平局' : '套话成功', winner < 0 ? 'arrows-left-right' : 'trophy-fill'),
          winner < 0 ? '谁也没上当！' : person(winner) + ' ＋1 分',
          winner < 0
            ? '下次换个话题继续较量。'
            : person(1 - winner) + ' 说出了「' + esc(targets[winner]) + '」。',
          button('next', '换个话题再来'),
        ];
    }
  }
  function paint() {
    const [tag, title, detail, controls] = scene();
    const score = (i) => `<span class="trapPlayer"><b>${person(i)}</b><em>${record.scores[i]}</em></span>`;
    const round = record.round - (stage === 'result' ? 1 : 0);
    root.innerHTML = `<div class="trapPage" data-trap-phase="${stage}">
       <div class="trapScore">${score(0)}<strong>第 ${round} 轮</strong>${score(1)}</div>
       <section class="panel trapBoard ${confirming ? 'confirmTrap' : ''}"><span class="halftone"></span>
       ${art()}<div class="trapBody">${tag}<h2>${title}</h2><p>${detail}</p>
       <div class="trapActions">${controls}</div></div></section>
       <div class="trapFoot">${confirming ? '' : (stage === 'topic' ? button('skip', '换个话题', 'arrows-clockwise', 'plain') : '') + button('reset', '重新开始', 'arrow-counter-clockwise', 'plain')}</div></div>`;
    root.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  function click(e) {
    const el = e.target.closest('[data-trap]');
    if (!el) return;
    const action = el.dataset.trap;
    if (e.detail > 1 && ['open', 'clear', 'reveal'].includes(action)) return;
    if (confirming) {
      if (action === 'clear') {
        record = clean();
        deal();
      } else if (action !== 'cancel') return;
      confirming = false;
    } else if (action === 'reset') confirming = true;
    else if (stage === 'topic' && action === 'skip') deal();
    else if ((stage === 'topic' && action === 'start') || (stage === 'cover' && action === 'open'))
      stage = 'secret';
    else if (stage === 'secret' && action === 'hide') {
      if (position === 0) {
        stage = 'cover';
        position = 1;
      } else stage = 'chat';
    } else if (stage === 'chat' && action === 'reveal') stage = 'judge';
    else if (stage === 'judge' && ['win0', 'win1', 'tie'].includes(action)) {
      winner = action === 'tie' ? -1 : Number(action.at(-1));
      if (winner >= 0) record.scores[winner]++;
      record.round++;
      save();
      stage = 'result';
    } else if (stage === 'result' && action === 'next') deal();
    else return;
    paint();
  }
  function shield() {
    if (document.hidden && stage === 'secret') {
      stage = 'cover';
      paint();
    }
  }
  deal();
  paint();
  root.addEventListener('click', click);
  document.addEventListener('visibilitychange', shield);
  return {
    rules:
      '同一个话题，两个人各有一个秘密词。轮流单独看词，记好以后把屏幕交给对方。\n\n聊天时，设法让对方先说出自己抽到的词。不能自己说出目标词，也不能拆字、拼音或让对方跟读。\n\n对方说中时喊「中招」。揭晓后，两人核对，由成功引出目标词的人得 1 分。没人成功可以判平局。每轮交换先手。',
    refresh: paint,
    destroy() {
      root.removeEventListener('click', click);
      document.removeEventListener('visibilitychange', shield);
      targets = [];
    },
  };
}
