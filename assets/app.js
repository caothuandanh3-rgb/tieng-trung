/* Học tiếng Trung cấp tốc – ứng dụng tĩnh, chạy offline, không cần máy chủ. */
(function () {
'use strict';
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const view = () => $('#view');

/* ---------- lưu trữ cục bộ (an toàn khi bị chặn) ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem('ttc_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('ttc_' + k, JSON.stringify(v)); } catch (e) {} }
};
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 1800); }

/* ---------- dữ liệu từ vựng ---------- */
const TOPIC_META = {
  chao:['Chào hỏi & giao tiếp','👋'], so:['Số, lượng từ & đơn vị','🔢'], tg:['Thời gian & lịch','⏰'], nguoi:['Con người & gia đình','👪'],
  than:['Cơ thể & sức khoẻ','🧍'], an:['Ăn uống','🍜'], mua:['Mua sắm & tiền bạc','🛍️'], nha:['Nhà cửa & đồ dùng','🏠'],
  dilai:['Đi lại, nơi chốn & phương hướng','🚌'], hoc:['Học tập & ngôn ngữ','🎓'], lam:['Công việc','💼'], tn:['Thiên nhiên, thời tiết, động vật','🌳'],
  gt:['Giải trí, thể thao & văn hoá','🎨'], cx:['Cảm xúc, tính cách, thái độ','😊'], dt:['Động từ thông dụng','🏃'], tt:['Tính từ & mô tả','🎯'],
  hu:['Phó từ, liên từ, giới từ, trợ từ','🔗'], cn:['Công nghệ & truyền thông','📱'], xh:['Xã hội, pháp luật, khoa học','🏛️']
};
const GROUP = 25;
const HSKWORDS = (window.HSK || []).flatMap(b => b.words.trim().split('\n').map(l => l.split('|')).filter(a => a.length >= 4)
  .map(([hz, py, vi, tp, em]) => ({ id: 'h' + b.lv + ':' + hz.trim(), hz: hz.trim(), py: py.trim(), vi: vi.trim(), topic: tp.trim(), lv: b.lv, em: (em && em.trim()) || (TOPIC_META[tp.trim()] || ['', '📘'])[1] })));
const LEVELS = [1, 2, 3, 4, 5].map(lv => ({ lv, list: HSKWORDS.filter(w => w.lv === lv) }));
const EXTRA = (window.VOCAB || []).map(t => ({ ...t, list: t.words.trim().split('\n').map(l => l.split('|')).filter(a => a.length >= 3)
    .map(([hz, py, vi, em]) => ({ id: t.id + ':' + hz, hz: hz.trim(), py: py.trim(), vi: vi.trim(), em: (em || t.icon).trim(), topic: t.id, lv: 0 })) }));
const ALLWORDS = HSKWORDS.concat(EXTRA.flatMap(t => t.list));
function deck(id) {
  // L3-2: cấp 3 nhóm 2 · L3: cả cấp 3 · T-an-3: chủ đề "an" từ cấp 1 đến 3 · X-<id>: bộ bổ sung
  let m;
  if ((m = id.match(/^L(\d)(?:-(\d+))?$/))) { const L = LEVELS[+m[1] - 1]; if (!m[2]) return { name: `HSK ${m[1]} – toàn bộ`, icon: '📚', list: L.list }; const g = +m[2]; return { name: `HSK ${m[1]} · Nhóm ${g}`, icon: '📚', list: L.list.slice((g - 1) * GROUP, g * GROUP) }; }
  if ((m = id.match(/^T-(\w+)-(\d)$/))) { const meta = TOPIC_META[m[1]] || ['?', '📘']; return { name: `${meta[0]} (HSK 1–${m[2]})`, icon: meta[1], list: HSKWORDS.filter(w => w.topic === m[1] && w.lv <= +m[2]) }; }
  if ((m = id.match(/^X-(.+)$/))) { const t = EXTRA.find(x => x.id === m[1]); if (t) return { name: t.name, icon: t.icon, list: t.list }; }
  return null;
}
const viRead = py => (window.RX && window.RX.viRead ? window.RX.viRead(py) : (window.pinyinToViet ? window.pinyinToViet(py) : ''));
const pyJoin = py => py; // hiển thị pinyin tách âm tiết để dễ đọc

/* ---------- Lặp lại ngắt quãng (Leitner 5 hộp) ---------- */
const BOX_DAYS = [0, 1, 2, 4, 8, 16];
const srs = store.get('srs', {});
const today = () => { const d = new Date(); d.setHours(0,0,0,0); return d.getTime(); };
function grade(id, good) {
  const s = srs[id] || { b: 0, due: 0 };
  s.b = good ? Math.min(5, s.b + 1) : 1;
  s.due = today() + BOX_DAYS[s.b] * 864e5;
  srs[id] = s; store.set('srs', srs);
}
const known = id => (srs[id] && srs[id].b >= 3);
const seen = id => !!srs[id];
const dueList = () => ALLWORDS.filter(w => srs[w.id] && srs[w.id].due <= today());

/* ---------- Giọng đọc (Web Speech API) ---------- */
const settings = Object.assign({ rate: 0.8, voice: '', theme: '' }, store.get('settings', {}));
let voices = [];
function loadVoices() {
  if (!('speechSynthesis' in window)) return;
  voices = speechSynthesis.getVoices().filter(v => /^zh|cmn/i.test(v.lang));
  voices.sort((a, b) => score(b) - score(a));
  renderVoiceSelect();
}
function score(v) { let s = 0; if (/zh[-_]CN/i.test(v.lang)) s += 4; if (/natural|online|neural/i.test(v.name)) s += 3; if (/xiaoxiao|huihui|yunxi|tingting|google/i.test(v.name)) s += 1; if (/HK|TW|yue/i.test(v.lang)) s -= 3; return s; }
function pickVoice() { return voices.find(v => v.name === settings.voice) || voices[0] || null; }
function speak(text, opts = {}) {
  return new Promise(res => {
    if (!('speechSynthesis' in window)) { toast('Trình duyệt không hỗ trợ đọc. Hãy dùng Edge hoặc Chrome.'); return res(); }
    const clean = String(text).replace(/【|】/g, '').replace(/——/g, '，');
    const u = new SpeechSynthesisUtterance(clean);
    const v = pickVoice(); if (v) u.voice = v; else if (!speak.warned) { speak.warned = 1; toast('Chưa có giọng tiếng Trung. Xem mục Hướng dẫn.'); }
    u.lang = v ? v.lang : 'zh-CN';
    u.rate = (opts.rate || settings.rate);
    u.pitch = opts.pitch || 1;
    // điện thoại đôi khi không báo onend: tự kết thúc sau thời gian ước tính
    let done = false; const fin = () => { if (!done) { done = true; clearTimeout(guard); res(); } };
    const guard = setTimeout(fin, 2500 + clean.length * 420 / u.rate);
    u.onend = u.onerror = fin;
    if (!opts.queue) speechSynthesis.cancel();
    speechSynthesis.speak(u);
  });
}
window.speakZh = speak;
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
// iPhone/Android chỉ cho phát tiếng sau lần chạm đầu tiên: "mở khoá" giọng đọc và âm thanh ngay lần chạm đó
(function unlockAudio() {
  const go = () => {
    document.removeEventListener('touchend', go, true); document.removeEventListener('click', go, true);
    try { if ('speechSynthesis' in window) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } } catch (e) {}
    try { const C = window.AudioContext || window.webkitAudioContext; if (C) { window.__ttcAudio = window.__ttcAudio || new C(); window.__ttcAudio.resume(); } } catch (e) {}
  };
  document.addEventListener('touchend', go, true); document.addEventListener('click', go, true);
})();

function renderVoiceSelect() {
  const sel = $('#voiceSel'); if (!sel) return;
  sel.innerHTML = voices.length ? voices.map(v => `<option ${v.name === (pickVoice()||{}).name ? 'selected' : ''}>${esc(v.name)}</option>`).join('') : '<option>(không tìm thấy giọng tiếng Trung)</option>';
}

/* ---------- Ghi âm ---------- */
const recorder = {
  async toggle(btn, onDone) {
    if (this.rec && this.rec.state === 'recording') { this.rec.stop(); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks = [];
      this.rec = new MediaRecorder(stream);
      this.rec.ondataavailable = e => chunks.push(e.data);
      this.rec.onstop = () => {
        stream.getTracks().forEach(t => t.stop());
        btn.classList.remove('on'); btn.innerHTML = '🎙️ Ghi âm';
        const url = URL.createObjectURL(new Blob(chunks, { type: this.rec.mimeType || 'audio/webm' }));
        onDone(url);
      };
      this.rec.start(); btn.classList.add('on'); btn.innerHTML = '⏹ Dừng';
    } catch (e) { toast('Không mở được micro. Hãy cho phép micro trong trình duyệt.'); }
  }
};

/* ---------- tiện ích hiển thị ---------- */
const sp = (text, label = '🔊') => `<button class="sm icon" data-say="${esc(text)}" title="Nghe">${label}</button>`;
document.addEventListener('click', e => {
  const b = e.target.closest('[data-say]');
  if (b) { e.preventDefault(); e.stopPropagation(); speak(b.dataset.say, { rate: b.dataset.rate ? +b.dataset.rate : undefined }); }
});
function exampleRow([z, p, v], showVi = false) {
  const vr = showVi && p ? `<div class="vr">🇻🇳 ${esc(viRead(p))}</div>` : '';
  return `<div class="ex"><div>${sp(z)}</div><div><div class="z">${esc(z)}</div><div class="p">${esc(p)}</div>${vr}<div class="v">${esc(v)}</div></div></div>`;
}

/* ---------- Trang chủ ---------- */
const DAY = 864e5;
function dateOf(s) { return new Date(s + 'T00:00:00').getTime(); }
function daysLeft() { return Math.ceil((dateOf(PLAN.goal) - Date.now()) / DAY); }
function weekRange(w) { const a = dateOf(PLAN.start) + (w.w - 1) * 7 * DAY; return [a, a + 6 * DAY]; }
function currentWeek() { const t = today(); return PLAN.weeks.find(w => { const [a, b] = weekRange(w); return t >= a && t <= b; }); }
const fmtT = t => { const d = new Date(t); return `${d.getDate()}/${d.getMonth() + 1}`; };
function weekTasks(w) { return [['📗 Giáo trình', w.book], ['🃏 Từ vựng', w.vocab], ['🧩 Ngữ pháp', w.grammar], ['🎧 Nghe', w.listen], ['🎙️ Nói', w.speak]]; }
function weekCard(w, done, now) {
  const [a, b] = weekRange(w);
  return `<div class="card week ${now ? 'now' : ''}"><div class="row"><b>Tuần ${w.w}: ${esc(w.title)}</b><span class="spacer"></span><span class="pill">${fmtT(a)} – ${fmtT(b)}</span></div>
  ${weekTasks(w).map(([k, v], i) => taskRow(w.w, i, `${k}: ${v}`, done)).join('')}</div>`;
}
function pageHome() {
  const wk = currentWeek(); const due = dueList().length; const kn = HSKWORDS.filter(w => known(w.id)).length;
  const done = store.get('tasks', {});
  view().innerHTML = `
  <h1>Chào Vu 👋 <span class="hz">加油！</span></h1>
  <p class="sub">Mục tiêu: từ số 0 đến HSK 5 và nói chuyện tiếng Trung thành thạo trong 6 tháng (1/12/2026 – 31/5/2027), mỗi ngày 2,5–3 giờ.</p>
  <div class="grid">
    <div class="card"><div class="muted small">Còn lại đến mốc HSK 5 (31/5/2027)</div><div class="kpi">${Math.max(0, daysLeft())} ngày</div></div>
    <div class="card"><div class="muted small">Từ HSK đã thuộc / tổng</div><div class="kpi">${kn} / ${HSKWORDS.length}</div><div class="progress"><i style="width:${(kn / HSKWORDS.length * 100).toFixed(1)}%"></i></div></div>
    <div class="card"><div class="muted small">Thẻ cần ôn hôm nay</div><div class="kpi">${due}</div><a class="btn" href="#review">Ôn ngay →</a></div>
  </div>
  <h2>Tuần này ${wk ? `· Tuần ${wk.w}/26` : ''}</h2>
  ${wk ? weekCard(wk, done, true) : `<div class="card">Xem toàn bộ <a href="#plan">Lộ trình 26 tuần</a>.</div>`}
  <h2>Một ngày học (2,5–3 giờ)</h2>
  <div class="card">${PLAN.daily.map(([t, d]) => `<div class="task"><span class="pill red">${t}</span><span>${esc(d)}</span></div>`).join('')}</div>
  <h2>Các phần học</h2>
  <div class="grid">
    ${tile('#pron','👄','Phát âm (từ số 0 → nâng cao)','4 thanh điệu, 21 thanh mẫu, 36 vận mẫu, biến điệu & test nghe')}
    ${tile('#vocab','🃏','Từ vựng HSK 1–5',`${HSKWORDS.length} từ · theo cấp và ${Object.keys(TOPIC_META).length} chủ đề`)}
    ${tile('#grammar','🧩','Ngữ pháp',`${GRAMMAR.length} điểm, HSK 1 → 5`)}
    ${tile('#listen','🎧','Nghe',`${LISTENING.length} hội thoại có script`)}
    ${tile('#speak','🎙️','Nói',`${TOPICS_SPEAK.length} chủ đề, shadowing, ghi âm, nói tự do`)}
    ${tile('#reflex','⚡','Phản xạ nghe – nói','Máy nói, bạn đáp, máy nghe và chấm điểm')}
    ${tile('#gthn','📗','Giáo trình Hán ngữ (6 quyển)','Việt hoá 76 bài, bài giảng chi tiết, hội thoại & bài tập')}
    ${tile('#guide','🛠️','Hướng dẫn & giọng đọc','Đọc trước khi bắt đầu')}
  </div>`;
  bindTasks();
}
const tile = (href, ic, nm, d) => `<a class="card tile" href="${href}"><div class="ic">${ic}</div><div class="nm">${nm}</div><div class="muted small">${d}</div></a>`;
function taskRow(w, i, t, done) { const k = w + '-' + i; return `<label class="task"><input type="checkbox" data-task="${k}" ${done[k] ? 'checked' : ''}><span>${esc(t)}</span></label>`; }
function bindTasks() { view().querySelectorAll('[data-task]').forEach(cb => cb.onchange = () => { const d = store.get('tasks', {}); d[cb.dataset.task] = cb.checked; store.set('tasks', d); }); }

/* ---------- Lộ trình ---------- */
function pagePlan() {
  const done = store.get('tasks', {}); const wk = currentWeek();
  view().innerHTML = `<h1>Lộ trình 26 tuần: từ 0 đến HSK 5</h1>
  <p class="sub">Từ 1/12/2026 đến 31/5/2027, mỗi ngày 2,5–3 giờ, bám theo bộ Giáo trình Hán ngữ 6 quyển. Tích vào ô khi xong (lưu trên máy này).</p>
  <div class="banner">Mốc kiểm tra: ${PLAN.milestones.map(([w, l]) => `<b>${w}</b> ${l}`).join(' · ')}. Thi thử bằng đề HSK chính thức (tải từ chinesetest.cn hoặc sách luyện đề). Nếu chậm hơn lộ trình 1–2 tuần là bình thường: ưu tiên học chắc, đừng bỏ phần nói.</div>
  <div class="grid two">${PLAN.weeks.map(w => weekCard(w, done, wk && wk.w === w.w)).join('')}</div>`;
  bindTasks();
}

/* ---------- Từ vựng ---------- */
function pageVocab() {
  const tab = store.get('vtab', 'level'); const maxLv = store.get('vmax', 2);
  const prog = list => { const k = list.filter(w => known(w.id)).length, s = list.filter(w => seen(w.id)).length; return { k, s, pct: list.length ? k / list.length * 100 : 0 }; };
  const tileDeck = (id, d, sub) => { const p = prog(d.list); return `<a class="card tile" href="#vocab/${id}"><div class="ic">${d.icon}</div><div class="nm">${esc(d.name)}</div>
    <div class="muted small">${d.list.length} từ · đã học ${p.s} · thuộc ${p.k}${sub ? ' · ' + sub : ''}</div><div class="progress"><i style="width:${p.pct.toFixed(0)}%"></i></div></a>`; };
  let body = '';
  if (tab === 'level') {
    body = LEVELS.map(L => { const n = Math.ceil(L.list.length / GROUP); const p = prog(L.list);
      return `<h2>HSK ${L.lv} <span class="pill">${L.list.length} từ</span> <span class="pill green">thuộc ${p.k}</span></h2>
      <div class="grid">${Array.from({ length: n }, (_, i) => { const id = `L${L.lv}-${i + 1}`; const d = deck(id); const first = d.list[0], last = d.list[d.list.length - 1];
        return tileDeck(id, d, `${esc(first.hz)} … ${esc(last.hz)}`); }).join('')}</div>`; }).join('');
  } else if (tab === 'topic') {
    body = `<div class="row" style="margin:6px 0 12px"><span>Gồm từ HSK 1 đến</span><div class="seg">${[1,2,3,4,5].map(l => `<button data-max="${l}" class="${maxLv===l?'on':''}">HSK ${l}</button>`).join('')}</div></div>
      <div class="grid">${Object.keys(TOPIC_META).map(k => { const id = `T-${k}-${maxLv}`; const d = deck(id); return d.list.length ? tileDeck(id, d) : ''; }).join('')}</div>`;
  } else {
    body = `<p class="muted">Bộ từ bổ sung ngoài HSK (tuỳ chọn), dùng khi cần nói về công việc kỹ thuật.</p><div class="grid">${EXTRA.map(t => tileDeck('X-' + t.id, deck('X-' + t.id))).join('')}</div>`;
  }
  view().innerHTML = `<h1>Từ vựng HSK 1–5</h1>
  <p class="sub">${HSKWORDS.length} từ, mỗi từ có pinyin, cách đọc phỏng theo tiếng Việt, nghĩa, hình minh hoạ và âm thanh. Học theo cấp (nhóm 25 từ) hoặc theo chủ đề.</p>
  <div class="row" style="margin-bottom:12px">
    <div class="seg">${[['level','Theo cấp HSK'],['topic','Theo chủ đề'],['extra','Bổ sung']].map(([v,l]) => `<button data-vtab="${v}" class="${tab===v?'on':''}">${l}</button>`).join('')}</div>
    <span class="spacer"></span>
    <input type="text" id="vsearch" placeholder="Tìm: chữ Hán, pinyin hoặc nghĩa…" style="min-width:240px">
    <a class="btn" href="#review">🔁 Ôn hôm nay (${dueList().length})</a>
  </div>
  <div id="vres"></div>${body}`;
  view().querySelectorAll('[data-vtab]').forEach(b => b.onclick = () => { store.set('vtab', b.dataset.vtab); pageVocab(); });
  view().querySelectorAll('[data-max]').forEach(b => b.onclick = () => { store.set('vmax', +b.dataset.max); pageVocab(); });
  $('#vsearch').oninput = e => {
    const q = e.target.value.trim().toLowerCase(); const out = $('#vres');
    if (!q) { out.innerHTML = ''; return; }
    const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').toLowerCase();
    const r = ALLWORDS.filter(w => w.hz.includes(q) || norm(w.py).replace(/\s/g, '').includes(norm(q).replace(/\s/g, '')) || norm(w.vi).includes(norm(q))).slice(0, 50);
    out.innerHTML = `<div class="card" style="margin-bottom:14px">${r.length ? wordTable(r) : 'Không tìm thấy.'}</div>`;
  };
}
function wordTable(list) {
  return `<table class="words"><tbody>${list.map(w => `<tr><td style="font-size:26px">${w.em}</td><td class="hz">${esc(w.hz)}</td>
  <td><div class="py">${esc(w.py)}</div><div class="vr">${esc(viRead(w.py))}</div></td><td>${esc(w.vi)}${w.lv ? ` <span class="pill">HSK ${w.lv}</span>` : ''}</td><td>${sp(w.hz)}</td></tr>`).join('')}</tbody></table>`;
}
function pageTopic(id) {
  const t = deck(id); if (!t || !t.list.length) return pageVocab();
  const mode = store.get('vmode', 'card');
  let nav = '';
  const m = id.match(/^L(\d)-(\d+)$/);
  if (m) { const n = Math.ceil(LEVELS[+m[1] - 1].list.length / GROUP); const g = +m[2];
    nav = `<span class="spacer"></span>${g > 1 ? `<a class="btn" href="#vocab/L${m[1]}-${g - 1}">← Nhóm ${g - 1}</a>` : ''}${g < n ? `<a class="btn" href="#vocab/L${m[1]}-${g + 1}">Nhóm ${g + 1} →</a>` : ''}`; }
  view().innerHTML = `<div class="row"><a href="#vocab">← Từ vựng</a>${nav}</div>
  <h1>${t.icon} ${esc(t.name)}</h1>
  <div class="row" style="margin-bottom:10px"><div class="seg">${[['card','🃏 Flashcard'],['list','📋 Danh sách'],['quiz','✍️ Kiểm tra']].map(([md,l]) => `<button data-mode="${md}" class="${mode===md?'on':''}">${l}</button>`).join('')}</div></div>
  <div id="vbody"></div>`;
  view().querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { store.set('vmode', b.dataset.mode); pageTopic(id); });
  const body = $('#vbody');
  if (mode === 'list') body.innerHTML = `<div class="row" style="margin-bottom:8px"><button id="readAll">▶ Đọc lần lượt cả nhóm</button><button id="stopAll">⏹</button></div><div class="card">${wordTable(t.list)}</div><p class="muted small">Cách đọc tiếng Việt chỉ là phỏng âm gần đúng (dấu ' = bật hơi). Luôn nghe âm chuẩn bằng nút 🔊.</p>`;
  else if (mode === 'quiz') runQuiz(body, t.list);
  else runCards(body, t.list, t.name);
  if (mode === 'list') {
    $('#readAll').onclick = async () => { const tok = ++playToken; speechSynthesis.cancel(); for (const w of t.list) { if (tok !== playToken) return; await speak(w.hz, { queue: true }); await new Promise(r => setTimeout(r, 700)); } };
    $('#stopAll').onclick = () => { playToken++; speechSynthesis.cancel(); };
  }
}
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function runCards(body, list, label) {
  const front = store.get('front', 'hz');
  let deck = list.slice(), i = 0, auto = store.get('autoplay', true);
  const render = () => {
    if (!deck.length) { body.innerHTML = `<div class="card" style="text-align:center">🎉 Xong lượt này! <div class="row" style="justify-content:center;margin-top:10px"><button class="primary" id="again">Học lại từ đầu</button><a class="btn" href="#vocab">Chủ đề khác</a></div></div>`; $('#again').onclick = () => runCards(body, list, label); return; }
    const w = deck[i % deck.length];
    const frontHtml = front === 'vi'
      ? `<div class="emo">${w.em}</div><div class="mean">${esc(w.vi)}</div><div class="muted small" style="margin-top:10px">Nói to từ tiếng Trung, rồi bấm để lật</div>`
      : `<div class="emo">${w.em}</div><div class="big">${esc(w.hz)}</div><div class="muted small">Bấm để lật thẻ</div>`;
    body.innerHTML = `<div class="fc-wrap">
      <div class="row small muted"><span>${esc(label)}</span><span class="spacer"></span><span>Còn ${deck.length} thẻ</span></div>
      <div class="fc" id="fc"><div class="fc-in">
        <div class="fc-face">${frontHtml}</div>
        <div class="fc-face fc-back"><div class="emo">${w.em}</div><div class="big">${esc(w.hz)}</div><div class="py">${esc(w.py)}</div><div class="vi-read">Đọc gần đúng: ${esc(viRead(w.py))}</div><div class="mean">${esc(w.vi)}</div></div>
      </div></div>
      <div class="fc-ctrl">
        <button class="icon" id="say" title="Nghe (phím Space)">🔊 Nghe</button>
        <button class="icon" id="slow" title="Nghe chậm">🐢 Chậm</button>
        <button id="bad">😕 Chưa nhớ</button>
        <button class="ok" id="good">✅ Nhớ rồi</button>
      </div>
      <div class="fc-ctrl small">
        <label><input type="checkbox" id="auto" ${auto ? 'checked' : ''}> Tự đọc khi lật</label>
        <div class="seg"><button data-front="hz" class="${front==='hz'?'on':''}">Mặt trước: chữ Hán</button><button data-front="vi" class="${front==='vi'?'on':''}">Mặt trước: nghĩa Việt</button></div>
      </div>
      <p class="muted small" style="text-align:center">Phím tắt: Space = lật · ← chưa nhớ · → nhớ rồi · S = nghe</p></div>`;
    const fc = $('#fc');
    const flip = () => { fc.classList.toggle('flip'); if (fc.classList.contains('flip') && auto) speak(w.hz); };
    fc.onclick = flip;
    $('#say').onclick = () => speak(w.hz);
    $('#slow').onclick = () => speak(w.hz, { rate: 0.5 });
    $('#good').onclick = () => { grade(w.id, true); deck.splice(i % deck.length, 1); render(); };
    $('#bad').onclick = () => { grade(w.id, false); i++; render(); };
    $('#auto').onchange = e => { auto = e.target.checked; store.set('autoplay', auto); };
    body.querySelectorAll('[data-front]').forEach(b => b.onclick = () => { store.set('front', b.dataset.front); runCards(body, deck, label); });
    if (front === 'hz' && auto) speak(w.hz);
    keyHandler = e => {
      if (e.target.matches('input,textarea,select')) return;
      if (e.code === 'Space') { e.preventDefault(); flip(); } else if (e.key === 'ArrowRight') $('#good').click(); else if (e.key === 'ArrowLeft') $('#bad').click(); else if (e.key.toLowerCase() === 's') speak(w.hz);
    };
  };
  deck = shuffle(deck); render();
}
let keyHandler = null;
document.addEventListener('keydown', e => keyHandler && keyHandler(e));

