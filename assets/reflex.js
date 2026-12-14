/* Phản xạ nghe – nói: giao diện và các bài luyện. Cần assets/reflex-core.js nạp trước. */
(function () {
'use strict';
const RX = window.RX;
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const say = (t, o) => (window.speakZh ? window.speakZh(t, o || {}) : Promise.resolve());
const wait = ms => new Promise(r => setTimeout(r, ms));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const CFG_DEF = { sr: 'auto', lv: 'auto', count: 15, think: 6, auto: true, pass: 80, slow: 0.6, role: 'B', dialog: '' };
const cfg = Object.assign({}, CFG_DEF, RX.store.get('rx_cfg', {}));
const saveCfg = () => RX.store.set('rx_cfg', cfg);
RX.cfg = cfg; RX.saveCfg = saveCfg;
// Chấm bằng máy (nhận dạng giọng nói, cần mạng) hay tự chấm (chạy cả khi không có mạng)
let srDown = false; // nhận dạng vừa báo lỗi mạng → tự chấm đến khi tải lại trang
const IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const useSR = () => RX.canRecognize && cfg.sr === 'auto' && !srDown && navigator.onLine !== false;
const TOUCH = window.matchMedia && matchMedia('(pointer: coarse)').matches;
const SR_NET_ERR = ['network', 'service-not-allowed', 'language-not-supported'];
const note = m => { const t = document.getElementById('toast'); if (!t) return; t.textContent = m; t.classList.add('on'); clearTimeout(note.t); note.t = setTimeout(() => t.classList.remove('on'), 4000); };
const curLevel = () => cfg.lv === 'auto' ? RX.levelOfWeek(RX.week()) : +cfg.lv;

const MODES = {
  echo:  { ic: '🔁', name: 'Nghe – nhắc lại', desc: 'Máy đọc câu (ẩn chữ), bạn nhắc lại ngay. Luyện tai và khẩu hình, nền tảng của phản xạ.' },
  trans: { ic: '⚡', name: 'Việt → Trung nói nhanh', desc: 'Hiện câu tiếng Việt, bạn nói ngay bằng tiếng Trung trong vài giây. Luyện bật câu không cần dịch trong đầu.' },
  word:  { ic: '🃏', name: 'Từ vựng phản xạ', desc: 'Hiện nghĩa + hình, bạn nói từ tiếng Trung. Lấy đúng các nhóm từ đã học đến tuần này.' },
  role:  { ic: '🎭', name: 'Đóng vai hội thoại', desc: 'Máy đóng một vai trong bài nghe, bạn đóng vai còn lại. Gần với nói chuyện thật nhất.' },
  qa:    { ic: '🎤', name: 'Hỏi – đáp tự do', desc: 'Máy hỏi bằng giọng nói, bạn trả lời tự do càng dài càng tốt. Chấm độ dài, tốc độ phản xạ, mẫu câu.' },
  weak:  { ic: '⭐', name: 'Ôn câu yếu', desc: 'Luyện lại các câu lần gần nhất dưới 70 điểm.' }
};

/* ---------- micro: đo âm lượng, ghi âm từng lượt, tiếng bíp ---------- */
const mic = {
  stream: null, ctx: null, an: null, buf: null, level: 0, raf: 0,
  async open() {
    if (this.stream) return true;
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
      this.ctx = this.ctx || (window.__ttcAudio || new (window.AudioContext || window.webkitAudioContext)());
      const src = this.ctx.createMediaStreamSource(this.stream);
      this.an = this.ctx.createAnalyser(); this.an.fftSize = 1024; src.connect(this.an);
      this.buf = new Float32Array(this.an.fftSize);
      const loop = () => {
        this.an.getFloatTimeDomainData(this.buf);
        let s = 0; for (const v of this.buf) s += v * v;
        this.level = Math.sqrt(s / this.buf.length);
        const m = document.querySelector('.rx-meter i'); if (m) m.style.width = Math.min(100, this.level * 600) + '%';
        this.raf = requestAnimationFrame(loop);
      };
      loop();
      return true;
    } catch (e) { return false; }
  },
  close() { cancelAnimationFrame(this.raf); if (this.stream) this.stream.getTracks().forEach(t => t.stop()); this.stream = null; },
  record() {
    if (!this.stream || !window.MediaRecorder) return null;
    const chunks = []; let rec;
    try { rec = new MediaRecorder(this.stream); } catch (e) { return null; }
    rec.ondataavailable = e => chunks.push(e.data);
    const done = new Promise(r => { rec.onstop = () => r(URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/webm' }))); });
    rec.start();
    return { stop() { if (rec.state === 'recording') rec.stop(); return done; } };
  },
  beep(f = 880, ms = 120) {
    try {
      this.ctx = this.ctx || (window.__ttcAudio || new (window.AudioContext || window.webkitAudioContext)());
      const o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.frequency.value = f; g.gain.value = 0.08; o.connect(g); g.connect(this.ctx.destination);
      o.start(); o.stop(this.ctx.currentTime + ms / 1000);
    } catch (e) {}
    return wait(ms + 60);
  }
};

/* ---------- hiển thị câu: chữ Hán có pinyin phía trên, tô màu đúng/sai ---------- */
function sentenceHtml(zh, py, marks, shown) {
  const text = shown || zh;
  const syl = text === zh ? RX.align(zh, py) : null;
  let k = 0, html = '';
  [...text].forEach((c, i) => {
    const cls = marks ? (marks[i] === 1 ? 'ok' : marks[i] === 0 ? 'miss' : '') : '';
    if (RX.isHan(c)) { const s = syl ? syl[k++] : ''; html += `<ruby class="${cls}">${esc(c)}<rt>${esc(s === 'r' ? '' : s)}</rt></ruby>`; }
    else html += `<span class="${cls}">${esc(c)}</span>`;
  });
  return `<div class="rx-sent hz">${html}</div>`;
}
function fullInfo(it) {
  return `${sentenceHtml(it.zh, it.py)}
    <div class="py">${esc(RX.segment(it.py).spaced)}</div>
    <div class="vr">🇻🇳 Đọc gần đúng: ${esc(RX.viRead(it.py))}</div>
    <div class="rx-vi">${esc(it.vi)}</div>`;
}
const verdict = s => s >= 90 ? ['Xuất sắc! 🎉', 'green'] : s >= 75 ? ['Tốt 👍', 'green'] : s >= 50 ? ['Gần đúng, nói lại cho chắc', 'amber'] : ['Chưa đúng, nghe mẫu rồi thử lại', 'red'];

/* ---------- phiên luyện ---------- */
let S = null; // phiên hiện tại
function endSession() { if (!S) return; S.dead = true; if (S.rec) S.rec.abort(); if (window.speechSynthesis) speechSynthesis.cancel(); mic.close(); S = null; }
window.addEventListener('hashchange', () => { if (S && !location.hash.startsWith('#reflex/' + S.mode)) endSession(); });
document.addEventListener('keydown', e => {
  if (!S || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  const k = e.key.toLowerCase(), a = S.keys || {};
  const fn = { ' ': a.mic, enter: a.next, r: a.replay, h: a.hint, escape: a.end }[k];
  if (fn) { e.preventDefault(); fn(); }
});

function stage() { return $('#rxStage'); }
function head(i, n, label, it) {
  return `<div class="row rx-head"><span class="pill red">${esc(label)}</span><span class="muted small">Câu ${i + 1}/${n}</span>
    ${it && it.lv ? `<span class="pill">HSK ${it.lv}</span>` : ''}${it && it.src ? `<span class="muted small">${esc(it.src)}</span>` : ''}
    <span class="spacer"></span><button class="sm" id="rxEnd" title="Esc">⏹ Kết thúc</button></div>
    <div class="progress"><i style="width:${(i / n * 100).toFixed(0)}%"></i></div>`;
}
function micBlock() {
  return `<div class="rx-mic"><button class="rx-big" id="rxMic" title="Phím cách">🎙️</button>
    <div class="rx-mstate"><div id="rxState" class="small muted">Chuẩn bị…</div><div class="rx-meter"><i></i></div><div id="rxLive" class="hz rx-live"></div></div>
    <div class="rx-clock" id="rxClock"></div></div>`;
}
// chờ người dùng bấm: trả về 'next' | 'retry' | 'end'
function choice(S) { return new Promise(r => { S.pick = r; }); }

async function listenStep(S, { continuous = false, think = cfg.think, onHint } = {}) {
  const st = $('#rxState'), live = $('#rxLive'), clock = $('#rxClock'), btn = $('#rxMic');
  if (!useSR()) return { alts: [], error: 'unsupported' };
  if (window.speechSynthesis) speechSynthesis.cancel();
  await mic.beep();
  if (S.dead) return { alts: [], error: 'aborted' };
  const t0 = Date.now(); let tSpeak = 0, hinted = false;
  const take = mic.record();
  S.rec = RX.recognize({ continuous, silenceMs: 3500, onInterim: t => { live.textContent = t; }, onSpeech: () => { if (!tSpeak) tSpeak = Date.now(); } });
  btn.classList.add('on'); btn.textContent = '⏹'; st.textContent = continuous ? 'Đang nghe… nói xong bấm ⏹ (hoặc im 3 giây)' : 'Đang nghe… nói ngay!';
  const tick = setInterval(() => {
    if (!tSpeak && mic.level > 0.045 && Date.now() - t0 > 150) tSpeak = Date.now();
    const s = (Date.now() - t0) / 1000;
    if (clock) clock.textContent = tSpeak ? '' : Math.max(0, think - s).toFixed(0);
    if (!tSpeak && !hinted && s > think) { hinted = true; if (onHint) onHint(); if (clock) clock.textContent = '💡'; }
  }, 200);
  S.keys.mic = () => S.rec && S.rec.stop();
  const res = await S.rec.promise;
  clearInterval(tick); S.rec = null;
  btn.classList.remove('on'); btn.textContent = '🎙️'; if (clock) clock.textContent = ''; st.textContent = 'Đã chấm xong';
  res.audio = take ? await take.stop() : null;
  res.ms = tSpeak ? tSpeak - t0 : 0;
  if (SR_NET_ERR.includes(res.error)) { srDown = true; res.error = 'unsupported'; note('Không kết nối được dịch vụ nhận giọng nói (thường do không có mạng). Đã chuyển sang chế độ tự chấm.'); }
  return res;
}
// Tự chấm: bíp, ghi âm giọng bạn (nếu có micro) đến khi bấm 🎙️, rồi hiện đáp án
async function selfStep(S, label) {
  const st = $('#rxState'), btn = $('#rxMic');
  if (window.speechSynthesis) speechSynthesis.cancel();
  const take = cfg.sr === 'silent' ? null : mic.record();
  if (take) await mic.beep();
  if (cfg.sr === 'silent') label = 'Nói thầm trong đầu (hoặc mấp máy môi)';
  st.textContent = take ? `Đang ghi âm… ${label}, xong bấm ⏹` : `${label}, rồi bấm 🎙️ để xem đáp án`;
  if (take) { btn.classList.add('on'); btn.textContent = '⏹'; }
  const how = await new Promise(r => { btn.onclick = () => r('mic'); S.keys.mic = () => r('mic'); S.pick = v => r(v); });
  S.pick = null;
  btn.classList.remove('on'); btn.textContent = '🎙️';
  const audio = take ? await take.stop() : null;
  return { alts: [], error: 'unsupported', audio, skipped: how === 'next' };
}

/* Một câu có đáp án: echo / trans / word */
async function runTarget(S, it, i, n, kind, extraTop = '') {
  const M = { echo: 'Nghe – nhắc lại', trans: 'Việt → Trung', word: 'Từ vựng', role: 'Đóng vai' }[kind];
  let hint = 0, first = true;
  const hints = kind === 'echo'
    ? [() => `<div class="rx-vi">${esc(it.vi)}</div>`, () => `<div class="py">${esc(RX.segment(it.py).spaced)}</div><div class="vr">Đọc gần đúng: ${esc(RX.viRead(it.py))}</div>`, () => sentenceHtml(it.zh, it.py)]
    : [() => `<div class="py">${esc(RX.segment(it.py).spaced)}</div><div class="vr">Đọc gần đúng: ${esc(RX.viRead(it.py))}</div>`, () => sentenceHtml(it.zh, it.py)];
  const prompt = kind === 'echo' ? `<div class="rx-prompt"><div class="rx-ic">🎧</div><div class="muted">Nghe và nhắc lại nguyên câu</div></div>`
    : kind === 'word' ? `<div class="rx-prompt"><div class="rx-ic">${esc(it.em || '🃏')}</div><div class="rx-q">${esc(it.vi)}</div><div class="muted small">Nói từ này bằng tiếng Trung</div></div>`
    : `<div class="rx-prompt"><div class="rx-q">${esc(it.vi)}</div><div class="muted small">Nói câu này bằng tiếng Trung</div></div>`;
  stage().innerHTML = `<div class="card rx-card">${head(i, n, M, it)}${extraTop}${prompt}
    <div id="rxHints" class="rx-hints"></div>
    ${micBlock()}
    <div id="rxRes"></div>
    <div class="row rx-ctrl">
      <button id="rxHint" title="H">💡 Gợi ý</button>
      ${kind === 'echo' ? `<button id="rxRep" title="R">🔁 Nghe lại</button><button id="rxSlow">🐢 Chậm</button>` : ''}
      <span class="spacer"></span><button id="rxSkip" title="Enter">⏭ Tiếp</button></div></div>`;
  const showHint = () => { if (hint < hints.length) { $('#rxHints').insertAdjacentHTML('beforeend', `<div class="rx-hint">${hints[hint++]()}</div>`); } };
  const endNow = () => { S.stop = true; if (S.rec) S.rec.abort(); if (S.pick) S.pick('end'); speechSynthesis.cancel(); };
  S.keys = { hint: showHint, end: endNow, next: () => S.pick && S.pick('next'), replay: () => say(it.zh) };
  $('#rxHint').onclick = showHint;
  $('#rxEnd').onclick = endNow;
  $('#rxSkip').onclick = () => { if (S.rec) { S.skip = true; S.rec.abort(); } else if (S.pick) S.pick('next'); };
  if ($('#rxRep')) { $('#rxRep').onclick = () => say(it.zh); $('#rxSlow').onclick = () => say(it.zh, { rate: cfg.slow }); }

  while (!S.dead) {
    S.pick = null;
    if (kind === 'echo' && first) { $('#rxState').textContent = 'Đang đọc…'; await say(it.zh); await wait(150); }
    if (S.dead || S.stop) return 'end';
    let res;
    if (useSR()) {
      $('#rxMic').onclick = () => S.rec && S.rec.stop();
      res = await listenStep(S, { onHint: showHint });
      if (S.dead || S.stop) return 'end';
      if (S.skip) { S.skip = false; RX.record(it, kind, 0, 0); S.results.push({ it, score: 0, kind }); return 'next'; }
    } else {
      res = await selfStep(S, 'Nói to câu trả lời');
      if (S.dead || S.stop) return 'end';
      if (res.skipped) { RX.record(it, kind, 0, 0); S.results.push({ it, score: 0, kind }); return 'next'; }
    }

    let score = null, cmp = null, heard = '';
    if (res.alts.length) {
      res.alts.forEach(a => { const c = RX.compare(it.zh, a); if (!cmp || c.score > cmp.score) { cmp = c; heard = a; } });
      score = cmp.score;
    }
    const [vt, vc] = score == null ? ['', ''] : verdict(score);
    $('#rxRes').innerHTML = `<div class="rx-res">
      ${score == null ? `<div class="banner">${esc(res.error === 'unsupported' ? (res.audio ? 'Tự chấm: nghe 🔊 Mẫu, so với ▶ Giọng tôi, rồi bấm Đúng / Gần đúng / Sai.' : 'Tự chấm: so câu bạn vừa nói (thầm) với đáp án, rồi bấm Đúng / Gần đúng / Sai.') : (RX.ERRORS[res.error] || 'Không nhận được lời nói. Bấm 🎙️ nói lại.'))}</div>`
        : `<div class="row"><span class="rx-score ${vc}">${score}</span><b>${vt}</b>${res.ms ? `<span class="pill ${res.ms < 2500 ? 'green' : res.ms < 5000 ? 'amber' : 'red'}">⏱ phản xạ ${(res.ms / 1000).toFixed(1)} s</span>` : ''}</div>`}
      ${sentenceHtml(it.zh, it.py, cmp && cmp.marks, cmp && cmp.shown)}
      <div class="py">${esc(RX.segment(it.py).spaced)}</div>
      <div class="vr">🇻🇳 Đọc gần đúng: ${esc(RX.viRead(it.py))}</div>
      <div class="rx-vi">${esc(it.vi)}</div>
      ${heard ? `<div class="small rx-heard">Máy nghe được: <span class="hz">${esc(heard)}</span> <span class="muted">(${esc(RX.pyOf(heard))})</span></div>` : ''}
      <div class="row" style="margin-top:8px">
        <button class="sm" data-act="model">🔊 Mẫu</button><button class="sm" data-act="slow">🐢 Mẫu chậm</button>
        ${res.audio ? `<button class="sm" data-act="mine">▶ Giọng tôi</button>` : ''}
        <button class="sm rec" data-act="retry" title="Phím cách">🎙️ Nói lại</button>
        ${score == null ? `<button class="sm ok" data-self="100">✅ Đúng</button><button class="sm" data-self="60">🟡 Gần đúng</button><button class="sm" data-self="0">❌ Sai</button>` : ''}
      </div></div>`;
    const audio = res.audio ? new Audio(res.audio) : null;
    const R = $('#rxRes');
    R.querySelector('[data-act=model]').onclick = () => say(it.zh);
    R.querySelector('[data-act=slow]').onclick = () => say(it.zh, { rate: cfg.slow });
    if (audio) R.querySelector('[data-act=mine]').onclick = () => { speechSynthesis.cancel(); audio.currentTime = 0; audio.play(); };
    R.querySelector('[data-act=retry]').onclick = () => S.pick && S.pick('retry');
    R.querySelectorAll('[data-self]').forEach(b => b.onclick = () => { RX.record(it, kind, +b.dataset.self, 0); S.results.push({ it, score: +b.dataset.self, kind }); S.pick && S.pick('next'); });
    $('#rxMic').onclick = () => S.pick && S.pick('retry');
    S.keys.mic = () => S.pick && S.pick('retry');
    if (score != null) {
      RX.record(it, kind, score, res.ms);
      if (first) S.results.push({ it, score, kind, ms: res.ms }); else { const r = S.results[S.results.length - 1]; if (r && r.it === it) r.score = Math.max(r.score, score); }
    }
    first = false;
    const choose = choice(S);
    // máy đọc lại câu mẫu để bạn nghe cách nói đúng
    if (score == null || score < 95 || kind !== 'echo') await say(it.zh, { rate: score != null && score < 60 ? cfg.slow : undefined });
    if (S.dead) return 'end';
    let c;
    if (cfg.auto && score != null && score >= cfg.pass) c = await Promise.race([choose, wait(1300).then(() => 'next')]);
    else { $('#rxState').textContent = (TOUCH ? 'Chạm 🎙️ để nói lại · ⏭ Tiếp để sang câu sau' : 'Phím cách: nói lại · Enter: câu tiếp'); c = await choose; }
    if (c !== 'retry') return c;
  }
  return 'end';
}

/* Hỏi – đáp tự do */
async function runQA(S, q, i, n) {
  const T = q.topic, it = { zh: q.q[0], py: q.q[1], vi: q.q[2], lv: T.lv };
  const goal = [0, 6, 10, 15, 25, 35][T.lv] || 15;
  let hint = 0;
  const hints = [() => `<div class="rx-vi">${esc(it.vi)}</div>`, () => fullInfo(it), () => `<div class="small">Mẫu câu: ${T.p.map(p => `<span class="pill amber hz">${esc(p)}</span>`).join(' ')}</div>`];
  stage().innerHTML = `<div class="card rx-card">${head(i, n, 'Hỏi – đáp', { lv: T.lv, src: 'Chủ đề: ' + T.t })}
    <div class="rx-prompt"><div class="rx-ic">🎤</div><div class="muted">Nghe câu hỏi và trả lời tự do. Mục tiêu: ít nhất <b>${goal}</b> chữ, bắt đầu nói trong 3 giây.</div></div>
    <div id="rxHints" class="rx-hints"></div>${micBlock()}<div id="rxRes"></div>
    <div class="row rx-ctrl"><button id="rxHint">💡 Gợi ý</button><button id="rxRep">🔁 Hỏi lại</button><button id="rxSlow">🐢 Chậm</button><span class="spacer"></span><button id="rxSkip">⏭ Tiếp</button></div></div>`;
  const showHint = () => { if (hint < hints.length) $('#rxHints').insertAdjacentHTML('beforeend', `<div class="rx-hint">${hints[hint++]()}</div>`); };
  S.keys = { hint: showHint, replay: () => say(it.zh), next: () => S.pick && S.pick('next'), end: () => { S.stop = true; S.rec && S.rec.abort(); S.pick && S.pick('end'); speechSynthesis.cancel(); } };
  $('#rxHint').onclick = showHint; $('#rxRep').onclick = () => say(it.zh); $('#rxSlow').onclick = () => say(it.zh, { rate: cfg.slow });
  $('#rxEnd').onclick = () => { S.stop = true; S.rec && S.rec.abort(); S.pick && S.pick('end'); };
  $('#rxSkip').onclick = () => { if (S.rec) { S.skip = true; S.rec.abort(); } else S.pick && S.pick('next'); };
  let first = true;
  while (!S.dead) {
    S.pick = null;
    if (first) { $('#rxState').textContent = 'Đang hỏi…'; await say(it.zh); await wait(150); }
    if (S.dead || S.stop) return 'end';
    let res = { alts: [], error: 'unsupported' };
    if (!useSR()) { res = await selfStep(S, 'Trả lời to, càng dài càng tốt'); if (S.dead || S.stop) return 'end'; if (res.skipped) return 'next'; }
    else {
      $('#rxMic').onclick = () => S.rec && S.rec.stop();
      res = await listenStep(S, { continuous: true, think: 4, onHint: showHint });
      if (S.dead || S.stop) return 'end';
      if (S.skip) { S.skip = false; return 'next'; }
    }
    const text = res.alts[0] || '';
    const nHan = RX.hanCount(RX.normNum(text));
    const samples = T.a.map(a => a[0]).join('') + T.p.join('');
    const usedPat = T.p.filter(p => { const core = p.replace(/[…\.。，,]/g, ''); return core && text.includes(core.slice(0, 2)); });
    const bg = s => { const o = new Set(); const h = [...s].filter(RX.isHan); for (let k = 0; k + 1 < h.length; k++) o.add(h[k] + h[k + 1]); return o; };
    const A = bg(text), B = bg(samples); let ov = 0; A.forEach(x => B.has(x) && ov++);
    const sLen = Math.round(Math.min(1, nHan / goal) * 60);
    const sFast = !res.ms ? 0 : res.ms <= 2000 ? 20 : res.ms <= 4000 ? 12 : res.ms <= 7000 ? 5 : 0;
    const sPat = usedPat.length ? 20 : Math.round(Math.min(1, ov / 4) * 20);
    const score = text ? sLen + sFast + sPat : null;
    $('#rxRes').innerHTML = `<div class="rx-res">
      ${text ? `<div class="row"><span class="rx-score ${verdict(score)[1]}">${score}</span><span class="small">Độ dài ${sLen}/60 (${nHan}/${goal} chữ) · Phản xạ ${sFast}/20${res.ms ? ` (${(res.ms / 1000).toFixed(1)} s)` : ''} · Mẫu câu ${sPat}/20</span></div>
        <div class="small muted" style="margin-top:6px">Bạn nói (máy nghe được):</div><div class="hz rx-said">${esc(text)}</div>
        <div class="small muted">${esc(RX.pyOf(text))}</div>`
      : `<div class="banner">${esc(res.error === 'unsupported' ? 'Tự chấm: nghe lại câu trả lời của bạn rồi so với bài mẫu bên dưới.' : (RX.ERRORS[res.error] || 'Không nhận được lời nói.'))}</div>`}
      ${res.audio ? `<div class="row" style="margin-top:6px"><span class="small">Nghe lại câu trả lời của bạn:</span><audio controls src="${res.audio}"></audio></div>` : ''}
      <details style="margin-top:8px" ${text && score < 60 ? 'open' : ''}><summary><b>Câu hỏi và bài trả lời mẫu</b> (nghe rồi nói đuổi)</summary>
        ${fullInfo(it)}
        <div class="row" style="margin:8px 0"><button class="sm" id="rxPlayA">▶ Nghe bài mẫu</button></div>
        ${T.a.map(a => `<div class="rx-line"><button class="sm icon" data-say="${esc(a[0])}">🔊</button><div><div class="hz">${esc(a[0])}</div><div class="py small">${esc(RX.segment(a[1]).spaced)}</div><div class="vr">${esc(RX.viRead(a[1]))}</div><div class="small">${esc(a[2])}</div></div></div>`).join('')}
        <div class="small" style="margin-top:6px">Mẫu câu: ${T.p.map(p => `<span class="pill amber hz">${esc(p)}</span>`).join(' ')}</div>
      </details>
      <div class="row" style="margin-top:8px"><button class="sm rec" data-act="retry">🎙️ Trả lời lại</button></div></div>`;
    $('#rxPlayA').onclick = async () => { for (const a of T.a) { await say(a[0], { queue: true }); } };
    $('#rxRes').querySelector('[data-act=retry]').onclick = () => S.pick && S.pick('retry');
    $('#rxMic').onclick = () => S.pick && S.pick('retry');
    S.keys.mic = () => S.pick && S.pick('retry');
    if (score != null) { RX.record(it, 'qa', score, res.ms); if (first) S.results.push({ it, score, kind: 'qa', ms: res.ms }); }
    first = false;
    $('#rxState').textContent = (TOUCH ? 'Chạm 🎙️ để trả lời lại · ⏭ Tiếp để sang câu sau' : 'Phím cách: trả lời lại · Enter: câu tiếp');
    const c = await choice(S);
    if (c !== 'retry') return c;
  }
  return 'end';
}

/* Đóng vai hội thoại */
async function runRole(S, d, role) {
  const users = d.lines.filter(l => l[0] === role).length;
  let u = 0; const log = [];
  for (let k = 0; k < d.lines.length && !S.dead && !S.stop; k++) {
    const [spk, zh, py, vi] = d.lines[k];
    const logHtml = `<div class="rx-log">${log.join('')}</div>`;
    if (spk !== role) {
      stage().innerHTML = `<div class="card rx-card">${head(u, users, 'Đóng vai: ' + d.title, { lv: d.lv })}${logHtml}
        <div class="rx-bubble them"><b>${esc(spk)}:</b> <span class="muted">🔊 đang nói…</span></div></div>`;
      $('#rxEnd').onclick = () => { S.stop = true; speechSynthesis.cancel(); };
      await say(zh); await wait(250);
      log.push(`<div class="rx-bubble them"><b>${esc(spk)}</b> ${sentenceHtml(zh, py)}<div class="small muted">${esc(vi)}</div></div>`);
      continue;
    }
    const it = { zh, py, vi, lv: d.lv, src: 'Bạn là ' + role };
    const r = await runTarget(S, it, u, users, 'role', `${logHtml}<div class="rx-bubble me"><b>Bạn (${esc(role)}):</b> nói ý này bằng tiếng Trung ↓</div>`);
    u++;
    log.push(`<div class="rx-bubble me"><b>${esc(role)}</b> ${sentenceHtml(zh, py)}<div class="small muted">${esc(vi)}</div></div>`);
    if (r === 'end') break;
  }
}

/* ---------- chọn bài ---------- */
function pickSentences(lv, n, capTab) {
  RX.build();
  const cap = capTab[lv] || 40;
  const pool = RX.SENT.filter(s => !s.ph && s.lv <= lv && s.n >= 2 && s.n <= cap);
  const cur = shuffle(pool.filter(s => s.lv === lv)), old = shuffle(pool.filter(s => s.lv < lv));
  const a = cur.slice(0, Math.ceil(n * (old.length ? 0.6 : 1)));
  return shuffle(a.concat(old.slice(0, n - a.length)).concat(cur.slice(a.length)).slice(0, n));
}
function pickWords(n) {
  const lv = curLevel();
  const up = cfg.lv === 'auto' ? RX.wordsUpTo(RX.week()) : RX.WORDS.filter(w => w.lv <= lv);
  const recent = up.slice(-75), rest = up.slice(0, -75);
  const hist = RX.store.get('rx_hist', {});
  const weak = shuffle(up.filter(w => { const h = hist['word|' + w.zh]; return h && h.last < 70; })).slice(0, Math.floor(n / 3));
  const taken = new Set(weak.map(w => w.zh));
  const fresh = shuffle(recent).filter(w => !taken.has(w.zh)).slice(0, Math.ceil((n - weak.length) * 0.7));
  fresh.forEach(w => taken.add(w.zh));
  const old = shuffle(rest.concat(recent)).filter(w => !taken.has(w.zh)).slice(0, n - weak.length - fresh.length);
  return shuffle(weak.concat(fresh, old)).map(w => ({ ...w, src: 'Từ HSK ' + w.lv }));
}

async function start(mode) {
  RX.build();
  endSession();
  S = { mode, results: [], keys: {}, dead: false };
  const me = S;
  const lv = curLevel(), n = +(location.hash.split('/')[2] || 0) || +cfg.count; // #reflex/echo/5: lượt ngắn 5 câu
  stage().innerHTML = `<div class="card">Đang mở micro…</div>`;
  // iPhone: Safari không cho vừa ghi âm vừa nhận giọng nói, nên khi máy chấm thì không mở micro riêng
  if (cfg.sr !== 'silent' && !(IOS && useSR())) { const ok = await mic.open(); if (!ok && useSR()) { stage().innerHTML = `<div class="banner">${esc(RX.ERRORS['not-allowed'])}</div>`; await wait(1500); } }
  if (me.dead) return;
  if (mode === 'echo' || mode === 'trans') {
    const list = pickSentences(lv, n, mode === 'echo' ? [0, 14, 20, 28, 38, 50] : [0, 10, 14, 20, 28, 36]);
    for (let i = 0; i < list.length && !me.dead && !me.stop; i++) if (await runTarget(me, list[i], i, list.length, mode) === 'end') break;
  } else if (mode === 'word') {
    const list = pickWords(n);
    for (let i = 0; i < list.length && !me.dead && !me.stop; i++) if (await runTarget(me, list[i], i, list.length, 'word') === 'end') break;
  } else if (mode === 'qa') {
    const qs = (window.TOPICS_SPEAK || []).filter(t => t.lv <= lv).flatMap(t => t.q.map(q => ({ q, topic: t })));
    const cur = shuffle(qs.filter(x => x.topic.lv === lv)), old = shuffle(qs.filter(x => x.topic.lv < lv));
    const m = Math.min(Math.ceil(n / 2), 10);
    const list = shuffle(cur.slice(0, Math.ceil(m * 0.6)).concat(old).slice(0, m));
    for (let i = 0; i < list.length && !me.dead && !me.stop; i++) if (await runQA(me, list[i], i, list.length) === 'end') break;
  } else if (mode === 'role') {
    const d = (window.LISTENING || []).find(x => x.id === cfg.dialog) || (window.LISTENING || [])[0];
    const roles = [...new Set(d.lines.map(l => l[0]))];
    await runRole(me, d, roles.includes(cfg.role) ? cfg.role : roles[roles.length - 1]);
  } else if (mode === 'weak') {
    const list = RX.weak().filter(o => o.mode !== 'qa').slice(0, n);
    if (!list.length) { stage().innerHTML = `<div class="card">Chưa có câu yếu nào 🎉 Luyện các bài khác trước nhé. <a href="#reflex">← Về trang Phản xạ</a></div>`; return; }
    for (let i = 0; i < list.length && !me.dead && !me.stop; i++) { const o = list[i]; if (await runTarget(me, { ...o, src: 'Lần trước ' + o.last + ' điểm' }, i, list.length, o.mode === 'role' ? 'trans' : o.mode) === 'end') break; }
  }
  if (!me.dead) finish(me);
}

function finish(me) {
  const r = me.results, n = r.length;
  const avg = n ? Math.round(r.reduce((s, x) => s + x.score, 0) / n) : 0;
  const ms = r.filter(x => x.ms); const avgMs = ms.length ? ms.reduce((s, x) => s + x.ms, 0) / ms.length / 1000 : 0;
  mic.close(); me.dead = true; S = null;
  stage().innerHTML = `<div class="card"><h2 style="margin-top:0">Kết thúc lượt luyện 🎉</h2>
    <div class="grid"><div><div class="muted small">Số câu</div><div class="kpi">${n}</div></div>
    <div><div class="muted small">Điểm trung bình</div><div class="kpi">${avg}</div></div>
    <div><div class="muted small">Thời gian phản xạ TB</div><div class="kpi">${avgMs ? avgMs.toFixed(1) + ' s' : '—'}</div></div></div>
    <div class="rx-sum">${r.map(x => `<div class="rx-line"><span class="rx-score sm ${verdict(x.score)[1]}">${x.score}</span><button class="sm icon" data-say="${esc(x.it.zh)}">🔊</button><div><div class="hz">${esc(x.it.zh)}</div><div class="small muted">${esc(RX.segment(x.it.py || '').spaced)} · ${esc(x.it.vi)}</div></div></div>`).join('')}</div>
    <div class="row" style="margin-top:12px"><a class="btn primary" href="#reflex/${esc(me.mode)}" id="rxAgain">🔁 Lượt mới</a>${r.some(x => x.score < 70) ? `<a class="btn" href="#reflex/weak">⭐ Ôn câu yếu</a>` : ''}<a class="btn" href="#reflex">← Trang Phản xạ</a></div></div>`;
  $('#rxAgain').onclick = e => { e.preventDefault(); start(me.mode); };
}

/* ---------- trang chính ---------- */
function dashboard(el) {
  RX.build();
  const wk = RX.week(), lv = curLevel();
  const d = RX.store.get('rx_days', {})[RX.dayKey()] || { n: 0, sum: 0, ms: 0, msn: 0 };
  const weak = RX.weak().filter(o => o.mode !== 'qa').length;
  const words = cfg.lv === 'auto' ? RX.wordsUpTo(wk).length : RX.WORDS.filter(w => w.lv <= lv).length;
  const dialogs = (window.LISTENING || []).filter(x => x.lv <= Math.max(lv, 1));
  const wd = RX.weekDialogs(wk);
  if (!cfg.dialog || !dialogs.some(x => x.id === cfg.dialog)) cfg.dialog = wd[0] || (dialogs[0] || {}).id || '';
  el.innerHTML = `<h1>Phản xạ nghe – nói</h1>
  <p class="sub">Máy nói, bạn đáp lại bằng giọng nói, máy nghe và chấm ngay. Mỗi ngày 20–30 phút ở đây là cách nhanh nhất để nói được mà không phải dịch trong đầu.</p>
  ${!RX.canRecognize ? `<div class="banner">⚠️ Trình duyệt này không có nhận dạng giọng nói, nên đang ở chế độ <b>tự chấm</b>: máy ghi âm giọng bạn để bạn so với mẫu. Muốn máy chấm, mở bằng <b>Edge</b>/<b>Chrome</b> (máy tính, Android) hoặc <b>Safari</b> (iPhone) khi có mạng.</div>`
    : cfg.sr !== 'auto' ? `<div class="banner">Đang ở chế độ <b>${cfg.sr === 'silent' ? 'nói thầm' : 'tự chấm'}</b> (không cần mạng). Đổi ở mục Cài đặt luyện bên dưới.</div>`
    : navigator.onLine === false ? `<div class="banner">📴 Đang không có mạng: máy không chấm được, bài luyện sẽ tự chuyển sang <b>tự chấm</b> (ghi âm giọng bạn để so với mẫu).</div>` : ''}
  <div class="grid">
    <div class="card"><div class="muted small">Độ khó hiện tại</div><div class="kpi">HSK ${lv}</div><div class="small muted">${wk ? `Tuần ${wk.w}/26 · ${esc(wk.title)}` : ''}${cfg.lv === 'auto' ? ' · tự theo lộ trình' : ' · chọn tay'}</div></div>
    <div class="card"><div class="muted small">Hôm nay</div><div class="kpi">${d.n} câu</div><div class="small muted">Điểm TB ${d.n ? Math.round(d.sum / d.n) : '—'} · phản xạ TB ${d.msn ? (d.ms / d.msn / 1000).toFixed(1) + ' s' : '—'}</div></div>
    <div class="card"><div class="muted small">Chuỗi ngày luyện</div><div class="kpi">${RX.streak()} 🔥</div><div class="small muted">${weak} câu yếu cần ôn</div></div>
  </div>
  <h2>Chọn bài luyện</h2>
  <div class="grid two">
    ${['echo', 'trans', 'word', 'qa'].map(k => tileHtml(k, k === 'word' ? `${words} từ đã học đến nay` : k === 'qa' ? `${(window.TOPICS_SPEAK || []).filter(t => t.lv <= lv).length} chủ đề đến HSK ${lv}` : `${RX.SENT.filter(s => !s.ph && s.lv <= lv).length} câu đến HSK ${lv}`)).join('')}
    <div class="card"><div class="rx-tic">${MODES.role.ic}</div><div class="nm"><b>${MODES.role.name}</b></div><p class="small muted">${MODES.role.desc}</p>
      <div class="row"><select id="rxDlg">${dialogs.map(x => `<option value="${x.id}" ${x.id === cfg.dialog ? 'selected' : ''}>${x.id} · ${esc(x.title)}${wd.includes(x.id) ? ' (tuần này)' : ''}</option>`).join('')}</select>
      <label class="small">Bạn đóng vai <select id="rxRole"><option ${cfg.role === 'A' ? 'selected' : ''}>A</option><option ${cfg.role === 'B' ? 'selected' : ''}>B</option></select></label>
      <a class="btn primary" href="#reflex/role">▶ Bắt đầu</a></div></div>
    ${tileHtml('weak', `${weak} câu`)}
  </div>
  <h2>Cài đặt luyện</h2>
  <div class="card"><div class="row rx-set">
    <label>Chấm điểm <select id="cSr"><option value="auto" ${cfg.sr === 'auto' ? 'selected' : ''}>Máy nghe và chấm (cần mạng)</option><option value="self" ${cfg.sr === 'self' ? 'selected' : ''}>Tự chấm, có ghi âm (không cần mạng)</option><option value="silent" ${cfg.sr === 'silent' ? 'selected' : ''}>Nói thầm, không dùng micro (ở chỗ đông người)</option></select></label>
    <label>Độ khó <select id="cLv"><option value="auto">Tự theo tuần học</option>${[1, 2, 3, 4, 5].map(x => `<option value="${x}" ${String(cfg.lv) === String(x) ? 'selected' : ''}>HSK ${x}</option>`).join('')}</select></label>
    <label>Số câu mỗi lượt <select id="cN">${[10, 15, 20, 30].map(x => `<option ${+cfg.count === x ? 'selected' : ''}>${x}</option>`).join('')}</select></label>
    <label>Thời gian nghĩ trước khi hiện gợi ý <select id="cT">${[3, 5, 6, 8, 12].map(x => `<option value="${x}" ${+cfg.think === x ? 'selected' : ''}>${x} giây</option>`).join('')}</select></label>
    <label>Điểm đạt <select id="cP">${[60, 70, 80, 90].map(x => `<option ${+cfg.pass === x ? 'selected' : ''}>${x}</option>`).join('')}</select></label>
    <label class="rx-chk"><input type="checkbox" id="cA" ${cfg.auto ? 'checked' : ''}> Đạt điểm thì tự sang câu tiếp</label>
  </div></div>
  <details class="card" style="margin-top:12px"><summary><b>Cách dùng và cách chấm điểm</b></summary><div class="small">
    <p>• <b>Đeo tai nghe</b> để micro không thu lại giọng máy. Lần đầu trình duyệt hỏi quyền micro, chọn <b>Allow</b>. Nhận dạng giọng nói của Edge/Chrome cần <b>có mạng</b>.</p>
    <p>• Sau tiếng <b>bíp</b> là micro đang nghe, nói ngay. Đồng hồ đếm ngược là thời gian nghĩ; hết giờ mà chưa nói thì gợi ý tự hiện.</p>
    <p>• <b>Trên điện thoại</b>: chạm nút 🎙️ thay cho phím cách. Không có mạng thì chọn <b>Tự chấm</b>: máy vẫn đọc mẫu và ghi âm giọng bạn để so.</p>
    <p>• Phím tắt: <b>Phím cách</b> dừng nghe / nói lại · <b>Enter</b> câu tiếp · <b>R</b> nghe lại · <b>H</b> gợi ý · <b>Esc</b> kết thúc.</p>
    <p>• Điểm 0–100 = mức khớp giữa chữ máy nghe được và câu đúng. Chữ <span class="rx-okc">xanh</span> là đúng, chữ <span class="rx-missc">đỏ</span> là máy không nghe ra. Máy bỏ qua lỗi đồng âm (他/她, 在/再…) vì đó không phải lỗi của bạn. Thanh điệu sai nhiều thì máy sẽ nghe ra chữ khác, nên điểm thấp thường là do thanh điệu: bấm <b>▶ Giọng tôi</b> và <b>🔊 Mẫu</b> để so.</p>
    <p>• Hỏi – đáp tự do chấm theo độ dài câu trả lời (60), tốc độ bắt đầu nói (20) và việc dùng mẫu câu của chủ đề (20).</p>
    <p>• Gợi ý 25 phút/ngày: 5' Từ vựng phản xạ → 8' Nghe – nhắc lại → 7' Việt → Trung → 5' Hỏi – đáp hoặc Đóng vai bài nghe của tuần.</p>
  </div></details>
  <div id="rxStage"></div>`;
  const bind = (id, k, f = v => v) => { $(id).onchange = e => { cfg[k] = f(e.target.type === 'checkbox' ? e.target.checked : e.target.value); saveCfg(); if (k === 'lv' || k === 'sr') dashboard(el); }; };
  bind('#cSr', 'sr'); bind('#cLv', 'lv'); bind('#cN', 'count', Number); bind('#cT', 'think', Number); bind('#cP', 'pass', Number); bind('#cA', 'auto');
  bind('#rxDlg', 'dialog'); bind('#rxRole', 'role');
  saveCfg();
}
function tileHtml(k, meta) {
  const m = MODES[k];
  return `<a class="card tile" href="#reflex/${k}"><div class="rx-tic">${m.ic}</div><div class="nm"><b>${m.name}</b></div><p class="small muted" style="margin:4px 0">${m.desc}</p><span class="pill">${esc(meta)}</span></a>`;
}

window.pageReflex = function (el, sub) {
  if (sub && MODES[sub]) {
    el.innerHTML = `<div class="row" style="margin-bottom:10px"><a href="#reflex" class="btn sm">← Phản xạ</a><h1 style="margin:0">${MODES[sub].ic} ${MODES[sub].name}</h1></div><div id="rxStage"></div>`;
    start(sub);
  } else { endSession(); dashboard(el); }
};
})();
