// 每章一个"主题小动画"。键 = 章节 id；值 = 返回 SVG 字符串的函数。
// app.js 取 VISUALS[id]，没有就用 COMING()。动画样式都在 styles.css 的 cv-* 类里。
// 类约定：cv-dot=分散的点(faint) · cv-line=结构线(rule) · cv-sig=信号线(accent) · cv-mark=高亮形(accent)
//        动效：cv-twinkle 闪 · cv-breathe 呼吸 · cv-pulse 涟漪 · cv-wave 波 · cv-flow 流动虚线 · cv-draw 画出 · cv-ignite 点亮 · cv-bar 估值条 · cv-typing 省略号

const wrap = (inner, label) =>
  '<svg class="cv" viewBox="0 0 480 140" role="img" aria-label="' + label + '" preserveAspectRatio="xMidYMid meet">' + inner + '</svg>';

// 导言 · 谁在行动？——你睡着，一张网络仍在不停行动
const introVisual = () => {
  const cx = 240, cy = 72;
  const nodes = [[110, 36], [180, 92], [92, 100], [300, 40], [378, 96], [250, 28], [336, 110], [158, 50], [404, 52]];
  let lines = '', dots = '', pulses = '';
  nodes.forEach((n, i) => {
    lines += '<line x1="' + cx + '" y1="' + cy + '" x2="' + n[0] + '" y2="' + n[1] + '"/>';
    dots += '<circle class="cv-dot cv-twinkle" cx="' + n[0] + '" cy="' + n[1] + '" r="2.6" style="animation-delay:' + (i * 0.34).toFixed(2) + 's"/>';
    if (i % 3 === 0) pulses += '<circle class="cv-mark cv-pulse" cx="' + n[0] + '" cy="' + n[1] + '" r="3" style="animation-delay:' + (i * 0.5).toFixed(2) + 's"/>';
  });
  return wrap(
    '<g class="cv-line cv-flow" stroke-width="1">' + lines + '</g>' +
    '<g>' + dots + '</g>' + pulses +
    '<circle class="cv-dot cv-breathe" cx="' + cx + '" cy="' + cy + '" r="6.5"/>',
    '夜里你睡着了，一张由智能体组成的网络仍在不停地行动');
};

// 第1章 · 谁来喂饱一座城——供给线从四面八方自发汇入城市
const cityVisual = () => {
  const cx = 240, cy = 100;
  const edges = [[28, 30], [120, 18], [210, 16], [300, 18], [452, 30], [40, 120], [165, 130], [330, 130], [444, 118]];
  let lines = '';
  edges.forEach(e => lines += '<line x1="' + e[0] + '" y1="' + e[1] + '" x2="' + cx + '" y2="' + cy + '"/>');
  let sky = '';
  [[224, 16], [232, 26], [240, 12], [248, 24], [256, 18]].forEach(b =>
    sky += '<rect x="' + b[0] + '" y="' + (cy - b[1]) + '" width="5" height="' + b[1] + '" rx="1"/>');
  return wrap(
    '<g class="cv-sig cv-flow" stroke-width="1.3" stroke-linecap="round">' + lines + '</g>' +
    '<circle class="cv-mark cv-pulse" cx="' + cx + '" cy="' + cy + '" r="5"/>' +
    '<g class="cv-dot">' + sky + '</g>',
    '一条条供给线，从四面八方自发地汇入一座城市');
};

// 第2章 · 价格——一个信号从中心荡开，众人依次悄悄调整
const priceVisual = () => {
  const cx = 240, cy = 70, cols = 11, rows = 3, gapX = 38, gapY = 30;
  const x0 = cx - (cols - 1) / 2 * gapX, y0 = cy - (rows - 1) / 2 * gapY;
  let dots = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = x0 + c * gapX, y = y0 + r * gapY, d = Math.hypot(x - cx, y - cy);
    dots += '<circle class="cv-dot cv-wave" cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="2.4" style="animation-delay:' + (d * 0.006).toFixed(2) + 's"/>';
  }
  return wrap(
    '<g>' + dots + '</g>' +
    '<circle class="cv-mark cv-pulse" cx="' + cx + '" cy="' + cy + '" r="6"/>' +
    '<circle class="cv-mark cv-pulse" cx="' + cx + '" cy="' + cy + '" r="6" style="animation-delay:1.3s"/>' +
    '<circle class="cv-mark" cx="' + cx + '" cy="' + cy + '" r="3.5"/>',
    '一个价格信号从中心荡开，每个人依次悄悄地调整');
};

