/* Bài giảng chi tiết Giáo trình Hán ngữ Quyển 5 & Quyển 6 (26 bài: q5-1..q5-13, q6-14..q6-26).
   Tự động hợp nhất vào window.GTHN khi nạp trang. */
(function () {
'use strict';
if (!window.GTHN) return;

const LECTURES = {
  /* ==================== QUYỂN 5 (BÀI 1–13) ==================== */
  'q5-1': {
    goal: 'Diễn tả cảm xúc khi xa nhà, dùng chính xác các từ nối/phó từ HSK 4–5: "终于 (cuối cùng)", "果然 (quả nhiên)", "只好 (đành phải)", "对于 (đối với)" và "而".',
    dialog: [
      ['Minh', '经过半年的准备，我终于要出国工作了！', 'Jīngguò bànnián de zhǔnbèi, wǒ zhōngyú yào chūguó gōngzuò le!', 'Sau nửa năm chuẩn bị, cuối cùng tôi cũng sắp ra nước ngoài làm việc rồi!'],
      ['Lan', '真替你高兴！不过对于第一次离家的人来说，刚开始肯定会想家。', 'Zhēn tì nǐ gāoxìng! Búguò duìyú dì-yī cì líjiā de rén lái shuō, gāng kāishǐ kěndìng huì xiǎngjiā.', 'Thật mừng cho bạn! Nhưng với người lần đầu xa nhà, lúc đầu chắc chắn sẽ nhớ nhà.'],
      ['Minh', '天气预报说今天下雨，果然下起来了，我只好打车去机场。', 'Tiānqì yùbào shuō jīntiān xià yǔ, guǒrán xià qǐlai le, wǒ zhǐhǎo dǎchē qù jīchǎng.', 'Dự báo thời tiết bảo hôm nay mưa, quả nhiên mưa thật, tôi đành bắt taxi ra sân bay.'],
      ['Lan', '一切顺利！到了以后记得报个平安。', 'Yíqiè shùnlì! Dào le yǐhòu jìde bào ge píng\'ān.', 'Chúc mọi việc suôn sẻ! Tới nơi nhớ báo bình an nhé.']
    ],
    gMeta: [
      ['终于 + Động từ/Tính từ + 了', 'Luôn dùng cho kết quả mong đợi sau thời gian dài nỗ lực (khác 最后 chỉ trình tự).'],
      ['一切 + Danh từ / Vị ngữ', 'Tất cả, mọi thứ (trừu tượng, không dùng đếm từng vật cụ thể).'],
      ['如果…(的话)，就…', 'Có thể thêm 的话 cuối vế điều kiện cho tự nhiên trong khẩu ngữ.'],
      ['果然 (đúng như dự đoán)', 'Phân biệt với 竟然 (bất ngờ, trái dự đoán ở Bài 6).'],
      ['只好 + Động từ (đành phải)', 'Diễn tả sự bất đắc dĩ không còn lựa chọn nào khác.'],
      ['对于 + Đối tượng (来说)…', 'Đặt đầu câu hoặc trước chủ ngữ để nêu đối tượng bàn luận.'],
      ['A + 而 + B (tương phản hoặc nối tiếp)', 'Văn viết sang trọng: 他喜欢安静，而我喜欢热闹.']
    ],
    quiz: [
      ['"Dự báo nói hôm nay có tuyết, quả nhiên đã rơi tuyết thật" dùng từ nào?', ['竟然', '果然', '只好'], 1],
      ['"Xe hỏng rồi, chúng tôi đành phải đi bộ về" điền từ nào: "车坏了，我们___走回去。"', ['终于', '只好', '对于'], 1]
    ]
  },
  'q5-2': {
    goal: 'Viết thư/email tâm sự bằng tiếng Trung, dùng thành thạo "靠 (dựa vào)", "各 (mỗi/các)", "表示 (biểu thị)", "又…又…" và "分别 (lần lượt/chia tay)".',
    dialog: [
      ['Lan', '你最近怎么开始写信了？现在大家不都发微信吗？', 'Nǐ zuìjìn zěnme kāishǐ xiěxìn le? Xiànzài dàjiā bù dōu fā Wēixìn ma?', 'Dạo này sao bạn lại viết thư thế? Giờ mọi người chẳng phải đều nhắn WeChat sao?'],
      ['Minh', '手写信又真诚又有温度，我想向父母表示感谢。', 'Shǒuxiě xìn yòu zhēnchéng yòu yǒu wēndù, wǒ xiǎng xiàng fùmǔ biǎoshì gǎnxiè.', 'Thư viết tay vừa chân thành vừa ấm áp, tôi muốn bày tỏ lòng biết ơn với bố mẹ.'],
      ['Lan', '确实！出门在外，万事都要靠自己。', 'Quèshí! Chūmén zàiwài, wànshì dōu yào kào zìjǐ.', 'Đúng thật! Ra ngoài tự lập, mọi chuyện đều phải dựa vào bản thân.'],
      ['Minh', '是啊，我们几个老同学毕业后分别去了不同的城市，各有各的精彩。', 'Shì a, wǒmen jǐ ge lǎo tóngxué bìyè hòu fēnbié qù le bùtóng de chéngshì, gè yǒu gè de jīngcǎi.', 'Đúng vậy, mấy đứa bạn cũ sau khi tốt nghiệp lần lượt đi các thành phố khác nhau, mỗi người có nét riêng.']
    ],
    gMeta: [
      ['靠 + Người/Vật/Cách thức (+ V)', 'Ngoài nghĩa "tựa vào" (靠墙), còn nghĩa "dựa vào": 靠努力取得成功.'],
      ['各 + Lượng từ / Danh từ (各位, 各地, 各有优点)', 'Chỉ từng cá thể trong một tập hợp.'],
      ['向 + Người + 表示 + Danh từ/Động từ (表示感谢/欢迎/同意)', 'Rất hay dùng trong phát biểu, email công việc.'],
      ['又 + A + 又 + B (vừa A vừa B)', 'A và B phải cùng sắc thái (cùng tốt hoặc cùng xấu): 又便宜又好吃.'],
      ['分别 + Động từ (lần lượt / riêng rẽ)', 'Khác 区别 (danh từ: sự khác biệt)!']
    ],
    quiz: [
      ['Câu nào dùng "又…又…" ĐÚNG sắc thái?', ['这件衣服又贵又好看。', '这家饭馆的菜又便宜又好吃。', '他今天又来了又没来。'], 1],
      ['"Bày tỏ lòng cảm ơn với thầy cô" dùng cụm nào chuẩn văn phong?', ['向老师表示感谢', '靠老师表示感谢', '分别老师感谢'], 0]
    ]
  },
  'q5-3': {
    goal: 'Miêu tả bốn mùa, khí hậu và phong cảnh bằng "多么 (biết bao)", "也许 (có lẽ)", "拿 (lấy… làm ví dụ)" và nghĩa mở rộng của "V + 下 / V + 上".',
    dialog: [
      ['Lan', '北京的四季分明，你最喜欢哪个季节？', 'Běijīng de sìjì fēnmíng, nǐ zuì xǐhuan nǎge jìjié?', 'Bốn mùa Bắc Kinh rõ rệt, bạn thích mùa nào nhất?'],
      ['Minh', '当然是秋天！天空多么蓝，红叶多么美啊！', 'Dāngrán shì qiūtiān! Tiānkōng duōme lán, hóngyè duōme měi a!', 'Tất nhiên là mùa thu! Bầu trời xanh biết bao, lá đỏ đẹp biết bao!'],
      ['Lan', '拿河内来说，秋天也是最舒服的季节，不冷也不热。', 'Ná Hénèi lái shuō, qiūtiān yě shì zuì shūfu de jìjié, bù lěng yě bú rè.', 'Lấy Hà Nội mà nói, mùa thu cũng là mùa dễ chịu nhất, không lạnh cũng không nóng.'],
      ['Minh', '也许明年秋天我就能回北京再看一次香山红叶，一想到就爱上了！', 'Yěxǔ míngnián qiūtiān wǒ jiù néng huí Běijīng zài kàn yí cì Xiāngshān hóngyè, yì xiǎngdào jiù ài shàng le!', 'Có lẽ mùa thu năm sau tôi sẽ quay lại Bắc Kinh ngắm lá đỏ Hương Sơn lần nữa, nghĩ tới đã thích mê rồi!']
    ],
    gMeta: [
      ['拿 + A + 来说 (Lấy A mà nói)', 'Cực hữu ích khi đưa ví dụ trong bài nói/viết HSK 5.'],
      ['V + 下 (lưu lại / chứa được / tách ra)', '留下印象 (để lại ấn tượng), 坐得下 (ngồi đủ chỗ).'],
      ['V + 上 (bắt đầu yêu thích / đạt tới / đóng khép)', '爱上 (yêu thích), 考上大学 (thi đỗ đại học), 关上门 (đóng cửa lại).'],
      ['多么 + Tính từ/Động từ + 啊！', 'Cảm thán mức độ cao (văn viết và nói đều trang trọng hơn 真).'],
      ['也许 + Mệnh đề (có lẽ)', 'Phó từ phỏng đoán nhẹ nhàng, đồng nghĩa 大概 / 可能.']
    ],
    quiz: [
      ['"Lấy việc học tiếng Trung mà nói..." diễn đạt chuẩn là:', ['拿学汉语来说', '把学汉语来说', '给学汉语来说'], 0],
      ['"Cô ấy vừa đến đã yêu thích thành phố này" dùng bổ ngữ nào: "她一来就爱___了这座城市。"', ['下', '上', '进'], 1]
    ]
  },
  'q5-4': {
    goal: 'Bàn về ước mơ và lý tưởng sống, nhấn mạnh phủ định hoàn toàn bằng "一点儿也不/没", dùng "简直 (quả thực)", "不过 (nhưng mà)" và "V着V着 (đang… bỗng…)".',
    dialog: [
      ['Minh', '你小时候的理想是什么？', 'Nǐ xiǎoshíhou de lǐxiǎng shì shénme?', 'Lý tưởng hồi nhỏ của bạn là gì?'],
      ['Lan', '我以前想当作家，不过后来发现写长篇小说一点儿也不容易。', 'Wǒ yǐqián xiǎng dāng zuòjiā, búguò hòulái fāxiàn xiě chángpiān xiǎoshuō yìdiǎnr yě bù róngyì.', 'Trước tôi muốn làm nhà văn, nhưng sau nhận ra viết tiểu thuyết dài chẳng dễ chút nào.'],
      ['Minh', '是啊，有时候写着写着就没灵感了。不过你能坚持写日记，已经简直太棒了！', 'Shì a, yǒu shíhou xiě zhe xiě zhe jiù méi línggǎn le. Búguò nǐ néng jiānchí xiě rìjì, yǐjīng jiǎnzhí tài bàng le!', 'Đúng thế, đôi khi đang viết lại bí ý tưởng. Nhưng bạn kiên trì viết nhật ký được là quá tuyệt rồi!'],
      ['Lan', '当然，不管多忙，我都要从现在开始一步步实现自己的目标。', 'Dāngrán, bùguǎn duō máng, wǒ dōu yào cóng xiànzài kāishǐ yíbùbù shíxiàn zìjǐ de mùbiāo.', 'Tất nhiên, dù bận đến mấy tôi cũng sẽ bắt đầu từ bây giờ thực hiện từng bước mục tiêu của mình.']
    ],
    gMeta: [
      ['一点儿 + 也/都 + 不/没 + Vị ngữ', 'Phủ định tuyệt đối 100%: 一点儿也不累 (chẳng mệt chút nào), 一点儿也没变 (không thay đổi chút nào).'],
      ['不过 (nhưng mà — chuyển ý nhẹ nhàng hơn 但是)', 'Rất tự nhiên trong khẩu ngữ khi bổ sung điều kiện hoặc ngoại lệ.'],
      ['简直 + Tính từ/Cụm cường điệu', 'Gần như, quả thực là (nhấn mạnh mức độ khó tin): 简直不敢相信!'],
      ['当然 (đương nhiên)', 'Khẳng định điều hiển nhiên, thường mở đầu câu trả lời.'],
      ['从 + Mốc thời gian/Nơi chốn/Góc độ', '从今天起 (kể từ hôm nay), 从长远来看 (nhìn về lâu dài).'],
      ['V1 着 V1 着 + 就 + V2', 'Đang làm V1 thì tự nhiên chuyển sang V2 (không chủ ý): 说着说着就哭了.']
    ],
    quiz: [
      ['"Đang nghe nhạc thì tôi ngủ thiếp đi lúc nào không hay" nói đúng là:', ['我听着听着音乐就睡着了。', '我听音乐听着就睡着了。', '我听着就听着睡着了。'], 0],
      ['"Chẳng khó chút nào!" nói chuẩn cấu trúc là:', ['一点儿不难也。', '一点儿也不难。', '不一点儿也难。'], 1]
    ]
  },
  'q5-5': {
    goal: 'Nhận biết cách nói khéo léo trong văn hoá Trung Quốc ("回头再说"), phân biệt "其实 (thực ra)", "实在 (thực sự)", "用得着/用不着" và "至于 (còn về phần)".',
    dialog: [
      ['Minh', '昨天我约客户吃饭，他说"回头再说"，这是答应还是拒绝啊？', 'Zuótiān wǒ yuē kèhù chīfàn, tā shuō "huítóu zài shuō", zhè shì dāying háishi jùjué a?', 'Hôm qua tôi hẹn khách hàng ăn cơm, họ bảo "để sau rồi tính", đây là đồng ý hay từ chối vậy?'],
      ['Lan', '哈哈，其实很多时候这只是客套话，用不着太认真。', 'Hāhā, qíshí hěn duō shíhou zhè zhǐshì kètàohuà, yòng bu zháo tài rènzhēn.', 'Haha, thực ra nhiều lúc đó chỉ là lời xã giao thôi, không cần quá nghiêm túc đâu.'],
      ['Minh', '原来如此！最近项目实在太忙了，再说大家时间也难凑到一起。', 'Yuánlái rúcǐ! Zuìjìn xiàngmù shízài tài máng le, zàishuō dàjiā shíjiān yě nán còu dào yìqǐ.', 'Thì ra là thế! Dạo này dự án thực sự quá bận, hơn nữa thời gian mọi người cũng khó khớp nhau.'],
      ['Lan', '对，先把方案做好，至于什么时候见面，以后再约也不迟。', 'Duì, xiān bǎ fāng\'àn zuò hǎo, zhìyú shénme shíhou jiànmiàn, yǐhòu zài yuē yě bù chí.', 'Đúng, cứ làm tốt phương án trước, còn về chuyện khi nào gặp thì hẹn sau cũng chưa muộn.']
    ],
    gMeta: [
      ['再说 (1: để sau rồi nói · 2: vả lại, hơn nữa)', 'Nghĩa 2 đứng đầu vế sau để bổ sung thêm một lý do thuyết phục.'],
      ['其实 (thực ra — làm rõ sự thật ngược với vẻ ngoài)', '看起来很难，其实很简单 (Trông có vẻ khó, thực ra rất đơn giản).'],
      ['实在 + Tính từ / Động từ tâm lý (thực sự, quả là)', 'Nhấn mạnh chân thành: 实在对不起 (Thực sự xin lỗi), 实在太累了.'],
      ['用得着 (cần dùng tới) / 用不着 (không cần thiết)', '用不着客气 (Không cần khách sáo đâu!).'],
      ['至于 + Chủ đề mới…', 'Chuyển sang một khía cạnh khác để bàn luận: 至于费用，公司会报销.']
    ],
    quiz: [
      ['"Bạn không cần phải lo lắng đâu" dùng cụm nào tự nhiên nhất?', ['你用不着担心。', '你用得着担心。', '你至于担心。'], 0],
      ['Trong câu "今天太晚了，再说外面还在下雨", từ "再说" nghĩa là gì?', ['Nói lại lần nữa', 'Vả lại, hơn nữa', 'Để hôm sau nói'], 1]
    ]
  },
  'q5-6': {
    goal: 'Kể chuyện có tình huống bất ngờ bằng "不料 (không ngờ)", "竟然 (vậy mà lại)", "并 + 不/没 (hoàn toàn không)" và cấu trúc đối xứng "一…一…".',
    dialog: [
      ['Lan', '我以为这道数学题很难，不料他一看就会做了！', 'Wǒ yǐwéi zhè dào shùxué tí hěn nán, búliào tā yí kàn jiù huì zuò le!', 'Tôi tưởng bài toán này khó lắm, không ngờ cậu ấy nhìn một cái là làm được ngay!'],
      ['Minh', '他平时不爱说话，没想到成绩竟然这么好。', 'Tā píngshí bú ài shuōhuà, méi xiǎngdào chéngjì jìngrán zhème hǎo.', 'Bình thường cậu ấy ít nói, không ngờ thành tích vậy mà lại tốt thế.'],
      ['Lan', '其实这并不奇怪，他每天都在图书馆安静地刷题，一写就是一下午。', 'Qíshí zhè bìng bù qíguài, tā měitiān dōu zài túshūguǎn ānjìng de shuātí, yì xiě jiù shì yí xiàwǔ.', 'Thực ra điều này chẳng lạ chút nào, ngày nào cậu ấy cũng âm thầm luyện đề ở thư viện, hễ viết là cả buổi chiều.'],
      ['Minh', '只是他太低调了，一举一动都很踏实。', 'Zhǐshì tā tài dīdiào le, yì jǔ yí dòng dōu hěn tāshi.', 'Chỉ là cậu ấy quá khiêm tốn, từng cử chỉ hành động đều rất điềm đạm.']
    ],
    gMeta: [
      ['不料 + Mệnh đề bất ngờ (văn viết)', 'Tương đương 没想到 trong khẩu ngữ: 本以为会下雨，不料出了太阳.'],
      ['一 + Động từ (làm thoáng qua / vừa làm đã…)', '他一笑，大家都放心了 (Anh ấy vừa cười, mọi người đều yên tâm).'],
      ['竟然 + Động từ/Tính từ (vậy mà lại — ngạc nhiên)', 'Trái ngược với 果然! Đứng trước động từ/tính từ.'],
      ['只是 (chỉ là — nêu điểm trừ nhỏ)', '房子很好，只是离地铁站有点儿远.'],
      ['并 + 不 / 没 (phản bác quan điểm trước đó)', 'KHÔNG dùng 并 đứng một mình với nghĩa phủ định; bắt buộc đi với 不/没: 事情并不是你想的那样.'],
      ['一 + A + 一 + B (一举一动, 一心一意, 一边…一边…)', 'Tạo nhịp điệu cân đối, giàu hình ảnh.']
    ],
    quiz: [
      ['"Chuyện này hoàn toàn không đơn giản như bạn nghĩ" dùng từ nào nhấn mạnh phủ định?', ['这并不像你想的那么简单。', '这竟然不像你想的那么简单。', '这不料不像你想的那么简单。'], 0],
      ['"Không ngờ giữa mùa hè vậy mà lại có tuyết!" điền từ nào: "夏天___下雪了！"', ['果然', '竟然', '只是'], 1]
    ]
  },
  'q5-7': {
    goal: 'Kể chuyện thành ngữ Trung Quốc, làm chủ 2 cặp liên từ trọng điểm HSK 5: "不管…都…" (bất kể… đều…) và "既然…就…" (đã… thì…), cùng "根本 (căn bản không)" và "为了".',
    dialog: [
      ['Minh', '你为什么对中国成语故事这么入迷？', 'Nǐ wèishénme duì Zhōngguó chéngyǔ gùshi zhème rùmí?', 'Sao bạn lại mê truyện thành ngữ Trung Quốc thế?'],
      ['Lan', '因为四个字里藏着深刻的历史和道理！为了记牢，我每天偷偷背两个。', 'Yīnwèi sì ge zì li cáng zhe shēnkè de lìshǐ hé dàolǐ! Wèile jìláo, wǒ měitiān tōutōu bèi liǎng ge.', 'Vì trong 4 chữ ẩn chứa lịch sử và đạo lý sâu sắc! Để nhớ kỹ, ngày nào tôi cũng lén học thuộc 2 câu.'],
      ['Minh', '既然你这么感兴趣，就给我讲一个你最喜欢的吧！', 'Jìrán nǐ zhème gǎn xìngqù, jiù gěi wǒ jiǎng yí ge nǐ zuì xǐhuan de ba!', 'Đã hứng thú thế rồi thì kể cho tôi nghe câu bạn thích nhất đi!'],
      ['Lan', '好啊！不管是谁，只要真正听懂了其中的道理，根本忘不掉。', 'Hǎo a! Bùguǎn shì shéi, zhǐyào zhēnzhèng tīng dǒng le qízhōng de dàolǐ, gēnběn wàng bu diào.', 'Được chứ! Bất kể là ai, chỉ cần thực sự hiểu đạo lý trong đó thì căn bản không quên được đâu.']
    ],
    gMeta: [
      ['V + 下 (tách xuống / ở lại / ghi chép lại)', '记下来 (ghi chép lại), 停下来 (dừng lại).'],
      ['根本 + 不 / 没 (hoàn toàn không)', 'Cực mạnh khi bác bỏ: 我根本没去过那儿 (Tôi vốn dĩ chưa từng đến đó).'],
      ['入迷 (say mê quên lối về)', 'Thường dùng: 看得入迷 (xem đến mê mẩn), 听得入迷.'],
      ['偷偷(地) + Động từ (lén lút)', '他偷偷地笑了一下.'],
      ['为了 + Mục đích (để…)', 'Thường đứng đầu câu hoặc trước động từ chính: 为了学好汉语，他每天早起.'],
      ['不管 + Từ nghi vấn / A 还是 B + 都…', 'Bất kể… đều…: 不管天气多冷，他都坚持跑步.'],
      ['其中 (trong đó, trong số đó)', '我买了五本书，其中两本是词典.'],
      ['既然 + Sự thật đã rõ + 就 + Kết luận/Đề nghị', 'Đã… thì…: 既然来了，就多玩几天吧 (Đã đến rồi thì chơi thêm vài hôm đi).']
    ],
    quiz: [
      ['"Đã quyết định rồi thì đừng hối hận nữa" dùng cặp liên từ nào?', ['不管…都…', '既然…就…', '虽然…但是…'], 1],
      ['"Tôi hoàn toàn không biết chuyện này!" nói mạnh nhất là:', ['我根本不知道这件事！', '我其中不知道这件事！', '我为了不知道这件事！'], 0]
    ]
  },
  'q5-8': {
    goal: 'Kể chuyện tình cảm & tâm sự đời sống, dùng chuẩn "任何 (bất kỳ)", "尽量 (cố gắng hết sức)", "立刻 (lập tức)", "一连 (liên tiếp)" và "仍然 (vẫn còn)".',
    dialog: [
      ['Lan', '他们俩异地恋三年了，感情仍然那么好，真让人羡慕！', 'Tāmen liǎ yìdìliàn sān nián le, gǎnqíng réngrán nàme hǎo, zhēn ràng rén xiànmù!', 'Hai người họ yêu xa 3 năm rồi mà tình cảm vẫn tốt thế, thật đáng ngưỡng mộ!'],
      ['Minh', '听说他们不管多忙，一连三年每天晚上都视频聊天。', 'Tīngshuō tāmen bùguǎn duō máng, yìlián sān nián měitiān wǎnshang dōu shìpín liáotiān.', 'Nghe nói dù bận đến mấy, suốt 3 năm liền tối nào họ cũng gọi video trò chuyện.'],
      ['Lan', '对，只要对方遇到任何困难，另一个人都会立刻想办法帮忙。', 'Duì, zhǐyào duìfāng yùdào rènhé kùnnan, lìng yí ge rén dōu huì lìkè xiǎng bànfǎ bāngmáng.', 'Đúng, chỉ cần đối phương gặp bất kỳ khó khăn nào, người kia đều lập tức tìm cách giúp.'],
      ['Minh', '所以经营一段感情，还是应该尽量多理解、多沟通。', 'Suǒyǐ jīngyíng yí duàn gǎnqíng, háishi yīnggāi jǐnliàng duō lǐjiě, duō gōutōng.', 'Nên vun đắp một mối quan hệ vẫn nên cố gắng hết sức thấu hiểu và giao tiếp nhiều hơn.']
    ],
    gMeta: [
      ['任何 + Danh từ + 都 / 也 (bất kỳ… nào cũng)', 'Khác 每 ở chỗ 任何 không cần lượng từ đứng sau: 任何人 (bất kỳ ai), 任何时候.'],
      ['尽量 (jǐnliàng — thanh 3) + Động từ', 'Cố gắng đạt mức tối đa trong phạm vi cho phép: 尽量早点儿睡.'],
      ['立刻 + Động từ (ngay lập tức — văn viết hơn 马上)', '接到电话后，他立刻赶往医院.'],
      ['一连 + Số lượng + V (liên tiếp không ngắt quãng)', '一连下了三天雨 (Mưa liên tiếp 3 ngày liền).'],
      ['仍然 / 仍 (vẫn như cũ — văn viết của 还是)', '十年过去了，他仍然保持着读书的习惯.']
    ],
    quiz: [
      ['"Trời mưa liên tiếp năm ngày liền" dùng từ nào?', ['一连下了五天雨。', '立刻下了五天雨。', '尽量下了五天雨。'], 0],
      ['Từ "尽量 (cố gắng hết sức)" đọc đúng phiên âm là:', ['jìnliàng', 'jǐnliàng', 'jīngliàng'], 1]
    ]
  },
  'q5-9': {
    goal: 'Chia sẻ quan điểm về hạnh phúc, dùng thành thạo "曾经 (từng)", "到底 (rốt cuộc)", "原来 (hoá ra)", "算 (coi như)" và "对…来说 (đối với… mà nói)".',
    dialog: [
      ['Minh', '对你来说，幸福到底是什么？', 'Duì nǐ lái shuō, xìngfú dàodǐ shì shénme?', 'Đối với bạn, hạnh phúc rốt cuộc là gì?'],
      ['Lan', '我曾经以为赚很多钱才算幸福，后来才发现，原来一家人平平安安就是最大的幸福。', 'Wǒ céngjīng yǐwéi zhuàn hěn duō qián cái suàn xìngfú, hòulái cái fāxiàn, yuánlái yì jiā rén píngpíng\'ān\'ān jiùshì zuì dà de xìngfú.', 'Tôi từng tưởng kiếm thật nhiều tiền mới coi là hạnh phúc, sau mới nhận ra hoá ra cả nhà bình an mới là hạnh phúc lớn nhất.'],
      ['Minh', '说得太对了！以前我总爱装坚强，其实累了休息一下也很幸福。', 'Shuō de tài duì le! Yǐqián wǒ zǒng ài zhuāng jiānqiáng, qíshí lèi le xiūxi yíxià yě hěn xìngfú.', 'Nói quá chuẩn! Trước tôi cứ hay giả vờ mạnh mẽ, thực ra mệt rồi nghỉ một chút cũng rất hạnh phúc.'],
      ['Lan', '嗯，知足常乐嘛！', 'Ng, zhīzú chánglè ma!', 'Ừ, biết đủ là luôn vui mà!']
    ],
    gMeta: [
      ['曾经 + V (+ 过): từng có trải nghiệm trong quá khứ', 'Mang sắc thái hồi tưởng, nay có thể đã thay đổi: 我曾经在上海住过两年.'],
      ['到底 + Câu hỏi (rốt cuộc…?)', 'Nhấn mạnh muốn biết câu trả lời rõ ràng: 你到底去不去？'],
      ['算 (coi như là, tính là)', '这件事就算过去了吧 (Chuyện này cứ coi như cho qua đi).'],
      ['原来 (1: hoá ra mới vỡ lẽ · 2: ban đầu vốn là)', '原来是你啊！(Hoá ra là bạn à!) vs 我原来是工程师 (Ban đầu tôi là kỹ sư).'],
      ['装 + Tính từ / Động từ (giả vờ)', '装睡 (giả vờ ngủ), 装不知道 (giả vờ không biết).'],
      ['对 + Người/Nhóm + 来说', 'Đưa ra góc nhìn cá nhân cực hay dùng trong bài luận HSK 5!']
    ],
    quiz: [
      ['"Rốt cuộc bạn có đi hay không?" nói tự nhiên nhất là:', ['你原来去不去？', '你到底去不去？', '你曾经去不去？'], 1],
      ['"Hoá ra anh ấy chính là sếp mới của chúng ta!" dùng từ nào?', ['原来他就是我们的新老板！', '曾经他就是我们的新老板！', '到底他就是我们的新老板！'], 0]
    ]
  },
  'q5-10': {
    goal: 'Nói về phát triển bản thân và công việc, phân biệt 2 động từ vạn năng khẩu ngữ "弄 / 搞", dùng "甚至 (thậm chí)", "却 (nhưng lại)" và "偶然 (tình cờ)".',
    dialog: [
      ['Lan', '你最近怎么进步这么快？连中文新闻都能听懂了！', 'Nǐ zuìjìn zěnme jìnbù zhème kuài? Lián Zhōngwén xīnwén dōu néng tīng dǒng le!', 'Dạo này sao bạn tiến bộ nhanh thế? Đến cả tin tức tiếng Trung cũng nghe hiểu rồi!'],
      ['Minh', '偶然听了一位前辈的建议，我把碎片时间都利用起来了，甚至连排队的时候也在听播客。', 'Ǒurán tīng le yí wèi qiánbèi de jiànyì, wǒ bǎ suìpiàn shíjiān dōu lìyòng qǐlai le, shènzhì lián páiduì de shíhou yě zài tīng bōkè.', 'Tình cờ nghe lời khuyên của một tiền bối, tôi tận dụng hết thời gian rảnh vụn, thậm chí lúc xếp hàng cũng nghe podcast.'],
      ['Lan', '很多人想提高自己，却总是半途而废。', 'Hěn duō rén xiǎng tígāo zìjǐ, què zǒngshì bàntú\'érfèi.', 'Nhiều người muốn nâng cao bản thân nhưng lại luôn bỏ dở giữa chừng.'],
      ['Minh', '关键是要先把计划搞清楚，别把目标弄得太复杂，坚持下去就见效了。', 'Guānjiàn shì yào xiān bǎ jìhuà gǎo qīngchu, bié bǎ mùbiāo nòng de tài fùzá, jiānchí xiàqu jiù jiànxiào le.', 'Then chốt là phải làm rõ kế hoạch trước, đừng làm mục tiêu quá phức tạp, kiên trì là thấy hiệu quả ngay.']
    ],
    gMeta: [
      ['弄 (nòng) + Kết quả (弄坏, 弄清楚, 弄丢)', 'Động từ khẩu ngữ vạn năng thay cho nhiều động từ cụ thể (làm hỏng, làm rõ, làm mất).'],
      ['搞 (gǎo) + Việc/Mục tiêu (搞清楚, 搞活动, 搞研究)', 'Rất phổ biến trong giao tiếp đời thường và công sở Trung Quốc.'],
      ['甚至 (连…也/都…) (thậm chí)', 'Đẩy mức độ tăng tiến lên cực điểm: 他会说五种语言，甚至还会一点儿粤语.'],
      ['以后 (sau này / sau khi)', 'Đứng sau mốc thời gian/hành động: 毕业以后 (sau khi tốt nghiệp).'],
      ['Chủ ngữ + 却 + Vị ngữ (nhưng lại)', 'LỖI HAY GẶP: 却 là PHÓ TỪ nên PHẢI đứng SAU chủ ngữ! Sai: 却我不知道 → Đúng: 我却不知道.'],
      ['偶然 (ngẫu nhiên, tình cờ) ≠ 偶尔 (thỉnh thoảng)', 'Phân biệt cực hay thi HSK 5: 偶然 gặp 1 lần bất ngờ; 偶尔 chỉ tần suất thỉnh thoảng!']
    ],
    quiz: [
      ['Câu nào đặt vị trí chữ "却 (nhưng lại)" ĐÚNG?', ['他很聪明，却他不努力。', '他很聪明，他却不努力。', '却他很聪明，不努力。'], 1],
      ['"Tình cờ gặp bạn cũ trên phố" dùng từ nào?', ['偶尔在街上遇到老朋友', '偶然在街上遇到老朋友', '甚至在街上遇到老朋友'], 1]
    ]
  },
  'q5-11': {
    goal: 'Kể chuyện lạ, miêu tả cảnh tượng sống động bằng "只见 (chỉ thấy)", "不约而同 (không hẹn mà cùng)", "大约 (khoảng)", "无奈 (đành bất lực)" và "十分 (vô cùng)".',
    dialog: [
      ['Minh', '昨晚大约九点，我在阳台看星星，只见天空中闪过一道奇怪的亮光！', 'Zuówǎn dàyuē jiǔ diǎn, wǒ zài yángtái kàn xīngxing, zhǐ jiàn tiānkōng zhōng shǎnguò yí dào qíguài de liàngguāng!', 'Tối qua khoảng 9 giờ tôi ngắm sao ngoài ban công, chỉ thấy trên bầu trời loé qua một vệt sáng kỳ lạ!'],
      ['Lan', '不会是飞碟吧？你拍下来了吗？', 'Bú huì shì fēidié ba? Nǐ pāi xiàlai le ma?', 'Chẳng lẽ là đĩa bay à? Bạn có quay lại không?'],
      ['Minh', '手机刚好没电了，我十分无奈，只能眼睁睁看着它消失。', 'Shǒujī gānghǎo méi diàn le, wǒ shífēn wúnài, zhǐnéng yǎnzhēngzhēng kàn zhe tā xiāoshī.', 'Điện thoại đúng lúc hết pin, tôi vô cùng bất lực, chỉ đành trố mắt nhìn nó biến mất.'],
      ['Lan', '哈哈，听你这么一说，大家不约而同地都往窗外看了！', 'Hāhā, tīng nǐ zhème yì shuō, dàjiā bù yuē ér tóng de dōu wǎng chuāngwài kàn le!', 'Haha, nghe bạn nói thế, mọi người không hẹn mà cùng nhìn ra ngoài cửa sổ rồi!']
    ],
    gMeta: [
      ['大约 + Số lượng / Thời gian (khoảng chừng)', 'Đồng nghĩa với 大概, đứng trước số lượng hoặc động từ.'],
      ['不约而同 + 地 + Động từ', 'Thành ngữ HSK 5 rất hay dùng: mọi người cùng làm 1 việc như có hẹn trước.'],
      ['只见 + Cảnh tượng hiện ra trước mắt', 'Chuyển góc nhìn như máy quay phim khi kể chuyện!'],
      ['无奈 (tính từ / trạng ngữ: bất đắc dĩ)', '他无奈地摇了摇头 (Anh ấy bất lực lắc đầu).'],
      ['十分 + Tính từ / Động từ tâm lý (vô cùng)', 'Trang trọng hơn 很, không đi kèm 了 ở cuối như 太…了.'],
      ['Tính từ + 下去 (tiếp tục ở trạng thái xấu)', '再这样懒下去可不行 (Cứ lười tiếp thế này thì không ổn đâu).']
    ],
    quiz: [
      ['"Nghe tin vui, mọi người không hẹn mà cùng vỗ tay" dùng thành ngữ nào?', ['不约而同地鼓起掌来', '半途而废地鼓起掌来', '马马虎虎地鼓起掌来'], 0],
      ['"Cứ thức khuya tiếp thế này sức khoẻ sẽ hỏng mất" dùng cấu trúc nào?', ['再这样熬夜下去', '再这样熬夜起来', '再这样熬夜出来'], 0]
    ]
  },
  'q5-12': {
    goal: 'Bàn về tình huống khó xử trong ứng xử, phân biệt "尽管 (mặc dù / cứ việc)", "难免 (khó tránh)", "恐怕 (e rằng)", "免得 (kẻo/để khỏi)" và "以为 (tưởng lầm)".',
    dialog: [
      ['Lan', '我好心帮同事改报告，不料他反而不高兴，好人真难当！', 'Wǒ hǎoxīn bāng tóngshì gǎi bàogào, búliào tā fǎn\'ér bù gāoxìng, hǎorén zhēn nán dāng!', 'Tôi có lòng tốt giúp đồng nghiệp sửa báo cáo, không ngờ anh ấy lại không vui, làm người tốt thật khó!'],
      ['Minh', '工作中难免会有误会，以后最好先问清楚再改，免得吃力不讨好。', 'Gōngzuò zhōng nánmiǎn huì yǒu wùhuì, yǐhòu zuìhǎo xiān wèn qīngchu zài gǎi, miǎnde chīlì bù tǎohǎo.', 'Trong công việc khó tránh khỏi hiểu lầm, sau tốt nhất cứ hỏi rõ rồi hẵng sửa, kẻo mất công mà chẳng được cảm ơn.'],
      ['Lan', '我以为他忙不过来呢。恐怕现在我得去跟他解释一下。', 'Wǒ yǐwéi tā máng bu guòlái ne. Kǒngpà xiànzài wǒ děi qù gēn tā jiěshì yíxià.', 'Tôi cứ tưởng anh ấy bận không xuể. E rằng giờ tôi phải qua giải thích một chút.'],
      ['Minh', '尽管有点儿尴尬，但说开就好了。需要我陪你去的话，尽管开口！', 'Jǐnguǎn yǒudiǎnr gāngà, dàn shuōkāi jiù hǎo le. Xūyào wǒ péi nǐ qù de huà, jǐnguǎn kāikǒu!', 'Mặc dù hơi ngại nhưng nói rõ ra là ổn thôi. Cần tôi đi cùng thì cứ việc mở lời nhé!']
    ],
    gMeta: [
      ['尽管…，但是/还是… (mặc dù)  |  尽管 + V (cứ thoải mái làm)', 'Chú ý 2 nghĩa hoàn toàn khác nhau của 尽管: có 但是/还是 là "mặc dù"; đứng trước động từ khuyên nhủ là "cứ việc".'],
      ['难免 + (会/要) + Kết quả không mong muốn', 'Cũng có thể dùng dạng: …是难免的 (…là khó tránh khỏi).'],
      ['恐怕 + Phán đoán lo ngại (e rằng)', 'Dùng để từ chối khéo hoặc dự đoán tình huống bất lợi.'],
      ['Làm A + 免得 + Kết quả xấu B (để khỏi, kẻo)', '早点儿出发，免得路上堵车 (Đi sớm chút kẻo tắc đường).'],
      ['以为 (tưởng là — sự thật ngược lại!)', 'Nếu sự thật ĐÚNG như mình nghĩ, dùng 觉得 hoặc 认为, KHÔNG dùng 以为!'],
      ['我来 + V (để tôi làm cho)', 'Rất hay dùng trong giao tiếp lịch sự: 这件事我来处理.']
    ],
    quiz: [
      ['"Mang theo ô đi kẻo chiều trời mưa" điền từ nào: "带把伞吧，___下午下雨。"', ['难免', '免得', '以为'], 1],
      ['Khi nào dùng "以为" thay vì "认为"?', ['Khi suy nghĩ đó thực tế là SAI / nhầm lẫn', 'Khi đưa ra quan điểm chính xác', 'Khi ra lệnh'], 0]
    ]
  },
  'q5-13': {
    goal: 'Tổng kết Quyển 5: tranh luận chuyện đời sống xã hội bằng "总之 (tóm lại)", "哪怕…也… (cho dù… cũng…)", "好在 (may mà)", "反而 (ngược lại)" và "一…就是…".',
    dialog: [
      ['Minh', '最近房价这么高，年轻人买房真让人为难。', 'Zuìjìn fángjià zhème gāo, niánqīngrén mǎifáng zhēn ràng rén wéinán.', 'Dạo này giá nhà cao thế, người trẻ mua nhà thật khó xử.'],
      ['Lan', '可不是！好在现在租房市场越来越规范，哪怕暂时买不起，也能住得挺舒服。', 'Kě bú shì! Hǎozài xiànzài zūfáng shìchǎng yuè lái yuè guīfàn, nǎpà zànshí mǎi bu qǐ, yě néng zhù de tǐng shūfu.', 'Đúng thế! May mà giờ thị trường thuê nhà ngày càng bài bản, cho dù tạm thời chưa mua nổi cũng vẫn sống khá thoải mái.'],
      ['Minh', '有些人为了买房压力太大，身体反而累垮了，真不值得。', 'Yǒuxiē rén wèile mǎifáng yālì tài dà, shēntǐ fǎn\'ér lèikuǎ le, zhēn bù zhíde.', 'Có người vì mua nhà mà áp lực quá lớn, sức khoẻ ngược lại bị kiệt quệ, thật không đáng.'],
      ['Lan', '总之，人总得量力而行，健康和开心才是最重要的！', 'Zǒngzhī, rén zǒngděi liànglì\'érxíng, jiànkāng hé kāixīn cái shì zuì zhòngyào de!', 'Tóm lại, con người dù sao cũng phải liệu sức mình, sức khoẻ và vui vẻ mới là quan trọng nhất!']
    ],
    gMeta: [
      ['总之，+ Câu chốt (Tóm lại)', 'Cực kỳ hữu ích để kết luận đoạn nói hoặc bài viết HSK 5.'],
      ['总得 + Động từ (dù sao cũng phải)', '再忙也总得吃顿热饭吧 (Bận mấy thì dù sao cũng phải ăn bữa cơm nóng chứ).'],
      ['够 + Danh từ / 够 + Tính từ + 的 (khá, đủ… rồi)', '今天够热的！(Hôm nay nóng ghê!).'],
      ['哪怕 + Giả định cực đoan + 也…', 'Mạnh hơn 即使, thường dùng trong khẩu ngữ: 哪怕只有百分之一的希望，我也要试一试.'],
      ['敢 + Động từ (dám) · 不敢 (không dám)', '我不敢保证 (Tôi không dám đảm bảo).'],
      ['好在 + Điều kiện gỡ gạc (may mà)', 'Chuyển từ tình huống xấu sang điểm may mắn.'],
      ['为难 (tính từ: khó xử · động từ: làm khó ai)', '别为难他了 (Đừng làm khó anh ấy nữa).'],
      ['反而 (ngược lại với lẽ thường)', 'Luôn đứng TRƯỚC vị ngữ vế 2, không đứng trước chủ ngữ!'],
      ['一 + V + 就是 + Số lượng/Thời lượng lớn', '他一加班就是到半夜 (Cậu ấy hễ tăng ca là tới tận nửa đêm).']
    ],
    quiz: [
      ['"Uống thuốc rồi mà bệnh lại nặng hơn" (trái lẽ thường) dùng từ nào?', ['吃了药，病反而更重了。', '吃了药，病好在更重了。', '吃了药，病总之更重了。'], 0],
      ['"May mà chúng ta xuất phát sớm nên không bị muộn" dùng từ nào?', ['哪怕我们出发得早', '好在我们出发得早', '总得我们出发得早'], 1]
    ]
  },

  /* ==================== QUYỂN 6 (BÀI 14–26) ==================== */
  'q6-14': {
    goal: 'Thảo luận phân công việc nhà/công việc bằng giới từ "由 (do ai phụ trách)", liên từ văn viết "并", phó từ "顿时 (bỗng chốc)" và tính từ/động từ "勉强".',
    dialog: [
      ['Lan', '你们家平时谁当家？家务怎么分工？', 'Nǐmen jiā píngshí shéi dāngjiā? Jiāwù zěnme fēngōng?', 'Nhà bạn bình thường ai làm chủ? Việc nhà phân chia thế nào?'],
      ['Minh', '我们商量好了，大事共同决定，做饭由我负责，打扫由她负责。', 'Wǒmen shāngliang hǎo le, dàshì gòngtóng juédìng, zuòfàn yóu wǒ fùzé, dǎsǎo yóu tā fùzé.', 'Chúng tôi bàn xong rồi, việc lớn cùng quyết, nấu ăn do tôi phụ trách, dọn dẹp do cô ấy phụ trách.'],
      ['Lan', '这样很公平，谁也不会觉得勉强！', 'Zhèyàng hěn gōngpíng, shéi yě bú huì juéde miǎnqiǎng!', 'Thế này rất công bằng, chẳng ai thấy miễn cưỡng cả!'],
      ['Minh', '昨天我主动洗了碗并整理了客厅，她一回家顿时笑得合不拢嘴！', 'Zuótiān wǒ zhǔdòng xǐ le wǎn bìng zhěnglǐ le kètīng, tā yì huí jiā dùnshí xiào de hé bu lǒng zuǐ!', 'Hôm qua tôi chủ động rửa bát và dọn phòng khách, cô ấy vừa về nhà bỗng chốc cười tít mắt!']
    ],
    gMeta: [
      ['由 + Người phụ trách + Động từ', 'Rất chuẩn mực trong công việc: 这个项目由张经理负责 (Dự án này do giám đốc Trương phụ trách).'],
      ['马上 + 就 + Động từ (sắp ngay lập tức)', 'Thường dùng trong khẩu ngữ, sắp xảy ra trong vài phút tới.'],
      ['V1 + 并 + V2 (và, đồng thời — văn viết)', 'Nối hai động từ (KHÔNG nối hai danh từ như 和!): 讨论并通过.'],
      ['勉强 (miễn cưỡng / ép buộc / tạm đủ)', '别勉强自己 (Đừng ép bản thân quá).'],
      ['顿时 + Trạng thái/Cảm xúc thay đổi đột ngột', 'Chỉ dùng cho sự việc ĐÃ xảy ra trong văn kể chuyện.']
    ],
    quiz: [
      ['"Cuộc họp lần này do trưởng phòng Lý chủ trì" dùng giới từ nào?', ['这次会议由李经理主持。', '这次会议并李经理主持。', '这次会议顿时李经理主持。'], 0],
      ['Từ "并 (bìng)" trong câu "会议讨论并通过了这个方案" dùng để nối gì?', ['Hai danh từ', 'Hai động từ có quan hệ nối tiếp/đồng thời', 'Hai tính từ trái nghĩa'], 1]
    ]
  },
  'q6-15': {
    goal: 'Kể chuyện trải nghiệm & rút ra bài học bằng "从…来看 (nhìn từ… thì)", "向来 (xưa nay)", "每当…都…", "非…不可 (nhất định phải)" và "千万 (nhất thiết)".',
    dialog: [
      ['Minh', '听说你上次打球受伤了，从气色来看，恢复得不错啊！', 'Tīngshuō nǐ shàng cì dǎqiú shòushāng le, cóng qìsè lái kàn, huīfù de búcuò a!', 'Nghe nói lần trước bạn chơi bóng bị thương, nhìn sắc mặt thì hồi phục tốt quá rồi!'],
      ['Lan', '谢谢关心！我向来身体不错，这次却非休息一个月不可。', 'Xièxie guānxīn! Wǒ xiànglái shēntǐ búcuò, zhè cì què fēi xiūxi yí ge yuè bùkě.', 'Cảm ơn đã hỏi thăm! Tôi xưa nay sức khoẻ khá tốt, lần này vậy mà nhất định phải nghỉ một tháng.'],
      ['Minh', '每当看到别人受伤，我都提醒自己运动前千万要热身。', 'Měidāng kàndào biérén shòushāng, wǒ dōu tíxǐng zìjǐ yùndòng qián qiānwàn yào rèshēn.', 'Mỗi khi thấy người khác bị thương, tôi đều tự nhắc mình trước khi tập nhất định phải khởi động.'],
      ['Lan', '没错，这几天朋友们不时来看我，让我特别感动！', 'Méicuò, zhè jǐ tiān péngyoumen bùshí lái kàn wǒ, ràng wǒ tèbié gǎndòng!', 'Đúng vậy, mấy hôm nay bạn bè thỉnh thoảng ghé thăm khiến tôi rất cảm động!']
    ],
    gMeta: [
      ['从 + Góc độ/Dấu hiệu + 来看，…', 'Mở đầu phân tích rất chuyên nghiệp: 从目前的数据来看… (Nhìn từ số liệu hiện tại…).'],
      ['向来 + Tính từ/Động từ (xưa nay vốn vẫn vậy)', '他向来守信用 (Anh ấy xưa nay luôn giữ chữ tín).'],
      ['每当 + Thời điểm/Tình huống + (的时候)，都/就…', 'Mỗi khi… đều…: 每当过年，我都会想起家乡.'],
      ['不时 + Động từ (thỉnh thoảng, cứ chốc chốc lại)', 'Tần suất dày hơn 偶尔 một chút trong một khoảng thời gian.'],
      ['当 + Thời điểm (khi) · 当 + Nghề nghiệp (làm)', '当老师 (làm giáo viên), 当我走进房间时 (khi tôi bước vào phòng).'],
      ['非 + Hành động + 不可 (nhất định phải, không thể không)', 'Nhấn mạnh quyết tâm hoặc tất yếu cực mạnh!'],
      ['千万 + 要/别/不要 (nhất thiết phải / tuyệt đối đừng)', 'Thường dùng trong lời dặn dò khẩn thiết: 千万别忘了!']
    ],
    quiz: [
      ['"Nhất định đừng nói chuyện này cho người khác!" nói mạnh nhất là:', ['千万别把这件事告诉别人！', '向来别把这件事告诉别人！', '不时别把这件事告诉别人！'], 0],
      ['Cấu trúc "他非去不可" có nghĩa là gì?', ['Anh ấy không thể đi', 'Anh ấy nhất định phải đi bằng được', 'Anh ấy đi cũng được, không đi cũng được'], 1]
    ]
  },
  'q6-16': {
    goal: 'Hiểu văn hoá giao tiếp "慢点儿" và nhấn mạnh thái độ/cảm xúc bằng "难道…吗？", "幸亏 (may nhờ)", "好不容易 (khó khăn lắm mới)" và "明明 (rõ ràng là)".',
    dialog: [
      ['Lan', '今天堵车这么严重，幸亏我提前半小时出门，好不容易才赶上高铁！', 'Jīntiān dǔchē zhème yánzhòng, xìngkuī wǒ tíqián bàn xiǎoshí chūmén, hǎobùróngyì cái gǎnshàng gāotiě!', 'Hôm nay tắc đường kinh khủng, may mà tôi ra khỏi nhà sớm nửa tiếng, vất vả mãi mới kịp tàu cao tốc!'],
      ['Minh', '你平时明明很稳重，今天怎么急得一口气跑上站台？', 'Nǐ píngshí míngmíng hěn wěnzhòng, jīntiān zěnme jí de yìkǒuqì pǎo shàng zhàntái?', 'Bình thường bạn rõ ràng rất điềm tĩnh, sao hôm nay vội đến mức chạy một mạch lên sân ga thế?'],
      ['Lan', '难道你忘了今天下午有重要会议吗？迟到了可不得了！', 'Nándào nǐ wàng le jīntiān xiàwǔ yǒu zhòngyào huìyì ma? Chídào le kě bùdéliǎo!', 'Chẳng lẽ bạn quên chiều nay có cuộc họp quan trọng sao? Đến muộn thì gay to!'],
      ['Minh', '哈哈，开会时间改到明天了，别急，走路慢点儿！', 'Hāhā, kāihuì shíjiān gǎi dào míngtiān le, bié jí, zǒulù màn diǎnr!', 'Haha, giờ họp đổi sang ngày mai rồi, đừng vội, đi đứng chậm thôi!']
    ],
    gMeta: [
      ['难道…吗？ (chẳng lẽ… sao?)', 'Câu hỏi phản vấn sắc bén, tăng cảm xúc ngạc nhiên/trách móc.'],
      ['幸亏 + Điều kiện may mắn，(不然/才)…', 'May nhờ có A nên tránh được hậu quả xấu.'],
      ['一口气 + Động từ (một hơi, một mạch không nghỉ)', '他一口气跑了五公里 (Anh ấy chạy một mạch 5 km).'],
      ['Adj + 得 + 不得了 (vô cùng, cực kỳ — khẩu ngữ)', '今天热得不得了 (Hôm nay nóng kinh khủng!).'],
      ['又 + 不/没… (nhấn mạnh lý lẽ trong câu phản bác)', '我又不是故意的！(Tôi có phải cố ý đâu!).'],
      ['好(不)容易 + 才 + V (khó khăn lắm mới)', 'Bẫy HSK 5: 好容易 và 好不容易 CÓ NGHĨA GIỐNG HỆT NHAU (= rất vất vả mới làm được)!'],
      ['明明 + Sự thật hiển nhiên，(却/怎么)…', 'Rõ ràng là A, vậy mà lại B: 明明是你错，怎么怪我？']
    ],
    quiz: [
      ['"好容易" và "好不容易" khác nhau thế nào?', ['Trái nghĩa nhau', 'Đều có nghĩa là "rất khó khăn, vất vả lắm mới…"', '好容易 là rất dễ'], 1],
      ['"Rõ ràng hôm nay trời nắng, sao lại mang ô?" điền từ nào: "今天___是大晴天，你怎么带伞了？"', ['幸亏', '明明', '难道'], 1]
    ]
  },
  'q6-17': {
    goal: 'Khích lệ vượt qua thất bại và so sánh lựa chọn bằng "与其…，不如…" (thà… còn hơn…), "否则 (nếu không thì)", "何况 (huống hồ)" và "一向 (xưa nay)".',
    dialog: [
      ['Minh', '第一次面试没通过，我有点儿想放弃了。', 'Dì-yī cì miànshì méi tōngguò, wǒ yǒudiǎnr xiǎng fàngqì le.', 'Lần đầu phỏng vấn trượt rồi, tôi hơi muốn bỏ cuộc.'],
      ['Lan', '别灰心！你一向很优秀，连专业人士都会失误，何况我们还是新人呢？', 'Bié huīxīn! Nǐ yíxiàng hěn yōuxiù, lián zhuānyè rénshì dōu huì shīwù, hékuàng wǒmen hái shì xīnrén ne?', 'Đừng nản! Bạn xưa nay rất giỏi, đến cả chuyên gia còn có lúc sai sót, huống hồ chúng ta còn là người mới!'],
      ['Minh', '你说得对，与其坐在这里抱怨，不如好好总结经验，再试一次！', 'Nǐ shuō de duì, yǔqí zuò zài zhèlǐ bàoyuàn, bùrú hǎohāo zǒngjié jīngyàn, zài shì yí cì!', 'Bạn nói đúng, thà ngồi đây than vãn chi bằng tổng kết lại kinh nghiệm cho kỹ rồi thử lại lần nữa!'],
      ['Lan', '加油！记住一定要充分准备，否则下次还是会紧张。', 'Jiāyóu! Jìzhu yídìng yào chōngfèn zhǔnbèi, fǒuzé xià cì háishi huì jǐnzhāng.', 'Cố lên! Nhớ phải chuẩn bị thật kỹ, nếu không lần sau lại hồi hộp đấy.']
    ],
    gMeta: [
      ['一向 + Tính từ/Động từ (từ trước đến nay luôn vậy)', 'Gần nghĩa 向来, dùng nhiều cho tính cách, thói quen, lập trường.'],
      ['A + 都/尚且…，何况 + B + (呢)？', 'Huống hồ, huống chi (so sánh tăng tiến để thuyết phục).'],
      ['一下子 + V (thoắt cái, đột ngột trong nháy mắt)', '天一下子就黑了 (Trời thoắt cái đã tối sầm lại).'],
      ['或 A 或 B (hoặc A hoặc B — văn viết)', 'Hoặc thế này hoặc thế kia, gọn hơn 或者…或者….'],
      ['与其 + A (bỏ chọn)，不如 + B (chọn)', 'LỖI HAY GẶP: B luôn là phương án BẠN CHỌN! 与其打车堵在路上，不如坐地铁 (Thay vì đi taxi tắc đường, chi bằng đi tàu điện ngầm).'],
      ['Mệnh đề 1，否则 + Hậu quả xấu', 'Nếu không thì… (trang trọng hơn 不然).']
    ],
    quiz: [
      ['Trong câu "与其在家看电视，不如出去散步", người nói chọn làm gì?', ['Ở nhà xem ti vi', 'Ra ngoài đi dạo', 'Làm cả hai'], 1],
      ['"Phải nộp báo cáo trước 5 giờ, nếu không sẽ bị phạt" dùng từ nào?', ['否则', '何况', '一向'], 0]
    ]
  },
  'q6-18': {
    goal: 'Kể chuyện giàu cảm xúc và tinh tế với "本来 (vốn dĩ)", "特意 (cố ý/đặc biệt)", "来得及/来不及", "不忍 (không nỡ)", "好 (để mà)" và "所有 (tất cả)".',
    dialog: [
      ['Lan', '我本来以为赶不上了，还好提前出发，终于来得及买到这盒蛋糕！', 'Wǒ běnlái yǐwéi gǎn bu shàng le, hái hǎo tíqián chūfā, zhōngyú lái de jí mǎidào zhè hé dàngāo!', 'Tôi vốn tưởng không kịp rồi, may mà đi sớm, cuối cùng kịp mua được hộp bánh kem này!'],
      ['Minh', '你特意绕远路去买，真让我感动！', 'Nǐ tèyì rào yuǎnlù qù mǎi, zhēn ràng wǒ gǎndòng!', 'Bạn cố tình đi đường vòng để mua, làm tôi cảm động quá!'],
      ['Lan', '快趁热吃吧，我特意留了最大的一块给你，好让你补充能量。', 'Kuài chèn rè chī ba, wǒ tèyì liú le zuì dà de yí kuài gěi nǐ, hǎo ràng nǐ bǔchōng néngliàng.', 'Mau ăn đi, tôi cố ý để phần miếng to nhất cho bạn để bạn nạp năng lượng đấy.'],
      ['Minh', '这么精致的蛋糕，我简直不忍心切开呢！谢谢你为我做的所有事。', 'Zhème jīngzhì de dàngāo, wǒ jiǎnzhí bù rěnxīn qiēkāi ne! Xièxie nǐ wèi wǒ zuò de suǒyǒu shì.', 'Chiếc bánh tinh xảo thế này tôi chẳng nỡ cắt nữa! Cảm ơn tất cả những gì bạn làm cho tôi.']
    ],
    gMeta: [
      ['本来 (1: vốn dĩ trước đó · 2: lẽ ra phải thế)', '我本来不想去，后来还是去了 (Vốn tôi không định đi, sau vẫn đi).'],
      ['渐渐(地) + Biến đổi từ từ (dần dần)', 'Thường miêu tả sự thay đổi êm ả: 天气渐渐暖和起来.'],
      ['来得及 (còn kịp) / 来不及 (không kịp nữa rồi)', '快走吧，再不走就来不及了!'],
      ['特意 + Động từ (cố ý, đặc biệt dành công sức)', 'Tích cực, thể hiện sự chu đáo (khác 故意 có thể mang nghĩa xấu).'],
      ['可惜 (thật đáng tiếc)', '没看到日出，真可惜！'],
      ['不忍(心) + Động từ (không nỡ lòng)', '他不忍心拒绝孩子的请求.'],
      ['关于 + Chủ đề (về vấn đề…)', 'Đứng đầu câu hoặc làm định ngữ: 关于这个计划的报告.'],
      ['Làm A，好 + Mục đích B (để mà — khẩu ngữ)', '早点儿睡，明天好早起 (Ngủ sớm chút để mai dậy sớm).'],
      ['所谓 + Khái niệm (cái gọi là…)', 'Dùng để giải thích hoặc mang chút hoài nghi.'],
      ['所有(的) + Danh từ (+ 都)', '所有人都同意 (Tất cả mọi người đều đồng ý).']
    ],
    quiz: [
      ['"Mau lên, không kịp chuyến tàu cuối rồi!" nói chuẩn là:', ['快点儿，来不及赶末班车了！', '快点儿，来得及赶末班车了！', '快点儿，本来赶末班车了！'], 0],
      ['"Anh ấy đặc biệt bay từ Thượng Hải về thăm mẹ" dùng từ nào hợp sắc thái nhất?', ['故意', '特意', '所谓'], 1]
    ]
  },
  'q6-19': {
    goal: 'Diễn đạt nỗi xúc động, sự bắt buộc và nắm bắt thời cơ bằng "受 (chịu/được)", "不得不 (không thể không)", "使得 (khiến cho)", "舍不得 (không nỡ)" và "趁 (nhân lúc)".',
    dialog: [
      ['Minh', '毕业离别的时候，看到大家舍不得分开的样子，我忍不住流泪了。', 'Bìyè líbié de shíhou, kàndào dàjiā shěbude fēnkāi de yàngzi, wǒ rěn bu zhù liúlèi le.', 'Lúc chia tay tốt nghiệp, nhìn mọi người không nỡ xa nhau, tôi không kìm được nước mắt.'],
      ['Lan', '我也一样！这些年的共同经历使得我们的友谊越来越深厚。', 'Wǒ yě yíyàng! Zhèxiē nián de gòngtóng jīnglì shǐde wǒmen de yǒuyì yuè lái yuè shēnhòu.', 'Tôi cũng vậy! Những trải nghiệm chung mấy năm qua khiến tình bạn của chúng ta ngày càng sâu đậm.'],
      ['Minh', '虽然为了工作我们不得不各奔东西，但一定会保持联系的。', 'Suīrán wèile gōngzuò wǒmen bùdébù gèbēndōngxī, dàn yídìng huì bǎochí liánxì de.', 'Dù vì công việc chúng ta đành phải mỗi người một ngả, nhưng chắc chắn sẽ giữ liên lạc.'],
      ['Lan', '对，趁现在大家都在，咱们再多拍几张合影吧！', 'Duì, chèn xiànzài dàjiā dōu zài, zánmen zài duō pāi jǐ zhāng héyǐng ba!', 'Đúng, nhân lúc giờ mọi người đều có mặt, mình chụp thêm mấy kiểu ảnh chung nhé!']
    ],
    gMeta: [
      ['受 + Danh từ trừu tượng (受影响, 受欢迎, 受表扬, 受伤)', 'Rất hay dùng để thay câu bị động với danh từ trừu tượng: 很受年轻人欢迎 (rất được giới trẻ yêu thích).'],
      ['一次又一次 / 一遍又一遍 (hết lần này đến lần khác)', 'Nhấn mạnh sự lặp đi lặp lại nhiều lần.'],
      ['不得不 + Động từ (đành phải, không thể không)', 'Trang trọng và mạnh hơn 只好!'],
      ['Nguyên nhân + 使得 + Đối tượng + Kết quả', 'Dùng trong văn viết trang trọng (tương đương 让 trong khẩu ngữ).'],
      ['舍不得 + Người/Vật/Hành động (không nỡ bỏ/tiêu/rời xa)', '舍不得离开家乡 (không nỡ rời quê hương).'],
      ['趁 + Cơ hội/Thời điểm thuận lợi + V', '趁年轻多学点儿东西 (Nhân lúc còn trẻ học thêm nhiều thứ).']
    ],
    quiz: [
      ['"Nhân lúc cuối tuần rảnh, chúng ta đi dọn nhà nhé" dùng từ nào?', ['趁周末有空，我们打扫房间吧。', '受周末有空，我们打扫房间吧。', '使得周末有空，我们打扫房间吧。'], 0],
      ['"Món này rất được khách du lịch yêu thích" dùng cấu trúc nào tự nhiên nhất?', ['这道菜很受游客欢迎。', '这道菜很舍不得游客欢迎。', '这道菜很不得不游客欢迎。'], 0]
    ]
  },
  'q6-20': {
    goal: 'Tranh luận sâu về giá trị sống bằng "凭 (dựa vào)", "何必 (việc gì phải)", "然而 (tuy nhiên)", "从而 (từ đó)", "V + 不起 (không kham nổi)" và "假如 (giả sử)".',
    dialog: [
      ['Lan', '你觉得人生中什么最重要？财富、地位还是健康？', 'Nǐ juéde rénshēng zhōng shénme zuì zhòngyào? Cáifù, dìwèi háishi jiànkāng?', 'Bạn thấy trong đời điều gì quan trọng nhất? Tiền tài, địa vị hay sức khoẻ?'],
      ['Minh', '很多人拼命赚钱，然而忽略了健康，生病后才发现再多钱也买不起时间。', 'Hěn duō rén pīnmìng zhuànqián, rán\'ér hūlüè le jiànkāng, shēngbìng hòu cái fāxiàn zài duō qián yě mǎi bu qǐ shíjiān.', 'Nhiều người liều mạng kiếm tiền, tuy nhiên lại bỏ bê sức khoẻ, ốm rồi mới nhận ra bao nhiêu tiền cũng không mua nổi thời gian.'],
      ['Lan', '说得对！假如没有健康，一切都无从谈起，何必为了虚名透支自己呢？', 'Shuō de duì! Jiǎrú méiyǒu jiànkāng, yíqiè dōu wúcóng tánqǐ, hébì wèile xūmíng tòuzhī zìjǐ ne?', 'Nói đúng lắm! Giả sử không có sức khoẻ thì mọi thứ đều vô nghĩa, việc gì phải vì hư danh mà vắt kiệt bản thân?'],
      ['Minh', '我们要凭自己的本事踏实工作，从而过上充实、尽情享受的生活。', 'Wǒmen yào píng zìjǐ de běnshi tāshi gōngzuò, cóng\'ér guò shàng chōngshí, jìnqíng xiǎngshòu de shēnghuó.', 'Chúng ta hãy dựa vào năng lực bản thân làm việc chăm chỉ, từ đó sống một cuộc đời trọn vẹn và tận hưởng hết mình.']
    ],
    gMeta: [
      ['凭 + Căn cứ/Năng lực/Giấy tờ (凭票入场, 凭实力)', 'Dựa vào bằng chứng hoặc năng lực thực sự.'],
      ['何必 + Động từ + (呢)？ (việc gì phải… chứ?)', 'Khuyên can nhẹ nhàng bằng câu hỏi phản vấn.'],
      ['然而 (tuy nhiên — văn viết trang trọng của 但是)', 'Đứng đầu vế 2, thường có dấu phẩy phía sau.'],
      ['Nguyên nhân/Phương pháp，从而 + Kết quả tiếp theo', 'Liên từ văn viết cực ăn điểm trong bài viết HSK 5!'],
      ['V + 得起 / 不起 (đủ/không đủ sức chi trả hoặc chịu đựng)', '买不起 (không mua nổi), 对不起 (xin lỗi), 看得起 (coi trọng).'],
      ['假如…，(就)… (giả sử — văn viết của 如果)', '假如明天不用上班，我想睡个懒觉.'],
      ['尽情(地) + Động từ (thoả thích, hết mình)', '尽情享受假期 (tận hưởng kỳ nghỉ thoả thích).']
    ],
    quiz: [
      ['"Việc gì phải vì chuyện nhỏ này mà giận dữ chứ?" dùng từ nào?', ['何必为了这点儿小事生气呢？', '从而为了这点儿小事生气呢？', '假如为了这点儿小事生气呢？'], 0],
      ['"Cải tiến quy trình sản xuất, từ đó nâng cao chất lượng sản phẩm" điền từ nào?', ['然而', '从而', '何必'], 1]
    ]
  },
  'q6-21': {
    goal: 'Kể chuyện đời thường hài hước bằng "免不了 (khó tránh)", "的确 (quả thực)", "把 A 当做 B (coi A như B)", "难得 (hiếm khi)" và "多亏 (may nhờ)".',
    dialog: [
      ['Minh', '难得今天周末你不加班，怎么想起去理发了？', 'Nándé jīntiān zhōumò nǐ bù jiābān, zěnme xiǎngqǐ qù lǐfà le?', 'Hiếm khi cuối tuần này bạn không tăng ca, sao lại nghĩ tới chuyện đi cắt tóc thế?'],
      ['Lan', '哈哈，头发的确太长了！刚去新理发店免不了有点儿担心剪坏。', 'Hāhā, tóufa díquè tài cháng le! Gāng qù xīn lǐfàdiàn miǎn bu liǎo yǒudiǎnr dānxīn jiǎn huài.', 'Haha, tóc quả thực dài quá rồi! Mới tới tiệm mới khó tránh khỏi hơi lo bị cắt hỏng.'],
      ['Minh', '剪得挺好看的呀！准是遇到好师傅了。', 'Jiǎn de tǐng hǎokàn de ya! Zhǔn shì yùdào hǎo shīfu le.', 'Cắt đẹp lắm đấy chứ! Chắc chắn gặp thợ giỏi rồi.'],
      ['Lan', '多亏朋友推荐，那位师傅把每个客人都当做朋友一样细心！', 'Duōkuī péngyou tuījiàn, nà wèi shīfu bǎ měi ge kèrén dōu dàngzuò péngyou yíyàng xìxīn!', 'May nhờ bạn bè giới thiệu, anh thợ đó coi mỗi khách hàng như bạn bè mà chăm chút!']
    ],
    gMeta: [
      ['免不了 + Việc khó tránh (khẩu ngữ hơn 难免)', '出门旅游免不了要多花点儿钱.'],
      ['的确 (díquè — quả thực là)', 'Xác nhận hoàn toàn đồng ý với nhận định trước đó.'],
      ['把 A 当 / 当做 B (dàng — thanh 4: coi A như B)', 'Chú ý cách đọc: 当 làm chức/khi = dāng (thanh 1); 当 coi là = dàng (thanh 4)!'],
      ['准 + Động từ/Tính từ (chắc chắn — khẩu ngữ)', '这么晚了，他准睡了 (Muộn thế này chắc anh ấy ngủ rồi).'],
      ['难得 (hiếm có, hiếm khi)', '难得大家聚在一起 (Hiếm khi mọi người tụ họp cùng nhau).'],
      ['给 + Động từ (tăng ngữ khí trong khẩu ngữ, thường sau 把/被)', '我把钥匙给忘了 (Tôi lỡ quên mất chìa khoá rồi).'],
      ['多亏 + Người/Việc giúp đỡ (may nhờ có…)', 'Có thể đứng trước danh từ/người (多亏你!), còn 幸亏 thường đứng trước cả mệnh đề.']
    ],
    quiz: [
      ['Trong cụm "把他当做家人 (coi anh ấy như người nhà)", chữ 当 đọc thanh mấy?', ['dāng (thanh 1)', 'dàng (thanh 4)', 'dǎng (thanh 3)'], 1],
      ['"May nhờ có bạn giúp đỡ, dự án mới hoàn thành đúng hạn" dùng từ nào đứng trước "你的帮助"?', ['多亏了你的帮助', '的确了你的帮助', '准了你的帮助'], 0]
    ]
  },
  'q6-22': {
    goal: 'Diễn đạt tình cảm gia đình sâu sắc và nghị lực bằng "逐渐 (dần dần)", "决心 (quyết tâm)", "了不起 (phi thường)", "不论…都…" và "即使…也…" (cho dù… vẫn…).',
    dialog: [
      ['Lan', '长大以后，我逐渐明白了母亲的心，以前真的太不懂事了。', 'Zhǎngdà yǐhòu, wǒ zhújiàn míngbai le mǔqīn de xīn, yǐqián zhēnde tài bù dǒngshì le.', 'Lớn lên rồi tôi mới dần hiểu được tấm lòng của mẹ, trước đây đúng là quá vô tâm.'],
      ['Minh', '全天下的妈妈都很了不起！不论生活多苦，她们都把最好的留给孩子。', 'Quán tiānxià de māma dōu hěn liǎobuqǐ! Búlùn shēnghuó duō kǔ, tāmen dōu bǎ zuì hǎo de liú gěi háizi.', 'Các bà mẹ trên đời đều thật phi thường! Bất luận cuộc sống vất vả thế nào, họ đều dành điều tốt nhất cho con.'],
      ['Lan', '是的，即使工作再忙，我也下决心每周至少给家里打两次电话。', 'Shì de, jíshǐ gōngzuò zài máng, wǒ yě xià juéxīn měi zhōu zhìshǎo gěi jiāli dǎ liǎng cì diànhuà.', 'Đúng vậy, cho dù công việc bận đến mấy, tôi cũng hạ quyết tâm mỗi tuần gọi về nhà ít nhất hai lần.'],
      ['Minh', '父母其实不图我们买多贵的东西，常陪陪他们就最开心了。', 'Fùmǔ qíshí bù tú wǒmen mǎi duō guì de dōngxi, cháng péipei tāmen jiù zuì kāixīn le.', 'Bố mẹ thực ra chẳng cần mình mua đồ đắt tiền, thường xuyên ở bên họ là vui nhất rồi.']
    ],
    gMeta: [
      ['逐渐 + Biến đổi từng bước (văn viết hơn 慢慢)', '随着经验积累，他逐渐成为团队骨干.'],
      ['下决心 + V (hạ quyết tâm) · 决心 + V (quyết tâm)', 'Vừa là danh từ vừa là động từ.'],
      ['了不起 (liǎobuqǐ — tuyệt vời, đáng nể)', 'Đọc là liǎo (thanh 3), KHÔNG đọc le!'],
      ['不论 + Từ nghi vấn / A 还是 B + 都…', 'Bất luận… đều… (văn viết trang trọng hơn 不管…都…).'],
      ['即使 + Giả định nhượng bộ + 也…', 'Cho dù… thì cũng… (văn viết chuẩn mực HSK 5; nhớ đi cặp với 也, KHÔNG đi với 但是!).']
    ],
    quiz: [
      ['Từ đi cặp chuẩn với "即使 (cho dù)" ở vế sau là gì?', ['即使下雨，但是我也去。', '即使下雨，我也要去。', '即使下雨，所以我也去。'], 1],
      ['"Không ngừng nỗ lực, trình độ tiếng Trung của anh ấy dần dần nâng cao" dùng từ nào?', ['逐渐提高', '了不起提高', '不论提高'], 0]
    ]
  },
  'q6-23': {
    goal: 'Thảo luận về giáo dục trực tuyến và công nghệ bằng "有关 (liên quan đến)", "不是…，而是…" (không phải… mà là…), "适合 (phù hợp)", "通过 (thông qua)" và "为…而…".',
    dialog: [
      ['Minh', '你觉得网络学校能完全代替传统课堂吗？', 'Nǐ juéde wǎngluò xuéxiào néng wánquán dàitì chuántǒng kètáng ma?', 'Bạn nghĩ trường học trực tuyến có thể thay thế hoàn toàn lớp học truyền thống không?'],
      ['Lan', '我认为两者不是对立的，而是互相补充的关系。', 'Wǒ rènwéi liǎngzhě bú shì duìlì de, érshì hùxiāng bǔchōng de guānxi.', 'Tôi cho rằng cả hai không phải đối lập nhau mà là mối quan hệ bổ sung cho nhau.'],
      ['Minh', '确实，通过网络平台学习，我们可以随时查找有关汉语的资源，特别适合上班族。', 'Quèshí, tōngguò wǎngluò píngtái xuéxí, wǒmen kěyǐ suíshí cházhǎo yǒuguān Hànyǔ de zīyuán, tèbié shìhé shàngbānzú.', 'Đúng thật, học thông qua nền tảng trực tuyến ta có thể tra tài liệu liên quan đến tiếng Hán bất cứ lúc nào, rất hợp với người đi làm.'],
      ['Lan', '没错，只要是为了提升自己而努力，线上线下都能学好！', 'Méicuò, zhǐyào shì wèile tíshēng zìjǐ ér nǔlì, xiànshàng xiànxià dōu néng xuéhǎo!', 'Chuẩn luôn, chỉ cần nỗ lực vì mục tiêu nâng cao bản thân thì học online hay offline đều giỏi được!']
    ],
    gMeta: [
      ['有关 + Danh từ (liên quan đến) · 与…有关', '有关环境保护的问题 (vấn đề liên quan đến bảo vệ môi trường).'],
      ['不是 A，而是 B (phủ định A, khẳng định B)', 'Cấu trúc lập luận sắc bén bậc nhất cho bài nói/viết HSK 5!'],
      ['适合 + Đối tượng / Hành động (động từ)', 'Phân biệt với 合适 (tính từ — KHÔNG mang tân ngữ trực tiếp!): 这份工作适合我 (đúng) vs 这份工作很合适 (đúng).'],
      ['通过 + Phương tiện/Cách thức + V (thông qua…)', '通过每天练习，我的口语提高了很多.'],
      ['为 + Mục đích/Lý do + 而 + Động từ', '为梦想而奋斗 (phấn đấu vì ước mơ).']
    ],
    quiz: [
      ['Phân biệt "适合" và "合适", câu nào ĐÚNG?', ['这个方法很合适我。', '这个方法很适合我。', '这个方法适合很。'], 1],
      ['"Thành công không phải dựa vào may mắn, mà là dựa vào nỗ lực" điền cặp liên từ nào?', ['不是靠运气，而是靠努力。', '不但靠运气，而是靠努力。', '虽然靠运气，而是靠努力。'], 0]
    ]
  },
  'q6-24': {
    goal: 'Phân tích chủ đề tâm lý & kỹ năng mềm (EQ) bằng "以及 (cũng như)", "可见 (có thể thấy)", "以…为… (lấy… làm…)", "是否 (có… hay không)", "不妨 (sao không thử)" và "往往 (thường hay)".',
    dialog: [
      ['Lan', '在职场上，智商以及专业能力固然重要，但情商高的人往往更容易成功。', 'Zài zhíchǎng shang, zhìshāng yǐjí zhuānyè nénglì gùrán zhòngyào, dàn qíngshāng gāo de rén wǎngwǎng gèng róngyì chénggōng.', 'Nơi công sở, IQ cũng như năng lực chuyên môn tất nhiên quan trọng, nhưng người EQ cao thường dễ thành công hơn.'],
      ['Minh', '可见沟通能力和情绪管理是多么关键！', 'Kějiàn gōutōng nénglì hé qíngxù guǎnlǐ shì duōme guānjiàn!', 'Có thể thấy kỹ năng giao tiếp và quản lý cảm xúc then chốt đến mức nào!'],
      ['Lan', '判断一个人情商是否高，可以看他遇到矛盾时能不能以大局为重。', 'Pànduàn yí ge rén qíngshāng shìfǒu gāo, kěyǐ kàn tā yùdào máodùn shí néng bu néng yǐ dàjú wéi zhòng.', 'Đánh giá một người EQ có cao hay không, có thể xem lúc gặp mâu thuẫn họ có biết lấy đại cục làm trọng không.'],
      ['Minh', '说得好！下次遇到分歧，我们不妨先冷静三分钟再开口。', 'Shuō de hǎo! Xià cì yùdào fēnqí, wǒmen bùfáng xiān lěngjìng sān fēnzhōng zài kāikǒu.', 'Nói hay lắm! Lần sau gặp bất đồng, chúng ta sao không thử bình tĩnh 3 phút trước rồi hẵng lên tiếng.']
    ],
    gMeta: [
      ['A、B 以及 C (và, cũng như — trang trọng hơn 和)', 'Dùng nối thành phần cuối cùng trong danh sách trang trọng.'],
      ['Dẫn chứng，可见 + Kết luận rút ra', 'Rất hay gặp trong bài đọc hiểu HSK 5 để suy luận ý chính!'],
      ['以 A 为 B (lấy A làm B)', '以质量为核心 (lấy chất lượng làm cốt lõi), 以他为榜样 (lấy anh ấy làm tấm gương).'],
      ['算 (tính là, coi như là)', '这算什么困难！(Chút khó khăn này có thấm tháp gì!).'],
      ['是否 + Vị ngữ (văn viết của …是不是… / …吗)', 'KHÔNG dùng 吗 ở cuối câu đã có 是否!'],
      ['不妨 + Động từ (chẳng ngại gì mà không thử)', 'Lời đề nghị lịch sự, mềm mại: 你不妨试试这个方法.'],
      ['往往 + Quy luật có điều kiện (thường hay)', 'Phân biệt với 常常: 往往 tổng kết quy luật đã xảy ra trong điều kiện nhất định, KHÔNG dùng cho tương lai hay câu cầu khiến!']
    ],
    quiz: [
      ['Câu nào dùng "是否" ĐÚNG ngữ pháp?', ['请问您是否明天有空吗？', '请问您明天是否有空？', '请问您是否没有空？'], 1],
      ['"Bạn sao không thử nghe podcast tiếng Trung mỗi sáng xem?" dùng từ nào nhẹ nhàng, lịch sự?', ['你不妨每天早上听听中文播客。', '你可见每天早上听听中文播客。', '你往往每天早上听听中文播客。'], 0]
    ]
  },
  'q6-25': {
    goal: 'Thảo luận về tâm lý màu sắc và quan điểm cá nhân bằng "证明 (chứng minh)", "象征 (tượng trưng)", "无疑 (không nghi ngờ)", "偏偏 (lại cứ/cố tình)" và "反正 (dù sao thì)".',
    dialog: [
      ['Minh', '你最喜欢什么颜色？听说颜色能反映一个人的性格。', 'Nǐ zuì xǐhuan shénme yánsè? Tīngshuō yánsè néng fǎnyìng yí ge rén de xìnggé.', 'Bạn thích màu nào nhất? Nghe nói màu sắc phản ánh tính cách con người đấy.'],
      ['Lan', '我喜欢红色，在中国和越南，红色无疑都象征着喜庆和好运！', 'Wǒ xǐhuan hóngsè, zài Zhōngguó hé Yuènán, hóngsè wúyí dōu xiàngzhēng zhe xǐqìng hé hǎoyùn!', 'Tôi thích màu đỏ, ở cả Trung Quốc và Việt Nam, màu đỏ không nghi ngờ gì đều tượng trưng cho niềm vui và may mắn!'],
      ['Minh', '我本来想买件蓝衬衫，结果店里偏偏没我的码，我干脆买了一件白色的。', 'Wǒ běnlái xiǎng mǎi jiàn lán chènshān, jiéguǒ diàn li piānpiān méi wǒ de mǎ, wǒ gāncuì mǎi le yí jiàn báisè de.', 'Tôi vốn định mua chiếc sơ mi xanh, kết quả tiệm lại đúng lúc hết cỡ của tôi, thế là tôi dứt khoát mua chiếc màu trắng.'],
      ['Lan', '白色百搭嘛，反正你穿什么颜色都挺精神的，事实证明眼光不错！', 'Báisè bǎidā ma, fǎnzhèng nǐ chuān shénme yánsè dōu tǐng jīngshen de, shìshí zhèngmíng yǎnguāng búcuò!', 'Màu trắng dễ phối mà, dù sao bạn mặc màu gì trông cũng phong độ, thực tế chứng minh mắt thẩm mỹ ổn đấy!']
    ],
    gMeta: [
      ['证明 (động từ: chứng minh · danh từ: giấy chứng nhận)', '工作证明 (giấy xác nhận công tác), 事实证明 (thực tế chứng minh).'],
      ['干脆 + Động từ (dứt khoát làm luôn cho gọn)', '既然打不到车，咱们干脆走回去吧!'],
      ['A + 象征(着) + B (tượng trưng cho)', '鸽子象征着和平 (Chim bồ câu tượng trưng cho hoà bình).'],
      ['无疑 (không còn nghi ngờ gì nữa — văn viết)', '这无疑是一个好消息.'],
      ['偏 / 偏偏 (lại cứ, đúng lúc trớ trêu)', 'Diễn tả điều trái ý muốn hoặc cố tình làm ngược lại: 大家都不去，他偏要去.'],
      ['反正 + Kết luận không đổi (dù sao đi nữa)', 'Dùng rất nhiều trong khẩu ngữ để chốt hạ: 反正明天放假，今晚晚点儿睡没关系.']
    ],
    quiz: [
      ['"Cả tuần nắng đẹp, đến cuối tuần đi chơi thì trời lại cứ đổ mưa!" dùng từ nào?', ['干脆', '偏偏', '无疑'], 1],
      ['"Thôi muộn rồi, dứt khoát mai làm tiếp đi!" dùng từ nào?', ['太晚了，干脆明天再做吧！', '太晚了，象征明天再做吧！', '太晚了，证明明天再做吧！'], 0]
    ]
  },
  'q6-26': {
    goal: 'Tổng kết toàn bộ 6 quyển Giáo trình Hán ngữ (hoàn thiện trình độ HSK 5): thưởng thức điển tích Lương Sơn Bá – Chúc Anh Đài và thành thạo "由于 (do/bởi vì)", "宁可…也(不)… (thà… chứ không…)", "如此 (như vậy)" và "始终 (trước sau như một)".',
    dialog: [
      ['Lan', '《梁山伯与祝英台》是中国家喻户晓的爱情故事，你看过吗？', '"Liáng Shānbó yǔ Zhù Yīngtái" shì Zhōngguó jiāyùhùxiǎo de àiqíng gùshi, nǐ kàn guo ma?', '"Lương Sơn Bá và Chúc Anh Đài" là chuyện tình ai ai ở Trung Quốc cũng biết, bạn xem chưa?'],
      ['Minh', '看过！由于封建礼教的阻拦，他们没能在一起，但两人始终深爱着彼此。', 'Kàn guo! Yóuyú fēngjiàn lǐjiào de zǔlán, tāmen méi néng zài yìqǐ, dàn liǎng rén shǐzhōng shēn\'ài zhe bǐcǐ.', 'Xem rồi! Do sự ngăn cản của lễ giáo phong kiến họ không thể bên nhau, nhưng cả hai trước sau như một vẫn yêu nhau sâu đậm.'],
      ['Lan', '祝英台宁可化蝶，也不愿嫁给不爱的人，这份勇气如此动人！', 'Zhù Yīngtái nìngkě huàdié, yě bú yuàn jià gěi bú ài de rén, zhè fèn yǒngqì rúcǐ dòngrén!', 'Chúc Anh Đài thà hoá bướm chứ không chịu lấy người mình không yêu, dũng khí ấy cảm động biết bao!'],
      ['Minh', '学完六册《汉语教程》真有成就感！我们一定要继续坚持练习，不然学过的知识会慢慢忘记的。', 'Xué wán liù cè "Hànyǔ Jiàochéng" zhēn yǒu chéngjiùgǎn! Wǒmen yídìng yào jìxù jiānchí liànxí, bùrán xué guo de zhīshi huì mànman wàngjì de.', 'Học xong 6 quyển Giáo trình Hán ngữ thật có cảm giác thành tựu! Mình nhất định phải tiếp tục kiên trì luyện tập, nếu không kiến thức đã học sẽ dần quên mất.']
    ],
    gMeta: [
      ['由于 + Nguyên nhân，(因此/所以) + Kết quả', 'Trang trọng hơn 因为; KHÔNG đứng ở vế sau như 因为!'],
      ['为 + Đối tượng/Mục đích (vì / thay cho / làm)', '为人民服务 (phục vụ nhân dân).'],
      ['表达 + Tình cảm/Quan điểm (biểu đạt, diễn tả)', '用汉语流利地表达自己的想法 (diễn đạt trôi chảy suy nghĩ bằng tiếng Hán).'],
      ['不然 (nếu không thì — khẩu ngữ của 否则)', '快走吧，不然要迟到了!'],
      ['宁可 A，也(不) B (thà chịu A chứ nhất quyết không B)', 'A là điều chấp nhận chịu thiệt, B là điều kiên quyết từ chối!'],
      ['如此 + Tính từ/Động từ (như thế này — văn viết của 这么/那么)', '风景如此优美 (Phong cảnh đẹp đến thế).'],
      ['始终 + Vị ngữ (từ đầu đến cuối luôn luôn)', '他始终保持着乐观的态度 (Anh ấy từ đầu đến cuối luôn giữ thái độ lạc quan).']
    ],
    quiz: [
      ['"Anh ấy thà làm thêm giờ chứ không chịu giao sản phẩm kém chất lượng" dùng cặp từ nào?', ['他宁可加班，也不交不合格的产品。', '他由于加班，也不交不合格的产品。', '他始终加班，也不交不合格的产品。'], 0],
      ['Khác biệt giữa "由于" và "因为" là gì?', ['由于 trang trọng hơn và thường chỉ đứng ở vế ĐẦU câu', '由于 chỉ dùng trong câu hỏi', '由于 không đi với nguyên nhân'], 0]
    ]
  }
};

/* Hợp nhất vào window.GTHN */
window.GTHN.forEach((book, bi) => {
  if (bi !== 4 && bi !== 5) return;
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
