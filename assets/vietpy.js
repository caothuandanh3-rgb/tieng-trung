/* Chuyển pinyin (có dấu thanh, mỗi âm tiết cách nhau bằng dấu cách) sang cách đọc phỏng theo tiếng Việt.
   Đây là cách đọc GẦN ĐÚNG để nhớ nhanh, không thay thế được pinyin và nghe âm chuẩn.
   Quy ước: ' (dấu nháy) = phụ âm bật hơi (bật mạnh luồng hơi ra).
   Thanh: 1 (ngang) = không dấu · 2 (sắc) = dấu sắc · 3 (hỏi) = dấu hỏi · 4 (huyền) = dấu huyền · nhẹ = không dấu. */
(function () {
  const TONE_CHARS = {
    'ā':['a',1],'á':['a',2],'ǎ':['a',3],'à':['a',4],
    'ē':['e',1],'é':['e',2],'ě':['e',3],'è':['e',4],
    'ī':['i',1],'í':['i',2],'ǐ':['i',3],'ì':['i',4],
    'ō':['o',1],'ó':['o',2],'ǒ':['o',3],'ò':['o',4],
    'ū':['u',1],'ú':['u',2],'ǔ':['u',3],'ù':['u',4],
    'ǖ':['ü',1],'ǘ':['ü',2],'ǚ':['ü',3],'ǜ':['ü',4]
  };
  const INITIALS = ['zh','ch','sh','b','p','m','f','d','t','n','l','g','k','h','j','q','x','r','z','c','s','y','w'];
  const VI_INIT = {b:'p',p:"p'",m:'m',f:'ph',d:'t',t:'th',n:'n',l:'l',g:'c',k:'kh',h:'h',j:'ch',q:"ch'",x:'x',zh:'tr',ch:"tr'",sh:'s',r:'r',z:'ch',c:"x'",s:'x'};
  const VI_FINAL = {
    a:'a',o:'ua',e:'ưa',i:'i',u:'u','ü':'uy',ai:'ai',ei:'ây',ao:'ao',ou:'âu',an:'an',en:'ân',ang:'ang',eng:'âng',ong:'ung',er:'ơ',
    ia:'ia',ie:'iê',iao:'eo',iu:'iêu',iou:'iêu',ian:'iên',in:'in',iang:'iêng',ing:'inh',iong:'ung',
    ua:'oa',uo:'ua',uai:'oai',ui:'uây',uei:'uây',uan:'oan',un:'uân',uen:'uân',uang:'oang',ueng:'uâng',
    'üe':'uê','üan':'oen','ün':'uyn'
  };
  function parse(syl) {
    let tone = 5, base = '';
    for (const ch of syl) {
      if (TONE_CHARS[ch]) { base += TONE_CHARS[ch][0]; tone = TONE_CHARS[ch][1]; }
      else base += ch;
    }
    base = base.replace('v', 'ü');
    return { base, tone };
  }
  function toViet(base) {
    const b = base.toLowerCase();
    if (!/^[a-zü]+$/.test(b)) return null;
    // âm tiết đặc biệt
    const special = { er:'ơ', yi:'i', yin:'in', ying:'inh', yu:'uy', yue:'uê', yuan:'oen', yun:'uyn', yong:'dung', you:'dâu', ye:'dê', yan:'den', yang:'dang', yao:'dao', ya:'da', yo:'dua',
      wu:'u', wa:'oa', wo:'ua', wai:'oai', wei:'uây', wan:'oan', wen:'uân', wang:'oang', weng:'uâng', a:'a', o:'ua', e:'ưa', ai:'ai', ei:'ây', ao:'ao', ou:'âu', an:'an', en:'ân', ang:'ang', eng:'âng' };
    if (special[b]) return special[b];
    let ini = '';
    for (const i of INITIALS) if (b.startsWith(i)) { ini = i; break; }
    let fin = b.slice(ini.length);
    if (!ini || !fin) return null;
    if (ini === 'y' || ini === 'w') return null;
    // i sau z c s zh ch sh r đọc như "ư"
    if (fin === 'i' && ['z','c','s','zh','ch','sh','r'].includes(ini)) return VI_INIT[ini] + 'ư';
    // u sau j q x là ü
    if (['j','q','x'].includes(ini) && fin.startsWith('u')) fin = 'ü' + fin.slice(1);
    let vf = VI_FINAL[fin];
    if (vf === undefined) return null;
    let vi = VI_INIT[ini];
    // chính tả tiếng Việt: c -> k trước i, e, ê, y
    if (vi === 'c' && /^[ieêy]/.test(vf)) vi = 'k';
    if (vi === 'c' && vf.startsWith('o')) return 'qu' + vf.slice(1);
    if (vi === 'c' && vf.startsWith('uâ')) return 'qu' + vf.slice(1);
    return vi + vf;
  }
  const MARK = { 2: '́', 3: '̉', 4: '̀' };
  function addTone(word, tone) {
    if (!MARK[tone]) return word;
    const chars = [...word];
    const isV = c => 'aăâeêioôơuưy'.includes(c);
    const idx = [];
    chars.forEach((c, i) => { if (isV(c)) idx.push(i); });
    if (!idx.length) return word;
    let pos = idx.find(i => 'âêôơư'.includes(chars[i]));
    if (pos === undefined) {
      const last = idx[idx.length - 1];
      const endsCons = last < chars.length - 1;
      if (idx.length === 1) pos = idx[0];
      else if (endsCons) pos = last;
      else {
        const pair = chars.slice(idx[0], last + 1).join('');
        if (['oa', 'oe', 'uy', 'oai'].includes(pair)) pos = pair === 'oai' ? idx[1] : last;
        else if (idx.length === 3) pos = idx[1];
        else pos = idx[0];
      }
    }
    // "ưa": dấu đặt trên ư (đã xử lý bởi ưu tiên â ê ô ơ ư)
    chars[pos] = (chars[pos] + MARK[tone]).normalize('NFC');
    return chars.join('');
  }
  function syllable(s) {
    const m = s.match(/^([^a-zA-Zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]*)(.*?)([^a-zA-Zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]*)$/);
    const pre = m[1], core = m[2], post = m[3];
    if (!core) return s;
    let er = '';
    let { base, tone } = parse(core);
    if (base.length > 2 && base.endsWith('r') && base !== 'er') { base = base.slice(0, -1); er = 'r'; }
    // chữ cái viết hoa đơn lẻ (vd. 8D, PPAP) giữ nguyên
    if (/^[A-Z0-9]+$/.test(core)) return s;
    const v = toViet(base);
    if (!v) return s;
    return pre + addTone(v, tone) + er + post;
  }
  window.pinyinToViet = function (py) {
    return py.split(/\s+/).map(syllable).join(' ');
  };
})();