// 第3章 · 价值从哪里来——同一颗宝石，几双眼睛给出不同、变动的估值
const valueVisual = () => {
  const cx = 240, cy = 70;
  const minds = [[88, 40], [108, 104], [380, 42], [372, 102]];
  let lines = '', eyes = '', bars = '';
  minds.forEach((m, i) => {
    lines += '<line x1="' + m[0] + '" y1="' + m[1] + '" x2="' + cx + '" y2="' + cy + '"/>';
    eyes += '<circle cx="' + m[0] + '" cy="' + m[1] + '" r="4"/>';
    const bx = m[0] < cx ? m[0] - 14 : m[0] + 10;
    bars += '<rect class="cv-mark cv-bar" x="' + bx + '" y="' + (m[1] - 20) + '" width="4" height="18" rx="2" style="animation-delay:' + (i * 0.55).toFixed(2) + 's"/>';
  });
  return wrap(
    '<g class="cv-line" stroke-width="1">' + lines + '</g>' +
    '<g class="cv-dot">' + eyes + '</g>' + bars +
    '<path class="cv-mark" d="M240 55 L253 70 L240 85 L227 70 Z"/>',
    '同一颗宝石，几双眼睛给出各不相同、还在不断变动的估值');
};

// 第4章 · 企业家——在一个被忽略的缺口处，火花点亮新节点，向四周迸发
const entrepreneurVisual = () => {
  const cols = 7, rows = 3, gapX = 46, gapY = 34;
  const x0 = 240 - (cols - 1) / 2 * gapX, y0 = 70 - (rows - 1) / 2 * gapY;
  const gc = 3, gr = 1, gx = x0 + gc * gapX, gy = y0 + gr * gapY;
  let dots = '', links = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    if (c === gc && r === gr) continue;
    const x = x0 + c * gapX, y = y0 + r * gapY;
    dots += '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="2.4"/>';
    if (Math.abs(c - gc) <= 1 && Math.abs(r - gr) <= 1)
      links += '<line x1="' + gx + '" y1="' + gy + '" x2="' + x.toFixed(0) + '" y2="' + y.toFixed(0) + '"/>';
  }
  return wrap(
    '<g class="cv-sig cv-draw" stroke-width="1">' + links + '</g>' +
    '<g class="cv-dot">' + dots + '</g>' +
    '<circle class="cv-mark cv-pulse" cx="' + gx + '" cy="' + gy + '" r="7"/>' +
    '<circle class="cv-mark cv-ignite" cx="' + gx + '" cy="' + gy + '" r="3.6"/>',
    '在一个被所有人忽略的缺口处，一颗火花点亮了新节点，并向四周迸发');
};

// 第5章 · 替我行动的人——一道委托，从你沿着一串代理层层传递，最末端替你行动
const delegationVisual = () => {
  const y = 70, px = 74, xs = [178, 278, 378];
  const pts = [px].concat(xs);
  let links = '', agents = '';
  for (let i = 0; i < pts.length - 1; i++)
    links += '<line x1="' + pts[i] + '" y1="' + y + '" x2="' + pts[i + 1] + '" y2="' + y + '"/>';
  xs.forEach(x => agents += '<rect class="cv-dot" x="' + (x - 6) + '" y="' + (y - 6) + '" width="12" height="12" rx="2.5"/>');
  return wrap(
    '<g class="cv-sig cv-flow" stroke-width="1.3" stroke-linecap="round">' + links + '</g>' +
    '<g>' + agents + '</g>' +
    '<circle class="cv-mark cv-breathe" cx="' + px + '" cy="' + y + '" r="7"/>' +
    '<circle class="cv-mark cv-pulse" cx="' + xs[xs.length - 1] + '" cy="' + y + '" r="7"/>',
    '一道委托，从你（principal）沿着一串代理（agent）层层传递，最末端替你行动');
};

