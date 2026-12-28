function mountSync({ root, names, ico, esc, art, toast }) {
  const questions = [
    ['给生活加个快捷键，你选哪个？', '一键收拾好房间', '一键做出想吃的饭'],
    ['白送你一个小时，怎么用？', '今晚多玩一小时', '明早多睡一小时'],
    ['有台机器能永久消灭一种烦恼。', '再也不用找丢的东西', '再也不用等排队叫号'],
    ['新房多了一个小房间，怎么改？', '铺满软垫的放空角', '隔音超好的迷你歌房'],
    ['哪种天气特权更合你心意？', '出门总有一片阴凉', '回家总有一场好睡的雨'],
    ['给家里添件有脾气的家具。', '天天夸你穿得好的镜子', '拦着你熬夜的床'],
    ['今天的通勤路上只能保留一项。', '车上永远能坐到窗边', '过路口一路都是绿灯'],
    ['哪种小幸运更让你开心？', '每次洗衣都能摸出零钱', '每次拆包裹都有小赠品'],
    ['让一个日常动作彻底消失。', '起床后不用整理头发', '吃完饭不用刷锅洗碗'],
    ['给自己的日历改个规则。', '每周三下午都放假', '每个月多一个三天长假'],

    ['两个人一起迷路了，你想怎么办？', '直接找个路人问路', '顺着看起来好走的路逛'],
    ['碰到叫不出名字的熟人，你会？', '先聊两句，边聊边想', '直接承认，请对方提醒'],
    ['朋友突然说有惊喜给你。', '立刻要三条线索', '把悬念留到最后一秒'],
    ['刚认识的人问起你的爱好。', '聊聊最近刚入的坑', '讲个小时候的拿手绝活'],
    ['聚餐最后剩一块最爱吃的菜。', '问一圈还有谁想吃', '换个话题等别人先动筷'],
    ['要给多年好友庆生，你来安排。', '约最亲的几个人吃顿饭', '两个人偷偷去趟陌生小城'],
    ['冷场时你愿意拥有哪张救场牌？', '讲什么都能逗人笑', '问什么都能让人打开话匣子'],
    ['有人在街上认错了你，还喊得很响。', '顺势挥挥手再解释', '指指自己，等对方看清'],
    ['你更想收到朋友寄来的什么？', '有旁白的一分钟日常录像', '写满近况的手绘明信片'],
    ['好朋友上台表演，给你留了两个位置。', '第一排，负责带头鼓掌', '后台，负责递水打气'],

    ['旅行时只能带走一种纪念。', '当地人才知道的食谱', '整条老街的声音录音'],
    ['明天有人包下全场，请你去玩。', '打烊后的海洋馆', '清晨刚开门的游乐园'],
    ['坐上夜班列车，醒来想看到什么？', '贴着车窗掠过的海浪', '第一束光照亮的雪山'],
    ['在新城市多出半天，你去哪儿？', '钻进当地最大的菜市场', '沿河走到最远的一座桥'],
    ['有家旅店只能订到这两间。', '屋顶能看银河的阁楼', '推开门就能泡脚的温泉房'],
    ['行程里只能安排一次日出。', '半夜出发徒步上山看', '裹着被子从阳台上看'],
    ['两张免费车票，你更想怎么用？', '随便上车，终点再下', '去上次没玩够的老地方'],
    ['雨把野餐计划打乱了。', '改去逛一座小博物馆', '客厅铺块布，照常野餐'],
    ['走进一座只能选一条路的小镇。', '每扇窗都飘出音乐的小巷', '每个转角都有猫的石阶'],
    ['旅行团只剩两种导游可选。', '熟知每栋老房子的八卦', '知道每个摊位的隐藏菜单'],

    ['小摊为你保留了最后一份。', '边缘焦脆的煲仔饭锅巴', '刚出炉面包的柔软中心'],
    ['从今以后，哪一口永远留给你？', '西瓜正中间的第一勺', '火锅最后一颗吸饱汤的丸子'],
    ['夜里突然饿了，厨房只剩两样。', '热腾腾的番茄鸡蛋面', '冰凉的酸奶加一大碗水果'],
    ['最爱的店推出一张终身卡。', '每次都能吃到限定新品', '停产的老味道随时能点'],
    ['饭桌上突然多了个空盘子，想加什么？', '一大盘酥脆炸物', '一碟开胃酸辣小菜'],
    ['整条街只能保留一种香味。', '早晨现磨咖啡的香气', '傍晚烤红薯的甜香'],
    ['朋友带你去吃一顿神秘晚餐。', '全程闭眼，吃完再猜菜名', '只看菜名，自己挑个大冒险'],
    ['要开家两个人的小店，你选哪种？', '天亮就卖完的早餐铺', '半夜才开灯的糖水店'],
    ['冰箱里有个永远补满的格子。', '装满当季最甜的水果', '装满世界各地的冰淇淋'],
    ['好吃的那一口，你通常怎么安排？', '趁最饿的时候先吃掉', '留到最后慢慢收尾'],

    ['你能悄悄听懂一种语言。', '猫在窗台上开会的内容', '大树对整条街的观察'],
    ['选一项每天能用十分钟的能力。', '暂停时间，自己照常活动', '退回十分钟前，重新来一次'],
    ['哪种门会让你更常出门？', '能通往任意一家书店的门', '能通往任意一片沙滩的门'],
    ['你能看见一个平时看不见的数字。', '今天有多少次擦肩而过的巧合', '这辈子已经让多少人笑过'],
    ['下雨天，你突然学会了一招。', '把雨滴变成会弹的音符', '踩着水洼跳到下一个路口'],
    ['有个按钮只能按一次。', '重温过去最开心的一整天', '偷看未来普通的一整天'],
    ['一觉醒来，你的画有了魔法。', '画出的食物能吃', '画出的风景能进去逛'],
    ['你可以借一双特别的眼睛。', '看见老物件最早的样子', '看见新种子长大后的样子'],
    ['挑一种不太正经的飞行方式。', '撑伞跟着风慢慢飘', '坐在会冲刺的购物车里'],
    ['给自己配一位超能力搭档。', '能找到所有捷径的鸽子', '能猜中所有口味的仓鼠'],

    ['手机只能留下一种老消息。', '当年笑到停不下来的群聊', '某个人认真发来的长语音'],
    ['两个人约好一天不用手机。', '交换手写小纸条', '定好碰头地点，各逛各的'],
    ['给每天的对话添个特效。', '说到重点，背后自动打光', '讲完笑话，远处传来掌声'],
    ['你更喜欢哪种报喜方式？', '一接通电话就直奔主题', '发张有线索的照片让人猜'],
    ['朋友把十分钟的语音发错给你。', '提醒一句，然后等下文', '问问能不能听个开头'],
    ['聊天可以撤回一种小失误。', '说完才想到更好的回答', '按下发送才发现的错别字'],
    ['一周只能发一种表情，你怎么选？', '自己现场拍的夸张表情', '一本正经的小动物照片'],
    ['你和搭档要定一个秘密暗号。', '谁都听不懂的自创词', '普通到没人注意的一句话'],
    ['每天有人给你发一句专属提醒。', '今天最值得期待的小事', '昨天你做得不错的一件事'],
    ['有座电话亭只能拨一通电话。', '给十年前的自己支个招', '向十年后的自己请个教'],

    ['魔法学校只剩两门选修课。', '把云捏成想要的形状', '教小动物合唱和声'],
    ['给新发现的星球留点地球特色。', '铺一条热闹的夜市街', '建一座四季分明的公园'],
    ['住进童话小屋，想要哪位邻居？', '会修东西的迷你巨人', '会烤饼干的喷火小龙'],
    ['海底城市招聘，你想去做什么？', '给鲸鱼设计巡游路线', '给水母编排灯光秀'],
    ['梦里有家店，每晚可以领一次。', '续上昨晚没做完的梦', '随机抽一场全新的梦'],
    ['你捡到一枚能换身份的硬币。', '当一天古代酒楼的说书人', '当一天未来太空港的领航员'],
    ['森林里有两条路通向宝藏。', '跟着一串会眨眼的蘑菇', '让一只爱跑调的鸟带路'],
    ['月亮请你去做一份兼职。', '替地球挑今晚的月色', '给飞过的流星登记愿望'],
    ['小怪兽来借住，你只养得起一只。', '专吃灰尘，睡觉会打鼓', '专吃噪声，高兴会喷彩纸'],
    ['一辆空马车来接你，今晚去哪儿？', '城堡屋顶的面具舞会', '山谷萤火虫的露天晚宴'],

    ['可以从零学会一件乐器。', '能带着去旅行的吉他', '能让全屋跟着震的架子鼓'],
    ['两人参加综艺，你想接哪一关？', '看图编出一分钟故事', '用动作让搭档猜电影'],
    ['电影院为你开一场专场。', '最爱的老电影，演员来聊幕后', '没看过的新片，由你决定结尾'],
    ['翻出一本空白相册，你想怎么填？', '每年挑一张最好看的合影', '专收没摆好姿势的抓拍'],
    ['全城都能参赛，你来选个项目。', '一本正经讲冷笑话', '凭记忆画出街边小店'],
    ['今晚有两张前排票，你去哪场？', '能跟着大合唱的露天演出', '能上台当助手的近景魔术'],
    ['要和搭档组队参加才艺秀。', '排一支动作整齐的双人舞', '演一段随时能改词的小品'],
    ['让一件老玩具重新流行起来。', '一群人满院子踢的毽子', '坐一下午也拼不完的拼图'],
    ['假期只能练成一种小本领。', '随手画出很像本人的漫画', '记住每个人最爱喝的饮料'],
    ['周末想给自己留点作品。', '剪一部三分钟的生活短片', '做一件歪歪扭扭的陶器'],

    ['给两个人的家定一条新规矩。', '周五晚餐必须尝点没吃过的', '周日早晨谁都不能设闹钟'],
    ['工作忙完多出十分钟，先干什么？', '去窗边看一会儿人来人往', '戴上耳机听两首收藏的歌'],
    ['家门口要新开一家小店。', '能坐到深夜的旧书店', '能现场做点心的烘焙坊'],
    ['只能为今后的自己留下一份记录。', '每天醒来第一件想做的事', '每天睡前最后一次笑的原因'],
    ['今天可以让一种麻烦自动解决。', '选出所有人都满意的餐厅', '找出大家都有空的那个周末'],
    ['哪一种默契更让你心里一亮？', '同时说出一句一模一样的话', '一个眼神就知道该撤了'],
    ['有人送你一张永久免费券。', '每周一次全身按摩', '每天一束自己挑的鲜花'],
    ['搬到新地方，最先布置哪个角落？', '朋友来了就能坐下的大餐桌', '自己窝一整天也舒服的窗边'],
    ['把今年最满意的一天做成纪念品。', '晃一晃就重现那天的水晶球', '一打开就闻到那天气味的盒子'],
    ['明天有一整天空白，今晚怎么过？', '把最想做的三件事排好顺序', '什么都不定，等自然醒再说'],
  ];

  const key = 'duo-games.sync.v1';
  const fresh = () => ({ total: 0, same: 0, streak: 0 });
  let stats = fresh();
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (
      saved &&
      [saved.total, saved.same, saved.streak].every((n) => Number.isSafeInteger(n) && n >= 0) &&
      saved.streak <= saved.same &&
      saved.same <= saved.total
    ) {
      stats = { total: saved.total, same: saved.same, streak: saved.streak };
    }
  } catch {}
  function save() {
    // Only aggregate scores survive leaving the game. Never persist either choice.
    try {
      localStorage.setItem(key, JSON.stringify(stats));
    } catch {}
  }
  let bag = [],
    current = -1,
    phase = 'first',
    picks = [],
    confirming = false;
  function deal() {
    if (!bag.length) {
      bag = questions.map((_, i) => i);
      for (let i = bag.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [bag[i], bag[j]] = [bag[j], bag[i]];
      }
      if (bag.at(-1) === current) [bag[0], bag[bag.length - 1]] = [bag[bag.length - 1], bag[0]];
    }
    current = bag.pop();
    picks = [];
    phase = 'first';
  }
  const person = (i) =>
    esc(names[i] || (i ? '玩家 B' : '玩家 A')) + (names[0] === names[1] ? (i ? ' B' : ' A') : '');
  const badge = (icon, label) =>
    '<div class="sync-badge">' + ico(icon, 17) + '<span>' + label + '</span></div>';
  const illustration = () => '<div class="sync-art" aria-hidden="true">' + art() + '</div>';
  const dots = '<span class="halftone" aria-hidden="true"></span>';
  const button = (id, label, icon, cls = 'plain') =>
    '<button type="button" class="' +
    cls +
    '" data-sync="' +
    id +
    '">' +
    ico(icon, 20) +
    '<span>' +
    label +
    '</span></button>';
  const primary = (id, label, icon) => button(id, label, icon, 'btn yellow primary');
  function score() {
    const count = stats.total + (phase === 'result' ? 0 : 1);
    const percent = stats.total ? Math.round((100 * stats.same) / stats.total) + '%' : '待揭晓';
    return (
      '<div class="sync-score"><div>默契率<strong class="' +
      (stats.total ? '' : 'sync-empty') +
      '">' +
      percent +
      '</strong></div>' +
      '<b>第 ' +
      count +
      ' 题</b><div>连续同选<strong>' +
      stats.streak +
      '</strong></div></div>'
    );
  }
  function stageCard(tag, title, hint, actions = '', modifier = '') {
    return (
      '<section class="panel sync-card ' +
      modifier +
      '">' +
      dots +
      illustration() +
      '<div class="sync-copy">' +
      tag +
      '<h2>' +
      title +
      '</h2><p>' +
      hint +
      '</p>' +
      actions +
      '</div></section>'
    );
  }
  function choiceCard(i) {
    const letter = i ? 'B' : 'A';
    return (
      '<button type="button" class="sync-choice sync-opt-' +
      i +
      '" data-sync="pick-' +
      letter.toLowerCase() +
      '">' +
      '<span class="sync-letter">' +
      letter +
      '</span><strong>' +
      esc(questions[current][i + 1]) +
      '</strong></button>'
    );
  }
  function answers(i) {
    const pick = picks[i];
    return (
      '<div class="sync-choice sync-answer sync-opt-' +
      pick +
      '"><span class="sync-letter">' +
      (pick ? 'B' : 'A') +
      '</span>' +
      '<div><span class="sync-person">' +
      ico(i ? 'smiley' : 'smiley-wink', 19) +
      person(i) +
      '</span>' +
      '<strong>' +
      esc(questions[current][pick + 1]) +
      '</strong></div></div>'
    );
  }
  function content() {
    if (confirming)
      return stageCard(
        badge('arrow-counter-clockwise', '重新开始'),
        '清空本局记录？',
        '默契率和连续同选次数会归零，下一题由 ' + person(0) + ' 先选。',
        '<div class="sync-confirm">' +
          button('back', '取消', 'arrow-counter-clockwise', 'btn paper') +
          button('clear', '重新开始', 'check', 'btn yellow') +
          '</div>',
        'sync-cover',
      );
    const first = stats.total % 2;
    const question = esc(questions[current][0]);
    if (phase === 'handoff')
      return stageCard(
        badge('lock-key-fill', '选择已隐藏'),
        '请交给 ' + person(1 - first),
        '接过设备后，再单独看题。',
        primary('open', '我来选', 'eye'),
        'sync-cover',
      );
    if (phase === 'sealed')
      return stageCard(
        badge('lock-key-fill', '双方已选好'),
        '凑近一点！',
        '现在可以一起看屏幕了。',
        primary('reveal', '一起揭晓', 'eye'),
        'sync-cover',
      );
    if (phase === 'result') {
      const same = picks[0] === picks[1];
      return (
        stageCard(
          badge(same ? 'check' : 'smiley-wink', '已同选 ' + stats.same + ' / ' + stats.total + ' 题'),
          same ? '心有灵犀！' : '各有偏爱！',
          question,
          '',
          same ? 'sync-match' : 'sync-split',
        ) +
        '<div class="sync-choices">' +
        answers(0) +
        answers(1) +
        '</div>' +
        '<div class="sync-next">' +
        primary('next', '下一题', 'arrow-right') +
        '</div>'
      );
    }
    const player = phase === 'first' ? first : 1 - first;
    return (
      stageCard(
        badge('lock-key-fill', person(player) + (phase === 'first' ? ' 先选' : ' 来选')),
        question,
        '单独看屏幕，凭直觉选。',
      ) +
      '<div class="sync-choices">' +
      choiceCard(0) +
      choiceCard(1) +
      '</div>'
    );
  }
  function paint(moveFocus = true) {
    const canSkip = !confirming && (phase === 'first' || phase === 'second');
    const footer = confirming
      ? ''
      : '<div class="footline sync-foot">' +
        (canSkip ? button('skip', '换一题', 'arrows-clockwise') + '<span class="divider"></span>' : '') +
        button('reset', '重新开始', 'arrow-counter-clockwise') +
        '</div>';
    // Replace the entire view at each hand-off. Never keep a selected style or a hidden answer in the DOM.
    root.innerHTML =
      '<div class="sync-page" data-sync-phase="' +
      (confirming ? 'confirm' : phase) +
      '">' +
      score() +
      '<div class="sync-main" role="group" tabindex="-1">' +
      content() +
      '</div>' +
      footer +
      '</div>';
    const group = root.querySelector('.sync-main');
    group.setAttribute(
      'aria-label',
      group.querySelector('.sync-badge').textContent + '。' + group.querySelector('h2').textContent,
    );
    if (moveFocus) {
      group.focus({ preventScroll: true });
      if (window.scrollY > 0) window.scrollTo(0, 0);
    }
  }
  function click(e) {
    const target = e.target.closest('button[data-sync]');
    if (!target || !root.contains(target)) return;
    const action = target.dataset.sync;
    if (e.detail > 1 && ['open', 'reveal', 'clear'].includes(action)) return;
    if (confirming) {
      if (action === 'clear') {
        stats = fresh();
        save();
        bag = [];
        deal();
      } else if (action !== 'back') return;
      confirming = false;
    } else if (action === 'reset') confirming = true;
    else if (action === 'skip' && (phase === 'first' || phase === 'second')) deal();
    else if ((action === 'pick-a' || action === 'pick-b') && (phase === 'first' || phase === 'second')) {
      const first = stats.total % 2;
      picks[phase === 'first' ? first : 1 - first] = action === 'pick-a' ? 0 : 1;
      phase = phase === 'first' ? 'handoff' : 'sealed';
    } else if (action === 'open' && phase === 'handoff') phase = 'second';
    else if (action === 'reveal' && phase === 'sealed') {
      stats.total++;
      if (picks[0] === picks[1]) {
        stats.same++;
        stats.streak++;
      } else stats.streak = 0;
      phase = 'result';
      save();
    } else if (action === 'next' && phase === 'result') deal();
    else return;
    paint();
  }
  deal();
  paint(false);
  root.addEventListener('click', click);
  return {
    refresh() {
      paint(false);
    },
    destroy() {
      root.removeEventListener('click', click);
      picks = [];
      root.replaceChildren();
    },
    rules:
      '两人轮流单独看同一道二选一题，选自己真正喜欢的答案。先选的人把设备交给对方，再由对方点「我来选」。两人都选好后一起揭晓。答案相同算一次默契，连续同选会累加，选得不同则连续次数归零。换题不计分。每题揭晓后交换先后手，90 道题抽完再洗牌。',
  };
}
