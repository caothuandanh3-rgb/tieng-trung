/* Khoá học Phát âm tiếng Trung từ số 0 đến nâng cao.
   Dành cho người Việt chưa có nền tảng: Pinyin chuẩn + Cách đọc phỏng tiếng Việt + Khẩu hình chi tiết + Biến điệu + Luyện cặp âm & Kiểm tra nghe. */
window.PRON_COURSE = {
  intro: {
    formula: [
      { part: 'Thanh mẫu (Phụ âm đầu)', count: '21 âm (+ y, w)', ex: 'b, p, m, f, zh, ch, j, q…', desc: 'Đứng đầu âm tiết. Một số âm tiết không có thanh mẫu (vd. ài, ān, èr).' },
      { part: 'Vận mẫu (Nguyên âm & vần)', count: '36 vần', ex: 'a, o, e, i, u, ü, ang, iang…', desc: 'Phần vần quyết định độ mở miệng và âm vang (mũi trước -n / mũi sau -ng).' },
      { part: 'Thanh điệu (Dấu thanh)', count: '4 thanh + thanh nhẹ', ex: 'mā · má · mǎ · mà · ma', desc: 'Quyết định nghĩa của từ. Sai thanh điệu = nói sang từ hoàn toàn khác!' }
    ],
    vietRules: [
      ['Dấu nháy đơn \' (vd. p\', th, kh, ch\', tr\', x\')', 'Âm BẬT HƠI mạnh: đẩy một luồng hơi dứt khoát từ miệng ra. Thử đặt tờ giấy mỏng trước miệng 3cm — nói đúng thì giấy phải rung mạnh!'],
      ['Không dấu (thanh 1: ā)', 'Đọc cao, ngang, đều giọng, KHÔNG hạ thấp xuống cuối âm.'],
      ['Dấu sắc (thanh 2: á)', 'Đọc đi lên rõ ràng từ giữa lên cao (như hỏi ngạc nhiên "hả?!").'],
      ['Dấu hỏi (thanh 3: ǎ)', 'Xuống sâu ở cổ họng rồi mới vồng lên. Khi nói ghép trong câu thường chỉ xuống thấp (nửa thanh 3).'],
      ['Dấu huyền (thanh 4: à)', 'CHÚ Ý: Đọc rơi mạnh, ngắn, dứt khoát từ cao xuống đáy (như quát "Không!", "Đi!"). KHÔNG đọc mềm kéo dài như dấu huyền tiếng Việt!'],
      ['Lưu ý vàng', 'Cách đọc phỏng tiếng Việt chỉ giúp bạn bắt đầu nhanh từ số 0. Hãy LUÔN bấm 🔊 (và 🐢 chậm) để tai ghi nhớ âm chuẩn bản xứ.']
    ],
    mistakes: [
      ['Đọc b, d, g như tiếng Việt', 'b/d/g tiếng Trung KHÔNG rung dây thanh. b đọc gần "p" nhẹ (không bật hơi), d gần "t" nhẹ, g gần "c/k" nhẹ.'],
      ['Nhầm thanh 4 với dấu huyền', 'Thanh 4 rơi từ rất cao (bậc 5) xuống đáy (bậc 1) rất nhanh và mạnh, không hề trầm đều như dấu huyền Việt.'],
      ['Đọc thanh 3 luôn vồng lên', 'Trong câu thật, thanh 3 trước thanh 1, 2, 4 chỉ đọc NỬA ĐẦU (xuống thấp rồi chuyển âm ngay).'],
      ['Đọc lẫn -n và -ng', 'Tiếng Trung phân biệt cực rõ: rén (người) ≠ rēng (ném), jīn (vàng) ≠ jīng (kinh).']
    ]
  },

  tones: [
    { num: 1, name: 'Thanh 1 (Âm bình)', mark: 'ā', pitch: '55', viet: 'Không dấu (cao đều)',
      desc: 'Bắt đầu ở mức cao nhất (5) và giữ phẳng hoàn toàn (5→5). Giống như khi bạn ngân nốt cao "laaa" hoặc gọi ai đó ở xa.',
      tip: 'Người Việt hay để giọng tụt xuống cuối âm. Hãy tưởng tượng kéo một đường thẳng ngang trên đỉnh đầu.',
      ex: [['妈','mā','ma','mẹ'],['八','bā','pa','số 8'],['天','tiān','thiên','trời, ngày'],['高','gāo','cao','cao']] },
    { num: 2, name: 'Thanh 2 (Dương bình)', mark: 'á', pitch: '35', viet: 'Dấu sắc (đi lên)',
      desc: 'Đi từ mức giữa (3) vút thẳng lên mức cao (5). Giống giọng hỏi ngạc nhiên "Hả?", "Gì cơ?" trong tiếng Việt.',
      tip: 'Đừng bắt đầu quá thấp kẻo nhầm với thanh 3. Kéo gọn lên trên.',
      ex: [['麻','má','má','cây gai; tê'],['茶','chá','tr\'á','trà'],['来','lái','lái','đến'],['人','rén','rấn','người']] },
    { num: 3, name: 'Thanh 3 (Thượng thanh)', mark: 'ǎ', pitch: '214', viet: 'Dấu hỏi (xuống thấp rồi lên)',
      desc: 'Bắt đầu thấp (2), tụt xuống đáy (1, hơi khàn cổ) rồi mới vồng lên (4). Giống dấu hỏi giọng Bắc nhưng sâu và chậm hơn.',
      tip: 'Khi đọc đứng một mình hoặc cuối câu thì đọc đủ 214. Khi đứng trước thanh 1, 2, 4 thì CHỈ đọc nửa đầu 21 (xuống thấp rồi thôi).',
      ex: [['马','mǎ','mả','con ngựa'],['好','hǎo','hảo','tốt'],['我','wǒ','ủa','tôi'],['水','shuǐ','suẩy','nước']] },
    { num: 4, name: 'Thanh 4 (Khứ thanh)', mark: 'à', pitch: '51', viet: 'Dấu huyền (rơi mạnh, dứt khoát)',
      desc: 'Rơi thẳng đứng từ cao nhất (5) xuống đáy (1), rất nhanh, mạnh và dứt khoát. Giống tiếng quát ngắn "Đứng!", "Không!".',
      tip: 'Sai lầm phổ biến nhất của người Việt là đọc thành dấu huyền nhẹ và dài. Hãy bắt đầu thật CAO rồi chém mạnh xuống!',
      ex: [['骂','mà','mà (rơi mạnh)','mắng'],['大','dà','tà (rơi mạnh)','to, lớn'],['去','qù','ch\'ùy (rơi mạnh)','đi'],['四','sì','xừ (rơi mạnh)','số 4']] },
    { num: 5, name: 'Thanh nhẹ (Khinh thanh)', mark: 'a', pitch: '·', viet: 'Nhẹ, ngắn, không dấu',
      desc: 'Đọc rất nhẹ, ngắn bằng nửa âm tiết thường, không mang thanh điệu riêng mà ăn theo cao độ của âm đứng trước.',
      tip: 'Thường gặp ở trợ từ (吗, 呢, 的, 了) và âm tiết thứ hai của từ láy gia đình (爸爸, 妈妈, 哥哥).',
      ex: [['妈妈','mā ma','ma ma','mẹ'],['爸爸','bà ba','pà pa','bố'],['谢谢','xiè xie','xiề xie','cảm ơn'],['好吗','hǎo ma','hảo ma','được không']] }
  ],

  toneDrills: [
    ['妈 麻 马 骂', 'mā · má · mǎ · mà', 'ma · má · mả · mà!', 'mẹ · gai · ngựa · mắng'],
    ['八 拔 把 爸', 'bā · bá · bǎ · bà', 'pa · pá · pả · pà!', 'tám · nhổ · cầm · bố'],
    ['汤 糖 躺 烫', 'tāng · táng · tǎng · tàng', 'thang · tháng · thẳng · thàng!', 'canh · đường · nằm · nóng bỏng'],
    ['诗 十 史 是', 'shī · shí · shǐ · shì', 'sư · sứ · sử · sự!', 'thơ · mười · lịch sử · là'],
    ['买 / 卖', 'mǎi / mài', 'mải / mài!', 'mua / bán'],
    ['问 / 吻', 'wèn / wěn', 'uần! / uẩn', 'hỏi / hôn'],
    ['睡觉 / 水饺', 'shuì jiào / shuǐ jiǎo', 'suầy cheo! / suẩy cheo', 'ngủ / sủi cảo'],
    ['熊猫 / 胸毛', 'xióng māo / xiōng máo', 'xúng mao / xung máo', 'gấu trúc / lông ngực']
  ],

  initials: [
    { group: 'Nhóm 1: Âm hai môi & môi răng (b, p, m, f)',
      note: 'Dùng hai môi khép mở (b, p, m) hoặc răng trên chạm môi dưới (f). Chú ý cặp b (không bật hơi) vs p (bật hơi mạnh).',
      items: [
        { s:'b', say:'玻', py:'bō', vi:'p (không bật hơi)', mouth:'Hai môi khép chặt rồi bật mở nhẹ, KHÔNG đẩy hơi mạnh, KHÔNG rung cổ như "b" Việt.', warn:'Không đọc thành "bờ" rung cổ.', ex:[['爸爸','bà ba','bố'],['杯子','bēi zi','cái cốc'],['八','bā','số 8']] },
        { s:'p', say:'坡', py:'pō', vi:"p' (bật hơi mạnh)", mouth:'Khẩu hình y hệt b, nhưng nén hơi rồi BẬT MẠNH luồng hơi ra ngoài (giấy trước miệng rung mạnh).', warn:'Phải phân biệt rõ bà (bố) với pà (sợ).', ex:[['朋友','péng you','bạn bè'],['怕','pà','sợ'],['苹果','píng guǒ','quả táo']] },
        { s:'m', say:'摸', py:'mō', vi:'m', mouth:'Hai môi khép lại, luồng hơi đi ra qua đường mũi — giống hệt chữ "m" tiếng Việt.', warn:'Âm dễ, giữ rõ thanh điệu.', ex:[['妈妈','mā ma','mẹ'],['买','mǎi','mua'],['忙','máng','bận']] },
        { s:'f', say:'佛', py:'fō', vi:'ph', mouth:'Răng cửa trên chạm nhẹ môi dưới, đẩy hơi sát qua kẽ — giống hệt "ph" tiếng Việt.', warn:'Không để luồng hơi thành "h" hay "p".', ex:[['饭','fàn','cơm'],['飞机','fēi jī','máy bay'],['非常','fēi cháng','vô cùng']] }
      ]
    },
    { group: 'Nhóm 2: Âm đầu lưỡi giữa (d, t, n, l)',
      note: 'Đầu lưỡi chạm lợi trên (ngay sau chân răng cửa trên). Cặp d (không bật hơi) vs t (bật hơi mạnh).',
      items: [
        { s:'d', say:'得', py:'dē', vi:'t (không bật hơi)', mouth:'Đầu lưỡi chặn lợi trên rồi buông nhẹ, KHÔNG bật hơi, KHÔNG rung cổ như "đ" Việt.', warn:'Đọc gần chữ "t" Việt (tờ), KHÔNG đọc là "đờ"!', ex:[['大','dà','to, lớn'],['弟弟','dì di','em trai'],['电脑','diàn nǎo','máy tính']] },
        { s:'t', say:'特', py:'tē', vi:'th (bật hơi mạnh)', mouth:'Vị trí lưỡi giống d, nhưng đẩy mạnh luồng hơi ra — gần "th" tiếng Việt nhưng bật hơi sắc và mạnh hơn.', warn:'Phân biệt dà (to) với tà (giẫm), dì (em) với tì (thay).', ex:[['他','tā','anh ấy'],['太','tài','quá'],['听','tīng','nghe']] },
        { s:'n', say:'讷', py:'nē', vi:'n', mouth:'Đầu lưỡi chạm lợi trên, hơi đi ra đường mũi — giống chữ "n" tiếng Việt.', warn:'Tránh ngọng n/l (nán = nam/khó ≠ lán = xanh lam).', ex:[['你','nǐ','bạn'],['女','nǚ','nữ'],['年','nián','năm']] },
        { s:'l', say:'勒', py:'lē', vi:'l', mouth:'Đầu lưỡi chạm lợi trên, hơi thoát ra hai bên mép lưỡi — giống chữ "l" tiếng Việt.', warn:'Phân biệt lù (đường) với nù (giận).', ex:[['老师','lǎo shī','thầy cô'],['来','lái','đến'],['冷','lěng','lạnh']] }
      ]
    },
    { group: 'Nhóm 3: Âm gốc lưỡi (g, k, h)',
      note: 'Gốc lưỡi nâng lên chạm ngạc mềm phía sau. Cặp g (không bật hơi) vs k (bật hơi mạnh).',
      items: [
        { s:'g', say:'哥', py:'gē', vi:'c / k (không bật hơi)', mouth:'Gốc lưỡi chặn ngạc mềm rồi buông nhẹ, không bật hơi — gần chữ "c/k" tiếng Việt.', warn:'KHÔNG đọc là "gờ" rung cổ như tiếng Việt!', ex:[['哥哥','gē ge','anh trai'],['高','gāo','cao'],['工作','gōng zuò','công việc']] },
        { s:'k', say:'科', py:'kē', vi:'kh (bật hơi mạnh)', mouth:'Gốc lưỡi chặn ngạc mềm rồi BẬT MẠNH hơi ra — bật hơn chữ "kh" tiếng Việt.', warn:'Phân biệt gē (anh trai) với kē (khoa/môn).', ex:[['看','kàn','xem, nhìn'],['咖啡','kā fēi','cà phê'],['快','kuài','nhanh']] },
        { s:'h', say:'喝', py:'hē', vi:'h / kh nhẹ', mouth:'Gốc lưỡi nâng gần ngạc mềm tạo khe hẹp, đẩy hơi ma sát nhẹ ở cổ họng (nằm giữa "h" và "kh" Việt).', warn:'Đừng đọc quá khè mạnh như "kh" nặng, cũng đừng quá yếu như "h" thầm.', ex:[['好','hǎo','tốt'],['喝','hē','uống'],['汉语','hàn yǔ','tiếng Hán']] }
      ]
    },
    { group: 'Nhóm 4: Âm mặt lưỡi (j, q, x)',
      note: 'CHỈ ghép với vận mẫu bắt đầu bằng i hoặc ü. Miệng hơi bè ngang (như mỉm cười), đầu lưỡi hạ xuống sau răng dưới, mặt lưỡi áp lên vòm cứng.',
      items: [
        { s:'j', say:'鸡', py:'jī', vi:'ch (mặt lưỡi, không bật hơi)', mouth:'Mặt lưỡi áp vòm cứng, môi dẹt, bật nhẹ không đẩy hơi — gần "ch" tiếng Việt nhưng nhẹ và mảnh hơn.', warn:'Không uốn lưỡi! j + u đọc là j + ü (居 jū = chùy, không phải chu).', ex:[['家','jiā','nhà'],['鸡','jī','con gà'],['叫','jiào','gọi, tên là']] },
        { s:'q', say:'七', py:'qī', vi:"ch' (mặt lưỡi, bật hơi mạnh)", mouth:'Y hệt vị trí lưỡi của j, nhưng BẬT MẠNH luồng hơi ra kèm tiếng xì mảnh.', warn:'Người Việt hay đọc thành "ch" không bật hơi, làm lẫn jī (gà) với qī (số 7)!', ex:[['七','qī','số 7'],['请','qǐng','mời, xin'],['去','qù','đi']] },
        { s:'x', say:'西', py:'xī', vi:'x (mặt lưỡi, mảnh)', mouth:'Mặt lưỡi nâng gần vòm cứng, môi dẹt, đẩy hơi xì nhẹ — gần chữ "x" tiếng Việt nhưng mềm và mảnh hơn.', warn:'Phân biệt xī (tây) với shī (sư) và sī (tơ).', ex:[['谢谢','xiè xie','cảm ơn'],['学习','xué xí','học tập'],['小','xiǎo','nhỏ']] }
      ]
    },
    { group: 'Nhóm 5: Âm đầu lưỡi trước — LƯỠI THẲNG (z, c, s)',
      note: 'Đầu lưỡi duỗi THẲNG chạm mặt sau răng cửa trên, môi dẹt tự nhiên. KHÔNG cong lưỡi! Khi đi với i thì i đọc như "ư".',
      items: [
        { s:'z', say:'资', py:'zī', vi:'ch / dz (lưỡi thẳng, không bật hơi)', mouth:'Đầu lưỡi thẳng chạm sau răng cửa trên, buông nhẹ tạo âm tắc-xát không bật hơi.', warn:'KHÔNG đọc là "dờ" tiếng Việt và KHÔNG uốn lưỡi.', ex:[['再见','zài jiàn','tạm biệt'],['自己','zì jǐ','tự mình'],['做','zuò','làm']] },
        { s:'c', say:'雌', py:'cī', vi:"x' / ts' (lưỡi thẳng, bật hơi mạnh)", mouth:'Vị trí lưỡi giống z, nhưng BẬT MẠNH luồng hơi ra tiếng "ts" sắc gọn.', warn:'Rất nhiều người Việt nhầm c với ch/s. Thử đọc "t+s" thật nhanh và bật hơi.', ex:[['菜','cài','món ăn, rau'],['错','cuò','sai'],['厕所','cè suǒ','nhà vệ sinh']] },
        { s:'s', say:'思', py:'sī', vi:'x (lưỡi thẳng)', mouth:'Đầu lưỡi thẳng gần sau răng cửa, đẩy hơi xì đều qua kẽ răng — giống chữ "x" tiếng Việt.', warn:'sì (số 4) ≠ shì (là). Lưỡi phải thật thẳng.', ex:[['三','sān','số 3'],['四','sì','số 4'],['岁','suì','tuổi']] }
      ]
    },
    { group: 'Nhóm 6: Âm đầu lưỡi sau — UỐN LƯỠI (zh, ch, sh, r)',
      note: 'CONG đầu lưỡi lên chạm/gần vòm miệng trên (ngạc cứng trước). Môi hơi chu nhẹ. Khi đi với i thì i đọc như "ư".',
      items: [
        { s:'zh', say:'知', py:'zhī', vi:'tr (uốn lưỡi, không bật hơi)', mouth:'Cong đầu lưỡi chạm vòm trên rồi bật nhẹ, KHÔNG đẩy hơi mạnh — gần "tr" nặng miền Trung/Nam.', warn:'Phân biệt zhī (biết) với zī (tư) và jī (gà).', ex:[['中国','zhōng guó','Trung Quốc'],['知道','zhī dào','biết'],['这','zhè','này']] },
        { s:'ch', say:'吃', py:'chī', vi:"tr' (uốn lưỡi, bật hơi mạnh)", mouth:'Cong đầu lưỡi giống zh, nhưng BẬT MẠNH luồng hơi ra (giấy trước miệng rung mạnh).', warn:'Phân biệt chī (ăn) với zhī (biết) và cī (từ).', ex:[['吃','chī','ăn'],['茶','chá','trà'],['车','chē','xe']] },
        { s:'sh', say:'诗', py:'shī', vi:'s (uốn lưỡi)', mouth:'Cong đầu lưỡi gần vòm trên (không chạm kín), thổi hơi xát nặng — giống chữ "s" uốn lưỡi tiếng Việt.', warn:'Phân biệt shì (là) với sì (số 4).', ex:[['是','shì','là'],['水','shuǐ','nước'],['老师','lǎo shī','thầy cô']] },
        { s:'r', say:'日', py:'rī', vi:'r (uốn lưỡi, không rung)', mouth:'Cong đầu lưỡi giống sh nhưng rung dây thanh nhẹ — gần "r" nhưng KHÔNG rung bần bật đầu lưỡi như tiếng Việt.', warn:'Đọc mềm và tròn, không đọc thành "d" (gi) dẹt.', ex:[['人','rén','người'],['热','rè','nóng'],['认识','rèn shi','quen biết']] }
      ]
    },
    { group: 'Nhóm 7: Bán nguyên âm dẫn âm (y, w)',
      note: 'Thực chất không phải thanh mẫu độc lập mà là cách viết của i, ü, u khi đứng đầu âm tiết không có phụ âm đầu.',
      items: [
        { s:'y', say:'衣', py:'yī', vi:'i / d nhẹ (hoặc uy khi ghép u)', mouth:'yi = i, yu = ü, ya/ye/yao/you/yan/yang/yong = dẫn âm mềm cho vần i-.', warn:'yu đọc là "uy" (tròn môi), KHÔNG đọc là "du"!', ex:[['一','yī','số 1'],['鱼','yú','con cá'],['月','yuè','tháng, trăng']] },
        { s:'w', say:'乌', py:'wū', vi:'u / oa', mouth:'wu = u, wa/wo/wai/wei/wan/wen/wang = tròn môi trước khi mở sang nguyên âm sau.', warn:'wǒ đọc gần "ủa" (thanh 3), không đọc "guô".', ex:[['我','wǒ','tôi'],['五','wǔ','số 5'],['外','wài','bên ngoài']] }
      ]
    }
  ],

  finals: [
    { group: 'Nhóm 1: 6 Vận mẫu đơn (a, o, e, i, u, ü)',
      note: 'Nền tảng của toàn bộ 36 vận mẫu. Hãy luyện chuẩn 6 âm này trước khi ghép vần.',
      items: [
        { s:'a', say:'啊', py:'ā', vi:'a', mouth:'Mở miệng rộng tự nhiên, lưỡi hạ thấp — giống "a" tiếng Việt.', ex:[['爸','bà','bố'],['马','mǎ','ngựa']] },
        { s:'o', say:'喔', py:'ō', vi:'ua / ô (tròn môi)', mouth:'Tròn môi như "ô" rồi lướt nhẹ sang "o" (sau b, p, m, f nghe rất gần "ua": bō ≈ pua, wǒ ≈ ủa).', ex:[['我','wǒ','tôi'],['多','duō','nhiều']] },
        { s:'e', say:'鹅', py:'ē', vi:'ưa / ơ (miệng dẹt)', mouth:'Môi KHÔNG tròn, kéo hơi ngang, lưỡi lùi sau — nghe gần giữa "ưa" và "ơ".', ex:[['喝','hē','uống'],['热','rè','nóng']] },
        { s:'i', say:'衣', py:'yī', vi:'i (riêng sau z/c/s/zh/ch/sh/r đọc là ư)', mouth:'Miệng dẹt như "i" Việt. ĐẶC BIỆT: sau z, c, s, zh, ch, sh, r thì giữ nguyên vị trí lưỡi, phát âm gần "ư" (chī = tr\'ư, sì = xừ).', ex:[['你','nǐ','bạn'],['吃','chī','ăn (đọc tr\'ư)']] },
        { s:'u', say:'乌', py:'wū', vi:'u', mouth:'Môi chu tròn nhỏ, đẩy về phía trước — giống "u" tiếng Việt nhưng tròn hơn.', ex:[['不','bù','không'],['书','shū','sách']] },
        { s:'ü', say:'迂', py:'yū', vi:'uy (miệng tròn u, phát âm i)', mouth:'Bí quyết: Đọc chữ "i" kéo dài, giữ nguyên lưỡi rồi CHU TRÒN MÔI lại thành hình chữ "u"!', ex:[['女','nǚ','nữ'],['去','qù','đi (q+ü)']] }
      ]
    },
    { group: 'Nhóm 2: Vận mẫu kép (ai, ei, ao, ou)',
      note: 'Lướt mượt từ nguyên âm đầu sang nguyên âm sau, âm đầu rõ và dài hơn âm sau.',
      items: [
        { s:'ai', say:'哀', py:'āi', vi:'ai', mouth:'Lướt từ a sang i — giống "ai" tiếng Việt.', ex:[['爱','ài','yêu'],['买','mǎi','mua']] },
        { s:'ei', say:'诶', py:'ēi', vi:'ây', mouth:'Lướt từ ê sang i — gần "ây" tiếng Việt.', ex:[['杯','bēi','cốc'],['谁','shéi','ai']] },
        { s:'ao', say:'熬', py:'āo', vi:'ao', mouth:'Lướt từ a sang u/o tròn môi — giống "ao" Việt nhưng cuối âm tròn hơn.', ex:[['好','hǎo','tốt'],['猫','māo','con mèo']] },
        { s:'ou', say:'欧', py:'ōu', vi:'âu', mouth:'Lướt từ ô sang u — gần "âu" tiếng Việt.', ex:[['都','dōu','đều'],['手','shǒu','bàn tay']] }
      ]
    },
    { group: 'Nhóm 3: Vận mẫu mũi trước (-n)',
      note: 'Kết thúc bằng đầu lưỡi chạm lợi trên (giống -n tiếng Việt), luồng hơi thoát gọn qua mũi, miệng khép hẹp.',
      items: [
        { s:'an', say:'安', py:'ān', vi:'an', mouth:'a + n, lưỡi chạm lợi trên.', ex:[['看','kàn','xem'],['三','sān','số 3']] },
        { s:'en', say:'恩', py:'ēn', vi:'ân', mouth:'ơ ngắn + n, gần "ân" Việt.', ex:[['人','rén','người'],['门','mén','cửa']] },
        { s:'in', say:'因', py:'yīn', vi:'in', mouth:'i + n, giống "in" tiếng Việt.', ex:[['新','xīn','mới'],['今','jīn','nay']] },
        { s:'un (uen)', say:'温', py:'wēn', vi:'uân', mouth:'Viết tắt của uen khi có thanh mẫu (lún, chūn). Đọc lướt u-ân.', ex:[['春','chūn','mùa xuân'],['问','wèn','hỏi']] },
        { s:'ün', say:'晕', py:'yūn', vi:'uyn', mouth:'ü tròn môi + n. Sau j, q, x, y bỏ hai chấm (jun, qun, xun, yun).', ex:[['云','yún','mây'],['裙子','qún zi','váy']] }
      ]
    },
    { group: 'Nhóm 4: Vận mẫu mũi sau (-ng)',
      note: 'Gốc lưỡi nâng lùi về phía sau, miệng mở hơn -n, âm vang sâu trong khoang mũi (gần -ng/-nh Việt nhưng vang tròn hơn).',
      items: [
        { s:'ang', say:'昂', py:'āng', vi:'ang', mouth:'a mở rộng + ng vang sâu.', ex:[['忙','máng','bận'],['房','fáng','phòng, nhà']] },
        { s:'eng', say:'亨', py:'hēng', vi:'âng (vang sâu)', mouth:'ơ + ng, lưỡi lùi sau — phân biệt rõ với en (rén người ≠ rēng ném).', ex:[['冷','lěng','lạnh'],['朋友','péng you','bạn bè']] },
        { s:'ing', say:'英', py:'yīng', vi:'inh', mouth:'i + ng — nghe gần "inh" tiếng Việt nhưng đuôi vang mũi rõ.', ex:[['听','tīng','nghe'],['请','qǐng','mời']] },
        { s:'ong', say:'翁', py:'wēng', vi:'ung', mouth:'Tròn môi u/ô + ng — nghe gần "ung" tiếng Việt.', ex:[['中','zhōng','trung'],['懂','dǒng','hiểu']] }
      ]
    },
    { group: 'Nhóm 5: Vận mẫu ghép với i-, u-, ü- & vần er',
      note: 'Âm đệm i/u/ü đọc lướt rất nhanh sang vần chính phía sau.',
      items: [
        { s:'ia / ie / iao / iu', say:'呀 耶 腰 优', py:'yā · yē · yāo · yōu', vi:'ia · iê · eo · iêu', mouth:'Chú ý: iu là viết tắt của iou (liù = liêu, jiǔ = chiểu).', ex:[['家','jiā','nhà'],['谢谢','xiè xie','cảm ơn'],['小','xiǎo','nhỏ'],['六','liù','số 6']] },
        { s:'ian / iang / iong', say:'烟 央 拥', py:'yān · yāng · yōng', vi:'iên · iêng · ung', mouth:'ĐẶC BIỆT: ian đọc gần "iên/ien" (tiān = thiên), KHÔNG đọc là "ian"!', ex:[['天','tiān','ngày, trời'],['想','xiǎng','muốn, nhớ'],['用','yòng','dùng']] },
        { s:'ua / uo / uai / ui', say:'蛙 窝 歪 威', py:'wā · wō · wāi · wēi', vi:'oa · ua · oai · uây', mouth:'Chú ý: ui là viết tắt của uei (duì = tuầy, shuǐ = suẩy).', ex:[['花','huā','hoa'],['说','shuō','nói'],['快','kuài','nhanh'],['水','shuǐ','nước']] },
        { s:'uan / uang', say:'弯 汪', py:'wān · wāng', vi:'oan · oang', mouth:'u tròn môi lướt nhanh sang an/ang.', ex:[['换','huàn','đổi'],['黄','huáng','màu vàng']] },
        { s:'üe / üan', say:'约 冤', py:'yuē · yuān', vi:'uê · oen (tròn môi)', mouth:'Sau j, q, x, y viết là ue, uan (xué = xuê, yuǎn = oẻn).', ex:[['学','xué','học'],['月','yuè','tháng'],['远','yuǎn','xa']] },
        { s:'er', say:'儿', py:'ér', vi:'ơ (cuốn lưỡi)', mouth:'Đọc "ơ" đồng thời CUỐN ĐẦU LƯỠI lên phía vòm trên. Đứng độc lập (èr = số 2, ér = con) hoặc gắn cuối từ để nhi hoá (nǎr).', ex:[['二','èr','số 2'],['儿子','ér zi','con trai'],['哪儿','nǎr','ở đâu']] }
      ]
    }
  ],

  rules: [
    { title: '1. Quy tắc đặt dấu thanh điệu (rất dễ nhớ)',
      body: 'Dấu thanh LUÔN đặt trên nguyên âm chính theo thứ tự ưu tiên: a → o → e → i / u / ü (câu thần chú: "Có a không bỏ qua; không a tìm o, e").',
      bullets: [
        'Ngoại lệ duy nhất: khi i và u đi cùng nhau (iu, ui), dấu thanh đặt trên chữ ĐỨNG SAU: liù (lục), duì (đúng).',
        'Khi chữ i mang dấu thanh thì bỏ dấu chấm trên đầu: nǐ, yī, qī (không viết nǐ có chấm).',
        'Ví dụ: hǎo (trên a), duō (trên o), xiè (trên e), lǜ (trên ü).'
      ]
    },
    { title: '2. Quy tắc "bỏ 2 chấm" của ü sau j, q, x, y',
      body: 'Thanh mẫu j, q, x và bán nguyên âm y KHÔNG BAO GIỜ ghép với u thường, nên khi ghép với ü người ta bỏ luôn hai chấm cho gọn — nhưng vẫn PHẢI ĐỌC LÀ ü!',
      bullets: [
        'ju = jü (chuy), qu = qü (ch\'uy), xu = xü (xuy), yu = yü (uy).',
        'Cẩn thận: Sau n và l thì CÓ cả u lẫn ü, nên PHẢI giữ nguyên 2 chấm: lù (đường) ≠ lǜ (màu xanh lá), nǔ (nỗ lực) ≠ nǚ (phụ nữ).'
      ]
    },
    { title: '3. Ba vần viết tắt khi có thanh mẫu',
      body: 'Để Pinyin gọn hơn, 3 vần iou, uei, uen bị lược nguyên âm giữa khi đứng sau thanh mẫu, nhưng khi đọc vẫn giữ nguyên âm sắc đầy đủ:',
      bullets: [
        'iou → iu: liù (đọc liêu, không đọc liu), jiǔ (chiểu), xiū (xiêu).',
        'uei → ui: duì (đọc tuầy, không đọc tui), shuǐ (suẩy), huì (huầy).',
        'uen → un: chūn (đọc tr\'uân), lún (luân), kùn (khuần).'
      ]
    },
    { title: '4. Dấu cách âm (\')',
      body: 'Khi âm tiết thứ hai bắt đầu bằng a, o, e và viết liền sau âm tiết trước, dùng dấu nháy đơn \' để tránh đọc gộp sai ranh giới âm tiết:',
      bullets: [
        'xī\'ān (西安 — Tây An) ≠ xiān (先 — trước).',
        'pí\'ǎo (皮袄 — áo da) ≠ piǎo (tẩy trắng).',
        'nǚ\'ér (女儿 — con gái) · tiān\'ānmén (天安门 — Thiên An Môn).'
      ]
    },
    { title: '5. 16 âm tiết đọc nguyên khối (không đánh vần rời)',
      body: 'Gặp 16 âm tiết này hãy đọc thẳng cả cụm như 1 đơn vị:',
      bullets: [
        'Nhóm i đọc thành "ư": zhi, chi, shi, ri, zi, ci, si.',
        'Nhóm y/w dẫn âm: yi, wu, yu, ye, yue, yuan, yin, yun, ying.'
      ]
    }
  ],

  sandhi: [
    { title: '1. Nửa thanh 3 (Quy tắc quan trọng nhất khi nói thật!)',
      desc: 'Khi thanh 3 đứng TRƯỚC thanh 1, thanh 2, thanh 4 hoặc thanh nhẹ, bạn CHỈ đọc nửa đầu (xuống thấp bậc 2→1) rồi chuyển ngay sang âm sau, KHÔNG vồng giọng lên.',
      ex: [['很忙','hěn máng','hẩn(nửa) máng','rất bận'],['老师','lǎo shī','lảo(nửa) sư','thầy cô'],['好吃','hǎo chī','hảo(nửa) tr\'ư','ngon'],['美国','Měi guó','Mẩy(nửa) của','nước Mỹ']] },
    { title: '2. Biến điệu 2 thanh 3 đi liền (3 + 3 → 2 + 3)',
      desc: 'Hai âm tiết thanh 3 đứng cạnh nhau thì âm thứ nhất đọc thành THANH 2 (vẫn viết dấu thanh 3 trên sách).',
      ex: [['你好','nǐ hǎo → ní hǎo','ní hảo','xin chào'],['可以','kě yǐ → ké yǐ','khớ ỉ','có thể'],['很好','hěn hǎo → hén hǎo','hấn hảo','rất tốt'],['水果','shuǐ guǒ → shuí guǒ','suấy của','hoa quả']] },
    { title: '3. Biến điệu 3 thanh 3 liên tiếp (tách theo cụm nghĩa)',
      desc: 'Khi có 3 thanh 3 liền nhau, tách theo cụm từ 2+1 (đọc 2-2-3) hoặc 1+2 (đọc nửa3-2-3):',
      ex: [['我很好','wǒ + hěnhǎo → wǒ hén hǎo','ủa hấn hảo','tôi rất khoẻ (1+2)'],['展览馆','zhǎnlǎn + guǎn → zhánlán guǎn','trán lán quản','nhà triển lãm (2+1)'],['我也想买','wǒyě + xiǎngmǎi → wó yě xiáng mǎi','úa dể xẻng mải','tôi cũng muốn mua (2+2)']] },
    { title: '4. Biến điệu của 不 (bù — không)',
      desc: 'Bản chất là thanh 4 (bù). Giữ nguyên thanh 4 trước thanh 1, 2, 3; nhưng đổi thành THANH 2 (bú) khi đứng trước một thanh 4 khác! Đọc thanh nhẹ khi kẹp giữa động/tính từ.',
      ex: [['不是','bù shì → bú shì','pú sự','không phải (trước thanh 4)'],['不去','bù qù → bú qù','pú ch\'ùy','không đi (trước thanh 4)'],['不忙','bù máng','pù máng','không bận (giữ thanh 4)'],['好不好','hǎo bu hǎo','hảo pu hảo','được không (thanh nhẹ)']] },
    { title: '5. Biến điệu của 一 (yī — một)',
      desc: 'Giữ thanh 1 (yī) khi đếm số, đọc số điện thoại, số thứ tự (第一). Đổi thành THANH 2 (yí) trước thanh 4; đổi thành THANH 4 (yì) trước thanh 1, 2, 3.',
      ex: [['一、二、三','yī, èr, sān','i, ơ, xan','1, 2, 3 (đếm số: thanh 1)'],['一个','yī gè → yí ge','í cưa','một cái (trước thanh 4 → thanh 2)'],['一样','yī yàng → yí yàng','í dàng','giống nhau (trước thanh 4 → thanh 2)'],['一天','yī tiān → yì tiān','ì thiên','một ngày (trước thanh 1 → thanh 4)'],['一起','yī qǐ → yì qǐ','ì ch\'ỉ','cùng nhau (trước thanh 3 → thanh 4)']] },
    { title: '6. Nhi hoá 儿 (er) — Giọng Bắc Kinh tự nhiên',
      desc: 'Chữ 儿 gắn sau âm tiết KHÔNG đọc thành 1 âm tiết riêng, mà cuốn lưỡi hoà ngay vào cuối vần trước đó.',
      ex: [['哪儿','nǎr','nảr','ở đâu'],['这儿','zhèr','trơr','ở đây'],['一点儿','yì diǎnr','ì tiểnr','một chút'],['一会儿','yí huìr','í huầyr','một lát']] }
  ],

  pairs: [
    { title: 'Cặp 1: Không bật hơi vs Bật hơi (b/p · d/t · g/k)',
      note: 'Đặt tờ giấy mỏng trước miệng: đọc âm bên phải giấy phải rung rõ.',
      items: [['爸 / 怕','bà / pà','pà / p\'à','bố / sợ'],['大 / 他','dà / tā','tà / tha','to / anh ấy'],['哥 / 科','gē / kē','cưa / khưa','anh trai / môn học'],['八 / 趴','bā / pā','pa / p\'a','tám / nằm sấp']] },
    { title: 'Cặp 2: z / c / s (lưỡi thẳng) vs zh / ch / sh (uốn lưỡi)',
      note: 'Nhóm z/c/s đầu lưỡi thẳng chạm sau răng; nhóm zh/ch/sh cong đầu lưỡi lên vòm trên.',
      items: [['四 / 是','sì / shì','xừ / sự','số 4 / là'],['自己 / 知道','zì jǐ / zhī dào','chừ chỉ / trư tao','tự mình / biết'],['错 / 吃','cuò / chī','x\'uà / tr\'ư','sai / ăn'],['三 / 山','sān / shān','xan / san','số 3 / núi']] },
    { title: 'Cặp 3: j / q / x (mặt lưỡi) vs zh / ch / sh & z / c / s',
      note: 'j/q/x môi dẹt như mỉm cười, chỉ đi với i và ü.',
      items: [['鸡 / 七 / 西','jī / qī / xī','chi / ch\'i / xi','gà / số 7 / phía tây'],['去 / 出','qù / chū','ch\'ùy / tr\'u','đi / ra ngoài'],['学习 / 休息','xué xí / xiū xi','xuế xí / xiêu xi','học tập / nghỉ ngơi']] },
    { title: 'Cặp 4: Âm mũi trước (-n) vs Âm mũi sau (-ng)',
      note: '-n đầu lưỡi chạm lợi trên; -ng gốc lưỡi lùi sau, vang mũi sâu.',
      items: [['人 / 扔','rén / rēng','rấn / râng','người / ném'],['金 / 京','jīn / jīng','chin / chinh','vàng / kinh đô'],['分 / 风','fēn / fēng','phân / phâng','phút / gió'],['饭 / 放','fàn / fàng','phàn / phàng','cơm / đặt để']] },
    { title: 'Cặp 5: Nguyên âm u vs ü',
      note: 'u là "u" thường; ü là miệng tròn "u" nhưng phát âm "i".',
      items: [['路 / 绿','lù / lǜ','lù / lùy','đường / màu xanh lá'],['努 / 女','nǔ / nǚ','nủ / nủy','nỗ lực / phụ nữ'],['书 / 虚','shū / xū','su / xuy','sách / trống rỗng'],['五 / 鱼','wǔ / yú','ủ / úy','số 5 / con cá']] }
  ],

  quizPool: [
    { cat:'Thanh điệu', opts:[['妈','mā','mẹ'],['麻','má','cây gai'],['马','mǎ','con ngựa'],['骂','mà','mắng']] },
    { cat:'Thanh điệu', opts:[['八','bā','số 8'],['拔','bá','nhổ'],['把','bǎ','cầm'],['爸','bà','bố']] },
    { cat:'Thanh điệu', opts:[['买','mǎi','mua'],['卖','mài','bán']] },
    { cat:'Thanh điệu', opts:[['问','wèn','hỏi'],['吻','wěn','hôn']] },
    { cat:'Bật hơi', opts:[['爸','bà','bố (không bật hơi)'],['怕','pà','sợ (bật hơi p\')']] },
    { cat:'Bật hơi', opts:[['大','dà','to (d không bật hơi)'],['他','tā','anh ấy (t bật hơi)']] },
    { cat:'Bật hơi', opts:[['哥','gē','anh trai (g không bật hơi)'],['科','kē','môn học (k bật hơi)']] },
    { cat:'Bật hơi', opts:[['坐','zuò','ngồi (z không bật hơi)'],['错','cuò','sai (c bật hơi)']] },
    { cat:'Lưỡi thẳng vs Uốn lưỡi', opts:[['四','sì','số 4 (s lưỡi thẳng)'],['是','shì','là (sh uốn lưỡi)']] },
    { cat:'Lưỡi thẳng vs Uốn lưỡi', opts:[['三','sān','số 3 (s lưỡi thẳng)'],['山','shān','núi (sh uốn lưỡi)']] },
    { cat:'Lưỡi thẳng vs Uốn lưỡi', opts:[['自己','zì jǐ','tự mình (z lưỡi thẳng)'],['知道','zhī dào','biết (zh uốn lưỡi)']] },
    { cat:'j / q / x', opts:[['鸡','jī','gà (j không bật hơi)'],['七','qī','số 7 (q bật hơi)'],['西','xī','tây (x sát nhẹ)']] },
    { cat:'-n vs -ng', opts:[['人','rén','người (-n mũi trước)'],['扔','rēng','ném (-ng mũi sau)']] },
    { cat:'-n vs -ng', opts:[['分','fēn','phút (-n)'],['风','fēng','gió (-ng)']] },
    { cat:'u vs ü', opts:[['路','lù','con đường (u)'],['绿','lǜ','màu xanh lá (ü)']] },
    { cat:'u vs ü', opts:[['五','wǔ','số 5 (u)'],['鱼','yú','con cá (ü)']] }
  ]
};