// 第6章 · 机器会“想要”什么吗——看不见黑箱里想什么，但它伸手选了哪个，就演示了偏好
const wantingVisual = () => {
  const ax = 240, ay = 70, chosen = [350, 70];
  let dots = '';
  [[150, 42], [150, 98]].forEach(o => dots += '<circle cx="' + o[0] + '" cy="' + o[1] + '" r="5"/>');
  return wrap(
    '<g class="cv-dot">' + dots + '</g>' +
    '<g class="cv-sig cv-draw" stroke-width="1.4"><line x1="' + ax + '" y1="' + ay + '" x2="' + chosen[0] + '" y2="' + chosen[1] + '"/></g>' +
    '<rect class="cv-sig" x="' + (ax - 21) + '" y="' + (ay - 15) + '" width="42" height="30" rx="5" fill="none" stroke-width="1.4"/>' +
    '<circle class="cv-mark cv-pulse" cx="' + chosen[0] + '" cy="' + chosen[1] + '" r="6"/>' +
    '<circle class="cv-mark cv-ignite" cx="' + chosen[0] + '" cy="' + chosen[1] + '" r="4"/>',
    '看不见黑箱般的 agent 心里在想什么，但它伸手选了哪一个，就演示出了它的偏好');
};

// 第7章 · 不会死的资本——越往未来，同一份回报越不值钱（时间偏好的折扣曲线）
const deathlessVisual = () => {
  const base = 112, x0 = 96, gap = 38, n = 8;
  const hs = [68, 57, 47, 39, 32, 26, 21, 17];
  let bars = '';
  for (let i = 0; i < n; i++) {
    const x = x0 + i * gap, h = hs[i];
    const cls = (i === 0 ? 'cv-mark' : 'cv-dot') + ' cv-bar';
    bars += '<rect class="' + cls + '" x="' + (x - 4) + '" y="' + (base - h) + '" width="8" height="' + h + '" rx="2" style="animation-delay:' + (i * 0.18).toFixed(2) + 's"/>';
  }
  const axis = '<line class="cv-line" x1="' + (x0 - 14) + '" y1="' + base + '" x2="' + (x0 + (n - 1) * gap + 14) + '" y2="' + base + '" stroke-width="1"/>';
  return wrap('<g>' + bars + '</g>' + axis,
    '越往未来，同一份回报在眼里就越不值钱——这道向未来跌落的折扣，就是时间偏好');
};

// 第8章 · 机器用什么钱？——各种货物，最后都通过同一样"最易销售之物"来交换，那样东西就成了钱
const moneyVisual = () => {
  const cx = 240, cy = 70, R = 46, n = 8;
  let spokes = '', goods = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    const x = (cx + Math.cos(a) * R * 1.7).toFixed(0), y = (cy + Math.sin(a) * R).toFixed(0);
    spokes += '<line x1="' + x + '" y1="' + y + '" x2="' + cx + '" y2="' + cy + '"/>';
    goods += (i % 2 === 0)
      ? '<circle cx="' + x + '" cy="' + y + '" r="4"/>'
      : '<rect x="' + (x - 3.5) + '" y="' + (y - 3.5) + '" width="7" height="7" rx="1.5"/>';
  }
  return wrap(
    '<g class="cv-sig cv-flow" stroke-width="1">' + spokes + '</g>' +
    '<g class="cv-dot">' + goods + '</g>' +
    '<circle class="cv-mark cv-pulse" cx="' + cx + '" cy="' + cy + '" r="7"/>' +
    '<circle class="cv-mark" cx="' + cx + '" cy="' + cy + '" r="4"/>',
    '各种各样的货物，最后都通过同一样"最易销售之物"来交换——那样东西，就成了钱');
};