function runQuiz(body, list) {
  const qs = shuffle(list).slice(0, Math.min(15, list.length)); let n = 0, right = 0;
  const pool = list.length >= 4 ? list : ALLWORDS;
  const ask = () => {
    if (n >= qs.length) { body.innerHTML = `<div class="card" style="text-align:center"><div class="kpi">${right} / ${qs.length}</div><p>${right / qs.length >= .8 ? 'Rất tốt! 🎉' : 'Ôn thêm bằng flashcard rồi thử lại nhé.'}</p><button class="primary" id="again">Làm lại</button></div>`; $('#again').onclick = () => runQuiz(body, list); return; }
    const w = qs[n]; const type = n % 3; // 0: nghe → nghĩa, 1: chữ → nghĩa, 2: nghĩa → chữ
    const opts = shuffle([w, ...shuffle(pool.filter(x => x.hz !== w.hz)).slice(0, 3)]);
    const prompt = type === 0 ? `<div class="emo" style="font-size:40px">🎧</div><p>Nghe và chọn nghĩa đúng</p>${sp(w.hz, '🔊 Nghe lại')}` :
      type === 1 ? `<div class="big hz" style="font-size:48px">${esc(w.hz)}</div><p>Chọn nghĩa đúng</p>` :
      `<div class="mean" style="font-size:22px;font-weight:600">${esc(w.vi)}</div><p>Chọn chữ Hán đúng</p>`;
    body.innerHTML = `<div class="card fc-wrap"><div class="row small muted"><span>Câu ${n + 1}/${qs.length}</span><span class="spacer"></span><span>Đúng ${right}</span></div>
      <div style="text-align:center">${prompt}</div>
      ${opts.map((o, k) => `<button class="quiz-opt" data-k="${k}">${type === 2 ? `<span class="hz" style="font-size:22px">${esc(o.hz)}</span> <span class="py small">${esc(o.py)}</span>` : esc(o.vi)}</button>`).join('')}</div>`;
    if (type === 0) speak(w.hz);
    body.querySelectorAll('.quiz-opt').forEach(b => b.onclick = () => {
      const o = opts[+b.dataset.k]; const ok = o.hz === w.hz;
      body.querySelectorAll('.quiz-opt').forEach((x, k) => { x.disabled = true; if (opts[k].hz === w.hz) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong'); else right++;
      grade(w.id, ok); speak(w.hz);
      setTimeout(() => { n++; ask(); }, ok ? 900 : 2000);
    });
  };
  ask();
}
function pageReview() {
  let list = dueList();
  view().innerHTML = `<div class="row"><a href="#vocab">← Từ vựng</a></div><h1>🔁 Ôn hôm nay</h1>
  <p class="sub">Thẻ đến hạn ôn theo phương pháp lặp lại ngắt quãng: nhớ thì khoảng cách ôn tăng dần (1 → 2 → 4 → 8 → 16 ngày), quên thì quay lại từ đầu.</p><div id="vbody"></div>`;
  if (!list.length) {
    const fresh = HSKWORDS.filter(w => !seen(w.id)).slice(0, 15);
    $('#vbody').innerHTML = `<div class="card">Hôm nay không có thẻ đến hạn. ${fresh.length ? 'Học 15 từ mới tiếp theo nhé:' : ''}</div>`;
    if (fresh.length) { const d = document.createElement('div'); $('#vbody').appendChild(d); runCards(d, fresh, '15 từ mới'); }
    return;
  }
  runCards($('#vbody'), list, 'Thẻ đến hạn');
}

/* ---------- Ngữ pháp ---------- */
function pageGrammar() {
  const lv = store.get('glv', '');
  const list = GRAMMAR.filter(g => !lv || g.lv === lv);
  view().innerHTML = `<h1>Ngữ pháp cơ bản</h1>
  <p class="sub">Mỗi điểm có công thức, giải thích ngắn, ví dụ (nhiều ví dụ dùng ngay trong phỏng vấn) và lỗi hay gặp. Bấm 🔊 để nghe, đọc to theo.</p>
  <div class="seg" style="margin-bottom:12px">${['', 'HSK1', 'HSK2', 'HSK3'].map(l => `<button data-lv="${l}" class="${lv===l?'on':''}">${l || 'Tất cả'}</button>`).join('')}</div>
  ${list.map(g => `<details class="card" style="margin-bottom:10px" id="${g.id}"><summary><span class="pill red">${g.lv}</span><b>${esc(g.title)}</b><span class="spacer"></span><span class="muted small">${g.id.replace('g', '#')}</span></summary>
   <div class="body"><div class="pattern">${esc(g.pattern)}</div><p>${esc(g.explain)}</p>
   ${g.ex.map(exampleRow).join('')}
   ${g.note ? `<div class="note">💡 ${esc(g.note)}</div>` : ''}
   <p class="muted small">Đối chiếu Giáo trình Hán ngữ (gần đúng): ${esc(g.gthn)}</p></div></details>`).join('')}`;
  view().querySelectorAll('[data-lv]').forEach(b => b.onclick = () => { store.set('glv', b.dataset.lv); pageGrammar(); });
}

/* ---------- Nghe ---------- */
function pageListen() {
  const last = store.get('llast', '');
  const pick = LISTENING.find(x => x.id === last) || LISTENING[0];
  if (pick) return pageDialog(pick.id);
  view().innerHTML = '<div class="card">Chưa có bài nghe.</div>';
}
let playToken = 0;
function pageDialog(id) {
  const l = LISTENING.find(x => x.id === id) || LISTENING[0];
  if (!l) return;
  store.set('llast', l.id);
  const doneL = store.get('ldone', {});
  const lcfg = Object.assign({ mode: 'bi', dimPast: true, shadow: false, rep3: false, lvFilter: 'all' }, store.get('lcfg', {}));
  const saveLcfg = () => store.set('lcfg', lcfg);
  const speakers = [...new Set(l.lines.map(x => x[0]))];
  const rates = [0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.2];
  const curRate = rates.reduce((a, b) => Math.abs(b - settings.rate) < Math.abs(a - settings.rate) ? b : a, 0.8);

  const renderSideList = () => {
    const items = LISTENING.filter(x => lcfg.lvFilter === 'all' || String(x.lv) === String(lcfg.lvFilter)).sort((a, b) => a.lv - b.lv);
    return items.map(x => `<a class="listen-item ${x.id === l.id ? 'active' : ''}" href="#listen/${x.id}">
      <span class="lic">🎧</span>
      <div style="flex:1;min-width:0">
        <div class="lnm">${esc(x.title)}</div>
        <div><span class="pill ${x.lv <= 2 ? 'green' : x.lv <= 3 ? 'amber' : 'red'}">HSK ${x.lv}</span><span class="pill">${x.lines.length} câu</span>${doneL[x.id] ? '<span class="pill green">✓</span>' : ''}</div>
      </div>
    </a>`).join('');
  };

  const scriptClass = () => `card script-${lcfg.mode} ${lcfg.dimPast ? 'dim-past' : ''}`;

  view().innerHTML = `
  <div class="listen-layout">
    <aside class="card listen-side">
      <select id="lFilter" style="width:100%">
        <option value="all" ${lcfg.lvFilter === 'all' ? 'selected' : ''}>⭐ Tất cả bài nghe (${LISTENING.length})</option>
        ${[1,2,3,4,5].map(lv => { const c = LISTENING.filter(x => x.lv === lv).length; return c ? `<option value="${lv}" ${String(lcfg.lvFilter) === String(lv) ? 'selected' : ''}>HSK ${lv} (${c} bài)</option>` : ''; }).join('')}
      </select>
      <div class="listen-list" id="lSideList">${renderSideList()}</div>
    </aside>
    <section>
      <div class="card" style="margin-bottom:12px">
        <div class="row"><span class="pill red">${esc(l.id)}</span><span class="pill">HSK ${l.lv}</span>${doneL[l.id] ? '<span class="pill green">✓ đã nghe</span>' : ''}</div>
        <h1 style="margin:6px 0 4px">🎧 ${esc(l.title)}</h1>
        <details style="margin-top:6px"><summary class="small muted" style="cursor:pointer">📋 Cách học một bài nghe hiệu quả (10–15 phút)</summary>
          <p class="small muted" style="margin:6px 0 0">(1) Chọn <b>Ẩn hết (nghe chay)</b> hoặc <b>Làm mờ</b> nghe 1–2 lượt → (2) Làm câu hỏi nghe hiểu bên dưới → (3) Mở <b>Song ngữ Trung–Việt</b> nghe lại, bật <b>Làm mờ câu đã nói qua</b> để mắt tập trung vào câu đang nói → (4) Bật <b>Shadowing</b> hoặc <b>Lặp câu ×3</b> để nói đuổi theo.</p>
        </details>
      </div>

      <div class="card" style="margin-bottom:12px">
        <div class="listen-bar">
          <button class="ok" id="playAll">▶ Phát cả bài</button>
          <button id="btnShadow" class="${lcfg.shadow ? 'toggled' : ''}" title="Tự dừng một nhịp sau mỗi câu để bạn nhắc lại">🗣️ Shadowing</button>
          <button id="btnRep3" class="${lcfg.rep3 ? 'toggled' : ''}" title="Đọc lặp mỗi câu 3 lần liên tiếp">🔁 Lặp câu ×3</button>
          <label class="small row" style="gap:4px">Tốc độ
            <select id="lrate">${rates.map(r => `<option value="${r}" ${r === curRate ? 'selected' : ''}>${r}x</option>`).join('')}</select>
          </label>
          <select id="lmode" title="Chế độ hiển thị script">
            <option value="zh" ${lcfg.mode === 'zh' ? 'selected' : ''}>Script tiếng Trung</option>
            <option value="bi" ${lcfg.mode === 'bi' ? 'selected' : ''}>Song ngữ Trung–Việt</option>
            <option value="blur" ${lcfg.mode === 'blur' ? 'selected' : ''}>Làm mờ (rê chuột để xem)</option>
            <option value="hidden" ${lcfg.mode === 'hidden' ? 'selected' : ''}>Ẩn hết (nghe chay)</option>
          </select>
        </div>
        <div class="row" style="margin-top:10px;justify-content:space-between">
          <label class="small" style="cursor:pointer;display:inline-flex;align-items:center;gap:6px">
            <input type="checkbox" id="lDimPast" ${lcfg.dimPast ? 'checked' : ''} style="accent-color:var(--ok)"> Làm mờ câu speaker đã nói qua
          </label>
          <span class="small muted">Nghe tới đâu script tự lật tới đó · Chạm vào câu mờ để xem</span>
        </div>
        <div class="listen-status" id="lStatus"></div>
      </div>

      <div class="${scriptClass()}" id="script">
        <div class="hidden-note">
          <div style="font-size:34px;margin-bottom:6px">🎧</div>
          <div><b>Đang ở chế độ Ẩn hết (nghe chay)</b></div>
          <p class="small">Hãy tập trung nghe hội thoại, sau đó đổi chế độ ở thanh trên để kiểm tra script.</p>
        </div>
        ${l.lines.map((x, i) => {
          const spkIdx = speakers.indexOf(x[0]) % 4;
          return `<div class="line" data-i="${i}">
            <div class="who spk${spkIdx}">${esc(x[0])}</div>
            <div class="text-wrap">
              <div class="z">${esc(x[1])}</div>
              <div class="p small py">${esc(x[2])}</div>
              <div class="vr">🇻🇳 ${esc(viRead(x[2]))}</div>
              <div class="v small muted">${esc(x[3])}</div>
            </div>
            <div class="row">${sp(x[1])}<button class="sm icon" data-shadow="${i}" title="Shadowing: nghe rồi ghi âm">🎙️</button></div>
          </div>`;
        }).join('')}
      </div>

      <div id="shadowBox"></div>
      <h2>Câu hỏi nghe hiểu</h2>
      <div class="card">${l.q.map((q, qi) => `<div style="margin-bottom:10px"><b>${qi + 1}. ${esc(q[0])}</b>${q[1].map((o, k) => `<button class="quiz-opt" data-q="${qi}" data-k="${k}">${esc(o)}</button>`).join('')}</div>`).join('')}</div>
    </section>
  </div>`;

  const scriptEl = $('#script');
  const statusEl = $('#lStatus');
  const playBtn = $('#playAll');
  let playing = false;

  const updateScriptClass = () => { scriptEl.className = scriptClass(); };
  const setPlayingUI = (on) => {
    playing = on;
    playBtn.textContent = on ? '⏹ Dừng' : '▶ Phát cả bài';
    playBtn.className = on ? 'primary' : 'ok';
    if (!on) statusEl.textContent = '';
  };

  $('#lFilter').onchange = e => { lcfg.lvFilter = e.target.value; saveLcfg(); $('#lSideList').innerHTML = renderSideList(); };
  $('#lmode').onchange = e => { lcfg.mode = e.target.value; saveLcfg(); updateScriptClass(); };
  $('#lDimPast').onchange = e => { lcfg.dimPast = e.target.checked; saveLcfg(); updateScriptClass(); };
  $('#lrate').onchange = e => { settings.rate = +e.target.value; store.set('settings', settings); };
  $('#btnShadow').onclick = e => { lcfg.shadow = !lcfg.shadow; saveLcfg(); e.currentTarget.classList.toggle('toggled', lcfg.shadow); };
  $('#btnRep3').onclick = e => { lcfg.rep3 = !lcfg.rep3; saveLcfg(); e.currentTarget.classList.toggle('toggled', lcfg.rep3); };

  // Chạm/click vào câu bị mờ để xem tạm trên điện thoại
  scriptEl.querySelectorAll('.line').forEach(row => {
    row.onclick = e => {
      if (e.target.closest('button')) return;
      if (row.classList.contains('past') || lcfg.mode === 'blur') row.classList.toggle('peek');
    };
  });

  const playFrom = async (startIdx = 0) => {
    const tok = ++playToken;
    speechSynthesis.cancel();
    setPlayingUI(true);
    const rows = [...scriptEl.querySelectorAll('.line')];
    rows.forEach(el => el.classList.remove('playing', 'past', 'peek'));

    for (let i = startIdx; i < l.lines.length; i++) {
      if (tok !== playToken) return;
      rows.forEach((el, idx) => {
        el.classList.toggle('playing', idx === i);
        el.classList.toggle('past', idx < i);
        if (idx === i) el.classList.remove('peek');
      });
      if (lcfg.mode !== 'hidden' && rows[i]) {
        rows[i].scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      const reps = lcfg.rep3 ? 3 : 1;
      const pitch = speakers.indexOf(l.lines[i][0]) % 2 ? 0.85 : 1.12;
      for (let r = 1; r <= reps; r++) {
        if (tok !== playToken) return;
        statusEl.textContent = `▶ Câu ${i + 1}/${l.lines.length} (${l.lines[i][0]})${reps > 1 ? ` · Lần ${r}/${reps}` : ''}`;
        await speak(l.lines[i][1], { pitch });
        if (tok !== playToken) return;
        if (lcfg.shadow) {
          const pauseMs = Math.max(1600, Math.round(l.lines[i][1].length * 320 / (settings.rate || 0.8)));
          statusEl.textContent = `🗣️ Lượt bạn nhắc lại câu ${i + 1}/${l.lines.length}…`;
          await new Promise(res => setTimeout(res, pauseMs));
        } else if (r < reps) {
          await new Promise(res => setTimeout(res, 500));
        }
      }
      if (tok !== playToken) return;
      await new Promise(res => setTimeout(res, 400));
    }

    if (tok !== playToken) return;
    rows.forEach(el => { el.classList.remove('playing'); el.classList.add('past'); });
    setPlayingUI(false);
    doneL[l.id] = 1; store.set('ldone', doneL);
    $('#lSideList').innerHTML = renderSideList();
  };

  playBtn.onclick = () => {
    if (playing) {
      playToken++; speechSynthesis.cancel();
      scriptEl.querySelectorAll('.line').forEach(el => el.classList.remove('playing'));
      setPlayingUI(false);
    } else {
      playFrom(0);
    }
  };

  view().querySelectorAll('[data-q]').forEach(b => b.onclick = () => {
    const q = l.q[+b.dataset.q]; const k = +b.dataset.k;
    view().querySelectorAll(`[data-q="${b.dataset.q}"]`).forEach(x => { x.disabled = true; if (+x.dataset.k === q[2]) x.classList.add('right'); });
    if (k !== q[2]) b.classList.add('wrong');
  });
  view().querySelectorAll('[data-shadow]').forEach(b => b.onclick = () => shadowPanel($('#shadowBox'), l.lines[+b.dataset.shadow]));
}
function shadowPanel(box, line) {
  box.innerHTML = `<div class="card" style="margin-top:12px"><h3 style="margin-top:0">🎙️ Shadowing</h3>
   <div class="z hz" style="font-size:24px">${esc(line[1])}</div><div class="py small">${esc(line[2])}</div><div class="muted small">${esc(line[3])}</div>
   <div class="row" style="margin-top:10px">${sp(line[1], '🔊 Nghe mẫu')}<button class="sm" data-say="${esc(line[1])}" data-rate="0.55">🐢 Mẫu chậm</button><button class="rec sm" id="recB">🎙️ Ghi âm</button></div>
   <div class="recs" id="recs" style="margin-top:8px"></div>
   <p class="muted small">Nghe mẫu → ghi âm giọng bạn → bấm nghe lại cả hai để so sánh thanh điệu, tốc độ, ngắt nghỉ.</p></div>`;
  $('#recB').onclick = e => recorder.toggle(e.currentTarget, url => { $('#recs').insertAdjacentHTML('afterbegin', `<div class="row small">Lần ghi ${new Date().toLocaleTimeString('vi-VN')}: <audio controls src="${url}"></audio>${sp(line[1], '🔊 Mẫu')}</div>`); });
  box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/* ---------- Nói ---------- */
function pageSpeak(sub) {
  sub = sub || 'topics';
  const tabs = [['topics','💬 Chủ đề nói'],['free','🎬 Nói tự do (bấm giờ)'],['pron','👄 Phát âm'],['methods','📌 Phương pháp']];
  view().innerHTML = `<h1>Luyện nói</h1>
  <p class="sub">Kết hợp 4 cách: học bài nói mẫu theo chủ đề → shadowing (nói đuổi) → ghi âm so sánh → nói tự do có bấm giờ. Mục tiêu cuối: nói 10–15 phút mỗi chủ đề không cần chuẩn bị.</p>
  <div class="seg" style="margin-bottom:14px">${tabs.map(([k,l]) => `<button data-sub="${k}" class="${sub===k?'on':''}">${l}</button>`).join('')}</div><div id="sbody"></div>`;
  view().querySelectorAll('[data-sub]').forEach(b => b.onclick = () => { location.hash = '#speak/' + b.dataset.sub; });
  ({ topics: speakTopics, free: speakFree, pron: speakPron, methods: speakMethods }[sub] || speakTopics)($('#sbody'));
}
function lineRow([z, p, v]) { return `<div class="ln row" style="align-items:flex-start">${sp(z)}<div style="flex:1"><div class="z">${esc(z)}</div><div class="p">${esc(p)}</div><div class="v">${esc(v)}</div></div></div>`; }
function speakTopics(box) {
  const mine = store.get('mytalk', {});
  box.innerHTML = `<div class="banner">Mỗi chủ đề: nghe câu hỏi → tự trả lời to trước → mở bài mẫu, nghe và nói đuổi → sửa bài mẫu thành bài của riêng bạn (ô bên dưới, tự lưu) → ghi âm và nghe lại. Phần trong 【 】 là chỗ thay thông tin của bạn.</div>
  <details class="card" style="margin-bottom:10px"><summary>🆘 <b>Câu "cứu nguy" khi chưa nghe hiểu</b></summary><div class="body answer">${RESCUE.map(lineRow).join('')}</div></details>
  ${[1,2,3,4,5].map(lv => `<h2>Mức HSK ${lv}</h2>` + TOPICS_SPEAK.map((t, i) => t.lv !== lv ? '' : `
   <details class="card" style="margin-bottom:10px"><summary><span class="pill red">HSK ${t.lv}</span><b>${esc(t.t)}</b><span class="spacer"></span><span class="muted small">${t.q.length} câu hỏi</span></summary>
   <div class="body">
     <h3>Câu hỏi</h3><div class="answer">${t.q.map(lineRow).join('')}</div>
     <h3>Bài nói mẫu</h3>
     <div class="row" style="margin:6px 0"><button class="sm" data-playans="${i}">▶ Nghe cả bài</button><button class="rec sm" data-rec="${i}">🎙️ Ghi âm</button></div>
     <div class="answer">${t.a.map(lineRow).join('')}</div>
     <div class="row" style="margin-top:6px">${t.p.map(x => `<span class="pill amber hz">${esc(x)}</span>`).join('')}</div>
     <div class="recs" id="r${i}"></div>
     <h3>Bài nói của tôi</h3>
     <textarea data-mine="${i}" placeholder="Chép bài mẫu vào đây rồi sửa theo ý của bạn…">${esc(mine[i] || '')}</textarea>
     <div class="row" style="margin-top:6px"><button class="sm" data-saymine="${i}">🔊 Máy đọc bài của tôi</button><button class="sm" data-copy="${i}">📋 Chép bài mẫu vào ô</button></div>
   </div></details>`).join('')).join('')}`;
  box.querySelectorAll('[data-playans]').forEach(b => b.onclick = async () => { const t = TOPICS_SPEAK[+b.dataset.playans]; const tok = ++playToken; speechSynthesis.cancel(); for (const ln of t.a) { if (tok !== playToken) return; await speak(ln[0], { queue: true }); } });
  box.querySelectorAll('[data-rec]').forEach(b => b.onclick = () => recorder.toggle(b, url => { $('#r' + b.dataset.rec).insertAdjacentHTML('afterbegin', `<div class="row small">Bản ghi ${new Date().toLocaleTimeString('vi-VN')}: <audio controls src="${url}"></audio></div>`); }));
  box.querySelectorAll('[data-mine]').forEach(t => t.oninput = () => { const m = store.get('mytalk', {}); m[t.dataset.mine] = t.value; store.set('mytalk', m); });
  box.querySelectorAll('[data-saymine]').forEach(b => b.onclick = () => { const t = box.querySelector(`[data-mine="${b.dataset.saymine}"]`).value.trim(); if (t) speak(t); else toast('Ô đang trống.'); });
  box.querySelectorAll('[data-copy]').forEach(b => b.onclick = () => { const i = b.dataset.copy; const t = box.querySelector(`[data-mine="${i}"]`); t.value = TOPICS_SPEAK[+i].a.map(x => x[0]).join('\n'); t.oninput(); });
}
function speakFree(box) {
  box.innerHTML = `<div class="card"><h3 style="margin-top:0">Nói tự do có bấm giờ</h3>
   <p>Máy đọc câu hỏi ngẫu nhiên bằng tiếng Trung (không hiện chữ). Bạn trả lời to trong thời gian quy định; có thể ghi âm cả buổi để nghe lại.</p>
   <div class="row"><label>Mức <select id="mL"><option value="2">HSK 1–2</option><option value="3" selected>đến HSK 3</option><option value="4">đến HSK 4</option><option value="5">đến HSK 5</option></select></label>
   <label>Số câu <select id="mN"><option>5</option><option selected>8</option><option>12</option><option value="99">Tất cả</option></select></label>
   <label>Mỗi câu <select id="mT"><option value="30">30 giây</option><option value="60" selected>60 giây</option><option value="120">2 phút</option></select></label>
   <label><input type="checkbox" id="mRec" checked> Ghi âm cả buổi</label>
   <button class="primary" id="mGo">▶ Bắt đầu</button></div></div>
   <div id="mStage"></div>`;
  $('#mGo').onclick = async () => {
    const N = +$('#mN').value, T = +$('#mT').value, maxLv = +$('#mL').value;
    const qs = shuffle(TOPICS_SPEAK.filter(t => t.lv <= maxLv).flatMap(t => t.q.map(q => ({ q, t: t.t })))).slice(0, N);
    let rec = null, chunks = [], stream = null;
    if ($('#mRec').checked) { try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); rec = new MediaRecorder(stream); rec.ondataavailable = e => chunks.push(e.data); rec.start(); } catch (e) { toast('Không mở được micro, vẫn tiếp tục không ghi âm.'); } }
    const stage = $('#mStage'); let k = 0, timer = null, stopped = false;
    const finish = () => {
      stopped = true; clearInterval(timer); speechSynthesis.cancel();
      const done = url => { stage.innerHTML = `<div class="card"><h3>Kết thúc 🎉</h3>${url ? `<p>Nghe lại cả buổi:</p><audio controls src="${url}" style="width:100%"></audio>` : ''}
        <p>Tự chấm: câu nào bạn ngập ngừng quá 5 giây? Mở mục "Chủ đề nói" luyện lại đúng chủ đề đó.</p>
        <div class="answer">${qs.map(x => `<div class="ln"><span class="hz">${esc(x.q[0])}</span> <span class="muted small">— ${esc(x.q[2])} (${esc(x.t)})</span></div>`).join('')}</div></div>`; };
      if (rec && rec.state === 'recording') { rec.onstop = () => { stream.getTracks().forEach(t => t.stop()); done(URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/webm' }))); }; rec.stop(); } else done(null);
    };
    const next = async () => {
      if (stopped) return;
      if (k >= qs.length) return finish();
      const q = qs[k].q;
      stage.innerHTML = `<div class="card" style="text-align:center;margin-top:12px"><div class="muted">Câu ${k + 1}/${qs.length}</div>
        <div style="font-size:48px">🗣️</div>
        <div class="row" style="justify-content:center"><button id="rep">🔁 请再说一遍 (nghe lại)</button><button id="show">👁 Xem câu hỏi</button></div>
        <div id="qtext" style="display:none;margin-top:8px"><div class="hz" style="font-size:22px">${esc(q[0])}</div><div class="muted small">${esc(q[2])}</div></div>
        <div class="kpi" id="clock" style="margin-top:10px">${T}</div>
        <div class="row" style="justify-content:center"><button class="primary" id="nx">Câu tiếp →</button><button id="end">Kết thúc</button></div></div>`;
      $('#rep').onclick = () => speak(q[0]);
      $('#show').onclick = () => { $('#qtext').style.display = 'block'; };
      $('#nx').onclick = () => { clearInterval(timer); k++; next(); };
      $('#end').onclick = finish;
      await speak(q[0]);
      let left = T; clearInterval(timer);
      timer = setInterval(() => { left--; const c = $('#clock'); if (c) c.textContent = left; if (left <= 0) { clearInterval(timer); k++; next(); } }, 1000);
    };
    next();
  };
}
function speakPron(box) {
  box.innerHTML = `<div class="banner"><b>Mới bắt đầu từ số 0?</b> Hãy học <a href="#pron"><b>Khoá Phát âm đầy đủ (7 học phần: 4 thanh điệu, 21 thanh mẫu, 36 vận mẫu, cách đọc tiếng Việt, biến điệu &amp; bài kiểm tra nghe) →</b></a></div>` +
    PRON.map(p => `<div class="card" style="margin-bottom:12px"><h3 style="margin-top:0">${esc(p.title)}</h3><p class="small">${esc(p.note)}</p>
    <div>${p.items.map(([z, py]) => `<span class="chip" data-say="${esc(z.split(' / ').join('，'))}" data-rate="0.6"><span class="hz">${esc(z)}</span><span class="py small">${esc(py)}</span></span>`).join('')}</div></div>`).join('') +
   `<div class="card"><h3 style="margin-top:0">Tự kiểm tra bằng ghi âm</h3><p class="small">Chọn một từ ở trên, nghe mẫu chậm, ghi âm giọng bạn và so sánh.</p><div class="row"><button class="rec" id="pRec">🎙️ Ghi âm</button></div><div class="recs" id="pRecs"></div></div>`;
  $('#pRec').onclick = e => recorder.toggle(e.currentTarget, url => $('#pRecs').insertAdjacentHTML('afterbegin', `<div><audio controls src="${url}"></audio></div>`));
}
function speakMethods(box) {
  const M = [
    ['🔁 Shadowing (nói đuổi)','Mở một bài Nghe, bấm 🎙️ cạnh từng câu. Nghe mẫu 2 lần, rồi nói cùng lúc với máy (tốc độ 0.6 trước, sau đó 0.8–1.0). Mỗi ngày 10–15 phút, chú ý thanh điệu và ngắt nghỉ. Làm thêm với audio bài khoá trong app MCBooks.'],
    ['🎙️ Ghi âm – so sánh','Ghi âm bài nói, nghe ngay sau bài mẫu. Đánh dấu chỗ sai thanh, đọc lại riêng câu đó 5 lần rồi ghi âm lại. Giữ bản ghi tuần 1 để so với tuần 26.'],
    ['💬 Chủ đề nói','Mỗi tuần 1 chủ đề (xem Lộ trình). Học bài mẫu theo khối 2–3 câu, rồi sửa thành bài của riêng bạn. Tuần sau nói lại chủ đề cũ mà không nhìn chữ.'],
    ['🎬 Nói tự do có bấm giờ','Từ tuần 5, mỗi ngày 1 lượt 5–8 câu hỏi ngẫu nhiên. Không nhìn chữ, chỉ nghe. Nếu chưa hiểu: dùng ngay câu cứu nguy (请您再说一遍).'],
    ['🗣️ Tự nói một mình (self-talk)','Trong ngày, mô tả việc mình đang làm bằng câu ngắn: 我在做饭。今天有点儿累。Cách này giúp chuyển từ "biết" sang "nói được" nhanh nhất.'],
    ['✍️ Nhật ký 3 câu','Mỗi tối viết 3 câu về ngày hôm đó bằng từ và ngữ pháp vừa học, rồi đọc to. Từ tuần 13 tăng lên 5–8 câu.'],
    ['👥 Người thật (rất nên có)','Muốn nói chuyện hàng giờ thì cần luyện với người thật. Từ tuần 9, tìm gia sư online hoặc bạn trao đổi ngôn ngữ (HelloTalk, Tandem), 2–3 buổi/tuần, mỗi buổi 30–60 phút, dùng danh sách chủ đề ở đây làm đề tài.']
  ];
  box.innerHTML = `<div class="grid two">${M.map(([t, d]) => `<div class="card"><h3 style="margin-top:0">${t}</h3><p class="small" style="margin:0">${esc(d)}</p></div>`).join('')}</div>`;
}

/* ---------- Sổ tay & Bài giảng Giáo trình Hán ngữ (6 quyển) ---------- */
function gthnKey(bi, n) { return bi < 2 ? String(n) : 'q' + (bi + 1) + '-' + n; }
function pageGthn() {
  const curBook = store.get('gbook', 0); // 0..5 hoặc -1 (tất cả)
  const showVi = store.get('gvi', true);
  const doneMap = store.get('gdone', {});
  const notesMap = store.get('gnotes', {});
  const totalLessons = GTHN.reduce((s, b) => s + b.lessons.length, 0);
  const doneCount = GTHN.reduce((s, b, bi) => s + b.lessons.filter(L => doneMap[gthnKey(bi, L.n)]).length, 0);

  const renderLesson = (b, bi, L) => {
    const key = gthnKey(bi, L.n);
    const isDone = !!doneMap[key];
    const hasDetail = !!(L.goal || (L.dialog && L.dialog.length));
    const titlePy = L.titlePy ? `<span class="py small">${esc(L.titlePy)}</span>` : '';
    const titleVr = showVi && L.titlePy ? `<span class="vr">(${esc(viRead(L.titlePy))})</span>` : '';
    const titleVi = L.titleVi ? `<span class="tvi">— ${esc(L.titleVi)}</span>` : '';
    const wordsList = L.words.split(';').map(w => w.split('|')).filter(a => a.length >= 3);
    const dlgId = 'gdlg_' + key.replace(/[^a-z0-9]/gi, '_');

    const dialogHtml = L.dialog && L.dialog.length ? `
      <h3>🗣️ Hội thoại thực hành (bám sát chủ đề bài)</h3>
      <div class="row" style="margin-bottom:6px">
        <button class="sm primary" data-gplay="${dlgId}">▶ Nghe cả hội thoại</button>
        <button class="sm" data-gslow="${dlgId}">🐢 Nghe chậm</button>
        <button class="sm" data-gstop="1">⏹ Dừng</button>
      </div>
      <div class="gthn-dialog" id="${dlgId}">
        ${L.dialog.map((ln, di) => `<div class="line" data-gi="${di}">
          <div class="who">${esc(ln[0])}</div>
          <div><div class="z">${esc(ln[1])}</div><div class="p small py">${esc(ln[2])}</div>${showVi ? `<div class="vr">🇻🇳 ${esc(viRead(ln[2]))}</div>` : ''}<div class="v small muted">${esc(ln[3])}</div></div>
          <div>${sp(ln[1])}</div>
        </div>`).join('')}
      </div>` : '';

    const quizHtml = L.quiz && L.quiz.length ? `
      <h3>✍️ Bài tập tự kiểm tra nhanh</h3>
      <div>${L.quiz.map((q, qi) => `<div style="margin-bottom:10px">
        <div class="small" style="font-weight:600;margin-bottom:4px">${qi + 1}. ${esc(q[0])}</div>
        ${q[1].map((o, oi) => `<button class="quiz-opt sm" data-gq="${key}:${qi}" data-gk="${oi}" data-ga="${q[2]}">${esc(o)}</button>`).join('')}
      </div>`).join('')}</div>` : '';

    return `<details class="card" style="margin-bottom:10px" data-gitem="${key}">
      <summary class="gthn-sum">
        <span class="pill ${isDone ? 'green' : 'red'}">Bài ${L.n}${isDone ? ' ✓' : ''}</span>
        <b class="hz" style="font-size:18px">${esc(L.title)}</b>
        ${titleVi}
        ${hasDetail ? '<span class="pill green">📖 Bài giảng chi tiết</span>' : ''}
        <span class="spacer"></span>
        <span class="muted small">${L.p ? `tr. ${L.p}` : ''}</span>
      </summary>
      <div class="body">
        <div class="row" style="margin-bottom:10px">
          ${sp(L.title, '🔊 Nghe tiêu đề')}
          ${titlePy} ${titleVr}
          <span class="spacer"></span>
          <label class="small" style="cursor:pointer;display:inline-flex;align-items:center;gap:6px"><input type="checkbox" data-gdone="${key}" ${isDone ? 'checked' : ''} style="accent-color:var(--ok)"> <b>Đã học xong bài này</b></label>
        </div>
        <p class="small muted" style="margin:0 0 10px"><b>Chủ đề:</b> ${esc(L.theme)}</p>
        ${L.goal ? `<div class="gthn-goal">🎯 <b>Mục tiêu bài học:</b> ${esc(L.goal)}</div>` : ''}
        ${dialogHtml}
        <h3>📘 Từ vựng trọng tâm (${wordsList.length} từ)</h3>
        <table class="words" style="margin-bottom:10px"><tbody>
          ${wordsList.map(([z, p, v]) => `<tr>
            <td class="hz" style="font-size:20px;white-space:nowrap">${esc(z)}</td>
            <td><div class="py small">${esc(p)}</div>${showVi ? `<div class="vr">🇻🇳 ${esc(viRead(p))}</div>` : ''}</td>
            <td class="small">${esc(v)}</td>
            <td style="width:42px">${sp(z)}</td>
          </tr>`).join('')}
        </tbody></table>
        <h3>🧩 Giảng giải ngữ pháp</h3>
        ${L.g.map(item => {
          const [t, e, x, pat, warn] = item;
          return `<div class="gthn-gram">
            <b>${esc(t)}</b>
            ${pat ? `<div><span class="pattern">${esc(pat)}</span></div>` : ''}
            <p class="small" style="margin:4px 0">${esc(e)}</p>
            ${warn ? `<div class="gthn-warn">⚠️ <b>Lưu ý cho người Việt:</b> ${esc(warn)}</div>` : ''}
            ${exampleRow(x.split('|'), showVi)}
          </div>`;
        }).join('')}
        ${L.x && L.x.length ? `<h3>💬 Cụm từ &amp; cách nói thông dụng trong bài</h3>${L.x.map(([t, e, x]) => `<div class="gthn-gram"><b class="hz">${esc(t)}</b><p class="small" style="margin:2px 0">${esc(e)}</p>${exampleRow(x.split('|'), showVi)}</div>`).join('')}` : ''}
        ${quizHtml}
        <h3>📝 Ghi chú của tôi</h3>
        <textarea data-note="${key}" placeholder="Ghi chú khi học bài ${L.n}…">${esc(notesMap[key] || '')}</textarea>
      </div>
    </details>`;
  };

  const renderList = (q = '') => {
    const norm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').toLowerCase();
    const nq = norm(q.trim());
    const books = nq || curBook === -1 ? GTHN.map((b, bi) => ({ b, bi })) : [{ b: GTHN[curBook] || GTHN[0], bi: curBook }];
    let html = '';
    for (const { b, bi } of books) {
      const ls = nq ? b.lessons.filter(L => norm([L.n, L.title, L.titlePy, L.titleVi, L.theme, L.words, L.goal].join(' ')).includes(nq)) : b.lessons;
      if (!ls.length) continue;
      const bDone = b.lessons.filter(L => doneMap[gthnKey(bi, L.n)]).length;
      html += `<h2>${esc(b.book)} <span class="pill red">${esc(b.level)}</span> <span class="pill">${esc(b.weeks)}</span> <span class="pill green">${bDone}/${b.lessons.length} bài</span></h2>` +
        ls.map(L => renderLesson(b, bi, L)).join('');
    }
    $('#gthnList').innerHTML = html || '<div class="card">Không tìm thấy bài giảng phù hợp.</div>';
    bindGthnEvents();
  };

  const bindGthnEvents = () => {
    view().querySelectorAll('[data-note]').forEach(t => t.oninput = () => { const m = store.get('gnotes', {}); m[t.dataset.note] = t.value; store.set('gnotes', m); });
    view().querySelectorAll('[data-gdone]').forEach(cb => cb.onchange = () => {
      const d = store.get('gdone', {}); if (cb.checked) d[cb.dataset.gdone] = 1; else delete d[cb.dataset.gdone]; store.set('gdone', d);
      const pill = cb.closest('details').querySelector('summary .pill');
      if (pill) { pill.className = 'pill ' + (cb.checked ? 'green' : 'red'); pill.textContent = pill.textContent.replace(' ✓', '') + (cb.checked ? ' ✓' : ''); }
    });
    view().querySelectorAll('[data-gq]').forEach(b => b.onclick = () => {
      const gid = b.dataset.gq, k = +b.dataset.gk, ans = +b.dataset.ga;
      view().querySelectorAll(`[data-gq="${gid}"]`).forEach(x => { x.disabled = true; if (+x.dataset.gk === ans) x.classList.add('right'); });
      if (k !== ans) b.classList.add('wrong');
    });
    const playDlg = async (dlgId, rate) => {
      const box = document.getElementById(dlgId); if (!box) return;
      const rows = [...box.querySelectorAll('.line')];
      const spks = [...new Set(rows.map(r => r.querySelector('.who').textContent))];
      const tok = ++playToken; speechSynthesis.cancel();
      for (let ri = 0; ri < rows.length; ri++) {
        const r = rows[ri];
        if (tok !== playToken) return;
        rows.forEach((x, idx) => { x.classList.toggle('playing', idx === ri); x.classList.toggle('past', idx < ri); });
        r.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const txt = r.querySelector('.z').textContent;
        const p = spks.indexOf(r.querySelector('.who').textContent) % 2 ? 0.85 : 1.12;
        await speak(txt, { pitch: p, rate });
        await new Promise(res => setTimeout(res, 400));
      }
      rows.forEach(x => x.classList.remove('playing', 'past'));
    };
    view().querySelectorAll('[data-gplay]').forEach(b => b.onclick = () => playDlg(b.dataset.gplay));
    view().querySelectorAll('[data-gslow]').forEach(b => b.onclick = () => playDlg(b.dataset.gslow, 0.6));
    view().querySelectorAll('[data-gstop]').forEach(b => b.onclick = () => { playToken++; speechSynthesis.cancel(); view().querySelectorAll('.gthn-dialog .line').forEach(x => x.classList.remove('playing')); });
  };

  view().innerHTML = `<h1>📗 Giáo trình Hán ngữ (6 quyển · 76 bài)</h1>
  <div class="banner"><b>Bản Việt hoá &amp; Bài giảng chi tiết (trọn bộ 6 quyển · 76 bài):</b> Toàn bộ 76 bài đều đã được Việt hoá tiêu đề, bổ sung mục tiêu bài học, hội thoại thực hành tự biên soạn (tôn trọng bản quyền sách MCBooks), từ vựng có cách đọc phỏng tiếng Việt, công thức ngữ pháp + lưu ý lỗi người Việt hay sai và bài tập trắc nghiệm tự kiểm tra cuối bài.</div>
  <div class="card" style="margin-bottom:12px">
    <div class="row" style="margin-bottom:8px">
      <div class="seg" style="flex-wrap:wrap">
        ${GTHN.map((b, bi) => `<button data-gb="${bi}" class="${curBook === bi ? 'on' : ''}">Quyển ${bi + 1}</button>`).join('')}
        <button data-gb="-1" class="${curBook === -1 ? 'on' : ''}">Tất cả</button>
      </div>
      <span class="spacer"></span>
      <span class="pill green">Tiến độ: ${doneCount}/${totalLessons} bài</span>
    </div>
    <div class="progress" style="margin:0 0 10px"><i style="width:${(doneCount / totalLessons * 100).toFixed(1)}%"></i></div>
    <div class="row">
      <input type="text" id="gsearch" placeholder="Tìm bài, tiêu đề, từ vựng, ngữ pháp…" style="flex:1;min-width:220px">
      <label class="small" style="cursor:pointer"><input type="checkbox" id="gvi" ${showVi ? 'checked' : ''} style="accent-color:var(--accent)"> Hiện cách đọc phỏng tiếng Việt</label>
    </div>
  </div>
  <div id="gthnList"></div>`;

  view().querySelectorAll('[data-gb]').forEach(b => b.onclick = () => { store.set('gbook', +b.dataset.gb); pageGthn(); });
  $('#gvi').onchange = e => { store.set('gvi', e.target.checked); pageGthn(); };
  $('#gsearch').oninput = e => renderList(e.target.value);
  renderList();
}

/* ---------- Hướng dẫn ---------- */
function pageGuide() {
  view().innerHTML = `<h1>Hướng dẫn sử dụng</h1>
  <div class="grid two">
  <div class="card"><h3 style="margin-top:0">1. Mở bộ tài liệu</h3><p class="small">Mở file <b>index.html</b> bằng <b>Microsoft Edge</b> (khuyên dùng) hoặc Chrome. Không cần cài đặt. Nên bật mạng để có giọng đọc tự nhiên của Edge. Tiến độ học lưu trong trình duyệt trên máy này; dùng mục Cài đặt → Xuất tiến độ để sao lưu.</p></div>
  <div class="card"><h3 style="margin-top:0">2. Giọng đọc tiếng Trung</h3><p class="small">Âm thanh do giọng đọc của máy tạo ra (Web Speech API).<br>• <b>Edge</b> có giọng "Microsoft Xiaoxiao Online (Natural)" rất tự nhiên (cần mạng).<br>• Dùng <b>offline</b> trên Windows: Settings → Time &amp; Language → Language → Add a language → <b>中文(中华人民共和国)</b>, tích "Text-to-speech" → khởi động lại trình duyệt, chọn giọng "Huihui/Yaoyao/Kangkang".<br>• macOS: System Settings → Accessibility → Spoken Content → System voice → thêm giọng Chinese (Tingting).<br>Chọn giọng ở nút ⚙️ góc trên.</p>
    <div class="row">${sp('你好，我叫小明。很高兴认识你。', '🔊 Thử giọng hiện tại')}</div></div>
  <div class="card"><h3 style="margin-top:0">3. Cách đọc phỏng theo tiếng Việt</h3><p class="small">Chỉ để nhớ nhanh, KHÔNG thay thế pinyin. Quy ước: dấu <b>'</b> = âm bật hơi (p' th kh ch' tr' x'); thanh 1 = không dấu, thanh 2 = dấu sắc, thanh 3 = dấu hỏi, thanh 4 = dấu huyền (nhưng đọc dứt khoát, rơi mạnh). Ví dụ: 你好 nǐ hǎo → ${esc(viRead('nǐ hǎo'))}; 谢谢 xiè xie → ${esc(viRead('xiè xie'))}.</p></div>
  <div class="card"><h3 style="margin-top:0">4. Ghi âm</h3><p class="small">Lần đầu bấm 🎙️ trình duyệt sẽ hỏi quyền micro, chọn Allow. Bản ghi chỉ nằm trong trang, đóng trang là mất (muốn giữ thì bấm ⋮ trên thanh audio → Download).</p></div>
  <div class="card"><h3 style="margin-top:0">5. Một ngày học 2,5–3 giờ</h3>${PLAN.daily.map(([t, d]) => `<div class="task small"><span class="pill red">${t}</span><span>${esc(d)}</span></div>`).join('')}</div>
  <div class="card"><h3 style="margin-top:0">6. Nguồn nội dung</h3><p class="small">Danh mục từ HSK 1–5 theo chuẩn HSK (bản cũ, 6 cấp), lấy từ dự án mã nguồn mở complete-hsk-vocabulary (giấy phép MIT). Pinyin, nghĩa tiếng Việt, chủ đề, ngữ pháp, hội thoại và bài nói mẫu do Claude soạn. Nếu thấy nghĩa hoặc pinyin nào sai, hãy ghi lại để sửa.</p></div>
  <div class="card" id="phone"><h3 style="margin-top:0">7. Dùng trên điện thoại</h3><p class="small">Trên điện thoại, trang chủ là mục <b>⏱ Học nhanh</b>: các bài 3–5 phút để học xen kẽ trong giờ làm. Bật <b>🤫 Đang ở chỗ đông người</b> để luyện không cần micro (nghe bằng tai nghe, nói thầm, tự chấm). Không có mạng thì máy không chấm giọng được, bài luyện tự chuyển sang tự chấm.<br>
  • <b>iPhone</b>: mở link của bộ tài liệu bằng <b>Safari</b> → nút Chia sẻ → <b>Thêm vào MH chính</b>. Lần đầu luyện Phản xạ, cho phép Micro và Nhận dạng lời nói. Giọng đọc: Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → Tiếng Trung → tải giọng <b>Tingting (nâng cao)</b>.<br>
  • <b>Android không có mạng</b>: chép file <b>tieng-trung-offline.html</b> vào điện thoại (cáp USB), mở bằng <b>Chrome</b>. Giọng đọc offline: Cài đặt → Hỗ trợ tiếp cận → Chuyển văn bản thành giọng nói → Dịch vụ lời nói của Google → ⚙️ → Cài đặt dữ liệu giọng nói → tải <b>Tiếng Trung (Trung Quốc)</b> (cần mạng 1 lần, có thể phát Wi‑Fi từ laptop).<br>
  • Tiến độ lưu riêng trên từng máy. Muốn chuyển tiến độ: ⚙️ → Xuất tiến độ ở máy này, Nhập tiến độ ở máy kia.</p></div>
  </div>`;
}

/* ---------- Cài đặt ---------- */
function openSettings() {
  let p = $('#settingsPanel');
  if (p) { p.remove(); return; }
  document.body.insertAdjacentHTML('beforeend', `<div class="card settings" id="settingsPanel"><div class="row"><b>⚙️ Cài đặt</b><span class="spacer"></span><button class="ghost sm" id="sClose">✕</button></div>
    <p class="small" style="margin:8px 0 4px">Giọng đọc tiếng Trung</p><select id="voiceSel" style="width:100%"></select>
    <p class="small" style="margin:10px 0 4px">Tốc độ đọc: <span id="rv">${settings.rate}</span></p><input type="range" id="rate" min="0.4" max="1.3" step="0.1" value="${settings.rate}" style="width:100%">
    <div class="row" style="margin-top:8px">${sp('你好，很高兴认识你', '🔊 Thử')}</div>
    <p class="small" style="margin:12px 0 4px">Giao diện</p><div class="seg"><button data-th="">Tự động</button><button data-th="light">Sáng</button><button data-th="dark">Tối</button></div>
    <p class="small" style="margin:12px 0 4px">Sao lưu tiến độ</p><div class="row"><button class="sm" id="exp">⬇ Xuất</button><label class="btn sm">⬆ Nhập<input type="file" id="imp" accept=".json" hidden></label><button class="sm" id="rst">Xoá tiến độ</button></div></div>`);
  renderVoiceSelect();
  $('#sClose').onclick = openSettings;
  $('#voiceSel').onchange = e => { settings.voice = e.target.value; store.set('settings', settings); speak('你好'); };
  $('#rate').oninput = e => { settings.rate = +e.target.value; $('#rv').textContent = settings.rate; store.set('settings', settings); };
  document.querySelectorAll('[data-th]').forEach(b => { b.classList.toggle('on', settings.theme === b.dataset.th); b.onclick = () => { settings.theme = b.dataset.th; store.set('settings', settings); applyTheme(); document.querySelectorAll('[data-th]').forEach(x => x.classList.toggle('on', x === b)); }; });
  $('#exp').onclick = () => {
    const data = {}; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith('ttc_')) data[k] = localStorage.getItem(k); } } catch (e) {}
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' })); a.download = 'tien-do-tieng-trung.json'; a.click();
  };
  $('#imp').onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { const d = JSON.parse(t); Object.entries(d).forEach(([k, v]) => localStorage.setItem(k, v)); location.reload(); } catch (err) { toast('File không hợp lệ.'); } }); };
  $('#rst').onclick = () => { if (prompt('Gõ XOA để xoá toàn bộ tiến độ') === 'XOA') { try { Object.keys(localStorage).filter(k => k.startsWith('ttc_')).forEach(k => localStorage.removeItem(k)); } catch (e) {} location.reload(); } };
}
function applyTheme() { if (settings.theme) document.documentElement.dataset.theme = settings.theme; else delete document.documentElement.dataset.theme; }


