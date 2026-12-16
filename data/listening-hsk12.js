/* Mở rộng bài nghe HSK 1 (13 bài mới -> đủ 20 bài) và HSK 2 (13 bài mới -> đủ 20 bài). */
window.LISTENING = window.LISTENING || [];
window.LISTENING.push(
/* ==================== HSK 1 (bài 8–20) ==================== */
{ id:'h1_08', lv:1, title:'Hỏi tên và quốc tịch', topic:'HSK 1', lines:[
 ['A','你好！请问你叫什么名字？','Nǐ hǎo! Qǐngwèn nǐ jiào shénme míngzi?','Xin chào! Xin hỏi bạn tên là gì?'],
 ['B','我叫张伟。你呢？','Wǒ jiào Zhāng Wěi. Nǐ ne?','Tôi tên Trương Vĩ. Còn bạn?'],
 ['A','我叫陈明，我是越南人。你是中国人吗？','Wǒ jiào Chén Míng, wǒ shì Yuènán rén. Nǐ shì Zhōngguórén ma?','Tôi tên Trần Minh, tôi là người Việt Nam. Bạn là người Trung Quốc à?'],
 ['B','是的，我是北京人。','Shì de, wǒ shì Běijīngrén.','Đúng rồi, tôi là người Bắc Kinh.'],
 ['A','你今年多大？','Nǐ jīnnián duō dà?','Năm nay bạn bao nhiêu tuổi?'],
 ['B','我今年二十八岁。认识你很高兴！','Wǒ jīnnián èrshíbā suì. Rènshi nǐ hěn gāoxìng!','Năm nay tôi 28 tuổi. Rất vui được quen bạn!']],
 q:[['B là người ở đâu?',['Thượng Hải','Bắc Kinh','Hà Nội'],1],['B năm nay bao nhiêu tuổi?',['26 tuổi','28 tuổi','30 tuổi'],1]]},

{ id:'h1_09', lv:1, title:'Mua hoa quả ngoài chợ', topic:'HSK 1', lines:[
 ['Khách','请问，苹果多少钱一斤？','Qǐngwèn, píngguǒ duōshao qián yì jīn?','Xin hỏi táo bao nhiêu tiền một cân?'],
 ['Chủ quán','八块钱一斤，很甜！','Bā kuài qián yì jīn, hěn tián!','8 tệ một cân, ngọt lắm!'],
 ['Khách','我要两斤苹果，还要一斤香蕉。','Wǒ yào liǎng jīn píngguǒ, hái yào yì jīn xiāngjiāo.','Tôi lấy 2 cân táo và 1 cân chuối.'],
 ['Chủ quán','香蕉五块一斤。一共二十一块。','Xiāngjiāo wǔ kuài yì jīn. Yígòng èrshíyī kuài.','Chuối 5 tệ một cân. Tổng cộng 21 tệ.'],
 ['Khách','给你二十五块。','Gěi nǐ èrshíwǔ kuài.','Gửi cô 25 tệ.'],
 ['Chủ quán','找你四块，谢谢！','Zhǎo nǐ sì kuài, xièxie!','Thối lại bạn 4 tệ, cảm ơn!']],
 q:[['Tổng tiền hoa quả là bao nhiêu?',['18 tệ','21 tệ','25 tệ'],1],['Chủ quán thối lại mấy tệ?',['4 tệ','5 tệ','6 tệ'],0]]},

{ id:'h1_10', lv:1, title:'Hỏi ngày tháng và sinh nhật', topic:'HSK 1', lines:[
 ['A','今天是几月几号？','Jīntiān shì jǐ yuè jǐ hào?','Hôm nay là ngày mấy tháng mấy?'],
 ['B','今天是十月五号，星期二。','Jīntiān shì shí yuè wǔ hào, xīngqīèr.','Hôm nay là ngày 5 tháng 10, thứ Ba.'],
 ['A','明天是我的生日！','Míngtiān shì wǒ de shēngrì!','Ngày mai là sinh nhật của tôi!'],
 ['B','真的吗？祝你生日快乐！','Zhēn de ma? Zhù nǐ shēngrì kuàilè!','Thật không? Chúc bạn sinh nhật vui vẻ!'],
 ['A','谢谢！明天晚上来我家吃饭吧。','Xièxie! Míngtiān wǎnshang lái wǒ jiā chī fàn ba.','Cảm ơn! Tối mai đến nhà tôi ăn cơm nhé.'],
 ['B','好啊，我六点去你家！','Hǎo a, wǒ liù diǎn qù nǐ jiā!','Được chứ, 6 giờ tôi sang nhà bạn!']],
 q:[['Sinh nhật A là ngày nào?',['5 tháng 10','6 tháng 10','7 tháng 10'],1],['B hẹn mấy giờ sang nhà A?',['5 giờ','6 giờ','7 giờ'],1]]},

{ id:'h1_11', lv:1, title:'Đi quán cà phê gọi đồ uống', topic:'HSK 1', lines:[
 ['Phục vụ','欢迎光临！请问喝什么？','Huānyíng guānglín! Qǐngwèn hē shénme?','Hoan nghênh quý khách! Xin hỏi uống gì ạ?'],
 ['Khách','我要一杯热咖啡，不加糖。','Wǒ yào yì bēi rè kāfēi, bù jiā táng.','Tôi lấy một cốc cà phê nóng, không đường.'],
 ['Phục vụ','好的。还要别的吗？','Hǎo de. Hái yào biéde ma?','Vâng. Anh có gọi thêm gì nữa không?'],
 ['Khách','还要一杯冰水和一个面包。','Hái yào yì bēi bīngshuǐ hé yí ge miànbāo.','Thêm một cốc nước đá và một cái bánh mì.'],
 ['Phục vụ','在这儿吃还是带走？','Zài zhèr chī háishi dàizǒu?','Dùng tại đây hay mang đi ạ?'],
 ['Khách','在这儿吃，谢谢！','Zài zhèr chī, xièxie!','Dùng ở đây, cảm ơn!']],
 q:[['Khách gọi cà phê kiểu gì?',['Cà phê đá có đường','Cà phê nóng không đường','Trà sữa'],1],['Khách dùng tại quán hay mang đi?',['Tại quán','Mang đi','Giao hàng'],0]]},

{ id:'h1_12', lv:1, title:'Tìm đồ vật trong phòng', topic:'HSK 1', lines:[
 ['A','妈妈，我的手机呢？','Māma, wǒ de shǒujī ne?','Mẹ ơi, điện thoại của con đâu rồi?'],
 ['B','在桌子上吗？你看看。','Zài zhuōzi shang ma? Nǐ kànkan.','Có ở trên bàn không? Con xem thử đi.'],
 ['A','桌子上只有书和杯子，没有手机。','Zhuōzi shang zhǐ yǒu shū hé bēizi, méiyǒu shǒujī.','Trên bàn chỉ có sách và cốc, không có điện thoại.'],
 ['B','那在椅子下面呢？','Nà zài yǐzi xiàmian ne?','Thế dưới gầm ghế thì sao?'],
 ['A','啊，在这儿呢！在我的包里。','À, zài zhèr ne! Zài wǒ de bāo li.','À, ở đây rồi! Ở trong túi của con.'],
 ['B','你总是忘记东西放哪儿了！','Nǐ zǒngshì wàngjì dōngxi fàng nǎr le!','Con cứ hay quên để đồ ở đâu thôi!']],
 q:[['Cuối cùng điện thoại ở đâu?',['Trên bàn','Dưới ghế','Trong túi'],2],['Trên bàn có những gì?',['Sách và cốc','Chìa khoá và túi','Máy tính'],0]]},

{ id:'h1_13', lv:1, title:'Đi taxi ra sân bay', topic:'HSK 1', lines:[
 ['Tài xế','你好，请问去哪儿？','Nǐ hǎo, qǐngwèn qù nǎr?','Chào anh, xin hỏi đi đâu ạ?'],
 ['Khách','去机场，请开快一点儿。','Qù jīchǎng, qǐng kāi kuài yìdiǎnr.','Ra sân bay, làm ơn chạy nhanh chút nhé.'],
 ['Tài xế','好的。你的飞机几点起飞？','Hǎo de. Nǐ de fēijī jǐ diǎn qǐfēi?','Vâng. Máy bay của anh mấy giờ cất cánh?'],
 ['Khách','上午十点半。现在去来得及吗？','Shàngwǔ shí diǎn bàn. Xiànzài qù lái de jí ma?','10 giờ rưỡi sáng. Giờ đi có kịp không?'],
 ['Tài xế','现在八点，不堵车，四十分钟就到了。','Xiànzài bā diǎn, bù dǔchē, sìshí fēnzhōng jiù dào le.','Giờ là 8 giờ, không tắc đường, 40 phút là tới thôi.'],
 ['Khách','太好了，谢谢师傅！','Tài hǎo le, xièxie shīfu!','May quá, cảm ơn bác tài!']],
 q:[['Chuyến bay cất cánh lúc mấy giờ?',['8 giờ','10 giờ rưỡi','11 giờ'],1],['Đi taxi ra sân bay mất bao lâu?',['20 phút','40 phút','1 tiếng'],1]]},

{ id:'h1_14', lv:1, title:'Hỏi thăm thời tiết cuối tuần', topic:'HSK 1', lines:[
 ['A','明天天气怎么样？','Míngtiān tiānqì zěnmeyàng?','Ngày mai thời tiết thế nào?'],
 ['B','明天很冷，还会下雨。','Míngtiān hěn lěng, hái huì xià yǔ.','Ngày mai rất lạnh, còn mưa nữa.'],
 ['A','那我们明天不去公园了。','Nà wǒmen míngtiān bú qù gōngyuán le.','Thế ngày mai chúng ta không đi công viên nữa.'],
 ['B','好，我们在家看电影吧。','Hǎo, wǒmen zài jiā kàn diànyǐng ba.','Được, mình ở nhà xem phim nhé.'],
 ['A','星期天天气好吗？','Xīngqītiān tiānqì hǎo ma?','Chủ nhật thời tiết có đẹp không?'],
 ['B','星期天是大晴天，很暖和！','Xīngqītiān shì dà qíngtiān, hěn nuǎnhuo!','Chủ nhật trời nắng đẹp, rất ấm áp!']],
 q:[['Ngày mai họ quyết định làm gì?',['Đi công viên','Ở nhà xem phim','Đi siêu thị'],1],['Chủ nhật thời tiết ra sao?',['Mưa lạnh','Nắng ấm','Có tuyết'],1]]},

{ id:'h1_15', lv:1, title:'Giới thiệu bạn học mới', topic:'HSK 1', lines:[
 ['A','你好！这是我的新同学，他叫大卫。','Nǐ hǎo! Zhè shì wǒ de xīn tóngxué, tā jiào Dàwèi.','Chào bạn! Đây là bạn học mới của tôi, cậu ấy tên David.'],
 ['B','大卫你好！你是哪国人？','Dàwèi nǐ hǎo! Nǐ shì nǎ guó rén?','Chào David! Bạn là người nước nào?'],
 ['C','你好！我是英国人，来中国学汉语。','Nǐ hǎo! Wǒ shì Yīngguó rén, lái Zhōngguó xué Hànyǔ.','Chào bạn! Tôi là người Anh, đến Trung Quốc học tiếng Hán.'],
 ['B','你的汉语说得很好！','Nǐ de Hànyǔ shuō de hěn hǎo!','Bạn nói tiếng Hán giỏi quá!'],
 ['C','谢谢，我只会说一点儿。','Xièxie, wǒ zhǐ huì shuō yìdiǎnr.','Cảm ơn, tôi chỉ biết nói một chút thôi.'],
 ['A','我们一起去喝茶吧！','Wǒmen yìqǐ qù hē chá ba!','Chúng ta cùng đi uống trà nhé!']],
 q:[['David là người nước nào?',['Mỹ','Anh','Pháp'],1],['Họ rủ nhau đi làm gì?',['Đi uống trà','Đi ăn phở','Đi thư viện'],0]]},

{ id:'h1_16', lv:1, title:'Học viết chữ Hán', topic:'HSK 1', lines:[
 ['A','你在写什么呢？','Nǐ zài xiě shénme ne?','Bạn đang viết gì thế?'],
 ['B','我在写汉字，今天学了十个新字。','Wǒ zài xiě Hànzì, jīntiān xué le shí ge xīn zì.','Tôi đang tập viết chữ Hán, hôm nay học được 10 chữ mới.'],
 ['A','汉字难写吗？','Hànzì nán xiě ma?','Chữ Hán có khó viết không?'],
 ['B','有点儿难，但是很有意思！','Yǒudiǎnr nán, dànshì hěn yǒu yìsi!','Hơi khó, nhưng rất thú vị!'],
 ['A','这个字怎么读？','Zhège zì zěnme dú?','Chữ này đọc thế nào?'],
 ['B','读"爱"，是"喜欢、爱"的意思。','Dú "ài", shì "xǐhuan, ài" de yìsi.','Đọc là "ài", có nghĩa là thích, yêu.']],
 q:[['Hôm nay B học bao nhiêu chữ mới?',['5 chữ','10 chữ','15 chữ'],1],['B thấy viết chữ Hán thế nào?',['Rất dễ','Hơi khó nhưng thú vị','Chán'],1]]},

{ id:'h1_17', lv:1, title:'Đi siêu thị mua đồ dùng', topic:'HSK 1', lines:[
 ['A','今天晚上你要去超市吗？','Jīntiān wǎnshang nǐ yào qù chāoshì ma?','Tối nay bạn có đi siêu thị không?'],
 ['B','要去，我想买牛奶和鸡蛋。','Yào qù, wǒ xiǎng mǎi niúnǎi hé jīdàn.','Có, tôi muốn mua sữa tươi và trứng gà.'],
 ['A','我也要买一瓶水和两个杯子。','Wǒ yě yào mǎi yì píng shuǐ hé liǎng ge bēizi.','Tôi cũng muốn mua một chai nước và hai cái cốc.'],
 ['B','那我们七点一起去吧。','Nà wǒmen qī diǎn yìqǐ qù ba.','Vậy 7 giờ mình cùng đi nhé.'],
 ['A','超市离这儿远吗？','Chāoshì lí zhèr yuǎn ma?','Siêu thị cách đây xa không?'],
 ['B','很近，就在我们楼前面。','Hěn jìn, jiù zài wǒmen lóu qiánmian.','Rất gần, ngay phía trước toà nhà mình.']],
 q:[['B muốn mua gì ở siêu thị?',['Sữa tươi và trứng gà','Nước và cốc','Hoa quả'],0],['Siêu thị nằm ở đâu?',['Cách 2 km','Ngay trước toà nhà','Sau trường học'],1]]},

{ id:'h1_18', lv:1, title:'Đặt phòng khách sạn cơ bản', topic:'HSK 1', lines:[
 ['Khách','你好，我想住两天，有房间吗？','Nǐ hǎo, wǒ xiǎng zhù liǎng tiān, yǒu fángjiān ma?','Chào bạn, tôi muốn ở 2 ngày, còn phòng không?'],
 ['Lễ tân','有的。您要大床房还是双人房？','Yǒu de. Nín yào dàchuángfáng háishi shuāngrénfáng?','Còn ạ. Anh lấy phòng giường lớn hay phòng 2 giường?'],
 ['Khách','一个大床房。一晚多少钱？','Yí ge dàchuángfáng. Yì wǎn duōshao qián?','Một phòng giường lớn. Bao nhiêu tiền một đêm?'],
 ['Lễ tân','三百块一晚，含早饭。','Sānbǎi kuài yì wǎn, hán zǎofàn.','300 tệ một đêm, có ăn sáng.'],
 ['Khách','好，请给我一间。','Hǎo, qǐng gěi wǒ yì jiān.','Được, cho tôi một phòng.'],
 ['Lễ tân','请出示您的护照，谢谢！','Qǐng chūshì nín de hùzhào, xièxie!','Vui lòng xuất trình hộ chiếu ạ, cảm ơn!']],
 q:[['Khách muốn ở mấy đêm?',['1 đêm','2 đêm','3 đêm'],1],['Giá phòng 1 đêm là bao nhiêu?',['200 tệ','300 tệ','400 tệ'],1]]},

{ id:'h1_19', lv:1, title:'Thú cưng ở nhà', topic:'HSK 1', lines:[
 ['A','你喜欢小动物吗？','Nǐ xǐhuan xiǎo dòngwù ma?','Bạn có thích động vật nhỏ không?'],
 ['B','很喜欢！我家有一只小猫和一只小狗。','Hěn xǐhuan! Wǒ jiā yǒu yì zhī xiǎomāo hé yì zhī xiǎogǒu.','Rất thích! Nhà tôi có một con mèo nhỏ và một con chó nhỏ.'],
 ['A','小猫叫什么名字？','Xiǎomāo jiào shénme míngzi?','Con mèo tên là gì?'],
 ['B','它叫小白，它是白色的，很可爱。','Tā jiào Xiǎobái, tā shì báisè de, hěn kě\'ài.','Nó tên Tiểu Bạch, màu trắng, rất dễ thương.'],
 ['A','小狗喜欢做什么？','Xiǎogǒu xǐhuan zuò shénme?','Chú chó thích làm gì?'],
 ['B','它最喜欢和我一起去公园跑步！','Tā zuì xǐhuan hé wǒ yìqǐ qù gōngyuán pǎobù!','Nó thích nhất là đi chạy bộ ở công viên cùng tôi!']],
 q:[['Nhà B nuôi những con gì?',['Chỉ 1 con mèo','1 con mèo và 1 con chó','2 con chó'],1],['Con mèo màu gì?',['Màu đen','Màu vàng','Màu trắng'],2]]},

{ id:'h1_20', lv:1, title:'Ôn tập cuối tuần cùng bạn', topic:'HSK 1', lines:[
 ['A','星期六上午你忙吗？','Xīngqīliù shàngwǔ nǐ máng ma?','Sáng thứ Bảy bạn có bận không?'],
 ['B','不忙，我在家休息。','Bù máng, wǒ zài jiā xiūxi.','Không bận, tôi nghỉ ở nhà.'],
 ['A','我们一起去图书馆复习汉语吧！','Wǒmen yìqǐ qù túshūguǎn fùxí Hànyǔ ba!','Chúng ta cùng đến thư viện ôn tiếng Hán nhé!'],
 ['B','好主意！下星期一有汉语考试。','Hǎo zhǔyi! Xià xīngqīyī yǒu Hànyǔ kǎoshì.','Ý hay đấy! Thứ Hai tuần sau có bài thi tiếng Hán.'],
 ['A','我们上午九点在学校门口见。','Wǒmen shàngwǔ jiǔ diǎn zài xuéxiào ménkǒu jiàn.','9 giờ sáng gặp ở cổng trường nhé.'],
 ['B','没问题，星期六见！','Méi wèntí, xīngqīliù jiàn!','Không vấn đề gì, thứ Bảy gặp!']],
 q:[['Khi nào có bài thi tiếng Hán?',['Thứ Bảy','Chủ nhật','Thứ Hai tuần sau'],2],['Họ hẹn gặp ở đâu?',['Trong thư viện','Ở cổng trường','Ở quán cà phê'],1]]},

/* ==================== HSK 2 (bài 8–20) ==================== */
{ id:'h2_08', lv:2, title:'Đổi tiền ở ngân hàng', topic:'HSK 2', lines:[
 ['Khách','你好，我想把美元换成人民币。','Nǐ hǎo, wǒ xiǎng bǎ Měiyuán huàn chéng Rénmínbì.','Chào bạn, tôi muốn đổi đô la Mỹ sang Nhân dân tệ.'],
 ['Nhân viên','好的，请问您要换多少？','Hǎo de, qǐngwèn nín yào huàn duōshao?','Vâng, xin hỏi anh muốn đổi bao nhiêu?'],
 ['Khách','换三百美元。今天的汇率是多少？','Huàn sānbǎi Měiyuán. Jīntiān de huìlǜ shì duōshao?','Đổi 300 đô la Mỹ. Tỷ giá hôm nay là bao nhiêu?'],
 ['Nhân viên','一美元换七块二人民币，请给我您的护照。','Yì Měiyuán huàn qī kuài èr Rénmínbì, qǐng gěi wǒ nín de hùzhào.','1 đô đổi 7,2 tệ, vui lòng đưa tôi hộ chiếu của anh.'],
 ['Khách','给你，需要填表吗？','Gěi nǐ, xūyào tián biǎo ma?','Gửi bạn, có cần điền mẫu đơn không?'],
 ['Nhân viên','只需要在这里签个字就行了，请等一会儿。','Zhǐ xūyào zài zhèlǐ qiān ge zì jiù xíng le, qǐng děng yíhuìr.','Chỉ cần ký tên ở đây là được, mời anh đợi một lát.']],
 q:[['Khách muốn đổi bao nhiêu đô la Mỹ?',['200 USD','300 USD','500 USD'],1],['Khách cần làm gì thêm?',['Điền 2 tờ đơn','Chỉ cần ký tên','Chụp ảnh'],1]]},

{ id:'h2_09', lv:2, title:'Gửi bưu kiện về Việt Nam', topic:'HSK 2', lines:[
 ['Khách','你好，我要寄一个包裹到越南。','Nǐ hǎo, wǒ yào jì yí ge bāoguǒ dào Yuènán.','Chào chị, tôi muốn gửi một bưu kiện về Việt Nam.'],
 ['Nhân viên','里面是什么东西？请放到秤上称一下。','Lǐmian shì shénme dōngxi? Qǐng fàng dào chèng shang chēng yíxià.','Bên trong là gì ạ? Mời đặt lên cân cân thử.'],
 ['Khách','都是一些茶叶和礼物，一共多重？','Dōu shì yìxiē cháyè hé lǐwù, yígòng duō zhòng?','Toàn là ít trà và quà tặng, tổng cộng nặng bao nhiêu?'],
 ['Nhân viên','两公斤。发航空快递一百二十块，五天左右能到。','Liǎng gōngjīn. Fā hángkōng kuàidì yìbǎi èrshí kuài, wǔ tiān zuǒyòu néng dào.','2 kg. Gửi chuyển phát nhanh đường hàng không 120 tệ, khoảng 5 ngày tới.'],
 ['Khách','好，就发航空快递吧，地址我写好了。','Hǎo, jiù fā hángkōng kuàidì ba, dìzhǐ wǒ xiě hǎo le.','Được, gửi đường hàng không đi, địa chỉ tôi viết sẵn rồi.'],
 ['Nhân viên','请收好这张单子，可以上网查物流。','Qǐng shōu hǎo zhè zhāng dānzi, kěyǐ shàngwǎng chá wùliú.','Anh giữ kỹ phiếu này để lên mạng tra vận đơn nhé.']],
 q:[['Bưu kiện nặng bao nhiêu?',['1 kg','2 kg','5 kg'],1],['Gửi đường hàng không mất bao lâu?',['Khoảng 2 ngày','Khoảng 5 ngày','2 tuần'],1]]},

{ id:'h2_10', lv:2, title:'Đặt vé tàu cao tốc', topic:'HSK 2', lines:[
 ['A','下星期我要去上海出差，怎么买高铁票？','Xià xīngqī wǒ yào qù Shànghǎi chūchāi, zěnme mǎi gāotiě piào?','Tuần sau tôi đi Thượng Hải công tác, mua vé tàu cao tốc thế nào?'],
 ['B','用手机软件买最方便，你可以选早上八点的车。','Yòng shǒujī ruǎnjiàn mǎi zuì fāngbiàn, nǐ kěyǐ xuǎn zǎoshang bā diǎn de chē.','Dùng app điện thoại mua tiện nhất, bạn có thể chọn chuyến 8 giờ sáng.'],
 ['A','从北京到上海坐高铁要多长时间？','Cóng Běijīng dào Shànghǎi zuò gāotiě yào duō cháng shíjiān?','Từ Bắc Kinh đến Thượng Hải đi tàu cao tốc mất bao lâu?'],
 ['B','最快只要四个半小时，比坐飞机还准时！','Zuì kuài zhǐ yào sì ge bàn xiǎoshí, bǐ zuò fēijī hái zhǔnshí!','Nhanh nhất chỉ mất 4 tiếng rưỡi, còn đúng giờ hơn đi máy bay!'],
 ['A','二等座多少钱一张？','Èrděngzuò duōshao qián yì zhāng?','Ghế hạng hai bao nhiêu tiền một vé?'],
 ['B','五百五十多块，记得带好护照进站。','Wǔbǎi wǔshí duō kuài, jìde dài hǎo hùzhào jìnzhàn.','Hơn 550 tệ, nhớ mang theo hộ chiếu để vào ga nhé.']],
 q:[['Đi tàu cao tốc Bắc Kinh – Thượng Hải nhanh nhất mất bao lâu?',['2 tiếng rưỡi','4 tiếng rưỡi','6 tiếng'],1],['Cần mang gì để vào ga?',['Bằng lái xe','Hộ chiếu','Ảnh thẻ'],1]]},

{ id:'h2_11', lv:2, title:'Hẹn nhau đi tập thể dục', topic:'HSK 2', lines:[
 ['A','你最近看起来瘦了不少，怎么减肥的？','Nǐ zuìjìn kàn qǐlai shòu le bù shǎo, zěnme jiǎnféi de?','Dạo này trông bạn gầy đi nhiều đấy, giảm cân kiểu gì thế?'],
 ['B','我每天下班以后都去健身房跑步和游泳。','Wǒ měitiān xiàbān yǐhòu dōu qù jiànshēnfáng pǎobù hé yóuyǒng.','Ngày nào tan làm tôi cũng đi phòng gym chạy bộ và bơi.'],
 ['A','我也想锻炼身体，可是自己一个人很难坚持。','Wǒ yě xiǎng duànliàn shēntǐ, kěshì zìjǐ yí ge rén hěn nán jiānchí.','Tôi cũng muốn tập thể dục, nhưng một mình khó kiên trì quá.'],
 ['B','那明天你跟我一起去吧！我们六点半在门口见。','Nà míngtiān nǐ gēn wǒ yìqǐ qù ba! Wǒmen liù diǎn bàn zài ménkǒu jiàn.','Thế ngày mai bạn đi cùng tôi đi! 6 giờ rưỡi gặp ở cổng nhé.'],
 ['A','太好了！需要带什么东西？','Tài hǎo le! Xūyào dài shénme dōngxi?','Hay quá! Cần mang theo những gì?'],
 ['B','带运动鞋、毛巾和一瓶水就行了。','Dài yùndòngxié, máojīn hé yì píng shuǐ jiù xíng le.','Mang giày thể thao, khăn mặt và một chai nước là được.']],
 q:[['B đi tập thể dục khi nào?',['Trước khi đi làm','Sau khi tan làm','Giữa trưa'],1],['Họ hẹn gặp lúc mấy giờ?',['6 giờ','6 giờ rưỡi','7 giờ'],1]]},

{ id:'h2_12', lv:2, title:'Tổ chức tiệc sinh nhật', topic:'HSK 2', lines:[
 ['A','这个星期六是小兰的生日，我们送她什么礼物好？','Zhège xīngqīliù shì Xiǎo Lán de shēngrì, wǒmen sòng tā shénme lǐwù hǎo?','Thứ Bảy này là sinh nhật Tiểu Lan, mình tặng cô ấy quà gì thì hay?'],
 ['B','她很喜欢看书，也喜欢喝茶，送一盒好茶怎么样？','Tā hěn xǐhuan kàn shū, yě xǐhuan hē chá, sòng yì hé hǎo chá zěnmeyàng?','Cô ấy thích đọc sách và uống trà, tặng một hộp trà ngon thế nào?'],
 ['A','好主意！我再去订一个水果蛋糕。','Hǎo zhǔyi! Wǒ zài qù dìng yí ge shuǐguǒ dàngāo.','Ý hay đấy! Tôi đi đặt thêm một cái bánh kem hoa quả nữa.'],
 ['B','派对在哪儿举行？','Pàiduì zài nǎr jǔxíng?','Bữa tiệc tổ chức ở đâu?'],
 ['A','在公司附近的饭馆，我已经订好包间了。','Zài gōngsī fùjìn de fànguǎn, wǒ yǐjīng dìng hǎo bāojiān le.','Ở nhà hàng gần công ty, tôi đặt sẵn phòng riêng rồi.'],
 ['B','别告诉她，给她一个惊喜！','Bié gàosu tā, gěi tā yí ge jīngxǐ!','Đừng nói cho cô ấy biết, tạo cho cô ấy một bất ngờ!']],
 q:[['Họ định tặng Tiểu Lan quà gì?',['Một hộp trà ngon','Một cái túi','Một đôi giày'],0],['Bữa tiệc tổ chức ở đâu?',['Ở nhà Tiểu Lan','Ở nhà hàng gần công ty','Ở công viên'],1]]},

{ id:'h2_13', lv:2, title:'Mượn sách ở thư viện', topic:'HSK 2', lines:[
 ['Sinh viên','老师您好，我想借这两本汉语词典。','Lǎoshī nínhǎo, wǒ xiǎng jiè zhè liǎng běn Hànyǔ cídiǎn.','Em chào cô ạ, em muốn mượn hai cuốn từ điển tiếng Hán này.'],
 ['Thủ thư','对不起，词典只能在图书馆看，不能借出去。','Duìbuqǐ, cídiǎn zhǐ néng zài túshūguǎn kàn, bù néng jiè chūqu.','Xin lỗi em, từ điển chỉ được xem tại thư viện, không mượn mang về được.'],
 ['Sinh viên','那这本小说可以借吗？','Nà zhè běn xiǎoshuō kěyǐ jiè ma?','Thế cuốn tiểu thuyết này mượn được không ạ?'],
 ['Thủ thư','可以，请刷一下您的借书卡。','Kěyǐ, qǐng shuā yíxià nín de jièshūkǎ.','Được, em quẹt thẻ thư viện nhé.'],
 ['Sinh viên','这本书可以借多长时间？','Zhè běn shū kěyǐ jiè duō cháng shíjiān?','Cuốn sách này được mượn bao lâu ạ?'],
 ['Thủ thư','一个月。如果看不完，可以上网续借一次。','Yí ge yuè. Rúguǒ kàn bu wán, kěyǐ shàngwǎng xùjiè yí cì.','Một tháng. Nếu đọc chưa xong có thể lên mạng gia hạn một lần.']],
 q:[['Vì sao không mượn được từ điển?',['Đã có người mượn','Chỉ được xem tại thư viện','Thẻ hết hạn'],1],['Tiểu thuyết được mượn bao lâu?',['2 tuần','1 tháng','2 tháng'],1]]},

{ id:'h2_14', lv:2, title:'Hỏi thăm người bạn bị ốm', topic:'HSK 2', lines:[
 ['A','听说你昨天没来上班，怎么了？','Tīngshuō nǐ zuótiān méi lái shàngbān, zěnme le?','Nghe nói hôm qua bạn không đi làm, bị sao thế?'],
 ['B','前天淋了雨，昨天发烧、咳嗽，去医院打了一针。','Qiántiān lín le yǔ, zuótiān fāshāo, késou, qù yīyuàn dǎ le yì zhēn.','Hôm kia bị dính mưa, hôm qua sốt với ho, phải đi viện tiêm một mũi.'],
 ['A','现在好点儿了吗？','Xiànzài hǎo diǎnr le ma?','Giờ đỡ hơn chút nào chưa?'],
 ['B','退烧了，好多了，就是还有点儿累。','Tuìshāo le, hǎo duō le, jiùshì hái yǒudiǎnr lèi.','Hết sốt rồi, đỡ nhiều rồi, chỉ là vẫn hơi mệt.'],
 ['A','我给你带了点儿水果，你好好休息，工作别担心。','Wǒ gěi nǐ dài le diǎnr shuǐguǒ, nǐ hǎohāo xiūxi, gōngzuò bié dānxīn.','Tôi mang cho bạn ít hoa quả, bạn cứ nghỉ ngơi cho tốt, việc công ty đừng lo.'],
 ['B','谢谢你特意来看我，太感动了！','Xièxie nǐ tèyì lái kàn wǒ, tài gǎndòng le!','Cảm ơn bạn cố tình tới thăm tôi, cảm động quá!']],
 q:[['Vì sao B bị ốm?',['Ăn đồ lạnh','Bị dính mưa hôm kia','Thức khuya'],1],['A mang gì đến thăm B?',['Thuốc','Hoa quả','Cháo'],1]]},

{ id:'h2_15', lv:2, title:'Gọi đồ ăn giao tận nhà', topic:'HSK 2', lines:[
 ['A','中午外面在下大雨，咱们点外卖吧！','Zhōngwǔ wàimian zài xià dàyǔ, zánmen diǎn wàimài ba!','Trưa nay ngoài trời mưa to quá, mình đặt đồ ăn giao về đi!'],
 ['B','好啊，你想吃中餐还是越南菜？','Hǎo a, nǐ xiǎng chī Zhōngcān háishi Yuènáncài?','Được đấy, bạn muốn ăn đồ Trung hay đồ Việt?'],
 ['A','我想吃牛肉面和饺子，你呢？','Wǒ xiǎng chī niúròumiàn hé jiǎozi, nǐ ne?','Tôi muốn ăn mì bò và sủi cảo, còn bạn?'],
 ['B','我点一份宫保鸡丁和米饭。不要放香菜。','Wǒ diǎn yí fèn gōngbǎo jīdīng hé mǐfàn. Búyào fàng xiāngcài.','Tôi gọi một phần gà xào Cung Bảo và cơm. Đừng cho rau mùi nhé.'],
 ['A','已经下单了，大约三十分钟送到。','Yǐjīng xiàdān le, dàyuē sānshí fēnzhōng sòngdào.','Đặt đơn rồi, khoảng 30 phút nữa giao tới.'],
 ['B','太方便了！一共多少钱，我转给你。','Tài fāngbiàn le! Yígòng duōshao qián, wǒ zhuǎn gěi nǐ.','Tiện thật! Tổng bao nhiêu để tôi chuyển khoản cho bạn.']],
 q:[['Vì sao họ đặt đồ ăn giao về?',['Đang bận họp','Ngoài trời mưa to','Nhà ăn đóng cửa'],1],['B không ăn thứ gì?',['Ớt','Tỏi','Rau mùi'],2]]},

{ id:'h2_16', lv:2, title:'Hỏi thăm về lớp học mới', topic:'HSK 2', lines:[
 ['A','你报的汉语口语班怎么样？','Nǐ bào de Hànyǔ kǒuyǔbān zěnmeyàng?','Lớp khẩu ngữ tiếng Hán bạn đăng ký thế nào?'],
 ['B','非常好！老师教得很认真，同学们都很热情。','Fēicháng hǎo! Lǎoshī jiāo de hěn rènzhēn, tóngxuémen dōu hěn rèqíng.','Rất tốt! Thầy dạy rất tận tâm, các bạn học đều rất nhiệt tình.'],
 ['A','一个星期上几次课？','Yí ge xīngqī shàng jǐ cì kè?','Một tuần học mấy buổi?'],
 ['B','三次，星期一、三、五晚上七点到九点。','Sān cì, xīngqīyī, sān, wǔ wǎnshang qī diǎn dào jiǔ diǎn.','Ba buổi, tối thứ 2, 4, 6 từ 7 giờ đến 9 giờ.'],
 ['A','每节课有多少学生？','Měi jié kè yǒu duōshao xuésheng?','Mỗi lớp có bao nhiêu học viên?'],
 ['B','只有八个人，所以每个人都有很多说话的机会。','Zhǐ yǒu bā ge rén, suǒyǐ měi ge rén dōu yǒu hěn duō shuōhuà de jīhuì.','Chỉ có 8 người, nên ai cũng có rất nhiều cơ hội nói.']],
 q:[['Lớp học vào những tối nào?',['Thứ 2, 4, 6','Thứ 3, 5, 7','Cuối tuần'],0],['Lớp có bao nhiêu học viên?',['5 người','8 người','15 người'],1]]},

{ id:'h2_17', lv:2, title:'Sửa máy tính bị hỏng', topic:'HSK 2', lines:[
 ['Khách','师傅，我的电脑突然打不开了，能帮我看看吗？','Shīfu, wǒ de diànnǎo tūrán dǎ bu kāi le, néng bāng wǒ kànkan ma?','Anh thợ ơi, máy tính của tôi tự nhiên không mở lên được, xem giúp tôi với?'],
 ['Thợ sửa','昨天用的时候还正常吗？是不是进水了？','Zuótiān yòng de shíhou hái zhèngcháng ma? Shì bu shì jìnshuǐ le?','Hôm qua dùng vẫn bình thường à? Có phải bị vào nước không?'],
 ['Khách','没有进水，就是电池好像充不进电了。','Méiyǒu jìnshuǐ, jiùshì diànchí hǎoxiàng chōng bu jìn diàn le.','Không vào nước, chỉ là pin hình như không sạc vào điện nữa.'],
 ['Thợ sửa','我检查一下……是充电器坏了，换一个新的就行。','Wǒ jiǎnchá yíxià…… Shì chōngdiànqì huài le, huàn yí ge xīn de jiù xíng.','Để tôi kiểm tra chút… Là hỏng cục sạc rồi, thay cái mới là được.'],
 ['Khách','太好了！我还以为里面的文件全丢了呢！','Tài hǎo le! Wǒ hái yǐwéi lǐmian de wénjiàn quán diū le ne!','May quá! Tôi cứ tưởng tài liệu bên trong mất hết rồi chứ!'],
 ['Thợ sửa','放心吧，资料都在，一百五十块。','Fàngxīn ba, zīliào dōu zài, yìbǎi wǔshí kuài.','Yên tâm đi, dữ liệu vẫn còn nguyên, 150 tệ.']],
 q:[['Máy tính bị hỏng bộ phận nào?',['Màn hình','Ổ cứng','Cục sạc'],2],['Chi phí thay mới là bao nhiêu?',['100 tệ','150 tệ','250 tệ'],1]]},

{ id:'h2_18', lv:2, title:'Đi cắt tóc ở tiệm mới', topic:'HSK 2', lines:[
 ['Thợ cắt','你好，今天想怎么剪？','Nǐ hǎo, jīntiān xiǎng zěnme jiǎn?','Chào anh, hôm nay muốn cắt kiểu thế nào?'],
 ['Khách','天气太热了，帮我剪短一点儿，清爽一点儿。','Tiānqì tài rè le, bāng wǒ jiǎn duǎn yìdiǎnr, qīngshuǎng yìdiǎnr.','Trời nóng quá, cắt ngắn giúp tôi một chút cho mát mẻ nhé.'],
 ['Thợ cắt','前面留长一点儿还是也剪短？','Qiánmian liú cháng yìdiǎnr háishi yě jiǎn duǎn?','Phần mái phía trước để dài chút hay cũng cắt ngắn?'],
 ['Khách','前面稍微修一下就行，两边推短一点儿。','Qiánmian shāowēi xiū yíxià jiù xíng, liǎngbiān tuī duǎn yìdiǎnr.','Phía trước tỉa nhẹ chút thôi, hai bên cắt sát ngắn lại.'],
 ['Thợ cắt','好的，大概二十分钟。先去洗头吧。','Hǎo de, dàgài èrshí fēnzhōng. Xiān qù xǐtóu ba.','Vâng, khoảng 20 phút. Mời anh gội đầu trước nhé.'],
 ['Khách','（剪完后）嗯，剪得真精神，谢谢！','(Jiǎn wán hòu) Ng, jiǎn de zhēn jīngshen, xièxie!','(Sau khi cắt xong) Ừ, cắt trông gọn gàng phong độ lắm, cảm ơn!']],
 q:[['Vì sao khách muốn cắt tóc ngắn?',['Đi phỏng vấn','Trời quá nóng','Sắp đi du lịch'],1],['Cắt tóc mất khoảng bao lâu?',['10 phút','20 phút','40 phút'],1]]},

{ id:'h2_19', lv:2, title:'Nấu ăn cuối tuần tại nhà', topic:'HSK 2', lines:[
 ['A','今天的西红柿炒鸡蛋真好吃，是你做的吗？','Jīntiān de xīhóngshì chǎo jīdàn zhēn hǎochī, shì nǐ zuò de ma?','Món trứng xào cà chua hôm nay ngon quá, bạn nấu à?'],
 ['B','对，我刚在网上学会的，很简单！','Duì, wǒ gāng zài wǎngshang xuéhuì de, hěn jiǎndān!','Đúng, tôi vừa học trên mạng xong, đơn giản lắm!'],
 ['A','你还会做什么中国菜？','Nǐ hái huì zuò shénme Zhōngguó cài?','Bạn còn biết nấu món Trung nào nữa?'],
 ['B','还会包饺子和煮面条，不过做得还不太熟练。','Hái huì bāo jiǎozi hé zhǔ miàntiáo, búguò zuò de hái bú tài shúliàn.','Còn biết gói sủi cảo và nấu mì, nhưng làm chưa thành thạo lắm.'],
 ['A','下次教我包饺子吧，我帮你洗菜！','Xià cì jiāo wǒ bāo jiǎozi ba, wǒ bāng nǐ xǐ cài!','Lần sau dạy tôi gói sủi cảo nhé, tôi phụ bạn rửa rau!'],
 ['B','一言为定，这周末我们就买肉和面粉！','Yìyánwéidìng, zhè zhōumò wǒmen jiù mǎi ròu hé miànfěn!','Chốt nhé, cuối tuần này mình mua thịt với bột mì luôn!']],
 q:[['B học nấu món trứng xào cà chua ở đâu?',['Từ mẹ','Trên mạng','Ở lớp nấu ăn'],1],['Cuối tuần họ định cùng làm món gì?',['Phở bò','Gói sủi cảo','Nướng thịt'],1]]},

{ id:'h2_20', lv:2, title:'Chia sẻ kế hoạch học tiếng Trung', topic:'HSK 2', lines:[
 ['A','你已经学了两个多月汉语了，觉得进步大吗？','Nǐ yǐjīng xué le liǎng ge duō yuè Hànyǔ le, juéde jìnbù dà ma?','Bạn học tiếng Hán được hơn 2 tháng rồi, thấy tiến bộ nhiều không?'],
 ['B','进步挺大的，现在简单的日常对话都能听懂了。','Jìnbù tǐng dà de, xiànzài jiǎndān de rìcháng duìhuà dōu néng tīng dǒng le.','Tiến bộ khá nhiều, giờ hội thoại hàng ngày đơn giản đều nghe hiểu được rồi.'],
 ['A','你打算考 HSK 几级？','Nǐ dǎsuàn kǎo HSK jǐ jí?','Bạn định thi HSK cấp mấy?'],
 ['B','这个月底先考 HSK 二级，明年五月冲刺 HSK 五级！','Zhège yuèdǐ xiān kǎo HSK èr jí, míngnián wǔ yuè chōngcì HSK wǔ jí!','Cuối tháng này thi thử HSK 2 trước, tháng 5 năm sau bứt phá HSK 5!'],
 ['A','目标真高啊！每天怎么安排时间？','Mùbiāo zhēn gāo a! Měitiān zěnme ānpái shíjiān?','Mục tiêu cao thật! Mỗi ngày bạn sắp xếp thời gian thế nào?'],
 ['B','早上背单词，晚上学课文和练听力，每天坚持三个小时。','Zǎoshang bèi dāncí, wǎnshang xué kèwén hé liàn tīnglì, měitiān jiānchí sān ge xiǎoshí.','Sáng học từ vựng, tối học bài khoá và luyện nghe, mỗi ngày kiên trì 3 tiếng.']],
 q:[['Mục tiêu cuối cùng của B vào tháng 5 năm sau là gì?',['HSK 2','HSK 3','HSK 5'],2],['Buổi sáng B thường luyện gì?',['Học từ vựng','Luyện viết','Xem phim'],0]]}
);