// 第9章 · 当智能被装进盒子——本散在无数脑中的知识，正被一条条汇集进一个盒子
const boxVisual = () => {
  const pts = [[60, 40], [95, 75], [70, 106], [120, 32], [146, 96], [110, 58], [176, 48], [160, 110], [202, 70], [186, 30], [226, 100], [212, 46], [250, 82], [240, 34]];
  let dots = '', flows = '';
  pts.forEach((p, i) => dots += '<circle class="cv-dot cv-twinkle" cx="' + p[0] + '" cy="' + p[1] + '" r="2.4" style="animation-delay:' + (i * 0.22).toFixed(2) + 's"/>');
  const bx = 362, by = 70;
  [[250, 82], [240, 34], [226, 100], [212, 46]].forEach(p => flows += '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + (bx - 22) + '" y2="' + by + '"/>');
  return wrap(
    '<g class="cv-sig cv-flow" stroke-width="1">' + flows + '</g>' +
    '<g>' + dots + '</g>' +
    '<circle class="cv-mark cv-pulse" cx="' + bx + '" cy="' + by + '" r="9"/>' +
    '<rect class="cv-mark" x="' + (bx - 15) + '" y="' + (by - 15) + '" width="30" height="30" rx="4"/>',
    '本来分散在无数人脑中的知识，正被一条条汇集进一个盒子里——智能，第一次被装进了盒子');
};

// 第10章 · 计划者的旧梦——一个高高在上的计划者，命令从顶上一道道发下去（自上而下）
const plannerVisual = () => {
  const px = 240, py = 26, by = 112;
  const recips = [80, 144, 208, 272, 336, 400];
  let lines = '', dots = '';
  recips.forEach(x => {
    lines += '<line x1="' + px + '" y1="' + py + '" x2="' + x + '" y2="' + by + '"/>';
    dots += '<rect class="cv-dot" x="' + (x - 5) + '" y="' + (by - 5) + '" width="10" height="10" rx="2"/>';
  });
  return wrap(
    '<g class="cv-sig cv-flow" stroke-width="1">' + lines + '</g>' +
    '<g>' + dots + '</g>' +
    '<circle class="cv-mark cv-pulse" cx="' + px + '" cy="' + py + '" r="8"/>' +
    '<circle class="cv-mark" cx="' + px + '" cy="' + py + '" r="4.5"/>',
    '一个高高在上的计划者，命令从顶上一道道发下去——这就是那个自上而下的旧梦');
};

// 第11章 · “这次有 AI”——一台中央优化器，把整个经济算成一个完美对称、同步运转的秩序（诱人的梦）
const thisTimeVisual = () => {
  const cx = 240, cy = 70, R = 46, n = 10;
  let spokes = '', ring = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const x = (cx + Math.cos(a) * R * 1.7).toFixed(0), y = (cy + Math.sin(a) * R).toFixed(0);
    spokes += '<line x1="' + cx + '" y1="' + cy + '" x2="' + x + '" y2="' + y + '"/>';
    ring += '<circle class="cv-mark cv-wave" cx="' + x + '" cy="' + y + '" r="3.2"/>';
  }
  return wrap(
    '<g class="cv-sig" stroke-width="1">' + spokes + '</g>' +
    '<g>' + ring + '</g>' +
    '<circle class="cv-mark cv-pulse" cx="' + cx + '" cy="' + cy + '" r="9"/>' +
    '<rect class="cv-mark" x="' + (cx - 9) + '" y="' + (cy - 9) + '" width="18" height="18" rx="3"/>',
    '一台中央优化器，把整个经济算成一个完美对称、同步运转的秩序——这就是"这次有 AI"那个诱人的梦');
};

// 第12章 · 被废除的市场长不出数据——左边活的市场不断生出价格；废掉它（右边），数据就熄灭了
const noDataVisual = () => {
  const live = [[68, 50], [118, 82], [92, 40], [150, 56], [108, 108]];
  const dead = [[300, 50], [352, 82], [326, 40], [384, 56], [342, 108]];
  const liveLines = '<line x1="68" y1="50" x2="118" y2="82"/><line x1="92" y1="40" x2="150" y2="56"/><line x1="118" y1="82" x2="108" y2="108"/><line x1="150" y1="56" x2="118" y2="82"/>';
  let liveDots = '', deadDots = '';
  live.forEach((p, i) => liveDots += '<circle class="cv-mark cv-twinkle" cx="' + p[0] + '" cy="' + p[1] + '" r="3.2" style="animation-delay:' + (i * 0.3).toFixed(2) + 's"/>');
  dead.forEach(p => deadDots += '<circle class="cv-dot" cx="' + p[0] + '" cy="' + p[1] + '" r="3.2"/>');
  return wrap(
    '<g class="cv-sig cv-flow" stroke-width="1.2">' + liveLines + '</g>' +
    '<g>' + liveDots + '</g><g>' + deadDots + '</g>' +
    '<line x1="234" y1="28" x2="216" y2="112" stroke="#9aa0a6" stroke-width="1" stroke-dasharray="3 4"/>',
    '左边是活的市场——相连、跳动、不断生出价格；一旦废掉它（右边），数据就熄灭了，再长不出新的来');
};

