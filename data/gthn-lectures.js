/* Việt hoá tiêu đề toàn bộ 6 quyển (76 bài) & Bài giảng chi tiết Quyển 1–2 (30 bài).
   Tự động hợp nhất vào window.GTHN khi nạp trang. Hội thoại thực hành được biên soạn mới 100% bám sát chủ đề từng bài. */
(function () {
'use strict';
if (!window.GTHN) return;

const TITLES = {
  // Quyển 1 (Bài 1–15)
  '1': ['Nǐ hǎo', 'Xin chào'],
  '2': ['Hànyǔ bú tài nán', 'Tiếng Hán không khó lắm'],
  '3': ['Míngtiān jiàn', 'Ngày mai gặp lại'],
  '4': ['Nǐ qù nǎr', 'Bạn đi đâu đấy?'],
  '5': ['Zhè shì Wáng lǎoshī', 'Đây là thầy giáo Vương'],
  '6': ['Wǒ xuéxí Hànyǔ', 'Tôi học tiếng Hán'],
  '7': ['Nǐ chī shénme', 'Bạn ăn gì?'],
  '8': ['Píngguǒ yì jīn duōshao qián', 'Táo bao nhiêu tiền một cân?'],
  '9': ['Wǒ huàn Rénmínbì', 'Tôi đổi Nhân dân tệ'],
  '10': ['Tā zhù nǎr', 'Anh ấy sống ở đâu?'],
  '11': ['Wǒmen dōu shì liúxuéshēng', 'Chúng tôi đều là lưu học sinh'],
  '12': ['Nǐ zài nǎr xuéxí', 'Bạn học ở đâu?'],
  '13': ['Zhè shì bu shì zhōngyào', 'Đây có phải là thuốc bắc không?'],
  '14': ['Nǐ de chē shì xīn de háishi jiù de', 'Xe của bạn là xe mới hay xe cũ?'],
  '15': ['Nǐmen gōngsī yǒu duōshao zhíyuán', 'Công ty các bạn có bao nhiêu nhân viên?'],

  // Quyển 2 (Bài 16–30)
  '16': ['Nǐ cháng qù túshūguǎn ma', 'Bạn có thường đến thư viện không?'],
  '17': ['Tā zài zuò shénme ne', 'Anh ấy đang làm gì thế?'],
  '18': ['Wǒ qù yóujú jì bāoguǒ', 'Tôi đi bưu điện gửi bưu kiện'],
  '19': ['Kěyǐ shìshi ma', 'Có thể thử một chút không?'],
  '20': ['Zhù nǐ shēngrì kuàilè', 'Chúc bạn sinh nhật vui vẻ'],
  '21': ['Wǒmen míngtiān qī diǎn yí kè chūfā', 'Ngày mai 7 giờ 15 phút chúng ta xuất phát'],
  '22': ['Wǒ dǎsuàn qǐng lǎoshī jiāo wǒ Jīngjù', 'Tôi định mời thầy dạy tôi Kinh kịch'],
  '23': ['Xuéxiào lǐbian yǒu yóujú ma', 'Bên trong trường có bưu điện không?'],
  '24': ['Wǒ xiǎng xué Tàijíquán', 'Tôi muốn học Thái cực quyền'],
  '25': ['Tā xué de hěn hǎo', 'Cô ấy học rất giỏi'],
  '26': ['Tián Fāng qù nǎr le', 'Điền Phương đi đâu rồi?'],
  '27': ['Mǎlì kū le', 'Mary khóc rồi'],
  '28': ['Wǒ chī le zǎofàn jiù lái le', 'Tôi ăn sáng xong là đến ngay'],
  '29': ['Wǒ dōu zuò duì le', 'Tôi đều làm đúng hết rồi'],
  '30': ['Wǒ lái le liǎng ge duō yuè le', 'Tôi đến được hơn hai tháng rồi'],

  // Quyển 3 (Bài 1–10)
  'q3-1': ['Wǒ bǐ nǐ gèng xǐhuan yīnyuè', 'Tôi thích âm nhạc hơn bạn'],
  'q3-2': ['Wǒmen nàr de dōngtiān gēn Běijīng yíyàng lěng', 'Mùa đông chỗ chúng tôi lạnh giống như Bắc Kinh'],
  'q3-3': ['Dōngtiān kuài yào dào le', 'Mùa đông sắp đến rồi'],
  'q3-4': ['Kuài shànglai ba, yào kāichē le', 'Mau lên xe đi, sắp chạy rồi'],
  'q3-5': ['Wǒ tīng guo gāngqín xiézòuqǔ "Huánghé"', 'Tôi từng nghe bản hòa tấu piano "Hoàng Hà"'],
  'q3-6': ['Wǒ shì gēn lǚyóutuán yìqǐ lái de', 'Tôi đi cùng đoàn du lịch đến đây'],
  'q3-7': ['Wǒ de hùzhào nǐ zhǎodào le méiyǒu', 'Hộ chiếu của tôi bạn đã tìm thấy chưa?'],
  'q3-8': ['Wǒ de yǎnjìng shuāi huài le', 'Kính mắt của tôi bị rơi vỡ rồi'],
  'q3-9': ['Yàoshi wàng bá xiàlai le', 'Quên rút chìa khoá ra rồi'],
  'q3-10': ['Huìyìtīng de mén kāi zhe ne', 'Cửa phòng hội nghị đang mở đấy'],

  // Quyển 4 (Bài 11–20)
  'q4-11': ['Qiánbian kāi guòlai yí liàng kōngchē', 'Phía trước có một chiếc xe trống chạy tới'],
  'q4-12': ['Wèishénme bǎ "Fú" zì dào tiē zài mén shang', 'Tại sao lại dán ngược chữ "Phúc" trên cửa?'],
  'q4-13': ['Qǐng bǎ hùzhào hé jīpiào gěi wǒ', 'Vui lòng đưa hộ chiếu và vé máy bay cho tôi'],
  'q4-14': ['Wǒ de tuǐ bèi zìxíngchē zhuàng shāng le', 'Chân tôi bị xe đạp đâm bị thương rồi'],
  'q4-15': ['Jīngjù wǒ kàn de dǒng, dànshì tīng bu dǒng', 'Kinh kịch tôi xem thì hiểu nhưng nghe không hiểu'],
  'q4-16': ['Shān zhème gāo, nǐ pá de shàngqu ma', 'Núi cao thế này, bạn có leo lên nổi không?'],
  'q4-17': ['Wǒ xiǎng qǐlai le', 'Tôi nhớ ra rồi'],
  'q4-18': ['Hánjià nǐ dǎsuàn qù nǎr lǚxíng', 'Kỳ nghỉ đông bạn định đi đâu du lịch?'],
  'q4-19': ['Yǒu kùnnan zhǎo jǐngchá', 'Có khó khăn hãy tìm cảnh sát'],
  'q4-20': ['Jílì de shùzì', 'Những con số may mắn'],

  // Quyển 5 (Bài 1–13)
  'q5-1': ['Líjiā de shíhou', 'Lúc rời xa gia đình'],
  'q5-2': ['Yì fēng xìn', 'Một bức thư'],
  'q5-3': ['Běijīng de sìjì', 'Bốn mùa ở Bắc Kinh'],
  'q5-4': ['Lǐxiǎng', 'Lý tưởng'],
  'q5-5': ['Huítóu zài shuō', 'Để sau rồi nói'],
  'q5-6': ['Chī pútao', 'Ăn nho'],
  'q5-7': ['Chéngyǔ gùshi', 'Câu chuyện thành ngữ'],
  'q5-8': ['Liàn\'ài gùshi', 'Câu chuyện tình yêu'],
  'q5-9': ['Xìngfú de gǎnjué', 'Cảm giác hạnh phúc'],
  'q5-10': ['Tígāo zìjǐ', 'Nâng cao bản thân'],
  'q5-11': ['Wǒ kànjiàn le fēidié', 'Tôi đã nhìn thấy đĩa bay'],
  'q5-12': ['Hǎorén nán dāng', 'Làm người tốt thật khó'],
  'q5-13': ['Bǎixìng huàtí', 'Chuyện thường ngày của người dân'],

  // Quyển 6 (Bài 14–26)
  'q6-14': ['Shéi dāngjiā', 'Ai làm chủ gia đình?'],
  'q6-15': ['Shòushāng yǐhòu', 'Sau khi bị thương'],
  'q6-16': ['Huàshuō "màn diǎnr"', 'Bàn về câu nói "đi chậm thôi"'],
  'q6-17': ['Zài shì yí cì', 'Thử lại một lần nữa'],
  'q6-18': ['Yì hé dàngāo', 'Một hộp bánh kem'],
  'q6-19': ['Wúshēng de lèi', 'Giọt nước mắt không lời'],
  'q6-20': ['Shénme zuì zhòngyào', 'Điều gì là quan trọng nhất?'],
  'q6-21': ['Lǐfà', 'Cắt tóc'],
  'q6-22': ['Mǔqīn de xīn', 'Tấm lòng người mẹ'],
  'q6-23': ['Wǎngluò xuéxiào', 'Trường học trực tuyến'],
  'q6-24': ['Qíngshāng', 'Chỉ số cảm xúc (EQ)'],
  'q6-25': ['Nǐ xǐhuan shénme yánsè', 'Bạn thích màu sắc nào?'],
  'q6-26': ['Liáng Shānbó yǔ Zhù Yīngtái', 'Lương Sơn Bá và Chúc Anh Đài']
};

const LECTURES = {
  /* ==================== QUYỂN 1 (BÀI 1–15) ==================== */
  '1': {
    goal: 'Chào hỏi cơ bản bằng tiếng Trung, làm quen cấu tạo âm tiết, 4 thanh điệu và quy tắc biến điệu hai thanh 3 liền nhau (nǐ hǎo → ní hǎo).',
    dialog: [
      ['Lan', '你好！', 'Nǐ hǎo!', 'Xin chào!'],
      ['Minh', '你好！', 'Nǐ hǎo!', 'Xin chào bạn!'],
      ['Lan', '你好吗？', 'Nǐ hǎo ma?', 'Bạn có khoẻ không?'],
      ['Minh', '很好！', 'Hěn hǎo!', 'Rất khoẻ!']
    ],
    gMeta: [
      ['Thanh mẫu + Vận mẫu + Thanh điệu', 'Bắt đầu từ số 0 hãy kết hợp học song song mục "Phát âm" trên thanh menu để nắm chắc khẩu hình 21 thanh mẫu.'],
      ['1 (ā 55) · 2 (á 35) · 3 (ǎ 214) · 4 (à 51)', 'Thanh 4 rơi rất mạnh và ngắn, KHÔNG đọc nhẹ kéo dài như dấu huyền tiếng Việt!'],
      ['Thanh 3 + Thanh 3 → Thanh 2 + Thanh 3', 'Khi viết vẫn giữ nguyên dấu thanh 3 (nǐ hǎo), chỉ khi ĐỌC mới biến âm đầu thành thanh 2 (ní hǎo).'],
      ['a > o > e > i/u/ü', 'Riêng vần iu đặt dấu trên u, ui đặt dấu trên i.']
    ],
    quiz: [
      ['Khi nói "你好 (nǐ hǎo)", bạn đọc thanh điệu thực tế như thế nào?', ['nǐ hǎo (hai dấu hỏi)', 'ní hǎo (thanh 2 + thanh 3)', 'nī hǎo (thanh 1 + thanh 3)'], 1],
      ['Trong tiếng Trung, thanh 4 (à) đọc gần nhất với kiểu nào?', ['Dấu huyền kéo dài nhẹ nhàng', 'Rơi mạnh, nhanh, dứt khoát từ cao xuống đáy', 'Đi lên như dấu sắc'], 1]
    ]
  },
  '2': {
    goal: 'Biết hỏi thăm công việc, hỏi có bận hay khó không bằng trợ từ "吗", dùng "很" và "不太" trước tính từ, luyện thanh nhẹ và nửa thanh 3.',
    dialog: [
      ['Lan', '你好！你忙吗？', 'Nǐ hǎo! Nǐ máng ma?', 'Chào bạn! Bạn có bận không?'],
      ['Minh', '很忙。汉语难吗？', 'Hěn máng. Hànyǔ nán ma?', 'Rất bận. Tiếng Hán có khó không?'],
      ['Lan', '汉语不太难。', 'Hànyǔ bú tài nán.', 'Tiếng Hán không khó lắm.'],
      ['Minh', '爸爸妈妈好吗？', 'Bàba māma hǎo ma?', 'Bố mẹ có khoẻ không?'],
      ['Lan', '他们都很好。', 'Tāmen dōu hěn hǎo.', 'Họ đều rất khoẻ.']
    ],
    gMeta: [
      ['Câu trần thuật + 吗？', 'Không cần đảo ngữ như tiếng Anh; chỉ cần thêm 吗 vào cuối câu.'],
      ['不太 + Tính từ', 'Lưu ý biến điệu: 不 (bù) đứng trước 太 (tài - thanh 4) phải đọc thành bú tài!'],
      ['Âm tiết không dấu (ma, ba, de...)', 'Đọc thật ngắn và nhẹ, không nhấn mạnh.'],
      ['Thanh 3 + Thanh 1/2/4 → Nửa thanh 3', 'Đọc 很忙 (hěn máng): 很 chỉ hạ giọng xuống thấp rồi bật ngay sang máng, không vồng lên.']
    ],
    quiz: [
      ['"Tiếng Hán không khó lắm" nói thế nào cho tự nhiên?', ['汉语不是难。', '汉语不太难。', '汉语不很吗？'], 1],
      ['Cụm "不太" (không lắm) đọc biến điệu chuẩn là gì?', ['bù tài', 'bú tài', 'bǔ tài'], 1]
    ]
  },
  '3': {
    goal: 'Biết nói kế hoạch đi đâu, làm gì (đi ngân hàng rút tiền, học tiếng Hán), hẹn gặp lại "明天见" và phát âm chuẩn nhóm mặt lưỡi j, q, x.',
    dialog: [
      ['Lan', '你学汉语吗？', 'Nǐ xué Hànyǔ ma?', 'Bạn học tiếng Hán à?'],
      ['Minh', '对，我学汉语。', 'Duì, wǒ xué Hànyǔ.', 'Đúng, tôi học tiếng Hán.'],
      ['Lan', '你去银行吗？', 'Nǐ qù yínháng ma?', 'Bạn đi ngân hàng không?'],
      ['Minh', '不去，我明天去银行取钱。', 'Bú qù, wǒ míngtiān qù yínháng qǔ qián.', 'Không đi, ngày mai tôi mới đi ngân hàng rút tiền.'],
      ['Lan', '好，明天见！', 'Hǎo, míngtiān jiàn!', 'Được, ngày mai gặp nhé!']
    ],
    gMeta: [
      ['j (ch) · q (ch\' bật hơi) · x (x mảnh)', 'Môi dẹt như mỉm cười; q phải bật hơi mạnh. Sau j, q, x chữ ü viết thành u nhưng vẫn đọc là uy (去 qù = ch\'ùy).'],
      ['不 + thanh 4 → bú + thanh 4', 'Trước thanh 1, 2, 3 giữ nguyên bù (不忙 bù máng); trước thanh 4 đọc bú (不去 bú qù, 不是 bú shì).']
    ],
    quiz: [
      ['Từ "去 (qù - đi)" phát âm đúng gần với cách đọc nào?', ['cu', 'ch\'ùy (bật hơi, tròn môi ü)', 'chu'], 1],
      ['Cụm nào sau đây chữ 不 đọc là "bú" (thanh 2)?', ['不忙 (bù máng)', '不难 (bù nán)', '不去 (bú qù)'], 2]
    ]
  },
  '4': {
    goal: 'Hỏi đáp nơi chốn với "哪儿", nói các thứ trong tuần (星期一 → 星期天), nói cảm ơn/xin lỗi và phân biệt nhóm lưỡi thẳng z, c, s.',
    dialog: [
      ['Lan', '今天星期几？', 'Jīntiān xīngqī jǐ?', 'Hôm nay thứ mấy?'],
      ['Minh', '今天星期二。你去哪儿？', 'Jīntiān xīngqī èr. Nǐ qù nǎr?', 'Hôm nay thứ Ba. Bạn đi đâu đấy?'],
      ['Lan', '我去学校。你呢？', 'Wǒ qù xuéxiào. Nǐ ne?', 'Tôi đi trường học. Còn bạn?'],
      ['Minh', '我回宿舍。再见！', 'Wǒ huí sùshè. Zàijiàn!', 'Tôi về ký túc xá. Tạm biệt!']
    ],
    gMeta: [
      ['z (ch/dz) · c (x\' bật hơi) · s (x)', 'Đầu lưỡi duỗi THẲNG sau răng cửa. Khi ghép với i thì i đọc thành "ư" (sì = xừ).'],
      ['星期 + số (1–6) / 星期天', 'Rất dễ nhầm với tiếng Việt! Thứ Hai là 星期一 (số 1), Thứ Ba là 星期二 (số 2)... đừng cộng thêm 1 như tiếng Việt!'],
      ['这儿 (đây) · 那儿 (kia) · 哪儿 (đâu)', 'Chữ 儿 cuốn lưỡi hoà vào vần trước, không đọc tách rời thành hai tiếng.']
    ],
    quiz: [
      ['"Thứ Tư" trong tiếng Trung nói là gì?', ['星期四 (xīngqī sì)', '星期三 (xīngqī sān)', '星期二 (xīngqī èr)'], 1],
      ['Hỏi "Bạn đi đâu?" nói thế nào?', ['你去哪儿？', '哪儿你去？', '你去吗？'], 0]
    ]
  },
  '5': {
    goal: 'Giới thiệu người khác bằng "这是…", dùng kính ngữ "您" và câu lịch sự "请进、请坐、请喝茶", luyện nhóm uốn lưỡi zh, ch, sh, r.',
    dialog: [
      ['Minh', '王老师，您好！', 'Wáng lǎoshī, nín hǎo!', 'Em chào thầy Vương ạ!'],
      ['Thầy Vương', '你好！请进，请坐！', 'Nǐ hǎo! Qǐng jìn, qǐng zuò!', 'Chào em! Mời vào, mời ngồi!'],
      ['Minh', '谢谢老师。这是我朋友。', 'Xièxie lǎoshī. Zhè shì wǒ péngyou.', 'Cảm ơn thầy. Đây là bạn của em.'],
      ['Thầy Vương', '欢迎，请喝茶！', 'Huānyíng, qǐng hē chá!', 'Hoan nghênh, mời uống trà!'],
      ['Bạn', '谢谢，不客气。', 'Xièxie, bú kèqi.', 'Cảm ơn ạ.']
    ],
    gMeta: [
      ['zh (tr) · ch (tr\' bật hơi) · sh (s) · r (r)', 'Cong đầu lưỡi lên vòm trên. Phân biệt rõ: shì (là) ≠ sì (số 4).'],
      ['这 / 那 + 是 + Danh từ', 'Lưu ý: Chỉ dùng 是 nối với DANH TỪ (这是老师). Tuyệt đối không dùng 是 trước tính từ (sai: 我是忙).'],
      ['请 + Động từ', 'Cấu trúc mời cực lịch sự: 请进 (mời vào), 请坐 (mời ngồi), 请说 (mời nói).'],
      ['Họ + Chức danh (王老师)', 'Ngược tiếng Việt! Tiếng Việt nói "Thầy Vương", tiếng Trung đặt họ TRƯỚC: 王老师 (Vương thầy).']
    ],
    quiz: [
      ['"Thầy giáo Trương" (họ 张 Zhāng) trong tiếng Trung nói thế nào?', ['老师张', '张老师', '这是老师张'], 1],
      ['Câu nào đúng ngữ pháp?', ['我是很忙。', '这是王老师。', '请您很坐。'], 1]
    ]
  },
  '6': {
    goal: 'Tự giới thiệu tên, quốc tịch ("我是越南人"), hỏi tên/quốc tịch người khác và dùng câu hỏi ngắn gọn với "呢".',
    dialog: [
      ['Lan', '请问，您贵姓？', 'Qǐngwèn, nín guìxìng?', 'Xin hỏi quý danh của anh là gì ạ?'],
      ['Minh', '我姓阮，叫阮明。你叫什么名字？', 'Wǒ xìng Ruǎn, jiào Ruǎn Míng. Nǐ jiào shénme míngzi?', 'Tôi họ Nguyễn, tên Nguyễn Minh. Bạn tên là gì?'],
      ['Lan', '我叫兰。你是哪国人？', 'Wǒ jiào Lán. Nǐ shì nǎ guó rén?', 'Tôi tên Lan. Bạn là người nước nào?'],
      ['Minh', '我是越南人，我学习汉语。你呢？', 'Wǒ shì Yuènán rén, wǒ xuéxí Hànyǔ. Nǐ ne?', 'Tôi là người Việt Nam, tôi học tiếng Hán. Còn bạn?'],
      ['Lan', '我也是越南人。认识你很高兴！', 'Wǒ yě shì Yuènán rén. Rènshi nǐ hěn gāoxìng!', 'Tôi cũng là người Việt Nam. Rất vui được quen bạn!']
    ],
    gMeta: [
      ['Chủ ngữ + Động từ + Từ để hỏi', 'Trật tự câu hỏi giống hệt tiếng Việt, KHÔNG đảo từ để hỏi lên đầu câu như tiếng Anh.'],
      ['Danh từ / Đại từ + 呢？', 'Rất tiện trong hội thoại để hỏi ngược lại đối phương mà không cần lặp lại cả câu.'],
      ['Chủ ngữ + 也 + Vị ngữ', '也 (cũng) luôn đứng TRƯỚC động từ/tính từ (我也去, 我也是越南人).']
    ],
    quiz: [
      ['Để hỏi tên bạn bè bằng tuổi một cách tự nhiên, nên dùng câu nào?', ['你叫什么名字？', '什么名字你叫？', '你叫名字吗？'], 0],
      ['"Tôi cũng là người Việt Nam" nói đúng là:', ['也是我越南人。', '我也是越南人。', '我是也越南人。'], 1]
    ]
  },
  '7': {
    goal: 'Gọi món ăn, đồ uống cơ bản trong quán/nhà ăn, phân biệt số đếm và lượng từ "个、碗", hỏi "这是什么" và "那是谁的".',
    dialog: [
      ['Phục vụ', '你好，你吃什么？', 'Nǐ hǎo, nǐ chī shénme?', 'Chào bạn, bạn ăn gì?'],
      ['Minh', '我要一碗面条，两个包子。', 'Wǒ yào yì wǎn miàntiáo, liǎng ge bāozi.', 'Tôi lấy một bát mì, hai cái bánh bao.'],
      ['Phục vụ', '你喝什么？', 'Nǐ hē shénme?', 'Bạn uống gì?'],
      ['Minh', '我要一杯茶，谢谢。', 'Wǒ yào yì bēi chá, xièxie.', 'Tôi lấy một cốc trà, cảm ơn.'],
      ['Phục vụ', '好的，请稍等。', 'Hǎo de, qǐng shāoděng.', 'Vâng, mời đợi một chút.']
    ],
    gMeta: [
      ['Chủ ngữ + Động từ + Tân ngữ', 'Giống tiếng Việt: 我吃面条 (Tôi ăn mì), 我喝茶 (Tôi uống trà).'],
      ['Định ngữ + 的 + Danh từ', 'NGƯỢC tiếng Việt! "Sách tiếng Trung" phải nói 汉语书 (Hán ngữ + sách), "mì của tôi" = 我的面条.'],
      ['Số + Lượng từ + Danh từ', 'Số 2 đi với lượng từ dùng 两 (liǎng), KHÔNG dùng 二: 两个包子 (hai cái bánh bao).']
    ],
    quiz: [
      ['"Hai cái bánh bao" nói đúng là:', ['二个包子', '两个包子', '两包子'], 1],
      ['"Từ điển tiếng Trung" (汉语 = tiếng Trung, 词典 = từ điển) ghép đúng là:', ['词典汉语', '汉语词典', '的汉语词典'], 1]
    ]
  },
  '8': {
    goal: 'Đi chợ/siêu thị mua hoa quả, hỏi giá bằng "多少钱", nắm đơn vị tiền Trung Quốc (块、毛、分) và biến điệu của "一 (yī)".',
    dialog: [
      ['Lan', '请问，苹果一斤多少钱？', 'Qǐngwèn, píngguǒ yì jīn duōshao qián?', 'Xin hỏi táo bao nhiêu tiền một cân (0.5kg)?'],
      ['Người bán', '六块五一斤。你要几斤？', 'Liù kuài wǔ yì jīn. Nǐ yào jǐ jīn?', '6 tệ rưỡi một cân. Cô lấy mấy cân?'],
      ['Lan', '我要两斤。一共多少钱？', 'Wǒ yào liǎng jīn. Yígòng duōshao qián?', 'Tôi lấy hai cân. Tổng cộng bao nhiêu tiền?'],
      ['Người bán', '一共十三块。', 'Yígòng shísān kuài.', 'Tổng cộng 13 tệ.'],
      ['Lan', '给你二十块。', 'Gěi nǐ èrshí kuài.', 'Gửi cô 20 tệ.'],
      ['Người bán', '找你七块，谢谢！', 'Zhǎo nǐ qī kuài, xièxie!', 'Thối lại cô 7 tệ, cảm ơn!']
    ],
    gMeta: [
      ['Danh từ + 多少钱？', 'Không cần chữ 是! Nói thẳng: 这个多少钱？(Cái này bao nhiêu tiền?).'],
      ['块 (tệ) · 毛 (hào) · 分 (xu)', '1 块 = 10 毛 = 100 分. Văn viết dùng 元/角, khẩu ngữ dùng 块/毛. Đơn vị cuối thường lược bỏ (六块五 = 6 tệ 5 hào).'],
      ['一: yī (đếm) · yí (trước thanh 4) · yì (trước 1,2,3)', '一斤 đọc yì jīn (vì jīn thanh 1); 一个 đọc yí ge (vì gè thanh 4).']
    ],
    quiz: [
      ['"六块五" tương ứng với số tiền bao nhiêu?', ['6,5 tệ (6 tệ 5 hào)', '65 tệ', '6,05 tệ'], 0],
      ['1 斤 (jīn - cân Trung Quốc) bằng bao nhiêu gam?', ['1000g (1 kg)', '500g (nửa kg)', '250g'], 1]
    ]
  },
  '9': {
    goal: 'Đổi tiền tại ngân hàng, dùng cấu trúc "请等一会儿", nắm vững các con số lớn (百 trăm, 千 nghìn, 万 vạn = 10.000).',
    dialog: [
      ['Minh', '你好，我要换钱。', 'Nǐ hǎo, wǒ yào huàn qián.', 'Chào bạn, tôi muốn đổi tiền.'],
      ['Nhân viên', '您换什么钱？', 'Nín huàn shénme qián?', 'Anh đổi tiền gì ạ?'],
      ['Minh', '我把美元换成人民币，换五百美元。', 'Wǒ bǎ Měiyuán huàn chéng Rénmínbì, huàn wǔbǎi Měiyuán.', 'Tôi đổi đô la Mỹ sang Nhân dân tệ, đổi 500 đô.'],
      ['Nhân viên', '请等一会儿。这是您的人民币，请数一数。', 'Qǐng děng yíhuìr. Zhè shì nín de Rénmínbì, qǐng shǔ yi shǔ.', 'Mời anh đợi một lát. Đây là Nhân dân tệ của anh, mời đếm lại.'],
      ['Minh', '对了，谢谢！', 'Duì le, xièxie!', 'Đúng rồi, cảm ơn!']
    ],
    gMeta: [
      ['百 (100) · 千 (1.000) · 万 (10.000)', 'Người Việt rất dễ nhầm 万! Tiếng Việt tách 3 số (nghìn), tiếng Trung tách 4 số (vạn): 10.000 = 一万, 50.000 = 五万.'],
      ['Động từ + 一会儿', 'Làm việc gì đó một lát: 等一会儿 (đợi một lát), 休息一会儿 (nghỉ một lát).'],
      ['Động từ lặp (数一数 / 看看)', 'Làm thử, làm nhanh nhẹ nhàng: 数一数 (đếm thử xem), 看看 (xem một chút).']
    ],
    quiz: [
      ['Số "20.000" trong tiếng Trung đọc thế nào?', ['二十千', '两万 (liǎng wàn)', '二百万'], 1],
      ['"Mời đợi một lát" nói tự nhiên là:', ['请等一会儿。', '请一会儿等。', '请等个。'], 0]
    ]
  },
  '10': {
    goal: 'Hỏi địa chỉ, số phòng, số điện thoại ("多少号"), hiểu cách đọc số 1 là "yāo" trong số điện thoại/số phòng để tránh nhầm với số 7 (qī).',
    dialog: [
      ['Lan', '请问，王老师住哪儿？', 'Qǐngwèn, Wáng lǎoshī zhù nǎr?', 'Xin hỏi thầy Vương sống ở đâu?'],
      ['Bảo vệ', '他住五号楼，三零二号房间。', 'Tā zhù wǔ hào lóu, sān líng èr hào fángjiān.', 'Thầy ở toà nhà số 5, phòng 302.'],
      ['Lan', '您知道他的电话号码是多少吗？', 'Nín zhīdào tā de diànhuà hàomǎ shì duōshao ma?', 'Bác có biết số điện thoại của thầy là bao nhiêu không?'],
      ['Bảo vệ', '是 138-0102-4567。', 'Shì yāo sān bā, líng yāo líng èr, sì wǔ liù qī.', 'Là 138-0102-4567.'],
      ['Lan', '谢谢您！', 'Xièxie nín!', 'Cảm ơn bác ạ!']
    ],
    gMeta: [
      ['Chủ ngữ + 住 + Địa điểm / Số phòng', 'Số phòng, số tầng, số điện thoại đọc từng chữ số rời nhau (302 = sān líng èr).'],
      ['Số 1 trong mã số/SĐT → 幺 (yāo)', 'Vì yī (1) và qī (7) nghe gần giống nhau qua điện thoại, người Trung Quốc đọc số 1 là yāo!'],
      ['Địa chỉ: To → Nhỏ', 'Ngược tiếng Việt! Ví dụ: 越南河内… (Việt Nam → Hà Nội → Quận → Đường → Số nhà).']
    ],
    quiz: [
      ['Khi đọc số phòng "107" qua điện thoại, người Trung Quốc thường đọc là:', ['yī líng qī', 'yāo líng qī', 'yì bǎi líng qī'], 1],
      ['Thứ tự địa chỉ trong tiếng Trung đi theo chiều nào?', ['Nhỏ → To (số nhà trước, thành phố sau)', 'To → Nhỏ (nước/thành phố trước, số phòng sau)', 'Tuỳ ý'], 1]
    ]
  },
  '11': {
    goal: 'Giới thiệu nhóm bạn/đồng nghiệp bằng phó từ "都 (đều)", "也 (cũng)", phân biệt "不都" vs "都不" và thứ tự khi 也 đi cùng 都.',
    dialog: [
      ['Minh', '我介绍一下，这是我的同学。', 'Wǒ jièshào yíxià, zhè shì wǒ de tóngxué.', 'Tôi giới thiệu một chút, đây là bạn học của tôi.'],
      ['Lan', '你们好！你们都是留学生吗？', 'Nǐmen hǎo! Nǐmen dōu shì liúxuéshēng ma?', 'Chào các bạn! Các bạn đều là lưu học sinh à?'],
      ['Minh', '对，我们都是留学生，也都是越南人。', 'Duì, wǒmen dōu shì liúxuéshēng, yě dōu shì Yuènán rén.', 'Đúng, chúng tôi đều là lưu học sinh, và cũng đều là người Việt Nam.'],
      ['Lan', '你们都在这儿学汉语吗？', 'Nǐmen dōu zài zhèr xué Hànyǔ ma?', 'Các bạn đều học tiếng Hán ở đây à?'],
      ['Minh', '是的，我们都喜欢学汉语。', 'Shì de, wǒmen dōu xǐhuan xué Hànyǔ.', 'Vâng, chúng tôi đều thích học tiếng Hán.']
    ],
    gMeta: [
      ['Chủ ngữ (số nhiều) + 都 + Vị ngữ', '都 chỉ bao quát thành phần đứng TRƯỚC nó, không bao quát phía sau.'],
      ['也 đứng TRƯỚC 都 (也都)', 'Luôn nói 也都 (cũng đều), KHÔNG nói 都也!'],
      ['不都 (không phải tất cả) ≠ 都不 (tất cả đều không)', 'Rất quan trọng: 我们不都是老师 (Không phải tất cả chúng tôi đều là giáo viên) ≠ 我们都不是老师 (Tất cả đều không phải).']
    ],
    quiz: [
      ['Câu nào đúng thứ tự phó từ "cũng đều"?', ['我们都也是工程师。', '我们也都不是工程师。', '我们是也都工程师。'], 1],
      ['"Tất cả chúng tôi đều không đi" nói đúng là:', ['我们不都去。', '我们都不去。', '都我们不去。'], 1]
    ]
  },
  '12': {
    goal: 'Nắm vững quy tắc vàng: "ở đâu làm gì" (在 + nơi chốn + động từ), "làm cho ai" (给 + người + động từ) và định ngữ dài với 的.',
    dialog: [
      ['Lan', '你在哪儿工作？', 'Nǐ zài nǎr gōngzuò?', 'Bạn làm việc ở đâu?'],
      ['Minh', '我在一家公司工作。你在哪儿学习？', 'Wǒ zài yì jiā gōngsī gōngzuò. Nǐ zài nǎr xuéxí?', 'Tôi làm ở một công ty. Bạn học ở đâu?'],
      ['Lan', '我在北京语言大学学习汉语。', 'Wǒ zài Běijīng Yǔyán Dàxué xuéxí Hànyǔ.', 'Tôi học tiếng Hán ở Đại học Ngôn ngữ Bắc Kinh.'],
      ['Minh', '你们的老师是谁？', 'Nǐmen de lǎoshī shì shéi?', 'Giáo viên của các bạn là ai?'],
      ['Lan', '是张老师，她教我们口语。', 'Shì Zhāng lǎoshī, tā jiāo wǒmen kǒuyǔ.', 'Là cô Trương, cô dạy chúng tôi khẩu ngữ.']
    ],
    gMeta: [
      ['Chủ ngữ + Từ để hỏi đúng vị trí', 'Trật tự câu hỏi = trật tự câu trả lời: 你在哪儿工作？→ 我在银行工作。'],
      ['Định ngữ + 的 + Danh từ', 'Quan hệ thân thiết (gia đình, trường, công ty) thường bỏ 的: 我妈妈, 我们公司.'],
      ['Chủ ngữ + 在 + Nơi chốn + Động từ', 'LỖI SỐ 1 CỦA NGƯỜI VIỆT: Tuyệt đối KHÔNG dịch thẳng "tôi làm việc ở ngân hàng" thành 我工作在银行! Phải nói 我在银行工作.']
    ],
    quiz: [
      ['"Tôi học tiếng Trung ở thư viện" nói đúng ngữ pháp là:', ['我学习汉语在图书馆。', '我在图书馆学习汉语。', '在图书馆学习我汉语。'], 1],
      ['"Tôi gọi điện thoại cho mẹ" nói đúng là:', ['我打电话给妈妈。', '我给妈妈打电话。', '我妈妈给打电话。'], 1]
    ]
  },
  '13': {
    goal: 'Miêu tả đồ vật (nặng/nhẹ, mới/cũ), đặt câu hỏi chính phản "是不是 / 重不重" và dùng cụm lược bỏ danh từ "我的 / 新的".',
    dialog: [
      ['Hải quan', '这个黑箱子是你的吗？', 'Zhège hēi xiāngzi shì nǐ de ma?', 'Cái vali đen này là của anh à?'],
      ['Minh', '是的，是我的。', 'Shì de, shì wǒ de.', 'Vâng, là của tôi.'],
      ['Hải quan', '箱子重不重？里面是什么？', 'Xiāngzi zhòng bu zhòng? Lǐmian shì shénme?', 'Vali có nặng không? Bên trong là gì?'],
      ['Minh', '不太重，都是一些衣服和书。', 'Bú tài zhòng, dōu shì yìxiē yīfu hé shū.', 'Không nặng lắm, toàn là ít quần áo và sách.'],
      ['Hải quan', '这些是不是中药？', 'Zhèxiē shì bu shì zhōngyào?', 'Mấy thứ này có phải thuốc bắc không?'],
      ['Minh', '不是，这是越南咖啡。', 'Bú shì, zhè shì Yuènán kāfēi.', 'Không phải, đây là cà phê Việt Nam.']
    ],
    gMeta: [
      ['Chủ ngữ + 很 + Tính từ', 'Không dùng 是 trước tính từ! 很 đóng vai trò làm câu cân bằng (đôi khi chỉ dịch nhẹ là "cũng/khá").'],
      ['V/Adj + 不 + V/Adj (không có 吗!)', 'Đã dùng câu hỏi chính phản (是不是, 重不重, 去不去) thì TUYỆT ĐỐI không thêm 吗 ở cuối câu.'],
      ['Định ngữ + 的 (lược danh từ)', 'Khi cả hai đều biết đang nói vật gì: 新的 (cái mới), 红的 (cái màu đỏ), 我的 (của tôi).']
    ],
    quiz: [
      ['Câu hỏi nào SAI ngữ pháp?', ['这是不是中药？', '这是不是中药吗？', '这是中药吗？'], 1],
      ['"Cái vali này rất nặng" nói đúng là:', ['这个箱子是很重。', '这个箱子很重。', '很重这个箱子。'], 1]
    ]
  },
  '14': {
    goal: 'Hỏi thăm sức khoẻ với câu vị ngữ chủ–vị ("他身体很好"), đặt câu hỏi lựa chọn "…还是…？" và dùng "有点儿" (hơi…).',
    dialog: [
      ['Lan', '你好！最近身体怎么样？', 'Nǐ hǎo! Zuìjìn shēntǐ zěnmeyàng?', 'Chào bạn! Dạo này sức khoẻ thế nào?'],
      ['Minh', '很好，就是工作有点儿忙。', 'Hěn hǎo, jiùshì gōngzuò yǒudiǎnr máng.', 'Rất tốt, chỉ là công việc hơi bận một chút.'],
      ['Lan', '你的自行车是新的还是旧的？', 'Nǐ de zìxíngchē shì xīn de háishi jiù de?', 'Xe đạp của bạn là xe mới hay xe cũ?'],
      ['Minh', '是新的，蓝色的。你喝茶还是喝咖啡？', 'Shì xīn de, lánsè de. Nǐ hē chá háishi hē kāfēi?', 'Là xe mới, màu xanh lam. Bạn uống trà hay cà phê?'],
      ['Lan', '我喝茶吧，谢谢！', 'Wǒ hē chá ba, xièxie!', 'Tôi uống trà nhé, cảm ơn!']
    ],
    gMeta: [
      ['Chủ ngữ lớn + [Chủ ngữ nhỏ + Vị ngữ]', 'Cấu trúc cực tự nhiên trong tiếng Trung: 我头疼 (Tôi đau đầu), 北京天气很冷 (Thời tiết Bắc Kinh rất lạnh).'],
      ['A + 还是 + B？', 'Chỉ dùng 还是 trong CÂU HỎI lựa chọn (không thêm 吗). Trong câu trần thuật dùng 或者.'],
      ['Danh từ + 呢？', 'Ngoài hỏi lại ("你呢?"), 呢 còn dùng để hỏi tìm đồ: 我的手机呢？(Điện thoại của tôi đâu rồi?).']
    ],
    quiz: [
      ['"Bạn muốn uống trà hay cà phê?" nói đúng là:', ['你喝茶或者喝咖啡？', '你喝茶还是喝咖啡？', '你喝茶还是喝咖啡吗？'], 1],
      ['"Hôm nay hơi lạnh" nói tự nhiên là:', ['今天有点儿冷。', '今天冷有点儿。', '今天一点儿冷。'], 0]
    ]
  },
  '15': {
    goal: 'Tổng kết Quyển 1: giới thiệu gia đình & công ty bằng câu chữ "有", phân biệt "几" vs "多少" và dùng số ước lượng "一百多个".',
    dialog: [
      ['Lan', '你家有几口人？', 'Nǐ jiā yǒu jǐ kǒu rén?', 'Nhà bạn có mấy người?'],
      ['Minh', '我家有四口人：爸爸、妈妈、弟弟和我。', 'Wǒ jiā yǒu sì kǒu rén: bàba, māma, dìdi hé wǒ.', 'Nhà tôi có 4 người: bố, mẹ, em trai và tôi.'],
      ['Lan', '你们公司大吗？有多少职员？', 'Nǐmen gōngsī dà ma? Yǒu duōshao zhíyuán?', 'Công ty bạn có lớn không? Có bao nhiêu nhân viên?'],
      ['Minh', '很大，有一百多个职员。', 'Hěn dà, yǒu yìbǎi duō ge zhíyuán.', 'Rất lớn, có hơn 100 nhân viên.'],
      ['Lan', '都是越南人吗？', 'Dōu shì Yuènán rén ma?', 'Đều là người Việt Nam à?'],
      ['Minh', '不都是，还有几个中国同事。', 'Bù dōu shì, hái yǒu jǐ ge Zhōngguó tóngshì.', 'Không phải tất cả, còn có mấy đồng nghiệp Trung Quốc nữa.']
    ],
    gMeta: [
      ['A + 有 / 没有 + B', 'LỖI HAY GẶP: Phủ định của 有 LUÔN là 没有 (méiyǒu), tuyệt đối không nói 不有!'],
      ['一 百 零 五 (105)', 'Số 0 ở giữa luôn đọc 零 (líng). Số 10 đứng đầu đọc 十 (shí), không đọc 一十.'],
      ['几 + Lượng từ + N  vs  多少 + (Lượng từ) + N', 'Hỏi số ít (<10) dùng 几 và BẮT BUỘC có lượng từ (几口人, 几本书).'],
      ['Số tròn chục/trăm + 多 + Lượng từ + N', '一百多个职员 (hơn 100 nhân viên).']
    ],
    quiz: [
      ['Phủ định của "我有妹妹" (Tôi có em gái) là gì?', ['我不有妹妹。', '我没有妹妹。', '我不是有妹妹。'], 1],
      ['"Nhà bạn có mấy người?" nói tự nhiên nhất là:', ['你家有几人？', '你家有几口人？', '你家有多少口人吗？'], 1]
    ]
  },

  /* ==================== QUYỂN 2 (BÀI 16–30) ==================== */
  '16': {
    goal: 'Nói về thói quen hàng ngày với trạng ngữ thời gian ("晚上、常常、很少"), phân biệt "还是" vs "或者" và rủ rê bằng "咱们…吧".',
    dialog: [
      ['Lan', '你晚上常做什么？', 'Nǐ wǎnshang cháng zuò shénme?', 'Buổi tối bạn thường làm gì?'],
      ['Minh', '我常去图书馆学习，有时候看电影。', 'Wǒ cháng qù túshūguǎn xuéxí, yǒu shíhou kàn diànyǐng.', 'Tôi thường đến thư viện học, thỉnh thoảng xem phim.'],
      ['Lan', '你常看电视吗？', 'Nǐ cháng kàn diànshì ma?', 'Bạn có thường xem ti vi không?'],
      ['Minh', '我很少看电视。周末你去公园还是去超市？', 'Wǒ hěn shǎo kàn diànshì. Zhōumò nǐ qù gōngyuán háishi qù chāoshì?', 'Tôi ít xem ti vi. Cuối tuần bạn đi công viên hay siêu thị?'],
      ['Lan', '去公园或者去超市都可以。咱们一起去吧！', 'Qù gōngyuán huòzhě qù chāoshì dōu kěyǐ. Zánmen yìqǐ qù ba!', 'Đi công viên hoặc siêu thị đều được. Chúng mình cùng đi nhé!']
    ],
    gMeta: [
      ['Chủ ngữ + Thời gian + Động từ (hoặc Thời gian + Chủ ngữ + V)', 'Thời gian KHÔNG đứng cuối câu như tiếng Việt! Sai: 我学习汉语晚上 → Đúng: 我晚上学习汉语.'],
      ['还是 (câu hỏi) ≠ 或者 (câu kể)', 'Nhớ nhanh: có dấu hỏi "?" dùng 还是; câu khẳng định dùng 或者.']
    ],
    quiz: [
      ['"Buổi tối tôi thường chạy bộ" nói đúng trật tự là:', ['我常跑步晚上。', '我晚上常跑步。', '晚上跑步我常。'], 1],
      ['Điền vào chỗ trống: "茶___咖啡都可以。" (Trà hoặc cà phê đều được)', ['还是', '或者', '吗'], 1]
    ]
  },
  '17': {
    goal: 'Diễn tả hành động đang diễn ra với "(正)在…呢", đặt câu hai tân ngữ ("教我们汉语") và hỏi cách làm bằng "怎么 + Động từ".',
    dialog: [
      ['Lan', '喂，你在做什么呢？', 'Wéi, nǐ zài zuò shénme ne?', 'Alo, bạn đang làm gì thế?'],
      ['Minh', '我正在听录音、学汉语语法呢。', 'Wǒ zhèngzài tīng lùyīn, xué Hànyǔ yǔfǎ ne.', 'Tôi đang nghe ghi âm, học ngữ pháp tiếng Hán đây.'],
      ['Lan', '谁教你们汉语？', 'Shéi jiāo nǐmen Hànyǔ?', 'Ai dạy các bạn tiếng Hán?'],
      ['Minh', '张老师教我们。明天去图书馆，怎么去呢？', 'Zhāng lǎoshī jiāo wǒmen. Míngtiān qù túshūguǎn, zěnme qù ne?', 'Cô Trương dạy chúng tôi. Mai đi thư viện, đi bằng gì nhỉ?'],
      ['Lan', '骑自行车去吧，很近！', 'Qí zìxíngchē qù ba, hěn jìn!', 'Đạp xe đi nhé, rất gần!']
    ],
    gMeta: [
      ['Chủ ngữ + (正)在 + Động từ + (Tân ngữ) + 呢', 'Phủ định hành động đang diễn ra dùng 没(有)在… (không dùng 不在…).'],
      ['Động từ (教/给/问/送) + Người + Vật', 'Người đứng TRƯỚC vật, giống tiếng Việt: 教我们汉语 (dạy chúng tôi tiếng Hán).'],
      ['怎么 + Động từ？', 'Hỏi phương thức/cách làm: 怎么走 (đi thế nào), 怎么写 (viết thế nào), 怎么读 (đọc thế nào).']
    ],
    quiz: [
      ['"Chữ này viết thế nào?" nói đúng là:', ['这个字写怎么？', '这个字怎么写？', '怎么这个字写？'], 1],
      ['Phủ định của "他在睡觉呢" (Anh ấy đang ngủ) là:', ['他不在睡觉呢。', '他没在睡觉。', '他不睡觉了。'], 1]
    ]
  },
  '18': {
    goal: 'Nắm câu liên động (đi đâu làm gì: "我去邮局寄包裹"), nhờ vả tiện thể ("顺便") và nói giúp ai làm gì ("替/给 + người + V").',
    dialog: [
      ['Minh', '你去哪儿？', 'Nǐ qù nǎr?', 'Bạn đi đâu đấy?'],
      ['Lan', '我去邮局寄包裹，顺便去书店买一本书。', 'Wǒ qù yóujú jì bāoguǒ, shùnbiàn qù shūdiàn mǎi yì běn shū.', 'Tôi đi bưu điện gửi bưu kiện, tiện thể ghé hiệu sách mua một cuốn sách.'],
      ['Minh', '你坐公交车去还是骑车去？', 'Nǐ zuò gōngjiāochē qù háishi qíchē qù?', 'Bạn đi xe buýt hay đạp xe?'],
      ['Lan', '骑车去，很快。你要我替你买什么吗？', 'Qíchē qù, hěn kuài. Nǐ yào wǒ tì nǐ mǎi shénme ma?', 'Đạp xe đi, nhanh lắm. Bạn có cần tôi mua hộ gì không?'],
      ['Minh', '不用了，谢谢你！', 'Búyòng le, xièxie nǐ!', 'Không cần đâu, cảm ơn bạn!']
    ],
    gMeta: [
      ['Chủ ngữ + V1 (phương tiện/đến đâu) + V2 (mục đích)', 'Thứ tự hành động theo đúng trình tự thời gian, không cần từ nối! Vd: 我去商店买东西 (Tôi đi cửa hàng mua đồ).'],
      ['Phương tiện + 去/来 (坐飞机去, 骑车来)', 'NGƯỢC tiếng Việt! Tiếng Việt nói "đi bằng xe buýt", tiếng Trung đặt phương tiện TRƯỚC 去: 坐公交车去.']
    ],
    quiz: [
      ['"Tôi đi máy bay đến Bắc Kinh" nói đúng trật tự là:', ['我去北京坐飞机。', '我坐飞机去北京。', '我坐去北京飞机。'], 1],
      ['Từ "顺便 (shùnbiàn)" có nghĩa là gì?', ['Lập tức', 'Tiện thể, nhân tiện', 'Bắt buộc'], 1]
    ]
  },
  '19': {
    goal: 'Mua quần áo & mặc cả: lặp động từ ("试试、看看"), dùng "太…了" và "有点儿" để nhận xét kích cỡ/màu sắc, hỏi "打几折" (giảm giá).',
    dialog: [
      ['Lan', '这件羽绒服很漂亮，我可以试试吗？', 'Zhè jiàn yǔróngfú hěn piàoliang, wǒ kěyǐ shìshi ma?', 'Chiếc áo phao này đẹp quá, tôi có thể thử không?'],
      ['Người bán', '当然可以！大小合适吗？', 'Dāngrán kěyǐ! Dàxiǎo héshì ma?', 'Tất nhiên rồi! Kích cỡ có vừa không?'],
      ['Lan', '这件有点儿长，有没有短一点儿的？', 'Zhè jiàn yǒudiǎnr cháng, yǒu méiyǒu duǎn yìdiǎnr de?', 'Chiếc này hơi dài, có cái nào ngắn hơn chút không?'],
      ['Người bán', '有，您试试这件，今天打八折。', 'Yǒu, nín shìshi zhè jiàn, jīntiān dǎ bā zhé.', 'Có ạ, chị thử chiếc này xem, hôm nay giảm 20% (còn 80%).'],
      ['Lan', '太合适了！我要这件。', 'Tài héshì le! Wǒ yào zhè jiàn.', 'Vừa quá! Tôi lấy chiếc này.']
    ],
    gMeta: [
      ['V + V / V + 一 + V (看看, 试试, 看一看)', 'Làm ngữ khí nhẹ nhàng, lịch sự, mang nghĩa "thử/một chút".'],
      ['有点儿 + Adj (chê)  ≠  Adj + 一点儿 (so sánh/yêu cầu)', 'Phân biệt cực hay nhầm: 这件有点儿贵 (Cái này hơi đắt) vs 便宜一点儿吧 (Rẻ hơn một chút đi!).'],
      ['打八折 = còn 80% (giảm 20%)', 'NGƯỢC kiểu giảm giá phương Tây! 打七折 = trả 70% (giảm 30%), 打九折 = trả 90% (giảm 10%).']
    ],
    quiz: [
      ['Cửa hàng treo biển "打八折" nghĩa là gì?', ['Giảm 80%, chỉ trả 20%', 'Giảm 20%, khách trả 80% giá gốc', 'Mua 8 tặng 1'], 1],
      ['"Rẻ hơn một chút được không?" nói đúng là:', ['有点儿便宜行吗？', '便宜一点儿行吗？', '一点儿便宜行吗？'], 1]
    ]
  },
  '20': {
    goal: 'Nói ngày tháng năm sinh, hỏi tuổi, chúc mừng sinh nhật ("祝你生日快乐") và làm quen mẫu câu "打算 + V" (dự định).',
    dialog: [
      ['Minh', '你的生日是几月几号？', 'Nǐ de shēngrì shì jǐ yuè jǐ hào?', 'Sinh nhật bạn là ngày mấy tháng mấy?'],
      ['Lan', '我的生日是十月十八号，正好是星期六。', 'Wǒ de shēngrì shì shí yuè shíbā hào, zhènghǎo shì xīngqīliù.', 'Sinh nhật tôi là 18/10, đúng vào thứ Bảy.'],
      ['Minh', '你打算怎么过生日？', 'Nǐ dǎsuàn zěnme guò shēngrì?', 'Bạn định tổ chức sinh nhật thế nào?'],
      ['Lan', '我打算请几个朋友来我家吃晚饭。', 'Wǒ dǎsuàn qǐng jǐ ge péngyou lái wǒ jiā chī wǎnfàn.', 'Tôi định mời mấy người bạn đến nhà ăn tối.'],
      ['Minh', '提前祝你生日快乐！', 'Tíqián zhù nǐ shēngrì kuàilè!', 'Chúc mừng sinh nhật bạn sớm nhé!']
    ],
    gMeta: [
      ['Năm + 月 (tháng) + 号/日 (ngày) + 星期…', 'Luôn đi từ TO đến NHỎ! Ví dụ: 2026年12月14日 (ngày 14 tháng 12 năm 2026).'],
      ['Chủ ngữ + Danh từ thời gian/tuổi (không cần 是)', '今天星期五 (Hôm nay thứ Sáu), 我今年三十岁 (Năm nay tôi 30 tuổi).'],
      ['祝 + Người + Lời chúc', '祝你身体健康 (Chúc sức khoẻ), 祝你工作顺利 (Chúc công việc thuận lợi).']
    ],
    quiz: [
      ['"Ngày 5 tháng 3 năm 2027" viết đúng thứ tự tiếng Trung là:', ['五号三月二零二七年', '二零二七年三月五号', '三月五号二零二七年'], 1],
      ['"Tôi năm nay 28 tuổi" nói tự nhiên nhất là:', ['我今年是二十八岁。', '我今年二十八岁。', '我二十八岁今年。'], 1]
    ]
  },
  '21': {
    goal: 'Nói giờ giấc thành thạo ("点、分、半、刻、差"), miêu tả lịch trình một ngày từ sáng đến tối ("早上…上午…下午…晚上…").',
    dialog: [
      ['Lan', '我们明天几点出发？', 'Wǒmen míngtiān jǐ diǎn chūfā?', 'Ngày mai mấy giờ chúng ta xuất phát?'],
      ['Minh', '明天早上七点一刻在公司门口集合。', 'Míngtiān zǎoshang qī diǎn yí kè zài gōngsī ménkǒu jíhé.', '7 giờ 15 sáng mai tập trung ở cổng công ty.'],
      ['Lan', '八点半能到吗？', 'Bā diǎn bàn néng dào ma?', '8 giờ rưỡi có đến nơi được không?'],
      ['Minh', '如果不堵车，差十分八点就能到。', 'Rúguǒ bù dǔchē, chà shí fēn bā diǎn jiù néng dào.', 'Nếu không tắc đường thì 8 giờ kém 10 là đến rồi.'],
      ['Lan', '好，我一定准时到！', 'Hǎo, wǒ yídìng zhǔnshí dào!', 'Được, tôi nhất định đến đúng giờ!']
    ],
    gMeta: [
      ['X 点 Y 分 · 半 (30\') · 一刻 (15\') · 三刻 (45\')', 'Lưu ý: 2 giờ nói 两点 (liǎng diǎn), KHÔNG nói 二点!'],
      ['差 + Số phút + Giờ (giờ kém)', '差十分八点 = 7:50 (kém 10 phút tới 8 giờ).'],
      ['Thời gian + 在 + Nơi chốn + Động từ', 'Khi có cả thời gian và nơi chốn, thời gian đứng trước nơi chốn, cả hai đứng TRƯỚC động từ!']
    ],
    quiz: [
      ['"2 giờ 15 phút" đọc đúng là:', ['二点一刻', '两点一刻', '两点半'], 1],
      ['"差五分九点" là mấy giờ?', ['9:05', '8:55', '5:09'], 1]
    ]
  },
  '22': {
    goal: 'Nói về sở thích, kế hoạch bằng câu kiêm ngữ ("请老师教我…", "让他来…") và động từ năng nguyện "喜欢、想、打算".',
    dialog: [
      ['Minh', '你有什么爱好？', 'Nǐ yǒu shénme àihào?', 'Bạn có sở thích gì?'],
      ['Lan', '我非常喜欢音乐，最近我对京剧很感兴趣。', 'Wǒ fēicháng xǐhuan yīnyuè, zuìjìn wǒ duì Jīngjù hěn gǎn xìngqù.', 'Tôi rất thích âm nhạc, gần đây tôi rất hứng thú với Kinh kịch.'],
      ['Minh', '你打算学吗？', 'Nǐ dǎsuàn xué ma?', 'Bạn có định học không?'],
      ['Lan', '嗯，我打算请一位老师教我唱京剧。', 'Ng, wǒ dǎsuàn qǐng yí wèi lǎoshī jiāo wǒ chàng Jīngjù.', 'Ừ, tôi định mời một thầy dạy tôi hát Kinh kịch.'],
      ['Minh', '太好了，有空儿也让我听听吧！', 'Tài hǎo le, yǒu kòngr yě ràng wǒ tīngting ba!', 'Hay quá, rảnh cũng cho tôi nghe thử nhé!']
    ],
    gMeta: [
      ['Chủ ngữ + 请/让/叫 + Người + Động từ 2', 'Câu kiêm ngữ: "Người" vừa là tân ngữ của V1 vừa là chủ ngữ của V2. Vd: 老板让我加班 (Sếp bảo tôi tăng ca).'],
      ['对 + Sự vật + (很)感兴趣', 'Rất hứng thú với cái gì. Phủ định: 对…不感兴趣.']
    ],
    quiz: [
      ['"Tôi mời thầy Vương dạy tôi tiếng Trung" nói đúng là:', ['我请王老师教我汉语。', '我教王老师请我汉语。', '我请教王老师汉语。'], 0],
      ['"Tôi rất hứng thú với văn hoá Trung Quốc" dùng mẫu nào?', ['我很感兴趣中国文化。', '我对中国文化很感兴趣。', '我给中国文化很感兴趣。'], 1]
    ]
  },
  '23': {
    goal: 'Hỏi đường, chỉ đường và miêu tả vị trí chính xác bằng phương vị từ ("上、下、前、后、左、右、里、外、旁边、对面") và "离 (cách)".',
    dialog: [
      ['Khách', '请问，学校里边有银行吗？', 'Qǐngwèn, xuéxiào lǐbian yǒu yínháng ma?', 'Xin hỏi bên trong trường có ngân hàng không?'],
      ['Minh', '有，在图书馆的东边，食堂对面。', 'Yǒu, zài túshūguǎn de dōngbian, shítáng duìmiàn.', 'Có, ở phía đông thư viện, đối diện nhà ăn.'],
      ['Khách', '离这儿远吗？怎么走？', 'Lí zhèr yuǎn ma? Zěnme zǒu?', 'Cách đây có xa không? Đi thế nào?'],
      ['Minh', '不远，一直往前走，到路口往左拐就到了。', 'Bù yuǎn, yìzhí wǎng qián zǒu, dào lùkǒu wǎng zuǒ guǎi jiù dào le.', 'Không xa, cứ đi thẳng về phía trước, tới ngã tư rẽ trái là tới.'],
      ['Khách', '太感谢了！', 'Tài gǎnxiè le!', 'Cảm ơn nhiều lắm!']
    ],
    gMeta: [
      ['Danh từ + Phương vị từ (桌子上, 学校里边)', 'NGƯỢC tiếng Việt! Tiếng Việt nói "trên bàn", tiếng Trung nói "bàn trên" (桌子上).'],
      ['A + 离 + B + 远 / 近 / Khoảng cách', '我家离公司很近 (Nhà tôi cách công ty rất gần).'],
      ['往 + Hướng + Động từ (往前走, 往左拐)', '往 = hướng về phía… luôn đặt TRƯỚC động từ đi/rẽ.']
    ],
    quiz: [
      ['"Ở bên trong ngân hàng" nói đúng thứ tự là:', ['在里边银行', '在银行里边', '银行在里边'], 1],
      ['"Nhà tôi cách sân bay rất xa" nói đúng là:', ['我家远离机场。', '我家离机场很远。', '离我家机场很远。'], 1]
    ]
  },
  '24': {
    goal: 'Phân biệt chính xác 3 động từ năng nguyện dễ nhầm nhất: "会 (biết do học)", "能 (có khả năng/điều kiện)", "可以 (được phép)" và "想 / 要".',
    dialog: [
      ['Lan', '你会打太极拳吗？', 'Nǐ huì dǎ Tàijíquán ma?', 'Bạn biết đánh Thái cực quyền không?'],
      ['Minh', '不会，但是我很想学。你能教我吗？', 'Bú huì, dànshì wǒ hěn xiǎng xué. Nǐ néng jiāo wǒ ma?', 'Không biết, nhưng tôi rất muốn học. Bạn có thể dạy tôi không?'],
      ['Lan', '可以啊！明天早上六点你有空儿吗？', 'Kěyǐ a! Míngtiān zǎoshang liù diǎn nǐ yǒu kòngr ma?', 'Được chứ! 6 giờ sáng mai bạn rảnh không?'],
      ['Minh', '太早了，我明天有事，不能去。周末行吗？', 'Tài zǎo le, wǒ míngtiān yǒu shì, bù néng qù. Zhōumò xíng ma?', 'Sớm quá, mai tôi có việc, không đi được. Cuối tuần được không?'],
      ['Lan', '没问题，周末见！', 'Méi wèntí, zhōumò jiàn!', 'Không vấn đề gì, cuối tuần gặp!']
    ],
    gMeta: [
      ['会 (kỹ năng học được) · 能 (khả năng/điều kiện) · 可以 (cho phép)', 'Ví dụ: 我会开车 (Tôi biết lái xe — có kỹ năng), 今天喝了酒不能开车 (Hôm nay uống rượu không lái được — điều kiện), 这儿可以停车吗？(Ở đây đỗ xe được không — xin phép).'],
      ['想 (muốn nhẹ nhàng) vs 要 (muốn mạnh / cần / sẽ)', 'Trong nhà hàng nói 我要一杯咖啡 (gọi món dứt khoát); tâm sự nói 我想去中国旅游 (mong muốn).']
    ],
    quiz: [
      ['"Tôi biết nói tiếng Trung" (kỹ năng học được) nên dùng từ nào?', ['我会说汉语。', '我可以说汉语。', '我要说汉语。'], 0],
      ['"Hôm nay tôi bị ốm, không thể đi làm" (điều kiện không cho phép) dùng từ nào?', ['我今天生病了，不会上班。', '我今天生病了，不能上班。', '我今天生病了，不想上班。'], 1]
    ]
  },
  '25': {
    goal: 'Đánh giá mức độ, chất lượng của hành động bằng bổ ngữ trình độ "V + 得 + 很 + Adj" ("她说汉语说得很流利").',
    dialog: [
      ['Minh', '你汉语说得真流利！学了多长时间了？', 'Nǐ Hànyǔ shuō de zhēn liúlì! Xué le duō cháng shíjiān le?', 'Bạn nói tiếng Hán trôi chảy thật! Học bao lâu rồi?'],
      ['Lan', '哪里哪里，我汉字写得还不太好。', 'Nǎli nǎli, wǒ Hànzì xiě de hái bú tài hǎo.', 'Đâu có đâu, chữ Hán tôi viết vẫn chưa tốt lắm.'],
      ['Minh', '你每天起得早吗？', 'Nǐ měitiān qǐ de zǎo ma?', 'Mỗi ngày bạn dậy có sớm không?'],
      ['Lan', '我起得很早，六点就起床听汉语录音。', 'Wǒ qǐ de hěn zǎo, liù diǎn jiù qǐchuáng tīng Hànyǔ lùyīn.', 'Tôi dậy rất sớm, 6 giờ đã dậy nghe audio tiếng Hán rồi.'],
      ['Minh', '你真努力，我要向你学习！', 'Nǐ zhēn nǔlì, wǒ yào xiàng nǐ xuéxí!', 'Bạn chăm chỉ thật, tôi phải học tập bạn!']
    ],
    gMeta: [
      ['Động từ + 得 + (很/非常/不太) + Tính từ', 'Lưu ý: Phủ định đặt SAU 得 (说得不好), không đặt trước động từ (sai: 不说得好).'],
      ['V + Tân ngữ + V + 得 + Adj (khi có tân ngữ)', 'CỰC DỄ SAI: Không nói 我说汉语得很好! Phải lặp động từ: 我说汉语说得很好 (hoặc đưa tân ngữ lên đầu: 我汉语说得很好).']
    ],
    quiz: [
      ['"Anh ấy nấu ăn rất ngon" nói đúng ngữ pháp là:', ['他做饭得很好吃。', '他做饭做得很好吃。', '他很好吃做饭。'], 1],
      ['Phủ định của "他跑得很快" (Anh ấy chạy rất nhanh) là:', ['他不跑得快。', '他跑得不快。', '他没跑得快。'], 1]
    ]
  },
  '26': {
    goal: 'Làm chủ trợ từ ngữ khí "了" ở cuối câu (chỉ sự thay đổi/tình huống mới), phân biệt phủ định "没(有)" và dùng "再" vs "又".',
    dialog: [
      ['Lan', '喂，田芳在家吗？', 'Wéi, Tián Fāng zài jiā ma?', 'Alo, Điền Phương có ở nhà không ạ?'],
      ['Mẹ', '她不在家，去超市买东西了。', 'Tā bú zài jiā, qù chāoshì mǎi dōngxi le.', 'Nó không có nhà, đi siêu thị mua đồ rồi.'],
      ['Lan', '她什么时候回来？', 'Tā shénme shíhou huílai?', 'Khi nào bạn ấy về ạ?'],
      ['Mẹ', '可能五点回来。你一会儿再打吧。', 'Kěnéng wǔ diǎn huílai. Nǐ yíhuìr zài dǎ ba.', 'Chắc 5 giờ về. Lát nữa cháu gọi lại nhé.'],
      ['Lan', '好的，谢谢阿姨！', 'Hǎo de, xièxie āyí!', 'Vâng, cháu cảm ơn cô ạ!']
    ],
    gMeta: [
      ['Cuối câu + 了 (sự việc đã xảy ra / trạng thái thay đổi)', '下雨了 (Trời mưa rồi — lúc trước chưa mưa), 我不去北京了 (Tôi không đi Bắc Kinh nữa — đổi ý).'],
      ['Phủ định quá khứ: 没(有) + V (BỎ 了!)', 'LỖI HAY GẶP: Đã dùng 没(有) thì BỎ 了 đi! Sai: 我没去了 → Đúng: 我没去.'],
      ['又 (đã lặp lại trong quá khứ) ≠ 再 (sẽ lặp lại trong tương lai)', '昨天他又迟到了 (Hôm qua anh ấy lại muộn) vs 明天我再来 (Ngày mai tôi sẽ đến lại).']
    ],
    quiz: [
      ['"Hôm qua tôi không đi siêu thị" nói đúng là:', ['昨天我没去了超市。', '昨天我没去超市。', '昨天我不去了超市。'], 1],
      ['"Lát nữa gọi lại nhé" (chưa xảy ra) điền từ nào: "你一会儿___打吧。"', ['又', '再', '了'], 1]
    ]
  },
  '27': {
    goal: 'Kể chuyện đã xảy ra với "V + 了 + tân ngữ cụ thể", hỏi thăm người ốm/tâm trạng và dùng cấu trúc "因为…所以…".',
    dialog: [
      ['Minh', '玛丽怎么了？怎么哭了？', 'Mǎlì zěnme le? Zěnme kū le?', 'Mary bị sao thế? Sao lại khóc rồi?'],
      ['Lan', '因为她生病了，很想家，所以难过地哭了。', 'Yīnwèi tā shēngbìng le, hěn xiǎngjiā, suǒyǐ nánguò de kū le.', 'Vì cô ấy bị ốm, rất nhớ nhà, nên buồn quá khóc rồi.'],
      ['Minh', '她去医院看病了吗？', 'Tā qù yīyuàn kànbìng le ma?', 'Cô ấy đã đi bệnh viện khám chưa?'],
      ['Lan', '去了，医生给她开了一些药。', 'Qù le, yīshēng gěi tā kāi le yìxiē yào.', 'Đi rồi, bác sĩ kê cho cô ấy một ít thuốc.'],
      ['Minh', '咱们下课后一起去看看她吧。', 'Zánmen xiàkè hòu yìqǐ qù kànkan tā ba.', 'Tan học chúng mình cùng đi thăm cô ấy nhé.']
    ],
    gMeta: [
      ['Động từ + 了 + Số lượng/Định ngữ + Tân ngữ', 'Khi tân ngữ có định ngữ rõ ràng (一杯咖啡, 一本书), 了 đặt ngay sau động từ: 我买了一本书.'],
      ['因为…，所以… (Bởi vì…, cho nên…)', 'Trong tiếng Trung, 因为 và 所以 rất hay đi thành cặp cùng nhau trong 1 câu (khác tiếng Anh không dùng both because & so).']
    ],
    quiz: [
      ['"Tôi đã mua hai cuốn sách" nói đúng là:', ['我买了两本书。', '我买两本了书。', '我了买两本书。'], 0],
      ['Hỏi "Bạn bị sao thế?" nói ngắn gọn tự nhiên là:', ['你怎么了？', '你什么了？', '你为什么了？'], 0]
    ]
  },
  '28': {
    goal: 'Nối 2 hành động liên tiếp bằng "V1 + 了… 就 + V2" (làm xong A là làm B ngay), phân biệt "就 (nhanh/sớm)" vs "才 (chậm/muộn)" và "要是…就…".',
    dialog: [
      ['Lan', '你怎么这么早就来了？', 'Nǐ zěnme zhème zǎo jiù lái le?', 'Sao bạn đến sớm thế?'],
      ['Minh', '我吃了早饭就来了。你找到新房子了吗？', 'Wǒ chī le zǎofàn jiù lái le. Nǐ zhǎodào xīn fángzi le ma?', 'Tôi ăn sáng xong là đến ngay. Bạn tìm được nhà mới chưa?'],
      ['Lan', '还没呢，虽然看了几套，但是都不太满意。', 'Hái méi ne, suīrán kàn le jǐ tào, dànshì dōu bú tài mǎnyì.', 'Vẫn chưa, tuy xem mấy căn rồi nhưng đều chưa ưng lắm.'],
      ['Minh', '要是有合适的，我马上告诉你。', 'Yàoshi yǒu héshì de, wǒ mǎshàng gàosu nǐ.', 'Nếu có căn nào hợp, tôi báo cho bạn ngay.'],
      ['Lan', '太好了，谢谢你！', 'Tài hǎo le, xièxie nǐ!', 'Tốt quá, cảm ơn bạn!']
    ],
    gMeta: [
      ['V1 + 了 + (O) + 就 + V2', 'Dùng được cho cả quá khứ lẫn tương lai! Vd: 明天我下了班就去找你 (Mai tôi tan làm là đi tìm bạn ngay).'],
      ['就 (sớm, nhanh, dễ) ≠ 才 (muộn, lâu, khó)', '他七点就来了 (7 giờ anh ấy ĐÃ đến rồi — sớm) vs 他九点才来 (9 giờ anh ấy MỚI đến — muộn, và 才 KHÔNG đi với 了!).'],
      ['虽然…，但是… / 要是…，就…', 'Hai cặp liên từ xương sống của HSK 2–3, nhớ dùng đủ cả cặp cho chắc chắn.']
    ],
    quiz: [
      ['"Anh ấy 10 giờ tối mới về nhà" (muộn) điền từ nào: "他晚上十点___回家。"', ['就', '才', '了'], 1],
      ['"Tôi học xong là đi ăn cơm ngay" nói đúng là:', ['我下课了就去吃饭。', '我就下课了去吃饭。', '我下课才了去吃饭。'], 0]
    ]
  },
  '29': {
    goal: 'Dùng thành thạo Bổ ngữ kết quả ("V + 完/懂/对/错/见/到/开/好") để diễn tả kết quả cụ thể của hành động (nhìn thấy, nghe hiểu, làm xong…).',
    dialog: [
      ['Thầy', '今天的练习你都做完了吗？', 'Jīntiān de liànxí nǐ dōu zuò wán le ma?', 'Bài tập hôm nay em làm xong hết chưa?'],
      ['Minh', '都做完了，也差不多都做对了！', 'Dōu zuò wán le, yě chàbuduō dōu zuò duì le!', 'Làm xong hết rồi ạ, và gần như đều làm đúng cả!'],
      ['Thầy', '刚才那段录音你听懂了吗？', 'Gāngcái nà duàn lùyīn nǐ tīng dǒng le ma?', 'Đoạn ghi âm vừa nãy em nghe hiểu không?'],
      ['Minh', '听懂了大部分，只有两个生词没听清楚。', 'Tīng dǒng le dàbùfen, zhǐ yǒu liǎng ge shēngcí méi tīng qīngchu.', 'Nghe hiểu phần lớn, chỉ có 2 từ mới chưa nghe rõ.'],
      ['Thầy', '很好，回家再听一遍就完全懂了。', 'Hěn hǎo, huí jiā zài tīng yí biàn jiù wánquán dǒng le.', 'Rất tốt, về nhà nghe lại một lượt là hiểu hoàn toàn.']
    ],
    gMeta: [
      ['Động từ + 完/懂/对/错/见/到/清楚', 'Hành động + Kết quả ghép sát nhau như 1 khối: 听懂 (nghe hiểu), 看见 (nhìn thấy), 找到 (tìm thấy), 写错 (viết sai).'],
      ['Phủ định bổ ngữ kết quả: 没(有) + V + Kết quả', 'Phải dùng 没, KHÔNG dùng 不 (trừ câu giả định): 我没听懂 (Tôi nghe không hiểu), 我没找到 (Tôi không tìm thấy).']
    ],
    quiz: [
      ['"Tôi tìm thấy chìa khoá rồi" nói đúng là:', ['我找了到钥匙。', '我找到钥匙了。', '我到找钥匙了。'], 1],
      ['"Tôi nghe không hiểu câu này" nói tự nhiên là:', ['我听不懂了这句话。', '我没听懂这句话。', '我不听懂了这句话。'], 1]
    ]
  },
  '30': {
    goal: 'Tổng kết Quyển 2 (đạt chuẩn HSK 2): diễn tả thời lượng hành động ("学了半年了", "来了两个多月了") và hành động kéo dài đến hiện tại (hai chữ 了).',
    dialog: [
      ['Lan', '你来中国多长时间了？', 'Nǐ lái Zhōngguó duō cháng shíjiān le?', 'Bạn đến Trung Quốc bao lâu rồi?'],
      ['Minh', '我来了两个多月了。', 'Wǒ lái le liǎng ge duō yuè le.', 'Tôi đến được hơn hai tháng rồi.'],
      ['Lan', '你每天学习几个小时汉语？', 'Nǐ měitiān xuéxí jǐ ge xiǎoshí Hànyǔ?', 'Mỗi ngày bạn học tiếng Hán mấy tiếng?'],
      ['Minh', '我每天学三个小时，已经坚持两个月了。', 'Wǒ měitiān xué sān ge xiǎoshí, yǐjīng jiānchí liǎng ge yuè le.', 'Mỗi ngày tôi học 3 tiếng, đã kiên trì được 2 tháng rồi.'],
      ['Lan', '怪不得你进步这么快！加油！', 'Guàibude nǐ jìnbù zhème kuài! Jiāyóu!', 'Thảo nào bạn tiến bộ nhanh thế! Cố lên!']
    ],
    gMeta: [
      ['V + 了 + Thời lượng + 了 (vẫn đang tiếp diễn)', 'Hai chữ 了 cực kỳ quan trọng: 我学汉语学了两个月了 (Tôi học được 2 tháng rồi — và HIỆN VẪN ĐANG HỌC). Một chữ 了 (我学了两个月) thường hàm ý đã ngừng học.'],
      ['Số (<10) + Lượng từ + 多 + N', '两个多月 (hơn 2 tháng), 三个多小时 (hơn 3 tiếng). So với số tròn chục: 二十多个人 (hơn 20 người — 多 đứng trước lượng từ).']
    ],
    quiz: [
      ['"Tôi đã học tiếng Trung được hơn 2 tháng rồi (và vẫn đang học)" nói chuẩn nhất là:', ['我学了两个多月汉语了。', '我学汉语了两个多月。', '我两个多月学汉语。'], 0],
      ['"Hơn 3 tiếng đồng hồ" nói đúng là:', ['三多小时', '三个多小时', '多三个小时'], 1]
    ]
  }
};

/* Hợp nhất vào window.GTHN */
window.GTHN.forEach((book, bi) => {
  book.lessons.forEach(L => {
    const key = bi < 2 ? String(L.n) : 'q' + (bi + 1) + '-' + L.n;
    const t = TITLES[key];
    if (t) { L.titlePy = t[0]; L.titleVi = t[1]; }
    const lec = LECTURES[key];
    if (lec) {
      L.goal = lec.goal;
      L.dialog = lec.dialog;
      L.quiz = lec.quiz;
      if (lec.gMeta && L.g) {
        L.g.forEach((item, idx) => {
          const m = lec.gMeta[idx];
          if (m) { item[3] = m[0]; item[4] = m[1]; }
        });
      }
    }
  });
});
})();
