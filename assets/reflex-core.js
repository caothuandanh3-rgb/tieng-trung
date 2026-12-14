/* Phản xạ nghe – nói: phần lõi (tách âm tiết pinyin, đổi số, chấm điểm, nhận dạng giọng nói, kho câu).
   Dùng lại dữ liệu sẵn có: HSK, GRAMMAR, LISTENING, TOPICS_SPEAK, RESCUE, PLAN. */
(function () {
'use strict';
const RX = window.RX = {};

/* ---------- tách âm tiết pinyin ---------- */
const SYL = new Set(`a ai an ang ao ba bai ban bang bao bei ben beng bi bian biao bie bin bing bo bu
pa pai pan pang pao pei pen peng pi pian piao pie pin ping po pou pu ma mai man mang mao me mei men meng mi mian miao mie min ming miu mo mou mu
fa fan fang fei fen feng fo fou fu da dai dan dang dao de dei den deng di dia dian diao die ding diu dong dou du duan dui dun duo
ta tai tan tang tao te teng ti tian tiao tie ting tong tou tu tuan tui tun tuo
na nai nan nang nao ne nei nen neng ni nian niang niao nie nin ning niu nong nou nu nuan nuo nü nüe
la lai lan lang lao le lei leng li lia lian liang liao lie lin ling liu lo long lou lu luan lun luo lü lüe
ga gai gan gang gao ge gei gen geng gong gou gu gua guai guan guang gui gun guo
ka kai kan kang kao ke kei ken keng kong kou ku kua kuai kuan kuang kui kun kuo
ha hai han hang hao he hei hen heng hong hou hu hua huai huan huang hui hun huo
ji jia jian jiang jiao jie jin jing jiong jiu ju juan jue jun qi qia qian qiang qiao qie qin qing qiong qiu qu quan que qun
xi xia xian xiang xiao xie xin xing xiong xiu xu xuan xue xun
zha zhai zhan zhang zhao zhe zhei zhen zheng zhi zhong zhou zhu zhua zhuai zhuan zhuang zhui zhun zhuo
cha chai chan chang chao che chen cheng chi chong chou chu chua chuai chuan chuang chui chun chuo
sha shai shan shang shao she shei shen sheng shi shou shu shua shuai shuan shuang shui shun shuo
ra ran rang rao re ren reng ri rong rou ru rua ruan rui run ruo za zai zan zang zao ze zei zen zeng zi zong zou zu zuan zui zun zuo
ca cai can cang cao ce cen ceng ci cong cou cu cuan cui cun cuo sa sai san sang sao se sen seng si song sou su suan sui sun suo
ya yan yang yao ye yi yin ying yo yong you yu yuan yue yun wa wai wan wang wei wen weng wo wu e ei en eng er o ou`.split(/\s+/));
const TONELESS = { 'ā':'a','á':'a','ǎ':'a','à':'a','ē':'e','é':'e','ě':'e','è':'e','ī':'i','í':'i','ǐ':'i','ì':'i','ō':'o','ó':'o','ǒ':'o','ò':'o','ū':'u','ú':'u','ǔ':'u','ù':'u','ǖ':'ü','ǘ':'ü','ǚ':'ü','ǜ':'ü','v':'ü' };
const strip = s => [...s.toLowerCase()].map(c => TONELESS[c] || c).join('');
RX.strip = strip;
// tách một "từ" pinyin liền nhau (vd. shénme → shén me). Trả về mảng âm tiết, hoặc null.
function splitWord(w) {
  const b = strip(w), chars = [...w];
  if (chars.length !== [...b].length) return null;
  const memo = {};
  function go(i) {
    if (i === b.length) return [];
    if (i in memo) return memo[i];
    let out = null;
    for (let L = Math.min(6, b.length - i); L >= 1 && !out; L--) {
      const s = b.slice(i, i + L);
      if (i > 0 && /^[aoe]/.test(s)) break;           // âm tiết bắt đầu bằng a/o/e phải có dấu ' phía trước
      if (SYL.has(s)) { const rest = go(i + L); if (rest) out = [L].concat(rest); }
      else if (s === 'r' && i > 0 && i + 1 === b.length) out = [-1];  // nhi hoá: …r
    }
    return (memo[i] = out);
  }
  const lens = go(0); if (!lens) return null;
  const res = []; let p = 0;
  for (const L of lens) { if (L === -1) { res[res.length - 1] += chars.slice(p).join(''); break; } res.push(chars.slice(p, p + L).join('')); p += L; }
  return res;
}
// "Nǐ jiào shénme míngzi?" → { spaced:"Nǐ jiào shén me míng zi?", syls:[...] }
RX.segment = function (py) {
  const syls = [];
  const spaced = String(py || '').replace(/[A-Za-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüÜ]+(?:'[A-Za-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüÜ]+)*/g, tok => {
    const parts = tok.split("'").map(t => splitWord(t) || [t]).flat();
    syls.push(...parts);
    return parts.join(' ');
  });
  return { spaced, syls };
};
RX.viRead = py => (window.pinyinToViet ? window.pinyinToViet(RX.segment(py).spaced) : '');

/* ---------- chữ Hán ↔ pinyin (để chấm đồng âm và phiên âm lời nói) ---------- */
const isHan = c => /\p{Script=Han}/u.test(c);
RX.isHan = isHan;
const CHARPY = {};
// gán mỗi chữ Hán một âm tiết; xử lý nhi hoá (点儿 ↔ diǎnr). Trả về mảng hoặc null.
function alignSyl(zh, py) {
  const hz = [...String(zh).replace(/【[^】]*】/g, '')].filter(isHan);
  const s = RX.segment(String(py).replace(/【[^】]*】/g, '')).syls;
  const out = []; let j = 0;
  for (let i = 0; i < hz.length; i++) {
    const prev = out[out.length - 1];
    if (hz[i] === '儿' && prev && /r$/i.test(prev) && !/^er$/i.test(RX.strip(prev)) && (s.length - j) < (hz.length - i)) { out.push('r'); continue; }
    if (j >= s.length) return null;
    out.push(s[j++]);
  }
  return j === s.length && hz.length ? out : null;
}
function learn(zh, py) {
  const hz = [...String(zh).replace(/【[^】]*】/g, '')].filter(isHan);
  const a = alignSyl(zh, py);
  if (a) hz.forEach((c, i) => { if (!CHARPY[c] && a[i] !== 'r') CHARPY[c] = a[i].toLowerCase().replace(/(.)r$/, (m, x) => (RX.strip(a[i]) === 'er' ? m : x)); });
}
RX.CHARPY = CHARPY;
RX.align = alignSyl;
RX.pyOf = text => [...text].map(c => isHan(c) ? (CHARPY[c] || '?') : (/\s/.test(c) ? '' : c)).filter(Boolean).join(' ');

/* ---------- đổi số Ả Rập sang chữ Hán (nhận dạng thường trả về "85" thay cho 八十五) ---------- */
const DG = '零一二三四五六七八九';
function u10k(n) { let s = '', z = false; for (const [v, c] of [[1000,'千'],[100,'百'],[10,'十'],[1,'']]) { const d = Math.floor(n / v) % 10; if (d) { if (z) { s += '零'; z = false; } s += DG[d] + c; } else if (s) z = true; } return s; }
function num2zh(n) {
  if (n === 0) return '零';
  if (n >= 1e8) return String(n).split('').map(d => DG[d]).join('');
  let s;
  if (n >= 1e4) { const w = Math.floor(n / 1e4), r = n % 1e4; s = u10k(w) + '万' + (r ? (r < 1000 ? '零' : '') + u10k(r) : ''); }
  else s = u10k(n);
  return s.replace(/^一十/, '十');
}
RX.normNum = t => String(t)
  .replace(/(\d+(?:\.\d+)?)%/g, (m, a) => '百分之' + RX.normNum(a))
  .replace(/(\d{4})年/g, (m, a) => a.split('').map(d => DG[d]).join('') + '年')
  .replace(/(\d+)\.(\d+)/g, (m, a, b) => num2zh(+a) + '点' + b.split('').map(d => DG[d]).join(''))
  .replace(/\d+/g, m => num2zh(+m));

/* ---------- chấm điểm câu ---------- */
const EQ = ['他她它', '的地得', '那哪', '吗嘛', '在再', '做作', '二两俩', '你您妳', '吧八', '呢哪'];
function same(a, b) {
  if (a === b) return true;
  if (EQ.some(g => g.includes(a) && g.includes(b))) return true;
  const pa = CHARPY[a], pb = CHARPY[b];
  return !!(pa && pb && strip(pa).replace(/r$/, '') === strip(pb).replace(/r$/, ''));
}
const units = t => [...RX.normNum(String(t).replace(/【[^】]*】/g, ''))].map((c, i) => ({ c: c.toLowerCase(), i })).filter(u => isHan(u.c) || /[a-z]/.test(u.c));
// trả về { score 0–100, marks: mảng đúng/sai theo từng chữ của câu đích, text: chữ hiển thị }
RX.compare = function (target, heard) {
  const shown = RX.normNum(String(target).replace(/【[^】]*】/g, '…'));
  const T = units(shown), H = units(heard);
  const n = T.length, m = H.length;
  if (!n) return { score: 0, marks: {}, shown };
  const L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--)
    L[i][j] = same(T[i].c, H[j].c) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const marks = {}; let i = 0, j = 0;
  while (i < n && j < m) { if (same(T[i].c, H[j].c)) { marks[T[i].i] = 1; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) { marks[T[i].i] = 0; i++; } else j++; }
  for (; i < n; i++) marks[T[i].i] = 0;
  const score = Math.round(200 * L[0][0] / (n + m || 1));
  return { score: Math.min(100, score), marks, shown };
};
RX.hanCount = t => [...String(t)].filter(isHan).length;

/* ---------- nhận dạng giọng nói (Web Speech API, zh-CN) ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
RX.canRecognize = !!SR;
RX.recognize = function ({ continuous = false, onInterim = () => {}, onSpeech = () => {}, silenceMs = 3500, maxMs = 90000 } = {}) {
  let r, stopped = false, finals = [], interim = '', err = null, lastEvt = 0, heardAny = false, timer;
  const promise = new Promise(res => {
    try {
      r = new SR(); r.lang = 'zh-CN'; r.interimResults = true; r.continuous = continuous; r.maxAlternatives = 3;
    } catch (e) { return res({ alts: [], error: 'unsupported' }); }
    const started = Date.now();
    r.onresult = e => {
      interim = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const x = e.results[i];
        if (x.isFinal) finals[i] = Array.from(x).map(a => a.transcript); else interim += x[0].transcript;
      }
      if (!heardAny) { heardAny = true; onSpeech(); }
      lastEvt = Date.now();
      onInterim(finals.filter(Boolean).map(f => f[0]).join('') + interim);
    };
    r.onspeechstart = () => { if (!heardAny) { heardAny = true; onSpeech(); } };
    r.onerror = e => { err = e.error; };
    r.onend = () => {
      clearInterval(timer);
      const fs = finals.filter(Boolean);
      let alts = [];
      if (fs.length === 1) alts = fs[0];
      else if (fs.length) alts = [fs.map(f => f[0]).join('')];
      if (!alts.length && interim) alts = [interim];
      res({ alts, error: alts.length ? null : err });
    };
    if (continuous) timer = setInterval(() => {
      const now = Date.now();
      if (now - started > maxMs || (lastEvt && now - lastEvt > silenceMs)) { try { r.stop(); } catch (e) {} }
    }, 300);
    try { r.start(); } catch (e) { res({ alts: [], error: 'start' }); }
  });
  return { promise, stop() { if (!stopped) { stopped = true; try { r && r.stop(); } catch (e) {} } }, abort() { stopped = true; try { r && r.abort(); } catch (e) {} } };
};
RX.ERRORS = {
  'not-allowed': 'Trình duyệt chưa cho dùng micro. Bấm biểu tượng ổ khoá/micro trên thanh địa chỉ → Allow, rồi thử lại.',
  'service-not-allowed': 'Trình duyệt chặn dịch vụ nhận dạng giọng nói. Thử Chrome hoặc bật mạng.',
  'network': 'Nhận dạng giọng nói cần mạng. Kiểm tra kết nối rồi thử lại.',
  'no-speech': 'Không nghe thấy tiếng. Nói to, gần micro hơn rồi bấm 🎙️ nói lại.',
  'audio-capture': 'Không tìm thấy micro. Kiểm tra tai nghe/micro.',
  'aborted': 'Đã dừng.', 'start': 'Không khởi động được nhận dạng. Thử lại sau 1 giây.'
};

/* ---------- kho câu và từ ---------- */
const lvNum = v => typeof v === 'number' ? v : (+(String(v).match(/\d/) || [1])[0]);
RX.build = function () {
  if (RX.SENT) return;
  const words = (window.HSK || []).flatMap(b => b.words.trim().split('\n').map(l => l.split('|')).filter(a => a.length >= 4)
    .map(([hz, py, vi, tp, em]) => ({ zh: hz.trim(), py: py.trim(), vi: vi.trim(), topic: tp.trim(), lv: b.lv, em: (em || '').trim() })));
  words.forEach(w => learn(w.zh, w.py));
  const seen = new Set(), S = [];
  const add = (zh, py, vi, lv, src) => {
    if (!zh || seen.has(zh)) return; seen.add(zh);
    learn(zh, py);
    S.push({ zh, py, vi, lv: lvNum(lv), src, n: RX.hanCount(zh), ph: /【/.test(zh) });
  };
  (window.LISTENING || []).forEach(d => d.lines.forEach(l => add(l[1], l[2], l[3], d.lv, 'Nghe ' + d.id)));
  (window.GRAMMAR || []).forEach(g => g.ex.forEach(e => add(e[0], e[1], e[2], g.lv, 'Ngữ pháp ' + g.id)));
  (window.TOPICS_SPEAK || []).forEach(t => { t.q.forEach(e => add(e[0], e[1], e[2], t.lv, 'Nói: ' + t.t)); t.a.forEach(e => add(e[0], e[1], e[2], t.lv, 'Nói: ' + t.t)); });
  (window.RESCUE || []).forEach(e => add(e[0], e[1], e[2], 2, 'Câu cứu nguy'));
  RX.SENT = S;
  // nhóm 25 từ theo thứ tự file, giống mục Từ vựng
  RX.WORDS = words;
  const byLv = {}; words.forEach(w => { (byLv[w.lv] = byLv[w.lv] || []).push(w); });
  Object.values(byLv).forEach(list => list.forEach((w, i) => { w.g = Math.floor(i / 25) + 1; }));
};

/* ---------- tuần học → độ khó ---------- */
RX.week = function () {
  const P = window.PLAN; if (!P) return null;
  const start = new Date(P.start + 'T00:00:00').getTime();
  const n = Math.floor((Date.now() - start) / 864e5 / 7) + 1;
  const w = Math.max(1, Math.min(P.weeks.length, n));
  return P.weeks.find(x => x.w === w) || null;
};
RX.levelOfWeek = w => !w ? 1 : w.w <= 4 ? 1 : w.w <= 8 ? 2 : w.w <= 12 ? 3 : w.w <= 20 ? 4 : 5;
// từ đã học đến tuần này: mọi cấp thấp hơn + các nhóm của cấp hiện tại theo cột "vocab" của lộ trình
RX.wordsUpTo = function (w) {
  RX.build();
  if (!w) return RX.WORDS.filter(x => x.lv === 1 && x.g <= 2);
  let lv = 1, g = 99, m;
  const s = w.vocab || '';
  if ((m = [...s.matchAll(/HSK\s?(\d)\s*nhóm\s*(\d+)(?:\s*[–-]\s*(\d+))?/g)].pop())) { lv = +m[1]; g = +(m[3] || m[2]); }
  else if ((m = s.match(/HSK\s?(\d)/))) { lv = +m[1]; }
  else lv = RX.levelOfWeek(w);
  return RX.WORDS.filter(x => x.lv < lv || (x.lv === lv && x.g <= g));
};
// mã bài nghe của tuần: "l02–l03", "d03–d04", "d09"
RX.weekDialogs = function (w) {
  if (!w || !w.listen) return [];
  const ids = (window.LISTENING || []).map(d => d.id);
  const m = w.listen.match(/([ld])(\d+)(?:\s*[–-]\s*[ld]?(\d+))?/);
  if (!m) return [];
  const a = +m[2], b = +(m[3] || m[2]);
  return ids.filter(id => id[0] === m[1] && +id.slice(1) >= a && +id.slice(1) <= b);
};

/* ---------- lưu kết quả ---------- */
const st = {
  get(k, d) { try { const v = localStorage.getItem('ttc_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('ttc_' + k, JSON.stringify(v)); } catch (e) {} }
};
RX.store = st;
const dayKey = (t = new Date()) => `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
RX.dayKey = dayKey;
RX.record = function (item, mode, score, ms) {
  const h = st.get('rx_hist', {});
  const k = mode + '|' + item.zh;
  const o = h[k] || { zh: item.zh, py: item.py, vi: item.vi, lv: item.lv, mode, n: 0, best: 0 };
  o.n++; o.last = score; o.best = Math.max(o.best, score); o.ts = Date.now();
  h[k] = o;
  const keys = Object.keys(h); if (keys.length > 1500) keys.sort((a, b) => h[a].ts - h[b].ts).slice(0, keys.length - 1500).forEach(x => delete h[x]);
  st.set('rx_hist', h);
  const d = st.get('rx_days', {}); const t = dayKey();
  const o2 = d[t] || { n: 0, sum: 0, ms: 0, msn: 0 };
  o2.n++; o2.sum += score; if (ms) { o2.ms += ms; o2.msn++; }
  d[t] = o2; st.set('rx_days', d);
};
RX.weak = () => Object.values(st.get('rx_hist', {})).filter(o => o.last < 70).sort((a, b) => a.last - b.last);
RX.streak = function () {
  const d = st.get('rx_days', {}); let n = 0; const t = new Date();
  if (!d[dayKey(t)]) t.setDate(t.getDate() - 1);
  while (d[dayKey(t)]) { n++; t.setDate(t.getDate() - 1); }
  return n;
};
})();
