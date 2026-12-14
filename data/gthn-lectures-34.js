/* Bài giảng chi tiết Giáo trình Hán ngữ Quyển 3 & Quyển 4 (20 bài: q3-1..q3-10, q4-11..q4-20).
   Tự động hợp nhất vào window.GTHN khi nạp trang. */
(function () {
'use strict';
if (!window.GTHN) return;

const LECTURES = {
  /* ==================== QUYỂN 3 (BÀI 1–10) ==================== */
  'q3-1': {
    goal: 'So sánh hơn kém bằng câu chữ "比" và "没有", nói mức độ chênh lệch cụ thể ("比我大三岁", "贵得多") và dùng câu cảm thán "太…了 / 真…".',
    dialog: [
      ['Lan', '你喜欢流行音乐还是古典音乐？', 'Nǐ xǐhuan liúxíng yīnyuè háishi gǔdiǎn yīnyuè?', 'Bạn thích nhạc trẻ hay nhạc cổ điển?'],
      ['Minh', '我都喜欢，不过我比你更喜欢古典音乐。', 'Wǒ dōu xǐhuan, búguò wǒ bǐ nǐ gèng xǐhuan gǔdiǎn yīnyuè.', 'Tôi thích cả hai, nhưng tôi thích nhạc cổ điển hơn bạn.'],
      ['Lan', '今天比昨天冷多了，你多穿点儿衣服吧。', 'Jīntiān bǐ zuótiān lěng duō le, nǐ duō chuān diǎnr yīfu ba.', 'Hôm nay lạnh hơn hôm qua nhiều, bạn mặc thêm áo đi.'],
      ['Minh', '是啊，今天的气温比昨天低五度呢！', 'Shì a, jīntiān de qìwēn bǐ zuótiān dī wǔ dù ne!', 'Đúng thế, nhiệt độ hôm nay thấp hơn hôm qua 5 độ đấy!'],
      ['Lan', '今年冬天真冷啊！', 'Jīnnián dōngtiān zhēn lěng a!', 'Mùa đông năm nay lạnh thật đấy!']
    ],
    gMeta: [
      ['A + 比 + B + Tính từ (+ mức chênh lệch)', 'LỖI SỐ 1: TUYỆT ĐỐI KHÔNG dùng 很/非常 trước tính từ trong câu 比! Sai: 他比我很高 → Đúng: 他比我高得多 / 他比我高一点儿.'],
      ['A + 没有 + B + (这么/那么) + Tính từ', 'Nghĩa là "A không … bằng B". Không dùng 不比 trừ khi muốn phản bác lời đối phương.'],
      ['更 (hơn nữa) · 最 (nhất)', '更 đứng trước tính từ/động từ tâm lý (更喜欢); 最 luôn chỉ mức cao nhất (最好).'],
      ['A + 比 + B + Adj + 一点儿 / 得多 / Số lượng', 'Chênh lệch luôn đặt SAU tính từ: 大两岁 (lớn hơn 2 tuổi), 贵五十块 (đắt hơn 50 tệ).'],
      ['太 + Adj + 了！ / 真 + Adj + 啊！', 'Dùng để bộc lộ cảm xúc tự nhiên khi giao tiếp.']
    ],
    quiz: [
      ['Câu so sánh nào ĐÚNG ngữ pháp tiếng Trung?', ['今天比昨天很冷。', '今天比昨天冷得多。', '今天冷比昨天得多。'], 1],
      ['"Hôm nay không nóng bằng hôm qua" nói tự nhiên là:', ['今天没有昨天那么热。', '今天不比昨天很热。', '今天比昨天不热。'], 0]
    ]
  },
  'q3-2': {
    goal: 'So sánh ngang bằng với "A 跟 B 一样", diễn tả ý tăng tiến bằng cặp liên từ "不但…而且…" (không những… mà còn…).',
    dialog: [
      ['Minh', '你们那儿的冬天跟北京一样冷吗？', 'Nǐmen nàr de dōngtiān gēn Běijīng yíyàng lěng ma?', 'Mùa đông chỗ các bạn có lạnh giống Bắc Kinh không?'],
      ['Lan', '不一样，我们那儿没有北京这么冷，也不下雪。', 'Bù yíyàng, wǒmen nàr méiyǒu Běijīng zhème lěng, yě bú xià xuě.', 'Không giống, chỗ chúng tôi không lạnh như Bắc Kinh, cũng không có tuyết.'],
      ['Minh', '北京的秋天怎么样？', 'Běijīng de qiūtiān zěnmeyàng?', 'Mùa thu Bắc Kinh thế nào?'],
      ['Lan', '北京的秋天不但不冷不热，而且风景非常美！', 'Běijīng de qiūtiān búdàn bù lěng bú rè, érqiě fēngjǐng fēicháng měi!', 'Mùa thu Bắc Kinh không những không lạnh không nóng mà phong cảnh còn rất đẹp!']
    ],
    gMeta: [
      ['A + 跟/和 + B + (不)一样 + (Tính từ)', 'Lưu ý vị trí phủ định: A 跟 B 不一样 (A không giống B) hoặc A 跟 B 不一样高 (A không cao bằng B).'],
      ['不但…，而且… (cùng chủ ngữ: S + 不但…而且…)', 'Nếu 2 vế cùng chủ ngữ thì 不但 đứng SAU chủ ngữ; nếu 2 chủ ngữ khác nhau thì 不但 đứng ĐẦU câu: 不但我喜欢，他也喜欢.']
    ],
    quiz: [
      ['"Mùa hè Hà Nội nóng giống như Bắc Kinh" nói đúng là:', ['河内的夏天跟北京一样热。', '河内的夏天一样热跟北京。', '河内的夏天热跟北京一样。'], 0],
      ['Hai chủ ngữ KHÁC nhau, câu nào đặt "不但" đúng vị trí?', ['我不但喜欢吃河粉，而且他也喜欢。', '不但我喜欢吃河粉，而且他也喜欢。', '我喜欢不但吃河粉，而且他也喜欢。'], 1]
    ]
  },
  'q3-3': {
    goal: 'Báo trước sự việc sắp xảy ra bằng "快要…了 / 就要…了", biến tính từ thành trạng ngữ bằng "地 (de)" và dùng câu không chủ ngữ nói thời tiết.',
    dialog: [
      ['Lan', '你看，树叶都黄了，冬天快要到了。', 'Nǐ kàn, shùyè dōu huáng le, dōngtiān kuài yào dào le.', 'Bạn xem, lá cây vàng hết rồi, mùa đông sắp đến rồi.'],
      ['Minh', '是啊，天气越来越冷了。下星期就要考试了，你准备好了吗？', 'Shì a, tiānqì yuè lái yuè lěng le. Xià xīngqī jiù yào kǎoshì le, nǐ zhǔnbèi hǎo le ma?', 'Đúng thế, trời ngày càng lạnh. Tuần sau sắp thi rồi, bạn chuẩn bị xong chưa?'],
      ['Lan', '我正在认真地复习呢！', 'Wǒ zhèngzài rènzhēn de fùxí ne!', 'Tôi đang chăm chỉ ôn tập đây!'],
      ['Minh', '起风了，可能要下雨了，咱们快回去吧。', 'Qǐ fēng le, kěnéng yào xià yǔ le, zánmen kuài huíqu ba.', 'Nổi gió rồi, chắc sắp mưa đấy, chúng mình mau về thôi.']
    ],
    gMeta: [
      ['Trạng thái mới + 了', 'Nhấn mạnh sự chuyển biến: 树叶黄了 (lá đã chuyển vàng), 天黑了 (trời tối rồi).'],
      ['快(要)…了  vs  Thời gian cụ thể + 就要…了', 'LỖI HAY GẶP: Có mốc thời gian cụ thể (明天, 下个月, 八点) PHẢI dùng 就要…了, KHÔNG dùng 快要…了!'],
      ['Tính từ/Phó từ + 地 (de) + Động từ', 'Phân biệt 3 chữ de: 的 (trước danh từ), 地 (trước động từ), 得 (sau động từ).'],
      ['Động từ thời tiết + Danh từ (下雨了, 刮风了)', 'Không cần thêm chủ ngữ giả như "It rains" trong tiếng Anh.']
    ],
    quiz: [
      ['Có mốc thời gian cụ thể "明天", câu nào ĐÚNG?', ['明天快要考试了。', '明天就要考试了。', '快要明天考试了。'], 1],
      ['Điền chữ "de" đúng: "他高兴___笑了起来。" (Anh ấy vui vẻ cười lên)', ['的', '地', '得'], 1]
    ]
  },
  'q3-4': {
    goal: 'Làm chủ Bổ ngữ xu hướng đơn ("V + 来/去") dựa trên vị trí người nói và đặt đúng vị trí tân ngữ chỉ nơi chốn vs tân ngữ chỉ vật.',
    dialog: [
      ['Tài xế', '快上来吧，要开车了！', 'Kuài shànglai ba, yào kāichē le!', 'Mau lên xe đi, sắp chạy rồi!'],
      ['Minh', '等一下，我买瓶水就上去！', 'Děng yíxià, wǒ mǎi píng shuǐ jiù shàngqu!', 'Đợi một chút, tôi mua chai nước rồi lên ngay!'],
      ['Lan', '你顺便带两瓶水上来吧。', 'Nǐ shùnbiàn dài liǎng píng shuǐ shànglai ba.', 'Bạn tiện thể mang hai chai nước lên đây nhé.'],
      ['Minh', '好！对了，小王回宿舍去了吗？', 'Hǎo! Duì le, Xiǎo Wáng huí sùshè qù le ma?', 'Được! À, Tiểu Vương về ký túc xá rồi à?'],
      ['Lan', '嗯，他刚才进宿舍楼去了。', 'Ng, tā gāngcái jìn sùshè lóu qù le.', 'Ừ, cậu ấy vừa đi vào toà ký túc xá rồi.']
    ],
    gMeta: [
      ['Động từ + 来 (hướng VỀ phía người nói) / 去 (hướng RA XA người nói)', 'Đứng trên tầng gọi bạn lên: 上来 (lên đây); đứng dưới đất bảo bạn lên tầng: 上去 (lên kia).'],
      ['Tân ngữ NƠI CHỐN bắt buộc đứng TRƯỚC 来/去', 'Sai: 他回去了家 → Đúng: 他回家去了. Tân ngữ chỉ VẬT đứng trước hay sau đều được (带一本书来 / 带来一本书).']
    ],
    quiz: [
      ['Bạn đang ở TRONG phòng, gọi người ở ngoài bước vào, nói thế nào?', ['请进去！', '请进来！', '请来进！'], 1],
      ['"Anh ấy về trường rồi" đặt vị trí tân ngữ nơi chốn đúng là:', ['他回去了学校。', '他回学校去了。', '他去回学校了。'], 1]
    ]
  },
  'q3-5': {
    goal: 'Kể trải nghiệm trong quá khứ với "V + 过" (từng…), đếm số lần hành động bằng bổ ngữ động lượng ("一次、两遍") và dùng số thứ tự "第一".',
    dialog: [
      ['Lan', '你去过北京吗？', 'Nǐ qù guo Běijīng ma?', 'Bạn từng đi Bắc Kinh chưa?'],
      ['Minh', '去过两次，我非常喜欢那儿的烤鸭。', 'Qù guo liǎng cì, wǒ fēicháng xǐhuan nàr de kǎoyā.', 'Đi hai lần rồi, tôi rất thích vịt quay ở đó.'],
      ['Lan', '你听过钢琴协奏曲《黄河》吗？', 'Nǐ tīng guo gāngqín xiézòuqǔ "Huánghé" ma?', 'Bạn từng nghe bản hoà tấu piano "Hoàng Hà" chưa?'],
      ['Minh', '听过一遍，特别震撼！', 'Tīng guo yí biàn, tèbié zhènhàn!', 'Nghe một lượt rồi, cực kỳ ấn tượng!'],
      ['Lan', '我还没去过中国，真希望明年能去一次。', 'Wǒ hái méi qù guo Zhōngguó, zhēn xīwàng míngnián néng qù yí cì.', 'Tôi vẫn chưa từng đi Trung Quốc, mong năm sau đi được một chuyến.']
    ],
    gMeta: [
      ['V + 过 (khẳng định) · 没(有) + V + 过 (phủ định)', 'Khác với 了: khi phủ định V + 过 thì GIỮ NGUYÊN 过 (没去过, KHÔNG bỏ 过 như bỏ 了!).'],
      ['次 (số lần chung) · 遍 (một lượt từ đầu đến cuối)', 'Đại từ nhân xưng đứng TRƯỚC động lượng (找过他两次); danh từ thường đứng SAU (去过两次北京).'],
      ['第 + Số + (Lượng từ) + Danh từ', '第一名 (hạng nhất), 第二次 (lần thứ hai), 第三课 (bài thứ ba).']
    ],
    quiz: [
      ['Phủ định của "我吃过北京烤鸭" (Tôi từng ăn vịt quay Bắc Kinh) là:', ['我没吃北京烤鸭。', '我没吃过北京烤鸭。', '我不吃过北京烤鸭。'], 1],
      ['"Tôi đã tìm anh ấy hai lần" đặt vị trí đại từ "他" đúng là:', ['我找过两次他。', '我找过他两次。', '我两次找过他。'], 1]
    ]
  },
  'q3-6': {
    goal: 'Nhấn mạnh thời gian, địa điểm, phương thức của việc ĐÃ xảy ra bằng cấu trúc "是…的", dùng "一…就…" (hễ… là…) và lặp tính từ AA/AABB.',
    dialog: [
      ['Lan', '你是怎么来北京的？', 'Nǐ shì zěnme lái Běijīng de?', 'Bạn đến Bắc Kinh bằng cách nào thế?'],
      ['Minh', '我是坐飞机来的，跟朋友一起来的。', 'Wǒ shì zuò fēijī lái de, gēn péngyou yìqǐ lái de.', 'Tôi đi máy bay đến, đi cùng bạn bè.'],
      ['Lan', '你们是什么时候到的？', 'Nǐmen shì shénme shíhou dào de?', 'Các bạn đến lúc nào thế?'],
      ['Minh', '昨天晚上到的。一到酒店我就高高兴兴地去吃火锅了！', 'Zuótiān wǎnshang dào de. Yí dào jiǔdiàn wǒ jiù gāogāoxìngxìng de qù chī huǒguō le!', 'Tối hôm qua đến. Vừa tới khách sạn là tôi vui vẻ đi ăn lẩu ngay!']
    ],
    gMeta: [
      ['S + 是 + [Thời gian / Nơi chốn / Phương thức / Người] + V + 的', 'Chỉ dùng cho việc ĐÃ xảy ra. Trong câu khẳng định có thể lược 是, nhưng câu phủ định BẮT BUỘC giữ 不是 (我不是坐火车来的).'],
      ['一 + V1 + 就 + V2', 'Diễn tả 2 hành động xảy ra nối tiếp tức thì hoặc điều kiện tự nhiên: 一听就懂 (nghe cái hiểu ngay).'],
      ['AA (慢慢地) · AABB (高高兴兴地)', 'Tăng sắc thái miêu tả sinh động. Lưu ý: tính từ đã lặp thì KHÔNG dùng thêm 很!']
    ],
    quiz: [
      ['Để nhấn mạnh "Tôi đi MÁY BAY đến đây" (chuyện đã xảy ra), nói thế nào?', ['我是坐飞机来的。', '我坐飞机来了的。', '是我坐飞机来。'], 0],
      ['"Hễ uống cà phê là tôi không ngủ được" nói đúng là:', ['我一喝咖啡就睡不着。', '我喝一咖啡就睡不着。', '我一喝咖啡才睡不着。'], 0]
    ]
  },
  'q3-7': {
    goal: 'Đưa tân ngữ lên đầu câu làm chủ đề ("我的护照你找到了没有") và thành thạo 4 bổ ngữ kết quả thiết yếu: 在, 着 (zháo), 好, 成.',
    dialog: [
      ['Minh', '我的护照你找到了没有？', 'Wǒ de hùzhào nǐ zhǎodào le méiyǒu?', 'Hộ chiếu của tôi bạn tìm thấy chưa?'],
      ['Lan', '找到了！我就放在书桌上了。', 'Zhǎodào le! Wǒ jiù fàng zài shūzhuō shang le.', 'Tìm thấy rồi! Tôi để ngay trên bàn học ấy.'],
      ['Minh', '太好了！昨晚看足球比赛，很晚才睡着，早上找了半天。', 'Tài hǎo le! Zuówǎn kàn zúqiú bǐsài, hěn wǎn cái shuìzháo, zǎoshang zhǎo le bàntiān.', 'May quá! Tối qua xem bóng đá, muộn lắm mới ngủ được, sáng nay tìm mãi.'],
      ['Lan', '饭已经做好了，快吃吧。对了，这篇文章你能翻译成越南语吗？', 'Fàn yǐjīng zuò hǎo le, kuài chī ba. Duì le, zhè piān wénzhāng nǐ néng fānyì chéng Yuènányǔ ma?', 'Cơm nấu xong rồi, mau ăn đi. À, bài viết này bạn dịch sang tiếng Việt được không?']
    ],
    gMeta: [
      ['Tân ngữ (chủ đề) + Chủ ngữ + Động từ…', 'Rất tự nhiên khi cả hai đều biết vật đang nói: 这本书我看完了 (Cuốn sách này tôi đọc xong rồi).'],
      ['Động từ + 在 + Nơi chốn', 'CHÚ Ý: 放在桌子上 (đặt lên bàn — kết quả ở trên bàn), KHÁC với 在桌子上放 (đứng trên bàn để đặt).'],
      ['Động từ + 着 (zháo): đạt được mục đích', 'Đọc là zháo (thanh 2), khác trợ từ zhe! 睡着 (ngủ được), 买着 (mua được), 找着 (tìm thấy).'],
      ['Động từ + 好 (xong xuôi, ổn thoả)', '准备好 (chuẩn bị xong), 穿好 (mặc chỉnh tề), 商量好 (bàn bạc xong).'],
      ['Động từ + 成 + Kết quả biến đổi', '翻译成汉语 (dịch thành tiếng Hán), 写成 (viết thành), 变成 (biến thành).']
    ],
    quiz: [
      ['"Chìa khoá của tôi để trên bàn" nói đúng cấu trúc bổ ngữ kết quả 在 là:', ['我的钥匙在桌子上放。', '我的钥匙放在桌子上。', '我的钥匙放桌子上在。'], 1],
      ['Trong từ "睡着 (ngủ được)", chữ 着 đọc là gì?', ['zhe (thanh nhẹ)', 'zháo (thanh 2)', 'zhe (thanh 4)'], 1]
    ]
  },
  'q3-8': {
    goal: 'Diễn tả việc không may/bị tác động bằng câu bị động (có 被 và không có 被), lặp lượng từ ("天天、个个") và cấu trúc "一天比一天".',
    dialog: [
      ['Lan', '你的眼镜怎么了？', 'Nǐ de yǎnjìng zěnme le?', 'Kính mắt của bạn bị sao thế?'],
      ['Minh', '别提了！今天倒霉得很，眼镜摔坏了，手机也差点儿被人偷了。', 'Bié tí le! Jīntiān dǎoméi de hěn, yǎnjìng shuāi huài le, shǒujī yě chàdiǎnr bèi rén tōu le.', 'Đừng nhắc nữa! Hôm nay xui hết sức, kính bị rơi vỡ, điện thoại cũng suýt bị người ta móc mất.'],
      ['Lan', '啊？你没事吧？最近天气一天比一天冷，出门要多小心啊。', 'À? Nǐ méi shì ba? Zuìjìn tiānqì yì tiān bǐ yì tiān lěng, chūmén yào duō xiǎoxīn a.', 'Hả? Bạn không sao chứ? Dạo này trời ngày càng lạnh, ra ngoài cẩn thận nhé.'],
      ['Minh', '没事，谢谢关心。还好电脑没摔坏。', 'Méi shì, xièxie guānxīn. Hái hǎo diànnǎo méi shuāi huài.', 'Không sao, cảm ơn bạn quan tâm. May mà laptop không bị rơi hỏng.']
    ],
    gMeta: [
      ['Vật bị tác động + Động từ + Kết quả (Bị động ý nghĩa)', 'Người Trung Quốc thích dùng bị động KHÔNG 被 cho đồ vật: 饭做好了, 衣服洗干净了, 眼镜摔坏了.'],
      ['A + 被 + (B) + Động từ + Thành phần khác', 'Động từ trong câu 被 không đứng trơ trọi (phải có 了, bổ ngữ…). Phó từ phủ định 没 đặt TRƯỚC 被: 没被偷.'],
      ['Lượng từ lặp (天天, 个个, 件件) + 都', 'Mang nghĩa "mỗi… đều…": 他天天都锻炼 (Ngày nào anh ấy cũng tập thể dục).'],
      ['一天比一天 / 一年比一年 + Tính từ', 'Diễn tả mức độ tăng dần theo thời gian (không cần thêm 很).']
    ],
    quiz: [
      ['"Xe đạp của tôi bị người ta lấy trộm rồi" nói đúng là:', ['我的自行车被人偷了。', '我的自行车被偷人了。', '被人我的自行车偷了。'], 0],
      ['Trong câu phủ định chữ 被, chữ "没" đặt ở đâu?', ['Sau động từ (被人偷没)', 'Trước chữ 被 (没被人偷)', 'Sau chữ 被 (被没偷)'], 1]
    ]
  },
  'q3-9': {
    goal: 'Sử dụng Bổ ngữ xu hướng kép ("拿出来、站起来、跑过去"), đặt đúng tân ngữ nơi chốn và hiểu nghĩa "bắt đầu" của "起来".',
    dialog: [
      ['Minh', '糟了！我的车钥匙忘拔下来了！', 'Zāo le! Wǒ de chē yàoshi wàng bá xiàlai le!', 'Chết rồi! Chìa khoá xe tôi quên rút ra rồi!'],
      ['Lan', '那你快跑下楼去看看吧！', 'Nà nǐ kuài pǎo xià lóu qù kànkan ba!', 'Thế bạn mau chạy xuống lầu xem ngay đi!'],
      ['Minh', '（过了一会儿）找到了，保安帮我收起来了。', '(Guò le yíhuìr) Zhǎodào le, bǎo\'ān bāng wǒ shōu qǐlai le.', '(Một lát sau) Tìm thấy rồi, chú bảo vệ cất giữ hộ tôi.'],
      ['Lan', '哈哈，太好了！听到这个消息，大家都笑起来了。', 'Hāhā, tài hǎo le! Tīngdào zhège xiāoxi, dàjiā dōu xiào qǐlai le.', 'Haha, may quá! Nghe tin này mọi người đều bật cười rồi.']
    ],
    gMeta: [
      ['Động từ + 上/下/进/出/回/过/起 + 来/去', 'Biểu thị đồng thời phương hướng hành động (lên/xuống/vào/ra) và hướng về phía người nói (来/去).'],
      ['Động từ + 上/下/进/出/回 + Nơi chốn + 来/去', 'Nơi chốn LUÔN kẹp ở giữa: 跑进教室来 (chạy vào lớp), 走下楼去 (đi xuống lầu).'],
      ['Động từ/Tính từ + 起来 (bắt đầu và tiếp diễn)', '笑起来 (bật cười), 下起雨来 (bắt đầu đổ mưa — chú ý tân ngữ 雨 kẹp giữa 起 và 来!).']
    ],
    quiz: [
      ['"Cô ấy chạy vào phòng học rồi" (người nói đang ở trong lớp) nói đúng là:', ['她跑进来教室了。', '她跑进教室来了。', '她跑来进教室了。'], 1],
      ['"Trời bắt đầu đổ mưa rồi" dùng cấu trúc 起来 đúng là:', ['下起雨来了。', '下起来雨了。', '起来下雨了。'], 0]
    ]
  },
  'q3-10': {
    goal: 'Tổng kết Quyển 3: diễn tả trạng thái đang duy trì với "V + 着", miêu tả cảnh vật bằng câu tồn hiện ("墙上挂着一幅画") và hành động song song "V1 着 V2".',
    dialog: [
      ['Lan', '会议厅的门开着呢，里面有人吗？', 'Huìyìtīng de mén kāi zhe ne, lǐmian yǒu rén ma?', 'Cửa phòng hội nghị đang mở kìa, bên trong có ai không?'],
      ['Minh', '有，桌子上放着电脑和文件，王经理正等着我们呢。', 'Yǒu, zhuōzi shang fàng zhe diànnǎo hé wénjiàn, Wáng jīnglǐ zhèng děng zhe wǒmen ne.', 'Có, trên bàn đang để máy tính và tài liệu, giám đốc Vương đang đợi chúng ta đấy.'],
      ['Lan', '他今天穿着一件蓝色衬衫，看起来很精神。', 'Tā jīntiān chuān zhe yí jiàn lánsè chènshān, kàn qǐlai hěn jīngshen.', 'Hôm nay anh ấy mặc một chiếc sơ mi xanh lam, trông rất phong độ.'],
      ['Minh', '咱们快进去吧，别让他站着等太久。', 'Zánmen kuài jìnqu ba, bié ràng tā zhàn zhe děng tài jiǔ.', 'Chúng mình mau vào thôi, đừng để anh ấy đứng đợi lâu quá.']
    ],
    gMeta: [
      ['V + 着 (trạng thái duy trì) · Phủ định: 没(有) + V + 着', 'Khác với 正在 (đang diễn ra hành động): 穿衣服 (đang mặc vào) vs 穿着衣服 (đang trong trạng thái mặc trên người).'],
      ['Nơi chốn (không có 在!) + V + 着 + Vật/Người (không xác định)', 'LỖI HAY GẶP: Câu tồn hiện KHÔNG có chữ 在 ở đầu! Sai: 在桌子上放着一本书 → Đúng: 桌子上放着一本书.'],
      ['V1 + 着 + (O1) + V2', 'Làm V2 trong tư thế/trạng thái của V1: 笑着说 (cười nói), 听着音乐学习 (vừa nghe nhạc vừa học).']
    ],
    quiz: [
      ['"Trên tường đang treo một bức ảnh" nói đúng câu tồn hiện là:', ['在墙上挂着一张照片。', '墙上挂着一张照片。', '一张照片挂着墙上。'], 1],
      ['"Anh ấy cười nói với tôi" nói tự nhiên nhất là:', ['他笑着对我说。', '他笑说对我。', '他对说笑着我。'], 0]
    ]
  },

  /* ==================== QUYỂN 4 (BÀI 11–20) ==================== */
  'q4-11': {
    goal: 'Dùng câu tồn hiện chỉ sự xuất hiện/biến mất ("前边开过来一辆空车"), diễn tả biến đổi theo thời gian bằng "越来越" và "越 A 越 B".',
    dialog: [
      ['Lan', '快看，前边开过来一辆空出租车！', 'Kuài kàn, qiánbian kāi guòlai yí liàng kōng chūzūchē!', 'Mau nhìn kìa, phía trước có một chiếc taxi trống đang chạy tới!'],
      ['Minh', '太好了！现在河内的交通越来越堵，打车真不容易。', 'Tài hǎo le! Xiànzài Hénèi de jiāotōng yuè lái yuè dǔ, dǎchē zhēn bù róngyì.', 'May quá! Giờ giao thông Hà Nội ngày càng tắc, bắt xe thật không dễ.'],
      ['Lan', '你最近汉语越说越流利了，真佩服你！', 'Nǐ zuìjìn Hànyǔ yuè shuō yuè liúlì le, zhēn pèifú nǐ!', 'Dạo này bạn nói tiếng Hán càng nói càng trôi chảy, thật khâm phục!'],
      ['Minh', '汉语越学越有意思，而且我们楼里新搬来了一家中国邻居，我常跟他们聊天。', 'Hànyǔ yuè xué yuè yǒu yìsi, érqiě wǒmen lóu li xīn bān lái le yì jiā Zhōngguó línjū, wǒ cháng gēn tāmen liáotiān.', 'Tiếng Hán càng học càng thấy hay, hơn nữa toà nhà tôi mới có một nhà hàng xóm Trung Quốc chuyển đến, tôi hay trò chuyện với họ.']
    ],
    gMeta: [
      ['Nơi chốn + V + Bổ ngữ / 了 + Người/Vật (số lượng)', 'Không dùng 在 ở đầu câu! Diễn tả sự xuất hiện (搬来了一家邻居) hoặc biến mất (飞走了一只鸟).'],
      ['越来越 + Tính từ / Động từ tâm lý (không dùng 很!)', 'Sai: 越来越很热 → Đúng: 越来越热 (ngày càng nóng).'],
      ['越 + A + 越 + B (Càng A càng B)', '雨越下越大 (Mưa càng rơi càng to), 越忙越要注意身体 (Càng bận càng phải chú ý sức khoẻ).']
    ],
    quiz: [
      ['Câu nào SAI ngữ pháp?', ['天气越来越冷了。', '天气越来越很冷了。', '汉语越学越有意思。'], 1],
      ['"Tiếng Trung càng nói càng tốt" nói đúng là:', ['汉语越说越好。', '汉语越来越说好。', '汉语说越好越。'], 0]
    ]
  },
  'q4-12': {
    goal: 'Chinh phục "Câu chữ 把 (1)" — ngữ pháp cốt lõi của HSK 3–4 để diễn tả việc xử lý, tác động làm thay đổi vị trí/trạng thái của một sự vật cụ thể.',
    dialog: [
      ['Minh', '春节快到了，为什么中国人要把"福"字倒贴在门上？', 'Chūnjié kuài dào le, wèishénme Zhōngguórén yào bǎ "Fú" zì dào tiē zài mén shang?', 'Tết sắp đến rồi, sao người Trung Quốc lại dán ngược chữ "Phúc" lên cửa?'],
      ['Lan', '因为"倒"和"到"同音，"福倒了"听起来就像"福到了"！', 'Yīnwèi "dào" hé "dào" tóngyīn, "fú dào le" tīng qǐlai jiù xiàng "fú dào le"!', 'Vì chữ "đảo (ngược)" và "đáo (đến)" đồng âm, "Phúc ngược" nghe như "Phúc đến rồi"!'],
      ['Minh', '真有意思！我们先把客厅打扫干净，再把对联贴在门两边吧。', 'Zhēn yǒu yìsi! Wǒmen xiān bǎ kètīng dǎsǎo gānjìng, zài bǎ duìlián tiē zài mén liǎngbiān ba.', 'Thú vị thật! Mình dọn sạch phòng khách trước rồi dán câu đối hai bên cửa nhé.'],
      ['Lan', '好，我把桌椅布置好，差不多家家都在准备过年了！', 'Hǎo, wǒ bǎ zhuōyǐ bùzhì hǎo, chàbuduō jiājiā dōu zài zhǔnbèi guònián le!', 'Được, tôi xếp bàn ghế ngay ngắn, gần như nhà nào cũng đang chuẩn bị đón Tết rồi!']
    ],
    gMeta: [
      ['S + 把 + Tân ngữ (xác định) + Động từ + Thành phần khác', 'QUY TẮC BẮT BUỘC: 1) Tân ngữ sau 把 phải xác định; 2) Động từ KHÔNG ĐƯỢC đứng trơ trọi (phải có bổ ngữ, 了, hoặc lặp lại). Sai: 我把书看 → Đúng: 我把书看完了.'],
      ['S + 把 + O + V + 在 / 到 + Nơi chốn', 'BẮT BUỘC dùng câu 把 khi chuyển vật tới vị trí cụ thể: 把车停在门口 (đỗ xe ở cửa), 把东西搬到楼上 (chuyển đồ lên lầu).'],
      ['S + 把 + O + V + 成 + Kết quả mới', '把这篇文章翻译成汉语 (dịch bài này sang tiếng Hán).']
    ],
    quiz: [
      ['Câu chữ 把 nào ĐÚNG ngữ pháp?', ['我把房间打扫。', '我把房间打扫干净了。', '我打扫把房间干净了。'], 1],
      ['"Bạn để hành lý ở đây nhé" nói đúng là:', ['你把行李放在这儿吧。', '你放在这儿把行李吧。', '你把行李放这儿。'], 0]
    ]
  },
  'q4-13': {
    goal: 'Hoàn thiện câu chữ 把 (2): dùng với động từ trao tặng/giao nộp ("把护照给我"), bổ ngữ xu hướng kép và đặt đúng vị trí phó từ phủ định/năng nguyện.',
    dialog: [
      ['Nhân viên', '您好，请把护照和机票给我。', 'Nínhǎo, qǐng bǎ hùzhào hé jīpiào gěi wǒ.', 'Xin chào, vui lòng đưa hộ chiếu và vé máy bay cho tôi.'],
      ['Minh', '给您。我可以把这个箱子带上飞机吗？', 'Gěi nín. Wǒ kěyǐ bǎ zhège xiāngzi dài shàng fēijī ma?', 'Gửi chị. Tôi có thể mang vali này lên máy bay không?'],
      ['Nhân viên', '有点儿超重，您必须把箱子托运了，请别把贵重物品放在里面。', 'Yǒudiǎnr chāozhòng, nín bìxū bǎ xiāngzi tuōyùn le, qǐng bié bǎ guìzhòng wùpǐn fàng zài lǐmian.', 'Hơi quá cân, anh bắt buộc phải ký gửi vali, đừng để đồ quý giá bên trong nhé.'],
      ['Minh', '好的，我已经把电脑和护照拿出来了。', 'Hǎo de, wǒ yǐjīng bǎ diànnǎo hé hùzhào ná chūlai le.', 'Vâng, tôi đã lấy máy tính và hộ chiếu ra ngoài rồi.']
    ],
    gMeta: [
      ['S + 把 + O + V + 给 / 送给 / 借给 + Người', '把护照给我 (đưa hộ chiếu cho tôi), 把消息告诉他 (báo tin cho anh ấy).'],
      ['Phủ định (不/没/别) & Năng nguyện (想/要/可以) đứng TRƯỚC 把', 'LỖI KINH ĐIỂN: Sai: 我把作业没做完 → Đúng: 我没把作业做完 (Tôi chưa làm xong bài tập).']
    ],
    quiz: [
      ['"Đừng quên mang hộ chiếu!" viết bằng câu chữ 把 đúng là:', ['你把护照别忘了！', '你别把护照忘了！', '别把你护照忘了！'], 1],
      ['"Tôi chưa gửi bức thư đó đi" nói đúng là:', ['我把那封信没寄出去。', '我没把那封信寄出去。', '我没寄把那封信出去。'], 1]
    ]
  },
  'q4-14': {
    goal: 'Thành thạo câu bị động với "被 / 叫 / 让" (phân biệt khi nào có thể bỏ tác nhân gây ra hành động) và dùng phó từ "又" chỉ sự lặp lại.',
    dialog: [
      ['Lan', '你的腿怎么受伤了？', 'Nǐ de tuǐ zěnme shòushāng le?', 'Chân bạn sao bị thương thế?'],
      ['Minh', '昨天骑车太快，腿被一辆自行车撞伤了，还好不严重。', 'Zuótiān qíchē tài kuài, tuǐ bèi yí liàng zìxíngchē zhuàng shāng le, hái hǎo bù yánzhòng.', 'Hôm qua đạp xe nhanh quá, chân bị một chiếc xe đạp đâm bị thương, may mà không nặng.'],
      ['Lan', '我的钱包上周也被人偷走了，咱们最近怎么这么倒霉！', 'Wǒ de qiánbāo shàng zhōu yě bèi rén tōu zǒu le, zánmen zuìjìn zěnme zhème dǎoméi!', 'Ví tiền của tôi tuần trước cũng bị người ta trộm mất, sao dạo này mình xui thế!'],
      ['Minh', '今天又下雨了，路面滑，你回家千万小心！', 'Jīntiān yòu xià yǔ le, lùmiàn huá, nǐ huí jiā qiānwàn xiǎoxīn!', 'Hôm nay lại mưa nữa, mặt đường trơn, bạn về nhà nhất định cẩn thận nhé!']
    ],
    gMeta: [
      ['A + 被 + (B) + V + Thành phần khác  |  A + 叫/让 + B (BẮT BUỘC có B!) + V + …', 'Khác biệt quan trọng: 被 có thể bỏ B (钱包被偷了), nhưng 叫 và 让 BẮT BUỘC phải nêu B (钱包让人偷了).'],
      ['又 + Động từ (đã lặp lại hoặc chắc chắn lặp lại theo quy luật)', '明天又是星期一了 (Ngày mai lại là thứ Hai rồi — quy luật tất yếu nên dùng 又).']
    ],
    quiz: [
      ['Câu bị động nào SAI ngữ pháp (thiếu tác nhân)?', ['我的手机被偷了。', '我的手机让偷了。', '我的手机让人偷了。'], 1],
      ['"Hôm nay lại tắc đường rồi" (đã xảy ra) dùng từ nào?', ['今天再堵车了。', '今天又堵车了。', '今天才堵车了。'], 1]
    ]
  },
  'q4-15': {
    goal: 'Diễn tả khả năng đạt được kết quả hay không bằng Bổ ngữ khả năng (1): "V + 得/不 + Kết quả" ("看得懂 / 听不懂"), "V + 得了/不了" và "V + 得下/不下".',
    dialog: [
      ['Minh', '你喜欢看京剧吗？', 'Nǐ xǐhuan kàn Jīngjù ma?', 'Bạn có thích xem Kinh kịch không?'],
      ['Lan', '动作我看得懂，但是唱词我听不懂。', 'Dòngzuò wǒ kàn de dǒng, dànshì chàngcí wǒ tīng bu dǒng.', 'Động tác thì tôi xem hiểu, nhưng lời hát thì tôi nghe không hiểu.'],
      ['Minh', '这么多菜，我们两个人吃得完吗？', 'Zhème duō cài, wǒmen liǎng ge rén chī de wán ma?', 'Nhiều món thế này, hai người mình ăn hết nổi không?'],
      ['Lan', '吃不了！我吃得太饱了，一点儿也吃不下了。', 'Chī bu liǎo! Wǒ chī de tài bǎo le, yìdiǎnr yě chī bu xià le.', 'Ăn không hết nổi đâu! Tôi no quá rồi, không nhét thêm được miếng nào nữa.']
    ],
    gMeta: [
      ['V + 得 + Kết quả (có thể)  /  V + 不 + Kết quả (không thể)', 'Thường dùng dạng phủ định (听不懂, 找不到, 买不到) hoặc câu hỏi (看得清楚吗?). Không dùng chung với câu 把!'],
      ['V + 得了 (liǎo) / 不了 (liǎo): có thể hoàn thành/chịu nổi không', 'Chữ 了 ở đây đọc là liǎo (thanh 3)! 忘不了 (không quên nổi), 去不了 (không đi được).'],
      ['V + 得下 / 不下: sức chứa có đủ không', '坐得下 (ngồi đủ chỗ), 放不下 (để không vừa), 吃不下 (ăn không vô nữa).']
    ],
    quiz: [
      ['Trong cụm "受不了 (không chịu nổi)", chữ 了 đọc là gì?', ['le (thanh nhẹ)', 'liǎo (thanh 3)', 'lè (thanh 4)'], 1],
      ['"Phòng này ngồi không đủ 50 người" nói đúng là:', ['这个房间坐不下五十个人。', '这个房间不坐下五十个人。', '这个房间坐没下五十个人。'], 0]
    ]
  },
  'q4-16': {
    goal: 'Mở rộng Bổ ngữ khả năng với xu hướng kép ("爬得上去 / 爬不上去"), phân biệt bổ ngữ khả năng vs bổ ngữ trạng thái và dùng "只要…就…".',
    dialog: [
      ['Lan', '这座山这么高，你爬得上去吗？', 'Zhè zuò shān zhème gāo, nǐ pá de shàngqu ma?', 'Ngọn núi này cao thế, bạn leo lên nổi không?'],
      ['Minh', '没问题！只要慢慢爬，就一定爬得上去。', 'Méi wèntí! Zhǐyào mànman pá, jiù yídìng pá de shàngqu.', 'Không vấn đề! Chỉ cần leo từ từ là nhất định leo lên được.'],
      ['Lan', '我腿有点儿酸，恐怕爬不动了。', 'Wǒ tuǐ yǒudiǎnr suān, kǒngpà pá bu dòng le.', 'Chân tôi hơi mỏi, e rằng leo không nổi nữa rồi.'],
      ['Minh', '咱们休息十分钟再走，山顶的风景一定很美！', 'Zánmen xiūxi shí fēnzhōng zài zǒu, shāndǐng de fēngjǐng yídìng hěn měi!', 'Mình nghỉ 10 phút rồi đi tiếp, cảnh trên đỉnh núi chắc chắn rất đẹp!']
    ],
    gMeta: [
      ['V + 得/不 + Xu hướng (爬得上去, 拿不出来, 回得来)', 'Hỏi chính phản: 爬得上去爬不上去？ hoặc gọn hơn: 爬得上去吗？'],
      ['Khả năng (V得/不+R) ≠ Trạng thái (V得+很+Adj)', 'Mẹo nhận diện: có 很/真/太 trước tính từ là Bổ ngữ trạng thái (说得很好); đối lập trực tiếp 得/不 là Khả năng (听得清/听不清).'],
      ['只要 + Điều kiện đủ + 就 + Kết quả', 'Chỉ cần A là B (dễ đạt). Đối lập với 只有…才… (điều kiện duy nhất, bài 17).']
    ],
    quiz: [
      ['"Cái bàn này nặng quá, tôi khiêng không nổi" nói đúng là:', ['这张桌子太重了，我搬不动。', '这张桌子太重了，我不搬动。', '这张桌子太重了，我搬得不动。'], 0],
      ['Điền cặp liên từ đúng: "___每天坚持练习，___一定能说好汉语。"', ['只要…就…', '因为…就…', '虽然…就…'], 0]
    ]
  },
  'q4-17': {
    goal: 'Hiểu nghĩa mở rộng cực hay dùng trong giao tiếp của bổ ngữ xu hướng ("想起来" nhớ ra, "听出来" nghe ra, "坚持下去" kiên trì tiếp) và phân biệt "只有…才…".',
    dialog: [
      ['Minh', '我想起来了！那个人就是去年教我们口语的李老师！', 'Wǒ xiǎng qǐlai le! Nàge rén jiùshì qùnián jiāo wǒmen kǒuyǔ de Lǐ lǎoshī!', 'Tôi nhớ ra rồi! Người đó chính là thầy Lý dạy khẩu ngữ năm ngoái!'],
      ['Lan', '难怪我觉得他看起来很面熟，一听声音就听出来了。', 'Nánguài wǒ juéde tā kàn qǐlai hěn miànshú, yì tīng shēngyīn jiù tīng chūlai le.', 'Thảo nào tôi thấy trông quen lắm, vừa nghe giọng là nhận ra ngay.'],
      ['Minh', '学外语有时候会觉得累，但一定要坚持下去。', 'Xué wàiyǔ yǒu shíhou huì juéde lèi, dàn yídìng yào jiānchí xiàqu.', 'Học ngoại ngữ đôi lúc thấy mệt, nhưng nhất định phải kiên trì tiếp tục.'],
      ['Lan', '对，只有每天多听多说，才能真正流利起来！', 'Duì, zhǐyǒu měitiān duō tīng duō shuō, cái néng zhēnzhèng liúlì qǐlai!', 'Đúng, chỉ có nghe nói nhiều mỗi ngày mới thực sự lưu loát lên được!']
    ],
    gMeta: [
      ['起来 (nhớ ra / trông có vẻ / bắt đầu) · 出来 (nhận ra / làm ra) · 下去 (tiếp tục)', '想起来 (nhớ ra chuyện cũ) ≠ 想起 (nghĩ tới); 看起来 (trông có vẻ); 听出来 (nghe là nhận ra).'],
      ['坚持下去 (kiên trì tiếp) · 认出来 (nhận diện ra)', 'Rất hay gặp trong đề đọc hiểu HSK 4–5!'],
      ['只有 + Điều kiện DUY NHẤT + 才 + Kết quả', 'Nhấn mạnh không có cách nào khác! Luôn đi với 才 (KHÔNG đi với 就).']
    ],
    quiz: [
      ['"Tôi cuối cùng cũng nhớ ra tên anh ấy rồi" nói đúng là:', ['我终于想下来他的名字了。', '我终于想起来他的名字了。', '我终于想下去他的名字了。'], 1],
      ['Điền từ đi cặp với "只有": "只有努力工作，___能取得成功。"', ['就', '才', '也'], 1]
    ]
  },
  'q4-18': {
    goal: 'Dùng đại từ nghi vấn phiếm chỉ ("什么都喜欢", "谁也不知道"), làm hai việc cùng lúc với "一边…一边…" và trình bày quy trình bằng "先…再…然后…最后…".',
    dialog: [
      ['Lan', '寒假你打算去哪儿旅行？', 'Hánjià nǐ dǎsuàn qù nǎr lǚxíng?', 'Kỳ nghỉ đông bạn định đi đâu du lịch?'],
      ['Minh', '哪儿我都没决定，不过只要有山有水，什么地方我都喜欢。', 'Nǎr wǒ dōu méi juédìng, búguò zhǐyào yǒu shān yǒu shuǐ, shénme dìfang wǒ dōu xǐhuan.', 'Tôi chưa quyết định đi đâu, nhưng chỉ cần có núi có nước thì chỗ nào tôi cũng thích.'],
      ['Lan', '我打算先去成都看大熊猫，再去西安看兵马俑，最后回河内过年。', 'Wǒ dǎsuàn xiān qù Chéngdū kàn dàxióngmāo, zài qù Xī\'ān kàn Bīngmǎyǒng, zuìhòu huí Hénèi guònián.', 'Tôi định đi Thành Đô xem gấu trúc trước, rồi đi Tây An xem đội quân đất nung, cuối cùng về Hà Nội ăn Tết.'],
      ['Minh', '太棒了！路上你可以一边欣赏风景，一边练习汉语！', 'Tài bàng le! Lùshang nǐ kěyǐ yìbiān xīnshǎng fēngjǐng, yìbiān liànxí Hànyǔ!', 'Tuyệt quá! Trên đường bạn có thể vừa ngắm cảnh vừa luyện tiếng Hán!']
    ],
    gMeta: [
      ['谁 / 什么 / 哪儿 / 怎么 + 都 / 也 + Vị ngữ', 'Biểu thị "bất cứ ai/cái gì/đâu cũng…": 我什么都吃 (Tôi ăn gì cũng được), 我哪儿也不想去 (Tôi chẳng muốn đi đâu cả).'],
      ['一边 + V1 + 一边 + V2', 'Hai hành động diễn ra ĐỒNG THỜI bởi cùng một chủ ngữ: 一边喝茶一边聊天.'],
      ['先…，再/又…，然后…，最后…', 'Bộ khung vàng để kể chuyện hoặc trình bày quy trình trong bài nói/viết HSK 4–5!']
    ],
    quiz: [
      ['"Chuyện này chẳng ai biết cả" nói tự nhiên nhất là:', ['这件事谁也不知道。', '这件事知道谁也不。', '这件事不谁知道。'], 0],
      ['"Vừa nghe nhạc vừa chạy bộ" nói đúng là:', ['一边听音乐，一边跑步。', '先听音乐，最后跑步。', '不但听音乐，一边跑步。'], 0]
    ]
  },
  'q4-19': {
    goal: 'Nói gọn tự nhiên như người bản xứ bằng câu ghép không cần liên từ ("有困难找警察", "去不去都行") và bổ ngữ trạng thái miêu tả mức độ cao ("忙得连饭都忘了吃").',
    dialog: [
      ['Lan', '听说在北京遇到麻烦，大家常说"有困难找警察"，是真的吗？', 'Tīngshuō zài Běijīng yùdào máfan, dàjiā cháng shuō "yǒu kùnnan zhǎo jǐngchá", shì zhēn de ma?', 'Nghe nói ở Bắc Kinh gặp rắc rối mọi người hay nói "có khó khăn tìm cảnh sát", thật không?'],
      ['Minh', '是真的！上次我迷路了，急得满头大汗，多亏一位警察叔叔帮我指路。', 'Shì zhēn de! Shàng cì wǒ mílù le, jí de mǎntóu dàhàn, duōkuī yí wèi jǐngchá shūshu bāng wǒ zhǐlù.', 'Thật đấy! Lần trước tôi bị lạc, lo đến vã mồ hôi, may nhờ một chú cảnh sát chỉ đường giúp.'],
      ['Lan', '你最近工作怎么样？听说项目快上线了。', 'Nǐ zuìjìn gōngzuò zěnmeyàng? Tīngshuō xiàngmù kuài shàngxiàn le.', 'Dạo này công việc bạn thế nào? Nghe nói dự án sắp chạy chính thức rồi.'],
      ['Minh', '嗯，忙得连午饭都差点儿忘了吃，不过总算顺利完成了！', 'Ng, máng de lián wǔfàn dōu chàdiǎnr wàng le chī, búguò zǒngsuàn shùnlì wánchéng le!', 'Ừ, bận đến nỗi suýt quên cả ăn trưa, nhưng cuối cùng cũng hoàn thành suôn sẻ rồi!']
    ],
    gMeta: [
      ['Vế điều kiện + Vế kết quả (lược 如果…就…)', 'Rất hay gặp trong khẩu ngữ & khẩu hiệu: 谁想去谁去 (Ai muốn đi thì đi), 没时间就不去了 (Không có thời gian thì thôi không đi).'],
      ['V / Adj + 得 + Cụm câu miêu tả kết quả/mức độ', '累得不想说话 (mệt đến mức không muốn nói chuyện), 高兴得跳了起来 (vui đến nhảy cẫng lên).']
    ],
    quiz: [
      ['"Mệt đến mức không muốn ăn cơm" diễn đạt bằng bổ ngữ trạng thái là:', ['累得不想吃饭。', '累地不想吃饭。', '累的不想吃饭。'], 0],
      ['Câu "有时间就来看看我" lược bỏ liên từ nào?', ['因为 (bởi vì)', '如果 / 要是 (nếu)', '虽然 (mặc dù)'], 1]
    ]
  },
  'q4-20': {
    goal: 'Tổng kết Quyển 4 (vững HSK 4): nhấn mạnh cảm xúc bằng câu hỏi phản vấn ("不是…吗？"), cấu trúc cực hạn "连…也/都…" và phủ định hai lần ("不得不", "没有不…").',
    dialog: [
      ['Minh', '中国人为什么这么喜欢数字8和6？', 'Zhōngguórén wèishénme zhème xǐhuan shùzì bā hé liù?', 'Sao người Trung Quốc thích số 8 và số 6 thế?'],
      ['Lan', '因为"8"听起来像"发财"的"发"，"6"代表顺利。这不是很吉利吗？', 'Yīnwèi "bā" tīng qǐlai xiàng "fācái" de "fā", "liù" dàibiǎo shùnlì. Zhè bú shì hěn jílì ma?', 'Vì số 8 nghe giống chữ "phát" trong phát tài, số 6 tượng trưng cho thuận lợi. Chẳng phải rất may mắn sao?'],
      ['Minh', '连很多年轻人都喜欢带8的手机号呢！', 'Lián hěn duō niánqīngrén dōu xǐhuan dài bā de shǒujī hào ne!', 'Đến cả nhiều người trẻ cũng thích số điện thoại có số 8 đấy!'],
      ['Lan', '对啊，不过说到底，没有哪个人不希望生活顺顺利利的。', 'Duì a, búguò shuō dào dǐ, méiyǒu nǎge rén bù xīwàng shēnghuó shùnshùnlìlì de.', 'Đúng vậy, suy cho cùng chẳng có ai lại không mong cuộc sống thuận buồm xuôi gió cả.']
    ],
    gMeta: [
      ['不是…吗？ / 难道…吗？ (hỏi để khẳng định mạnh)', 'Khẳng định bằng câu hỏi phủ định: 这不是你的书吗？= 这就是你的书！(Chẳng phải đây là sách của bạn sao!).'],
      ['连 + Sự việc cực đoan + 也 / 都 + Vị ngữ', 'Đến cả… cũng…: 他忙得连周末也要加班 (Anh ấy bận đến mức cả cuối tuần cũng phải tăng ca).'],
      ['Phủ định + Phủ định = Khẳng định cực mạnh', '没有一个人不知道 (Không ai là không biết = Ai cũng biết), 不得不去 (Không thể không đi = Đành phải đi).']
    ],
    quiz: [
      ['"Đến cả trẻ con cũng biết chuyện này" nói đúng là:', ['连小孩子都知道这件事。', '都小孩子连知道这件事。', '小孩子连知道都这件事。'], 0],
      ['Câu "这不是很简单吗？" mang ý nghĩa khẳng định gì?', ['Cái này rất khó', 'Cái này chẳng phải rất đơn giản sao (= Rất đơn giản!)', 'Tôi không biết cái này có đơn giản không'], 1]
    ]
  }
};

/* Hợp nhất vào window.GTHN */
window.GTHN.forEach((book, bi) => {
  if (bi !== 2 && bi !== 3) return;
  book.lessons.forEach(L => {
    const key = 'q' + (bi + 1) + '-' + L.n;
    const lec = LECTURES[key];
    if (!lec) return;
    L.goal = lec.goal;
    L.dialog = lec.dialog;
    L.quiz = lec.quiz;
    if (lec.gMeta && L.g) {
      L.g.forEach((item, idx) => {
        const m = lec.gMeta[idx];
        if (m) { item[3] = m[0]; item[4] = m[1]; }
      });
    }
  });
});
})();