/* ---------- Học nhanh trên điện thoại (học xen kẽ vài phút trong giờ làm) ---------- */
const IS_PHONE = () => window.matchMedia('(max-width: 640px)').matches;
function pageQuick() {
  const wk = currentWeek(); const due = dueList().length;
  const RXo = window.RX; const rc = (RXo && RXo.cfg) || {};
  const quiet = rc.sr === 'silent';
  const rd = RXo ? (RXo.store.get('rx_days', {})[RXo.dayKey()] || { n: 0 }) : { n: 0 };
  const g = wk && (wk.vocab || '').match(/HSK\s?(\d)\s*nhóm\s*(\d+)/);
  const dl = RXo && wk ? RXo.weekDialogs(RXo.week()) : [];
  const weak = RXo ? RXo.weak().filter(o => o.mode !== 'qa').length : 0;
  const q = (href, ic, nm, d, min) => `<a class="card tile q-tile" href="${href}"><div class="ic">${ic}</div><div><div class="nm">${nm}</div><div class="muted small">${d}</div></div><span class="pill">${min}'</span></a>`;
  view().innerHTML = `
  <h1>Học nhanh ⏱</h1>
  <p class="sub">Mỗi lần mở chỉ cần 3–5 phút. Hôm nay: <b>${rd.n}</b> câu phản xạ · <b>${due}</b> thẻ cần ôn${wk ? ` · Tuần ${wk.w}/26` : ''}.</p>
  <label class="card q-quiet"><input type="checkbox" id="qQuiet" ${quiet ? 'checked' : ''}> <span><b>🤫 Đang ở chỗ đông người</b><br><span class="small muted">Không dùng micro: nghe bằng tai nghe, nói thầm trong đầu rồi tự chấm.</span></span></label>
  <div class="q-list">
    ${due ? q('#review', '🔁', `Ôn ${due} thẻ đến hạn`, 'Lật thẻ, nhớ hay chưa nhớ', 3) : ''}
    ${q('#reflex/word/5', '🃏', '5 từ phản xạ', 'Thấy nghĩa, bật ra từ tiếng Trung', 2)}
    ${q('#reflex/echo/5', '🎧', 'Nghe – nhắc lại 5 câu', quiet ? 'Nghe rồi nhắc thầm theo' : 'Nghe rồi nói to theo', 3)}
    ${q('#reflex/trans/5', '⚡', 'Việt → Trung 5 câu', 'Thấy câu Việt, nói ngay câu Trung', 3)}
    ${g ? q(`#vocab/L${g[1]}-${g[2]}`, '🆕', `Từ mới tuần này (HSK ${g[1]} nhóm ${g[2]})`, 'Học thẻ mới bằng flashcard', 5) : ''}
    ${dl.length ? q(`#listen/${dl[0]}`, '🎭', `Hội thoại tuần này (${dl[0]})`, 'Nghe 1 lượt, đọc script', 4) : ''}
    ${weak ? q('#reflex/weak/5', '⭐', `Ôn câu yếu (${weak})`, 'Các câu lần trước dưới 70 điểm', 3) : ''}
  </div>
  <p class="small muted" style="margin-top:14px">Buổi tối học kỹ trên máy tính. <a href="#home/full">Xem trang tổng quan đầy đủ →</a></p>`;
  $('#qQuiet').onchange = e => { if (RXo && RXo.cfg) { RXo.cfg.sr = e.target.checked ? 'silent' : 'auto'; RXo.saveCfg(); } pageQuick(); };
}
/* ---------- Điều hướng ---------- */
function route() {
  keyHandler = null; playToken++; if ('speechSynthesis' in window) speechSynthesis.cancel();
  const [p, a] = (location.hash.slice(1) || 'home').split('/');
  document.querySelectorAll('nav.tabs a').forEach(x => x.classList.toggle('on', x.getAttribute('href') === '#' + p || (p === 'review' && x.getAttribute('href') === '#vocab')));
  ({ home: () => (IS_PHONE() && a !== 'full' ? pageQuick() : pageHome()), quick: pageQuick, plan: pagePlan, pron: () => window.pagePron && window.pagePron(view(), a), vocab: () => a ? pageTopic(a) : pageVocab(), review: pageReview, grammar: pageGrammar,
     listen: () => a ? pageDialog(a) : pageListen(), speak: () => pageSpeak(a), gthn: pageGthn, guide: pageGuide, reflex: () => window.pageReflex && window.pageReflex(view(), a) }[p] || pageHome)();
  window.scrollTo(0, 0);
  const on = document.querySelector('nav.tabs a.on'); if (on && on.scrollIntoView) try { on.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch (e) {}
}
window.addEventListener('hashchange', route);
document.addEventListener('DOMContentLoaded', () => { applyTheme(); $('#gear').onclick = openSettings; route(); });
})();