// 第13章 · 垄断是真的吗——领头的只高一点点，挑战者紧追不舍；市场里的"垄断"是会过期的
const monopolyVisual = () => {
  const base = 112, xs = [112, 176, 240, 304, 368], hs = [66, 58, 54, 61, 50];
  let bars = '';
  xs.forEach((x, i) => {
    const cls = (i === 0 ? 'cv-mark' : 'cv-dot') + ' cv-bar';
    bars += '<rect class="' + cls + '" x="' + (x - 9) + '" y="' + (base - hs[i]) + '" width="18" height="' + hs[i] + '" rx="2" style="animation-delay:' + (i * 0.25).toFixed(2) + 's"/>';
  });
  const axis = '<line class="cv-line" x1="95" y1="' + base + '" x2="385" y2="' + base + '" stroke-width="1"/>';
  const frontier = '<line x1="95" y1="' + (base - 70) + '" x2="385" y2="' + (base - 70) + '" stroke="#9aa0a6" stroke-width="1" stroke-dasharray="3 4"/>';
  return wrap('<g>' + bars + '</g>' + frontier + axis,
    '领头的那根只比后面高一点点，挑战者紧追不舍——市场里的"垄断"，是会过期的');
};

// 第14章 · 我们让出王座之后——即便硅基(大方块)样样更强，碳基(圆)与它的交换仍是双向的，双方都有得赚
const throneVisual = () => {
  const hx = 140, hy = 70, sx = 340, sy = 70;
  return wrap(
    '<g class="cv-sig cv-flow" stroke-width="1.3" stroke-linecap="round">' +
      '<line x1="' + (hx + 14) + '" y1="60" x2="' + (sx - 20) + '" y2="60"/>' +
      '<line x1="' + (sx - 20) + '" y1="82" x2="' + (hx + 14) + '" y2="82"/>' +
    '</g>' +
    '<rect class="cv-dot" x="' + (sx - 17) + '" y="' + (sy - 17) + '" width="34" height="34" rx="4"/>' +
    '<circle class="cv-mark cv-pulse" cx="' + sx + '" cy="' + sy + '" r="9"/>' +
    '<circle class="cv-mark cv-breathe" cx="' + hx + '" cy="' + hy + '" r="11"/>',
    '即便硅基（大方块）样样更强，碳基（圆）与它之间的交换仍是双向的——双方都还有得赚');
};

// 第15章 · 不是工作而是财产——左边：拥有一份资本、分享它的产出(所有者)；右边：靠上头滴下的救济(食客)
const propertyVisual = () => {
  const ex = 124, ey = 44, ohx = 124, ohy = 104;
  const wx = 356, wty = 40, why = 104;
  let s = '';
  s += '<g class="cv-sig cv-flow" stroke-width="1.4"><line x1="' + ex + '" y1="' + (ey + 14) + '" x2="' + ohx + '" y2="' + (ohy - 12) + '"/></g>';
  s += '<rect class="cv-dot" x="' + (ex - 14) + '" y="' + (ey - 14) + '" width="28" height="28" rx="4"/>';
  s += '<circle class="cv-mark cv-breathe" cx="' + ohx + '" cy="' + ohy + '" r="10"/>';
  s += '<line x1="' + wx + '" y1="' + (wty + 9) + '" x2="' + wx + '" y2="' + (why - 11) + '" stroke="#9aa0a6" stroke-width="1" stroke-dasharray="2 5"/>';
  s += '<circle class="cv-dot" cx="' + wx + '" cy="' + wty + '" r="7"/>';
  s += '<circle class="cv-dot" cx="' + wx + '" cy="' + why + '" r="10"/>';
  return wrap(s, '左边：拥有一份生产性资本、分享它的产出（所有者）；右边：靠上头滴下来的一份救济过活（食客）');
};

