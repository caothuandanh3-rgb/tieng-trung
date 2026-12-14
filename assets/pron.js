/* Giao diện khoá học Phát âm tiếng Trung từ số 0 đến nâng cao (#pron) */
(function () {
'use strict';
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const say = (t, o) => (window.speakZh ? window.speakZh(t, o || {}) : Promise.resolve());
const viRead = py => (window.pinyinToViet ? window.pinyinToViet(py) : '');
const sp = (t, lb = '🔊', rate) => `<button class="sm icon" data-say="${esc(t)}"${rate ? ` data-rate="${rate}"` : ''} title="Nghe">${lb}</button>`;
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const TABS = [
  ['overview', '1. Nhập môn'],
  ['tones', '2. 4 Thanh điệu'],
  ['initials', '3. 21 Thanh mẫu'],
  ['finals', '4. 36 Vận mẫu'],
  ['rules', '5. Quy tắc ghép'],
  ['sandhi', '6. Biến điệu'],
  ['practice', '7. Luyện & Kiểm tra']
];

function toneSvg() {
  return `<div class="card" style="margin-bottom:14px;overflow-x:auto">
    <h3 style="margin-top:0">Sơ đồ cao độ 4 thanh điệu (thang 5 bậc: 1 thấp nhất → 5 cao nhất)</h3>
    <svg viewBox="0 0 680 155" style="width:100%;max-width:680px;height:auto;display:block;margin:6px auto" aria-label="Sơ đồ 4 thanh điệu">
      <g stroke="var(--line)" stroke-width="1" stroke-dasharray="4 4">
        <line x1="42" y1="20" x2="660" y2="20"/><line x1="42" y1="45" x2="660" y2="45"/>
        <line x1="42" y1="70" x2="660" y2="70"/><line x1="42" y1="95" x2="660" y2="95"/>
        <line x1="42" y1="120" x2="660" y2="120"/>
      </g>
      <g fill="var(--muted)" font-size="12" text-anchor="end">
        <text x="34" y="24">5</text><text x="34" y="49">4</text><text x="34" y="74">3</text><text x="34" y="99">2</text><text x="34" y="124">1</text>
      </g>
      <path d="M 65 20 L 175 20" fill="none" stroke="#c0392b" stroke-width="4" stroke-linecap="round"/>
      <text x="120" y="143" fill="var(--ink)" font-size="13" font-weight="600" text-anchor="middle">Thanh 1 (ā · 55)</text>
      <path d="M 225 70 L 335 20" fill="none" stroke="#2e7d32" stroke-width="4" stroke-linecap="round"/>
      <text x="280" y="143" fill="var(--ink)" font-size="13" font-weight="600" text-anchor="middle">Thanh 2 (á · 35)</text>
      <path d="M 385 95 Q 430 132 495 45" fill="none" stroke="#b26a00" stroke-width="4" stroke-linecap="round"/>
      <text x="440" y="143" fill="var(--ink)" font-size="13" font-weight="600" text-anchor="middle">Thanh 3 (ǎ · 214)</text>
      <path d="M 545 20 L 650 120" fill="none" stroke="#1565c0" stroke-width="4" stroke-linecap="round"/>
      <text x="598" y="143" fill="var(--ink)" font-size="13" font-weight="600" text-anchor="middle">Thanh 4 (à · 51)</text>
    </svg>
    <p class="small muted" style="margin:6px 0 0">Mẹo nhớ nhanh: Thanh 1 <b>cao phẳng</b> · Thanh 2 <b>vút lên</b> · Thanh 3 <b>tụt sâu rồi lên</b> · Thanh 4 <b>chém mạnh từ cao xuống đáy</b>.</p>
  </div>`;
}

function renderOverview(box, C) {
  box.innerHTML = `
  <div class="banner"><b>Bắt đầu từ số 0?</b> Đừng lo! Tiếng Trung không có chia thì hay chia động từ như tiếng Anh, phần khó nhất ở tuần đầu chỉ là <b>Phát âm & Thanh điệu</b>. Hãy dành 4–5 ngày đầu học kỹ 7 mục ở đây — phát âm chuẩn ngay từ đầu sẽ giúp bạn nghe và nói nhanh gấp 3 lần!</div>
  <h2>Cấu tạo 1 âm tiết tiếng Trung</h2>
  <div class="grid">${C.intro.formula.map(f => `<div class="card"><div class="pill red">${esc(f.count)}</div><h3 style="margin:8px 0 4px">${esc(f.part)}</h3><div class="py small" style="margin-bottom:6px">${esc(f.ex)}</div><p class="small muted" style="margin:0">${esc(f.desc)}</p></div>`).join('')}</div>
  <div class="card" style="margin-top:12px">
    <h3 style="margin-top:0">Ví dụ minh hoạ: <span class="hz" style="font-size:24px">好</span> (<span class="py">hǎo</span> — tốt)</h3>
    <div class="row" style="gap:10px">
      <span class="pill">Thanh mẫu: <b>h</b> (h/kh nhẹ)</span> + <span class="pill">Vận mẫu: <b>ao</b> (ao)</span> + <span class="pill red">Thanh 3: <b>ǎ</b> (xuống rồi lên)</span>
      = <span class="pill green">Đọc gần đúng: <b>hảo</b></span> ${sp('好', '🔊 Nghe chuẩn')} ${sp('好', '🐢 Chậm', 0.55)}
    </div>
  </div>
  <h2>Quy ước cách đọc phỏng tiếng Việt trong bộ tài liệu</h2>
  <div class="card">${C.intro.vietRules.map(([k, v]) => `<div class="task"><span class="pill amber" style="white-space:nowrap">${esc(k)}</span><span class="small">${esc(v)}</span></div>`).join('')}</div>
  <h2>4 lỗi phát âm người Việt hay mắc nhất (tránh ngay từ ngày 1)</h2>
  <div class="grid two">${C.intro.mistakes.map(([k, v]) => `<div class="card"><b style="color:var(--accent)">⚠️ ${esc(k)}</b><p class="small" style="margin:6px 0 0">${esc(v)}</p></div>`).join('')}</div>
  <div class="row" style="margin-top:16px"><span class="spacer"></span><a class="btn primary" href="#pron/tones">Tiếp: Học 4 Thanh điệu →</a></div>`;
}

function renderTones(box, C) {
  box.innerHTML = toneSvg() +
  `<div class="grid two">${C.tones.map(t => `<div class="card">
    <div class="row"><span class="pill red">${esc(t.mark)} · ${esc(t.pitch)}</span><b>${esc(t.name)}</b></div>
    <div class="small" style="margin:6px 0">🇻🇳 <b>Đọc gần đúng:</b> ${esc(t.viet)}</div>
    <p class="small" style="margin:4px 0">${esc(t.desc)}</p>
    <div class="note">💡 ${esc(t.tip)}</div>
    <div style="margin-top:8px">${t.ex.map(([z, py, vr, vi]) => `<span class="chip" data-say="${esc(z)}" data-rate="0.65"><span class="hz">${esc(z)}</span><span class="py small">${esc(py)}</span><span class="vr">(${esc(vr)})</span><span class="small muted">${esc(vi)}</span></span>`).join('')}</div>
  </div>`).join('')}</div>
  <h2>Luyện đọc liên hoàn 4 thanh & cặp từ dễ nhầm thanh</h2>
  <div class="card">${C.toneDrills.map(([z, py, vr, vi]) => `<div class="ex">
    <div class="row">${sp(z.replace(/\s*\/\s*/g, '，'), '🔊')}${sp(z.replace(/\s*\/\s*/g, '，'), '🐢', 0.55)}</div>
    <div><div class="z">${esc(z)}</div><div class="p">${esc(py)} <span class="vr">· 🇻🇳 ${esc(vr)}</span></div><div class="v">${esc(vi)}</div></div>
  </div>`).join('')}</div>
  <div class="row" style="margin-top:16px"><a class="btn" href="#pron/overview">← Nhập môn</a><span class="spacer"></span><a class="btn primary" href="#pron/initials">Tiếp: 21 Thanh mẫu →</a></div>`;
}

function renderInitials(box, C) {
  box.innerHTML = `<div class="banner"><b>Cách luyện 21 thanh mẫu:</b> Bấm từng âm để nghe chuẩn và nghe chậm. Với các âm bật hơi (<b>p, t, k, q, c, ch</b>), hãy cầm một tờ giấy ăn để cách miệng 3cm — đọc đúng là tờ giấy phải bay lên!</div>` +
  C.initials.map(g => `<h2>${esc(g.group)}</h2><p class="small muted" style="margin-top:-4px">${esc(g.note)}</p>
  <div class="grid two">${g.items.map(it => `<div class="card">
    <div class="row">
      <span class="hz" style="font-size:28px;font-weight:700;color:var(--accent);min-width:42px">${esc(it.s)}</span>
      <div><div class="small"><b>Đọc gần đúng:</b> <span style="color:var(--ok);font-weight:600">${esc(it.vi)}</span></div><div class="small muted">Âm mẫu: <span class="hz">${esc(it.say)}</span> (${esc(it.py)})</div></div>
      <span class="spacer"></span>
      ${sp(it.say, '🔊')}${sp(it.say, '🐢', 0.55)}
    </div>
    <p class="small" style="margin:8px 0 4px">👄 <b>Khẩu hình:</b> ${esc(it.mouth)}</p>
    <div class="small muted" style="margin-bottom:8px">⚠️ ${esc(it.warn)}</div>
    <div>${it.ex.map(([z, py, vi]) => `<span class="chip" data-say="${esc(z)}" data-rate="0.7"><span class="hz">${esc(z)}</span><span class="py small">${esc(py)}</span><span class="vr">(${esc(viRead(py))})</span><span class="small muted">${esc(vi)}</span></span>`).join('')}</div>
  </div>`).join('')}</div>`).join('') +
  `<div class="row" style="margin-top:16px"><a class="btn" href="#pron/tones">← 4 Thanh điệu</a><span class="spacer"></span><a class="btn primary" href="#pron/finals">Tiếp: 36 Vận mẫu →</a></div>`;
}

function renderFinals(box, C) {
  box.innerHTML = `<div class="banner"><b>Bí quyết học 36 vận mẫu:</b> Nắm chắc 6 vận mẫu đơn (<b>a, o, e, i, u, ü</b>) và phân biệt rõ đuôi mũi trước <b>-n</b> (đầu lưỡi chạm lợi trên) với đuôi mũi sau <b>-ng</b> (vang sâu trong khoang mũi).</div>` +
  C.finals.map(g => `<h2>${esc(g.group)}</h2><p class="small muted" style="margin-top:-4px">${esc(g.note)}</p>
  <div class="grid two">${g.items.map(it => `<div class="card">
    <div class="row">
      <span style="font-size:22px;font-weight:700;color:var(--accent)">${esc(it.s)}</span>
      <span class="pill green">🇻🇳 ${esc(it.vi)}</span>
      <span class="spacer"></span>
      ${sp(it.say.replace(/\s+/g, '，'), '🔊')}${sp(it.say.replace(/\s+/g, '，'), '🐢', 0.55)}
    </div>
    <p class="small" style="margin:8px 0">${esc(it.mouth)}</p>
    <div>${it.ex.map(([z, py, vi]) => `<span class="chip" data-say="${esc(z)}" data-rate="0.7"><span class="hz">${esc(z)}</span><span class="py small">${esc(py)}</span><span class="vr">(${esc(viRead(py))})</span><span class="small muted">${esc(vi)}</span></span>`).join('')}</div>
  </div>`).join('')}</div>`).join('') +
  `<div class="row" style="margin-top:16px"><a class="btn" href="#pron/initials">← 21 Thanh mẫu</a><span class="spacer"></span><a class="btn primary" href="#pron/rules">Tiếp: Quy tắc ghép →</a></div>`;
}

function renderRules(box, C) {
  box.innerHTML = `<div class="banner">Hiểu 5 quy tắc viết Pinyin này, bạn sẽ không bao giờ bị bối rối khi thấy <b>qu</b> đọc là <b>ch'uy</b> hay <b>liù</b> đọc là <b>liêu</b>!</div>` +
  C.rules.map(r => `<div class="card" style="margin-bottom:12px">
    <h3 style="margin-top:0">${esc(r.title)}</h3>
    <p class="small">${esc(r.body)}</p>
    ${r.bullets.map(b => `<div class="task small"><span>•</span><span>${esc(b)}</span></div>`).join('')}
  </div>`).join('') +
  `<div class="row" style="margin-top:16px"><a class="btn" href="#pron/finals">← 36 Vận mẫu</a><span class="spacer"></span><a class="btn primary" href="#pron/sandhi">Tiếp: Biến điệu nâng cao →</a></div>`;
}

function renderSandhi(box, C) {
  box.innerHTML = `<div class="banner"><b>Nâng cao — Nói tự nhiên như người bản xứ:</b> Biến điệu (đổi thanh khi đứng cạnh nhau) là ranh giới giữa người nói "cứng như robot" và người nói mượt mà. Đặc biệt phải thuộc lòng <b>Nửa thanh 3</b> và biến điệu của <b>一, 不</b>.</div>` +
  C.sandhi.map(s => `<div class="card" style="margin-bottom:12px">
    <h3 style="margin-top:0">${esc(s.title)}</h3>
    <p class="small">${esc(s.desc)}</p>
    ${s.ex.map(([z, py, vr, vi]) => `<div class="ex">
      <div class="row">${sp(z, '🔊')}${sp(z, '🐢', 0.6)}</div>
      <div><div class="z">${esc(z)}</div><div class="p">${esc(py)} <span class="vr">· 🇻🇳 ${esc(vr)}</span></div><div class="v">${esc(vi)}</div></div>
    </div>`).join('')}
  </div>`).join('') +
  `<div class="row" style="margin-top:16px"><a class="btn" href="#pron/rules">← Quy tắc ghép</a><span class="spacer"></span><a class="btn primary" href="#pron/practice">Tiếp: Luyện cặp âm & Kiểm tra →</a></div>`;
}

function renderPractice(box, C) {
  box.innerHTML = `
  <h2>Bài kiểm tra nghe phân biệt âm & thanh điệu</h2>
  <div class="card" id="pQuizBox" style="margin-bottom:16px">
    <p class="small" style="margin-top:0">Máy sẽ đọc ngẫu nhiên một từ trong các cặp âm/thanh điệu dễ nhầm (vd. <i>bà vs pà</i>, <i>sì vs shì</i>, <i>mā/má/mǎ/mà</i>). Nghe kỹ và chọn đúng đáp án!</p>
    <button class="primary" id="pQuizStart">🎧 Bắt đầu kiểm tra (10 câu)</button>
  </div>
  <h2>Luyện cặp âm tối thiểu (Minimal Pairs)</h2>
  <div class="grid two">${C.pairs.map(p => `<div class="card">
    <h3 style="margin-top:0">${esc(p.title)}</h3>
    <p class="small muted">${esc(p.note)}</p>
    ${p.items.map(([z, py, vr, vi]) => `<div class="ex">
      <div class="row">${sp(z.replace(/\s*\/\s*/g, '，'), '🔊')}${sp(z.replace(/\s*\/\s*/g, '，'), '🐢', 0.55)}</div>
      <div><div class="z">${esc(z)}</div><div class="p">${esc(py)} <span class="vr">· 🇻🇳 ${esc(vr)}</span></div><div class="v">${esc(vi)}</div></div>
    </div>`).join('')}
  </div>`).join('')}</div>
  <h2>Phòng ghi âm tự so sánh giọng</h2>
  <div class="card">
    <p class="small" style="margin-top:0">Bấm nghe một cặp âm ở trên, sau đó bấm ghi âm giọng của bạn và nghe lại để tự phát hiện lỗi thanh điệu hoặc bật hơi.</p>
    <div class="row"><button class="rec" id="pronRec">🎙️ Ghi âm</button></div>
    <div class="recs" id="pronRecs" style="margin-top:8px"></div>
  </div>`;

  // Ghi âm
  let rec = null, stream = null;
  $('#pronRec').onclick = async e => {
    const btn = e.currentTarget;
    if (rec && rec.state === 'recording') { rec.stop(); return; }
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks = []; rec = new MediaRecorder(stream);
      rec.ondataavailable = ev => chunks.push(ev.data);
      rec.onstop = () => {
        stream.getTracks().forEach(t => t.stop());
        btn.classList.remove('on'); btn.innerHTML = '🎙️ Ghi âm';
        const url = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/webm' }));
        $('#pronRecs').insertAdjacentHTML('afterbegin', `<div class="row small">Bản ghi ${new Date().toLocaleTimeString('vi-VN')}: <audio controls src="${url}"></audio></div>`);
      };
      rec.start(); btn.classList.add('on'); btn.innerHTML = '⏹ Dừng';
    } catch (err) { alert('Không mở được micro. Hãy cho phép quyền micro trong trình duyệt.'); }
  };

  // Quiz nghe phân biệt
  $('#pQuizStart').onclick = () => runPronQuiz($('#pQuizBox'), C.quizPool);
}

function runPronQuiz(box, pool) {
  const qs = shuffle(pool).slice(0, Math.min(10, pool.length));
  let idx = 0, score = 0;
  const ask = () => {
    if (idx >= qs.length) {
      box.innerHTML = `<div style="text-align:center"><div class="kpi">${score} / ${qs.length}</div>
        <p>${score >= 8 ? 'Tai nghe phân biệt âm của bạn rất tốt! 🎉' : 'Hãy nghe chậm lại các cặp bạn vừa nhầm rồi làm lại nhé!'}</p>
        <button class="primary" id="pqAgain">🔄 Làm lại 10 câu khác</button></div>`;
      $('#pqAgain').onclick = () => runPronQuiz(box, pool);
      return;
    }
    const q = qs[idx];
    const ans = q.opts[Math.floor(Math.random() * q.opts.length)];
    box.innerHTML = `<div class="row small muted"><span>Câu ${idx + 1}/${qs.length}</span><span class="pill red">${esc(q.cat)}</span><span class="spacer"></span><span>Đúng: ${score}</span></div>
      <div style="text-align:center;margin:12px 0">
        <div style="font-size:38px">👂</div>
        <div class="row" style="justify-content:center;margin-top:8px">
          <button class="primary" id="pqPlay">🔊 Nghe âm</button>
          <button id="pqSlow">🐢 Nghe chậm</button>
        </div>
      </div>
      <div>${q.opts.map((o, k) => `<button class="quiz-opt" data-k="${k}"><span class="hz" style="font-size:22px">${esc(o[0])}</span> <span class="py">${esc(o[1])}</span> <span class="vr">(${esc(viRead(o[1]))})</span> <span class="small muted">— ${esc(o[2])}</span></button>`).join('')}</div>
      <div id="pqMsg" class="small" style="margin-top:8px"></div>`;
    $('#pqPlay').onclick = () => say(ans[0]);
    $('#pqSlow').onclick = () => say(ans[0], { rate: 0.55 });
    say(ans[0], { rate: 0.75 });
    box.querySelectorAll('.quiz-opt').forEach(b => b.onclick = () => {
      const pick = q.opts[+b.dataset.k];
      const ok = pick[0] === ans[0];
      box.querySelectorAll('.quiz-opt').forEach((x, k) => { x.disabled = true; if (q.opts[k][0] === ans[0]) x.classList.add('right'); });
      if (ok) score++; else b.classList.add('wrong');
      $('#pqMsg').innerHTML = ok
        ? `<span style="color:var(--ok)">✅ Chính xác!</span> Đáp án là <b class="hz">${esc(ans[0])}</b> (${esc(ans[1])} — ${esc(ans[2])}).`
        : `<span style="color:var(--accent)">❌ Chưa đúng.</span> Máy vừa đọc <b class="hz">${esc(ans[0])}</b> (${esc(ans[1])} — ${esc(ans[2])}).`;
      setTimeout(() => { idx++; ask(); }, ok ? 1100 : 2200);
    });
  };
  ask();
}

window.pagePron = function (root, sub) {
  const C = window.PRON_COURSE;
  if (!C) { root.innerHTML = '<div class="card">Chưa nạp dữ liệu phát âm.</div>'; return; }
  sub = TABS.some(t => t[0] === sub) ? sub : 'overview';
  root.innerHTML = `<h1>👄 Phát âm tiếng Trung (từ số 0 → nâng cao)</h1>
  <p class="sub">Lộ trình đầy đủ cho người mới hoàn toàn: 4 thanh điệu, 21 thanh mẫu, 36 vận mẫu, cách đọc phỏng tiếng Việt, biến điệu và bài kiểm tra nghe phân biệt.</p>
  <div class="seg" style="margin-bottom:14px;flex-wrap:wrap">${TABS.map(([k, l]) => `<button data-psub="${k}" class="${sub === k ? 'on' : ''}">${l}</button>`).join('')}</div>
  <div id="pronBody"></div>`;
  root.querySelectorAll('[data-psub]').forEach(b => b.onclick = () => { location.hash = '#pron/' + b.dataset.psub; });
  const box = $('#pronBody', root);
  ({ overview: renderOverview, tones: renderTones, initials: renderInitials, finals: renderFinals, rules: renderRules, sandhi: renderSandhi, practice: renderPractice }[sub])(box, C);
};
})();