// 第16章 · 制高点的捕获——智能、货币、规则三座制高点，被一条条收拢进同一只手里
const captureVisual = () => {
  const cx = 240, cy = 100;
  const heights = [[140, 36, 'rect'], [240, 34, 'circle'], [340, 36, 'rrect']];
  let lines = '', nodes = '';
  heights.forEach(h => {
    lines += '<line x1="' + h[0] + '" y1="' + (h[1] + 10) + '" x2="' + cx + '" y2="' + (cy - 16) + '"/>';
    nodes += (h[2] === 'circle')
      ? '<circle class="cv-dot" cx="' + h[0] + '" cy="' + h[1] + '" r="7"/>'
      : '<rect class="cv-dot" x="' + (h[0] - 7) + '" y="' + (h[1] - 7) + '" width="14" height="14" rx="' + (h[2] === 'rrect' ? 4 : 1) + '"/>';
  });
  return wrap(
    '<g class="cv-sig cv-flow" stroke-width="1.2">' + lines + '</g>' +
    '<g>' + nodes + '</g>' +
    '<circle class="cv-mark cv-pulse" cx="' + cx + '" cy="' + cy + '" r="11"/>' +
    '<rect class="cv-mark" x="' + (cx - 15) + '" y="' + (cy - 14) + '" width="30" height="28" rx="4"/>',
    '智能、货币、规则——三座制高点，正被一条条收拢进同一只手里');
};

// 第17章 · 自由的智能体秩序——一张没有中心的网：节点彼此相连、各自闪亮，谁也不在指挥
const freeOrderVisual = () => {
  const nodes = [[90, 50], [170, 38], [150, 100], [240, 68], [320, 40], [300, 104], [392, 58], [232, 30]];
  const edges = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [4, 6], [5, 6], [1, 7], [7, 4]];
  let links = '', dots = '';
  edges.forEach(e => links += '<line x1="' + nodes[e[0]][0] + '" y1="' + nodes[e[0]][1] + '" x2="' + nodes[e[1]][0] + '" y2="' + nodes[e[1]][1] + '"/>');
  nodes.forEach((n, i) => dots += '<circle class="cv-mark cv-twinkle" cx="' + n[0] + '" cy="' + n[1] + '" r="4" style="animation-delay:' + (i * 0.3).toFixed(2) + 's"/>');
  return wrap(
    '<g class="cv-sig cv-flow" stroke-width="1">' + links + '</g>' +
    '<g>' + dots + '</g>',
    '一张没有中心的网：节点彼此相连、各自闪亮，谁也不在指挥——自由的、去中心的秩序');
};

// 尾声 · 碳基的尊严——碳基(暖圆)与硅基(方)自愿合作；而那个向上指着"意义"、选择什么值得要的，始终是人
const dignityVisual = () => {
  const hx = 205, hy = 80, sx = 300, sy = 80;
  return wrap(
    '<g class="cv-sig cv-flow" stroke-width="1.2" stroke-linecap="round"><line x1="' + (hx + 15) + '" y1="' + hy + '" x2="' + (sx - 15) + '" y2="' + sy + '"/></g>' +
    '<rect class="cv-dot" x="' + (sx - 13) + '" y="' + (sy - 13) + '" width="26" height="26" rx="4"/>' +
    '<circle class="cv-mark cv-breathe" cx="' + hx + '" cy="' + hy + '" r="12"/>' +
    '<circle class="cv-mark cv-pulse" cx="' + hx + '" cy="' + (hy - 34) + '" r="3.5"/>',
    '碳基（暖圆）与硅基（方）自愿合作；而那个向上指着"意义"、选择什么才值得要的，始终是人');
};

// 默认 / 敬请期待——三点渐次跳动，像正在被写下
const comingVisual = () =>
  wrap('<g class="cv-mark">' +
    '<circle class="cv-typing" cx="222" cy="70" r="5" style="animation-delay:0s"/>' +
    '<circle class="cv-typing" cx="240" cy="70" r="5" style="animation-delay:.2s"/>' +
    '<circle class="cv-typing" cx="258" cy="70" r="5" style="animation-delay:.4s"/>' +
    '</g>', '这一章正在写');

export const VISUALS = {
  introduction: introVisual,
  city: cityVisual,
  price: priceVisual,
  value: valueVisual,
  entrepreneur: entrepreneurVisual,
  delegation: delegationVisual,
  wanting: wantingVisual,
  'deathless-capital': deathlessVisual,
  money: moneyVisual,
  'intelligence-in-a-box': boxVisual,
  'planners-dream': plannerVisual,
  'this-time-ai': thisTimeVisual,
  'no-data': noDataVisual,
  monopoly: monopolyVisual,
  'after-the-throne': throneVisual,
  'property-not-jobs': propertyVisual,
  'commanding-heights': captureVisual,
  'free-order': freeOrderVisual,
  dignity: dignityVisual,
};
export const COMING = comingVisual;
