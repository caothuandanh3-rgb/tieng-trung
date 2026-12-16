/* Mở rộng bài nghe HSK 3 (12 bài mới -> đủ 20 bài) và HSK 4 (16 bài mới -> đủ 20 bài). */
window.LISTENING = window.LISTENING || [];
window.LISTENING.push(
/* ==================== HSK 3 (bài 9–20) ==================== */
{ id:'h3_09', lv:3, title:'Đặt vé máy bay và làm thủ tục', topic:'HSK 3', lines:[
 ['Khách','你好，我要办理去深圳的登机手续。','Nǐ hǎo, wǒ yào bànlǐ qù Shēnzhèn de dēngjī shǒuxù.','Chào bạn, tôi muốn làm thủ tục lên máy bay đi Thâm Quyến.'],
 ['Nhân viên','请把护照和机票给我。有行李需要托运吗？','Qǐng bǎ hùzhào hé jīpiào gěi wǒ. Yǒu xíngli xūyào tuōyùn ma?','Vui lòng đưa hộ chiếu và vé cho tôi. Có hành lý cần ký gửi không ạ?'],
 ['Khách','有一个大箱子要托运，这个背包我带上飞机。','Yǒu yí ge dà xiāngzi yào tuōyùn, zhège bēibāo wǒ dài shàng fēijī.','Có một vali lớn cần ký gửi, ba lô này tôi xách tay lên máy bay.'],
 ['Nhân viên','好的，请问您想坐靠窗还是靠过道的座位？','Hǎo de, qǐngwèn nín xiǎng zuò kàochuāng háishi kào guòdào de zuòwèi?','Vâng, anh muốn ngồi cạnh cửa sổ hay cạnh lối đi ạ?'],
 ['Khách','靠窗的吧，我想看看风景。','Kàochuāng de ba, wǒ xiǎng kànkan fēngjǐng.','Cạnh cửa sổ đi, tôi muốn ngắm cảnh.'],
 ['Nhân viên','这是您的登机牌，十二号登机口，九点十分开始登机。','Zhè shì nín de dēngjīpái, shí\'èr hào dēngjīkǒu, jiǔ diǎn shí fēn kāishǐ dēngjī.','Đây là thẻ lên tàu, cổng số 12, 9 giờ 10 bắt đầu lên máy bay.']],
 q:[['Khách muốn ngồi vị trí nào?',['Cạnh lối đi','Cạnh cửa sổ','Hàng đầu'],1],['Cổng lên máy bay là số mấy?',['Số 10','Số 12','Số 15'],1]]},

{ id:'h3_10', lv:3, title:'Phản ánh lỗi hàng mua online', topic:'HSK 3', lines:[
 ['Khách','你好，我昨天收到的蓝衬衫寄错尺码了。','Nǐ hǎo, wǒ zuótiān shōudào de lán chènshān jì cuò chǐmǎ le.','Chào shop, chiếc sơ mi xanh tôi nhận hôm qua bị gửi nhầm cỡ rồi.'],
 ['CSKH','非常抱歉！请问您买的是大号，实际收到的是什么号？','Fēicháng bàoqiàn! Qǐngwèn nín mǎi de shì dà hào, shíjì shōudào de shì shénme hào?','Rất xin lỗi anh! Anh đặt cỡ L, thực tế nhận được cỡ nào ạ?'],
 ['Khách','我买的是大号，但是收到的却是小号，完全穿不上。','Wǒ mǎi de shì dà hào, dànshì shōudào de què shì xiǎo hào, wánquán chuān bu shàng.','Tôi đặt cỡ L, nhưng nhận lại là cỡ S, mặc không vừa chút nào.'],
 ['CSKH','实在对不起，我们马上免费为您换货，运费由我们承担。','Shízài duìbuqǐ, wǒmen mǎshàng miǎnfèi wèi nín huànhuò, yùnfèi yóu wǒmen chéngdān.','Thực sự xin lỗi, chúng tôi lập tức đổi hàng miễn phí, phí ship bên tôi chịu.'],
 ['Khách','好，那我需要自己去寄吗？','Hǎo, nà wǒ xūyào zìjǐ qù jì ma?','Được, vậy tôi có phải tự ra gửi không?'],
 ['CSKH','不用，明天上午快递员会上门取件并送新的给您。','Búyòng, míngtiān shàngwǔ kuàidìyuán huì shàngmén qǔjiàn bìng sòng xīn de gěi nín.','Không cần ạ, sáng mai shipper sẽ đến tận nhà lấy và giao cái mới cho anh.']],
 q:[['Vấn đề của chiếc áo sơ mi là gì?',['Bị rách','Gửi sai cỡ (đặt L nhận S)','Sai màu sắc'],1],['Ai chịu tiền vận chuyển đổi hàng?',['Khách hàng','Shop / người bán','Chia đôi'],1]]},

{ id:'h3_11', lv:3, title:'Hẹn khám răng ở nha khoa', topic:'HSK 3', lines:[
 ['Bệnh nhân','医生，我右边这颗牙疼了两天了，吃冷的东西更疼。','Yīshēng, wǒ yòubiān zhè kē yá téng le liǎng tiān le, chī lěng de dōngxi gèng téng.','Bác sĩ ơi, chiếc răng bên phải này của tôi đau hai hôm rồi, ăn đồ lạnh càng đau.'],
 ['Bác sĩ','张开嘴我检查一下……这颗牙有点儿蛀牙，需要补一下。','Zhāngkāi zuǐ wǒ jiǎnchá yíxià…… Zhè kē yá yǒudiǎnr zhùyá, xūyào bǔ yíxià.','Há miệng ra tôi khám chút… Chiếc răng này hơi bị sâu, cần hàn lại.'],
 ['Bệnh nhân','补牙疼不疼？要多长时间？','Bǔyá téng bu téng? Yào duō cháng shíjiān?','Hàn răng có đau không ạ? Mất bao lâu?'],
 ['Bác sĩ','放心，不怎么疼，大约二十分钟就能补好。','Fàngxīn, bù zěnme téng, dàyuē èrshí fēnzhōng jiù néng bǔ hǎo.','Yên tâm, không đau lắm đâu, khoảng 20 phút là hàn xong.'],
 ['Bệnh nhân','补完以后有什么要注意的吗？','Bǔ wán yǐhòu yǒu shénme yào zhùyì de ma?','Hàn xong có cần kiêng gì không ạ?'],
 ['Bác sĩ','两个小时内不要吃东西，以后每天早晚都要认真刷牙。','Liǎng ge xiǎoshí nèi búyào chī dōngxi, yǐhòu měitiān zǎowǎn dōu yào rènzhēn shuāyá.','Trong 2 tiếng đừng ăn gì, sau này sáng tối nhớ đánh răng kỹ nhé.']],
 q:[['Chiếc răng bị vấn đề gì?',['Mọc răng khôn','Bị sâu răng','Bị gãy'],1],['Sau khi hàn răng bao lâu không nên ăn?',['30 phút','2 tiếng','1 ngày'],1]]},

{ id:'h3_12', lv:3, title:'Chuyển nhà sang căn hộ mới', topic:'HSK 3', lines:[
 ['A','听说你搬新家了，住得习惯吗？','Tīngshuō nǐ bān xīnjiā le, zhù de xíguàn ma?','Nghe nói bạn chuyển sang nhà mới rồi, ở có quen không?'],
 ['B','很习惯！新房子比以前亮多了，而且特别安静。','Hěn xíguàn! Xīn fángzi bǐ yǐqián liàng duō le, érqiě tèbié ānjìng.','Quen lắm! Nhà mới sáng sủa hơn trước nhiều, lại rất yên tĩnh.'],
 ['A','家具都搬完了吗？有没有需要帮忙的地方？','Jiājù dōu bān wán le ma? Yǒu méiyǒu xūyào bāngmáng de dìfang?','Đồ đạc chuyển xong hết chưa? Có chỗ nào cần giúp không?'],
 ['B','大件家具请搬家公司搬好了，就差整理书架了。','Dàjiàn jiājù qǐng bānjiā gōngsī bān hǎo le, jiù chà zhěnglǐ shūjià le.','Đồ lớn nhờ công ty chuyển nhà chuyển xong rồi, chỉ còn sắp xếp giá sách thôi.'],
 ['A','离公司远不远？每天上班方便吗？','Lí gōngsī yuǎn bu yuǎn? Měitiān shàngbān fāngbiàn ma?','Cách công ty xa không? Đi làm hàng ngày có tiện không?'],
 ['B','出门走五分钟就是地铁站，比以前省了二十分钟！','Chūmén zǒu wǔ fēnzhōng jiùshì dìtiězhàn, bǐ yǐqián shěng le èrshí fēnzhōng!','Ra cửa đi bộ 5 phút là tới ga tàu điện ngầm, tiết kiệm hơn trước 20 phút!']],
 q:[['Nhà mới có ưu điểm gì so với nhà cũ?',['Sáng hơn, yên tĩnh hơn, đi làm nhanh hơn','Rẻ hơn nhiều','Có sân vườn'],0],['Còn việc gì B chưa làm xong?',['Mua tủ lạnh','Sắp xếp giá sách','Sơn tường'],1]]},

{ id:'h3_13', lv:3, title:'Đi xem triển lãm ô tô', topic:'HSK 3', lines:[
 ['A','这个周末国际车展开始了，你打算去看吗？','Zhège zhōumò guójì chēzhǎn kāishǐ le, nǐ dǎsuàn qù kàn ma?','Cuối tuần này triển lãm ô tô quốc tế khai mạc rồi, bạn định đi xem không?'],
 ['B','当然要去！我对今年的新能源汽车特别感兴趣。','Dāngrán yào qù! Wǒ duì jīnnián de xīn néngyuán qìchē tèbié gǎn xìngqù.','Tất nhiên đi rồi! Tôi cực kỳ hứng thú với xe năng lượng mới năm nay.'],
 ['A','我也想看看电动车现在的续航能力和充电速度怎么样。','Wǒ yě xiǎng kànkan diàndòngchē xiànzài de xùháng nénglì hé chōngdiàn sùdù zěnmeyàng.','Tôi cũng muốn xem tầm chạy và tốc độ sạc của xe điện giờ ra sao.'],
 ['B','听说很多中国品牌的电动车性价比很高，还能现场试驾！','Tīngshuō hěn duō Zhōngguó pǐnpái de diàndòngchē xìngjiàbǐ hěn gāo, hái néng xiànchǎng shìjià!','Nghe nói xe điện nhiều hãng Trung Quốc giá trị sử dụng rất cao, còn được lái thử tại chỗ!'],
 ['A','门票怎么买？现场买还是网上预约？','Ménpiào zěnme mǎi? Xiànchǎng mǎi háishi wǎngshang yùyuē?','Vé mua thế nào? Mua tại chỗ hay đặt trước online?'],
 ['B','提前在网上买便宜二十块，我帮咱们一起订两张吧！','Tíqián zài wǎngshang mǎi piányi èrshí kuài, wǒ bāng zánmen yìqǐ dìng liǎng zhāng ba!','Đặt trước online rẻ hơn 20 tệ, để tôi đặt luôn 2 vé cho mình nhé!']],
 q:[['B đặc biệt quan tâm đến dòng xe nào?',['Xe tải','Xe năng lượng mới / xe điện','Xe cổ'],1],['Mua vé online trước có lợi gì?',['Rẻ hơn 20 tệ','Được tặng quà','Miễn phí'],0]]},

{ id:'h3_14', lv:3, title:'Bàn kế hoạch tổ chức dã ngoại', topic:'HSK 3', lines:[
 ['A','部门打算下个月组织一次郊游，大家想去哪儿？','Bùmén dǎsuàn xià ge yuè zǔzhī yí cì jiāoyóu, dàjiā xiǎng qù nǎr?','Phòng mình định tháng sau tổ chức một chuyến dã ngoại, mọi người muốn đi đâu?'],
 ['B','去爬山或者去湖边露营都不错，秋天风景最好。','Qù páshān huòzhě qù húbiān lùyíng dōu búcuò, qiūtiān fēngjǐng zuì hǎo.','Đi leo núi hoặc cắm trại ven hồ đều hay, mùa thu cảnh đẹp nhất.'],
 ['A','露营挺有意思的，我们还可以一起烤肉、玩游戏。','Lùyíng tǐng yǒu yìsi de, wǒmen hái kěyǐ yìqǐ kǎoròu, wán yóuxì.','Cắm trại thú vị đấy, mình còn có thể nướng thịt và chơi trò chơi cùng nhau.'],
 ['B','那食物和帐篷谁来准备？','Nà shíwù hé zhàngpeng shéi lái zhǔnbèi?','Thế đồ ăn và lều trại ai chuẩn bị?'],
 ['A','我负责租帐篷和安排大巴，你帮大家采购水果和饮料，行吗？','Wǒ fùzé zū zhàngpeng hé ānpái dàbā, nǐ bāng dàjiā cǎigòu shuǐguǒ hé yǐnliào, xíng ma?','Tôi lo thuê lều và xe buýt, bạn giúp mọi người mua hoa quả và đồ uống được không?'],
 ['B','没问题，我会提前统计好每个人不能吃的东西。','Méi wèntí, wǒ huì tíqián tǒngjì hǎo měi ge rén bù néng chī de dōngxi.','Không vấn đề, tôi sẽ thống kê trước những món mọi người dị ứng/không ăn được.']],
 q:[['Họ chọn hoạt động dã ngoại gì?',['Đi biển','Cắm trại nướng thịt','Đi bảo tàng'],1],['B phụ trách chuẩn bị gì?',['Thuê xe buýt','Mua hoa quả và đồ uống','Thuê lều'],1]]},

{ id:'h3_15', lv:3, title:'Xin nghỉ phép với sếp', topic:'HSK 3', lines:[
 ['Nhân viên','王经理，打扰一下，我想下星期五请一天假。','Wáng jīnglǐ, dǎrǎo yíxià, wǒ xiǎng xià xīngqīwǔ qǐng yì tiān jià.','Giám đốc Vương, xin làm phiền một chút, tôi muốn xin nghỉ một ngày thứ Sáu tuần sau.'],
 ['Sếp','好的，家里有什么事吗？','Hǎo de, jiāli yǒu shénme shì ma?','Được, nhà có việc gì à?'],
 ['Nhân viên','我妹妹结婚，我要回老家参加婚礼。','Wǒ mèimei jiéhūn, wǒ yào huí lǎojiā cānjiā hūnlǐ.','Em gái tôi kết hôn, tôi phải về quê dự đám cưới.'],
 ['Sếp','恭喜恭喜！那你手上的检验报告星期四能交吗？','Gōngxǐ gōngxǐ! Nà nǐ shǒushang de jiǎnyàn bàogào xīngqīsì néng jiāo ma?','Chúc mừng nhé! Thế báo cáo kiểm định bạn đang làm thứ Năm có nộp được không?'],
 ['Nhân viên','没问题，我星期四下午一定发到您邮箱，并交接给小李。','Méi wèntí, wǒ xīngqīsì xiàwǔ yídìng fā dào nín yóuxiāng, bìng jiāojiē gěi Xiǎo Lǐ.','Không vấn đề ạ, chiều thứ Năm tôi nhất định gửi email cho anh và bàn giao cho Tiểu Lý.'],
 ['Sếp','行，你去系统里提交请假单吧，我马上批准。','Xíng, nǐ qù xìtǒng li tíjiāo qǐngjiàdān ba, wǒ mǎshàng pīzhǔn.','Được, cậu vào hệ thống gửi đơn xin nghỉ đi, tôi duyệt ngay.']],
 q:[['Nhân viên xin nghỉ vì lý do gì?',['Bị ốm','Về quê dự đám cưới em gái','Đi du lịch'],1],['Nhân viên hứa nộp báo cáo khi nào?',['Chiều thứ Năm','Sáng thứ Sáu','Thứ Hai tuần sau'],0]]},

{ id:'h3_16', lv:3, title:'Thất lạc đồ trên tàu điện ngầm', topic:'HSK 3', lines:[
 ['Khách','你好，我刚才在四号线车厢里把一把黑伞忘在座位上了。','Nǐ hǎo, wǒ gāngcái zài sì hào xiàn chēxiāng li bǎ yì bǎ hēi sǎn wàng zài zuòwèi shang le.','Chào bạn, vừa nãy tôi để quên một chiếc ô đen trên ghế ở toa tàu tuyến số 4.'],
 ['Nhân viên','别着急，您还记得是几点下车的、哪一节车厢吗？','Bié zháojí, nín hái jìde shì jǐ diǎn xiàchē de, nǎ yì jié chēxiāng ma?','Đừng lo, anh còn nhớ xuống tàu lúc mấy giờ và toa số mấy không?'],
 ['Khách','大概十分钟前，在第三节车厢，伞柄是木头的。','Dàgài shí fēnzhōng qián, zài dì-sān jié chēxiāng, sǎnbǐng shì mùtou de.','Khoảng 10 phút trước, ở toa số 3, cán ô bằng gỗ.'],
 ['Nhân viên','我马上联系下一站的工作人员帮您找找。','Wǒ mǎshàng liánxì xià yí zhàn de gōngzuò rényuán bāng nín zhǎozhao.','Tôi lập tức liên hệ nhân viên ga kế tiếp tìm giúp anh.'],
 ['Khách','太感谢了！这是我的手机号，找到的话请通知我。','Tài gǎnxiè le! Zhè shì wǒ de shǒujīhào, zhǎodào de huà qǐng tōngzhī wǒ.','Cảm ơn nhiều lắm! Đây là số điện thoại của tôi, tìm thấy báo tôi nhé.'],
 ['Nhân viên','好的，有消息我们第一时间给您打电话。','Hǎo de, yǒu xiāoxi wǒmen dì-yī shíjiān gěi nín dǎ diànhuà.','Vâng, có tin chúng tôi sẽ gọi ngay cho anh.']],
 q:[['Khách để quên vật gì trên tàu?',['Điện thoại','Chiếc ô đen cán gỗ','Ba lô'],1],['Khách đi tàu tuyến mấy?',['Tuyến 2','Tuyến 3','Tuyến 4'],2]]},

{ id:'h3_17', lv:3, title:'Chuyện nấu ăn vùng miền Trung Quốc', topic:'HSK 3', lines:[
 ['A','中国菜系那么多，你最喜欢吃哪个地方的菜？','Zhōngguó càixì nàme duō, nǐ zuì xǐhuan chī nǎge dìfang de cài?','Ẩm thực Trung Quốc nhiều trường phái thế, bạn thích món vùng nào nhất?'],
 ['B','我最喜欢四川菜，麻麻辣辣的，吃起来特别过瘾！','Wǒ zuì xǐhuan Sìchuān cài, mámalàlà de, chī qǐlai tèbié guòyǐn!','Tôi thích nhất món Tứ Xuyên, vừa tê vừa cay, ăn cực kỳ đã!'],
 ['A','我不太能吃辣，我更喜欢广东菜，清淡又鲜美。','Wǒ bú tài néng chī là, wǒ gèng xǐhuan Guǎngdōng cài, qīngdàn yòu xiānměi.','Tôi không ăn cay được lắm, tôi thích món Quảng Đông hơn, thanh đạm mà tươi ngon.'],
 ['B','广东早茶的点心我也爱吃，比如虾饺和叉烧包！','Guǎngdōng zǎochá de diǎnxin wǒ yě ài chī, bǐrú xiājiǎo hé chāshāobāo!','Dimsum trà sáng Quảng Đông tôi cũng mê, như há cảo tôm và bánh bao xá xíu!'],
 ['A','听说中国北方人爱吃面食，南方人爱吃米饭，是真的吗？','Tīngshuō Zhōngguó běifāng rén ài chī miànshí, nánfāng rén ài chī mǐfàn, shì zhēn de ma?','Nghe nói người miền Bắc Trung Quốc thích đồ bột mì, miền Nam thích ăn cơm, thật không?'],
 ['B','大致上是这样，不过现在每个大城市都能吃到全国各地的美食！','Dàzhì shang shì zhèyàng, búguò xiànzài měi ge dà chéngshì dōu néng chīdào quánguó gèdì de měishí!','Đại khái là vậy, nhưng giờ thành phố lớn nào cũng ăn được đặc sản khắp cả nước!']],
 q:[['B thích ẩm thực vùng nào nhất?',['Quảng Đông','Tứ Xuyên','Bắc Kinh'],1],['Vì sao A thích món Quảng Đông?',['Vì rất cay','Vì thanh đạm và tươi ngon','Vì rẻ nhất'],1]]},

{ id:'h3_18', lv:3, title:'Bàn về thói quen đọc sách', topic:'HSK 3', lines:[
 ['A','你平时看纸质书多还是看电子书多？','Nǐ píngshí kàn zhǐzhìshū duō háishi kàn diànzǐshū duō?','Bình thường bạn đọc sách giấy nhiều hay sách điện tử nhiều?'],
 ['B','出门坐车的时候看电子书方便，在家我更喜欢翻纸质书。','Chūmén zuòchē de shíhou kàn diànzǐshū fāngbiàn, zài jiā wǒ gèng xǐhuan fān zhǐzhìshū.','Ra ngoài đi xe đọc ebook tiện, ở nhà tôi thích lật sách giấy hơn.'],
 ['A','你一般喜欢看什么类型的书？','Nǐ yìbān xǐhuan kàn shénme lèixíng de shū?','Bạn thường thích đọc thể loại sách gì?'],
 ['B','最近在看人物传记和历史书，能从中学到很多经验。','Zuìjìn zài kàn rénwù zhuànjì hé lìshǐshū, néng cóngzhōng xuédào hěn duō jīngyàn.','Gần đây tôi đọc tiểu sử nhân vật và sách lịch sử, học được nhiều kinh nghiệm lắm.'],
 ['A','我每天工作太忙，总是没时间静下心来读书。','Wǒ měitiān gōngzuò tài máng, zǒngshì méi shíjiān jìng xià xīn lái dúshū.','Ngày nào tôi cũng bận quá, chẳng có lúc nào tĩnh tâm đọc sách.'],
 ['B','试试每天睡前读十五分钟，一年下来也能读完十几本呢！','Shìshi měitiān shuìqián dú shíwǔ fēnzhōng, yì nián xiàlai yě néng dú wán shíjǐ běn ne!','Thử mỗi tối trước khi ngủ đọc 15 phút xem, cả năm cũng đọc xong hơn chục cuốn đấy!']],
 q:[['B thích đọc sách giấy khi nào?',['Khi đi xe buýt','Khi ở nhà','Khi ở công ty'],1],['B gợi ý A đọc sách bao lâu mỗi tối?',['15 phút','1 tiếng','2 tiếng'],0]]},

{ id:'h3_19', lv:3, title:'Hẹn gặp đối tác lần đầu', topic:'HSK 3', lines:[
 ['A','您好，您是林经理吧？久仰大名，我是河内工厂的武先生。','Nínhǎo, nín shì Lín jīnglǐ ba? Jiǔyǎng dàmíng, wǒ shì Hénèi gōngchǎng de Wǔ xiānsheng.','Xin chào, anh là giám đốc Lâm phải không? Rất hân hạnh, tôi là Vũ ở nhà máy Hà Nội.'],
 ['B','武先生您好！欢迎您来到我们公司，一路辛苦了！','Wǔ xiānsheng nínhǎo! Huānyíng nín láidào wǒmen gōngsī, yílù xīnkǔ le!','Chào anh Vũ! Chào mừng anh đến công ty chúng tôi, đi đường vất vả rồi!'],
 ['A','谢谢您的热情接待，这是我的名片。','Xièxie nín de rèqíng jiēdài, zhè shì wǒ de míngpiàn.','Cảm ơn sự đón tiếp nhiệt tình của anh, đây là danh thiếp của tôi.'],
 ['B','请进会议室坐吧，我们准备好了茶和咖啡，您喝哪种？','Qǐng jìn huìyìshì zuò ba, wǒmen zhǔnbèi hǎo le chá hé kāfēi, nín hē nǎ zhǒng?','Mời vào phòng họp ngồi, chúng tôi có trà và cà phê, anh dùng loại nào?'],
 ['A','绿茶就好，谢谢。今天我们主要讨论一下质量标准吧。','Lǜchá jiù hǎo, xièxie. Jīntiān wǒmen zhǔyào tǎolùn yíxià zhìliàng biāozhǔn ba.','Trà xanh thôi ạ, cảm ơn. Hôm nay mình chủ yếu trao đổi về tiêu chuẩn chất lượng nhé.'],
 ['B','没问题，相关资料我都已经打印出来了。','Méi wèntí, xiāngguān zīliào wǒ dōu yǐjīng dǎyìn chūlai le.','Không vấn đề, tài liệu liên quan tôi đều đã in sẵn ra rồi.']],
 q:[['Họ gặp nhau để thảo luận nội dung chính gì?',['Giá thuê văn phòng','Tiêu chuẩn chất lượng','Lịch du lịch'],1],['A chọn uống đồ uống gì?',['Cà phê','Trà xanh','Nước cam'],1]]},

{ id:'h3_20', lv:3, title:'Đi xem bóng đá cùng đồng nghiệp', topic:'HSK 3', lines:[
 ['A','昨晚那场足球比赛你看了吗？太精彩了！','Zuówǎn nà chǎng zúqiú bǐsài nǐ kàn le ma? Tài jīngcǎi le!','Trận bóng tối qua bạn có xem không? Hay kinh khủng!'],
 ['B','看了！最后五分钟连进两个球，我都激动得跳起来了！','Kàn le! Zuìhòu wǔ fēnzhōng lián jìn liǎng ge qiú, wǒ dōu jīdòng de tiào qǐlai le!','Có chứ! 5 phút cuối ghi liền 2 bàn, tôi phấn khích nhảy cẫng lên luôn!'],
 ['A','没想到客队竟然逆转了比赛，守门员表现太出色了。','Méi xiǎngdào kèduì jìngrán nìzhuǎn le bǐsài, shǒuményuán biǎoxiàn tài chūsè le.','Không ngờ đội khách vậy mà lội ngược dòng, thủ môn bắt xuất sắc quá.'],
 ['B','这星期天晚上还有决赛，咱们去体育场现场看怎么样？','Zhè xīngqītiān wǎnshang hái yǒu juésài, zánmen qù tǐyùchǎng xiànchǎng kàn zěnmeyàng?','Tối Chủ nhật này có trận chung kết, mình ra sân vận động xem trực tiếp không?'],
 ['A','好啊！现场的气氛一定比在电视上看热烈多了！','Hǎo a! Xiànchǎng de qìfēn yídìng bǐ zài diànshì shang kàn rèliè duō le!','Được đấy! Không khí trên sân chắc chắn sôi động hơn xem TV nhiều!'],
 ['B','那我现在就去抢票，晚了就买不到了！','Nà wǒ xiànzài jiù qù qiǎngpiào, wǎn le jiù mǎi bu dào le!','Thế giờ tôi vào săn vé luôn, muộn là hết sạch!']],
 q:[['Điều gì xảy ra ở 5 phút cuối trận tối qua?',['Trời đổ mưa to','Ghi liền 2 bàn thắng','Trận đấu bị hoãn'],1],['Họ định xem trận chung kết ở đâu?',['Ở nhà','Ở sân vận động','Ở quán cà phê'],1]]},

/* ==================== HSK 4 (bài 5–20) ==================== */
{ id:'h4_05', lv:4, title:'Thảo luận lỗi chất lượng tại xưởng', topic:'HSK 4', lines:[
 ['Kỹ sư A','王工，这批零件抽检的不合格率比上周高了百分之二，您看怎么回事？','Wáng gōng, zhè pī língjiàn chōujiǎn de bù hégélǜ bǐ shàng zhōu gāo le bǎi fēn zhī èr, nín kàn zěnme huí shì?','Kỹ sư Vương, tỷ lệ lỗi kiểm tra mẫu lô linh kiện này cao hơn tuần trước 2%, anh xem bị sao vậy?'],
 ['Kỹ sư B','我刚才查了记录，主要是表面划痕和尺寸偏差两个问题。','Wǒ gāngcái chá le jìlù, zhǔyào shì biǎomiàn huáhén hé chǐcùn piānchā liǎng ge wèntí.','Tôi vừa tra hồ sơ, chủ yếu là hai lỗi trầy xước bề mặt và sai lệch kích thước.'],
 ['Kỹ sư A','是不是昨天换了新供应商的原材料，或者机器参数没调好？','Shì bu shì zuótiān huàn le xīn gōngyìngshāng de yuáncáiliào, huòzhě jīqì cānshù méi tiáo hǎo?','Có phải hôm qua đổi nguyên liệu nhà cung cấp mới, hay thông số máy chưa chỉnh chuẩn?'],
 ['Kỹ sư B','很有可能。我们先暂停二号生产线，把模具和原材料都复检一遍。','Hěn yǒu kěnéng. Wǒmen xiān zàntíng èr hào shēngchǎnxiàn, bǎ mújù hé yuáncáiliào dōu fùjiǎn yí biàn.','Rất có khả năng. Mình tạm dừng dây chuyền số 2 trước, kiểm tra lại cả khuôn lẫn nguyên liệu.'],
 ['Kỹ sư A','好，我马上通知班长，下午两点前把原因分析报告写出来。','Hǎo, wǒ mǎshàng tōngzhī bānzhǎng, xiàwǔ liǎng diǎn qián bǎ yuányīn fēnxī bàogào xiě chūlai.','Được, tôi báo tổ trưởng ngay, trước 2 giờ chiều viết xong báo cáo phân tích nguyên nhân.'],
 ['Kỹ sư B','辛苦了！宁可慢一点儿，也绝不能让不良品流到客户手里。','Xīnkǔ le! Nìngkě màn yìdiǎnr, yě jué bù néng ràng bùliángpǐn liú dào kèhù shǒuli.','Vất vả rồi! Thà chậm một chút chứ tuyệt đối không để hàng lỗi lọt tới tay khách hàng.']],
 q:[['Hai lỗi chính của lô linh kiện là gì?',['Gỉ sét và nứt','Trầy xước bề mặt và sai lệch kích thước','Sai màu và thiếu tem'],1],['Họ quyết định xử lý ngay bằng cách nào?',['Tạm dừng dây chuyền 2 để kiểm tra lại','Vẫn cho chạy tiếp','Huỷ toàn bộ đơn hàng'],0]]},

{ id:'h4_06', lv:4, title:'Phỏng vấn xin việc bằng tiếng Trung', topic:'HSK 4', lines:[
 ['HR','请您简单介绍一下自己的工作经历和优势。','Qǐng nín jiǎndān jièshào yíxià zìjǐ de gōngzuò jīnglì hé yōushì.','Mời anh giới thiệu ngắn gọn về kinh nghiệm làm việc và thế mạnh của mình.'],
 ['Ứng viên','您好！我有五年质量管理经验，熟悉汽车零部件检验流程和 8D 报告。','Nínhǎo! Wǒ yǒu wǔ nián zhìliàng guǎnlǐ jīngyàn, shúxī qìchē língbùjiàn jiǎnyàn liúchéng hé 8D bàogào.','Chào chị! Tôi có 5 năm kinh nghiệm quản lý chất lượng, nắm vững quy trình kiểm định linh kiện ô tô và báo cáo 8D.'],
 ['HR','您的汉语说得很流利，是怎么在工作之余学好的？','Nín de Hànyǔ shuō de hěn liúlì, shì zěnme zài gōngzuò zhīyú xué hǎo de?','Anh nói tiếng Hán rất lưu loát, anh học giỏi thế nào trong lúc vẫn đi làm?'],
 ['Ứng viên','我给自己定了个六个月的计划，每天下班坚持听写和口语练习。','Wǒ gěi zìjǐ dìng le ge liù ge yuè de jìhuà, měitiān xiàbān jiānchí tīngxiě hé kǒuyǔ liànxí.','Tôi tự đặt kế hoạch 6 tháng, ngày nào tan làm cũng kiên trì nghe chép và luyện nói.'],
 ['HR','如果遇到跨部门沟通有分歧，您通常怎么处理？','Rúguǒ yùdào kuà bùmén gōutōng yǒu fēnqí, nín tōngcháng zěnme chǔlǐ?','Nếu gặp bất đồng khi giao tiếp liên phòng ban, anh thường xử lý thế nào?'],
 ['Ứng viên','我会先用数据和事实说话，再站在对方角度一起找双赢的方案。','Wǒ huì xiān yòng shùjù hé shìshí shuōhuà, zài zhàn zài duìfāng jiǎodù yìqǐ zhǎo shuāngyíng de fāng\'àn.','Tôi sẽ dùng số liệu và sự thật để trao đổi trước, rồi đứng từ góc độ đối phương cùng tìm phương án đôi bên cùng có lợi.']],
 q:[['Ứng viên có bao nhiêu năm kinh nghiệm quản lý chất lượng?',['2 năm','5 năm','8 năm'],1],['Khi có bất đồng liên phòng ban, ứng viên làm gì trước tiên?',['Báo cáo sếp lớn ngay','Dùng số liệu và sự thật để trao đổi','Nhượng bộ hoàn toàn'],1]]},

{ id:'h4_07', lv:4, title:'Mua sắm trực tuyến và livestream', topic:'HSK 4', lines:[
 ['A','你平时在直播间买过东西吗？','Nǐ píngshí zài zhíbōjiān mǎi guo dōngxi ma?','Bình thường bạn từng mua đồ trên livestream chưa?'],
 ['B','买过好几次了，价格比实体店便宜，还能实时看到实物效果。','Mǎi guo hǎo jǐ cì le, jiàgé bǐ shítǐdiàn piányi, hái néng shíshí kàndào shíwù xiàoguǒ.','Mua mấy lần rồi, giá rẻ hơn cửa hàng thật mà còn xem trực tiếp sản phẩm được.'],
 ['A','我总担心直播间的滤镜太重，买回来跟画面不一样。','Wǒ zǒng dānxīn zhíbōjiān de lǜjìng tài zhòng, mǎi huílai gēn huàmiàn bù yíyàng.','Tôi cứ lo bộ lọc livestream đậm quá, mua về lại khác xa trên màn hình.'],
 ['B','确实有这种情况，所以一定要选信誉好的大店铺，并看买家评价。','Quèshí yǒu zhè zhǒng qíngkuàng, suǒyǐ yídìng yào xuǎn xìnyù hǎo de dà diànpù, bìng kàn mǎijiā píngjià.','Đúng là có tình trạng đó, nên nhất định chọn shop lớn uy tín và đọc đánh giá người mua.'],
 ['A','还有，主播一喊"只剩最后十件"，我就容易冲动消费！','Hái yǒu, zhǔbō yì hǎn "zhǐ shèng zuìhòu shí jiàn", wǒ jiù róngyì chōngdòng xiāofèi!','Còn nữa, người live cứ hô "chỉ còn 10 cái cuối" là tôi dễ mua sắm bốc đồng lắm!'],
 ['B','哈哈，冷静五分钟，先把东西放进购物车，明天还想要再付款！','Hāhā, lěngjìng wǔ fēnzhōng, xiān bǎ dōngxi fàng jìn gòuwùchē, míngtiān hái xiǎng yào zài fùkuǎn!','Haha, bình tĩnh 5 phút, cứ cho vào giỏ hàng trước, mai vẫn muốn thì hẵng trả tiền!']],
 q:[['A lo ngại điều gì khi mua hàng livestream?',['Giao hàng chậm','Bộ lọc quá đậm làm hàng khác hình ảnh','Không thanh toán được'],1],['B khuyên mẹo gì để tránh mua sắm bốc đồng?',['Xoá app mua sắm','Cho vào giỏ hàng, hôm sau vẫn muốn mới trả tiền','Chỉ mua bằng tiền mặt'],1]]},

{ id:'h4_08', lv:4, title:'Đi khám sức khoẻ định kỳ', topic:'HSK 4', lines:[
 ['A','公司的年度体检报告出来了吗？你查得怎么样？','Gōngsī de niándù tǐjiǎn bàogào chūlai le ma? Nǐ chá de zěnmeyàng?','Báo cáo khám sức khoẻ định kỳ của công ty có chưa? Bạn khám thế nào?'],
 ['B','出来了，大部分指标都正常，就是血脂稍微偏高，还有点儿颈椎疲劳。','Chūlai le, dàbùfen zhǐbiāo dōu zhèngcháng, jiùshì xuèzhī shāowēi piāngāo, hái yǒudiǎnr jǐngzhuī píláo.','Có rồi, đa số chỉ số bình thường, chỉ là mỡ máu hơi cao chút và hơi mỏi đốt sống cổ.'],
 ['A','整天对着电脑，颈椎病几乎成了上班族的通病了！','Zhěngtiān duì zhe diànnǎo, jǐngzhuībìng jīhū chéng le shàngbānzú de tōngbìng le!','Cả ngày ngồi trước máy tính, bệnh đốt sống cổ gần như thành bệnh chung của dân văn phòng!'],
 ['B','医生建议我每坐一小时就起来活动十分钟，少吃高油高糖的食物。','Yīshēng jiànyì wǒ měi zuò yì xiǎoshí jiù qǐlai huódòng shí fēnzhōng, shǎo chī gāoyóu gāotáng de shíwù.','Bác sĩ khuyên tôi cứ ngồi 1 tiếng thì đứng dậy vận động 10 phút, ăn ít đồ nhiều dầu đường.'],
 ['A','我也是，今年打算把熬夜的坏习惯彻底改掉。','Wǒ yě shì, jīnnián dǎsuàn bǎ áoyè de huài xíguàn chèdǐ gǎidiào.','Tôi cũng thế, năm nay quyết tâm bỏ hẳn thói quen thức khuya.'],
 ['B','对，定期体检就是为了早发现、早预防嘛！','Duì, dìngqī tǐjiǎn jiùshì wèile zǎo fāxiàn, zǎo yùfáng ma!','Đúng, khám định kỳ là để phát hiện sớm, phòng ngừa sớm mà!']],
 q:[['Kết quả khám của B có hai vấn đề nhẹ nào?',['Đau dạ dày và cận thị','Mỡ máu hơi cao và mỏi đốt sống cổ','Huyết áp thấp'],1],['Bác sĩ khuyên B làm gì mỗi khi ngồi 1 tiếng?',['Uống cà phê','Đứng dậy vận động 10 phút','Ngủ trưa'],1]]},

{ id:'h4_09', lv:4, title:'Thói quen uống trà và cà phê', topic:'HSK 4', lines:[
 ['A','我发现中国同事办公桌上几乎都有一个保温杯泡茶。','Wǒ fāxiàn Zhōngguó tóngshì bàngōngzhuō shang jīhū dōu yǒu yí ge bǎowēnbēi pào chá.','Tôi thấy bàn làm việc của đồng nghiệp Trung Quốc gần như ai cũng có bình giữ nhiệt pha trà.'],
 ['B','哈哈，喝茶在中国有几千年历史了，提神又解腻。','Hāhā, hē chá zài Zhōngguó yǒu jǐ qiān nián lìshǐ le, tíshén yòu jiěnì.','Haha, uống trà ở Trung Quốc có mấy nghìn năm lịch sử rồi, vừa tỉnh táo vừa đỡ ngấy.'],
 ['A','越南人也很爱喝茶，不过上班族早上喝越南冰奶咖啡的更多！','Yuènán rén yě hěn ài hē chá, búguò shàngbānzú zǎoshang hē Yuènán bīng nǎi kāfēi de gèng duō!','Người Việt cũng rất thích trà, nhưng dân văn phòng buổi sáng uống cà phê sữa đá Việt Nam nhiều hơn!'],
 ['B','我喝过一次越南滴漏咖啡，味道特别香浓，就是咖啡因太强了！','Wǒ hē guo yí cì Yuènán dīlòu kāfēi, wèidao tèbié xiāngnóng, jiùshì kāfēiyīn tài qiáng le!','Tôi từng uống cà phê phin Việt Nam một lần, vị thơm đậm cực kỳ, chỉ là caffeine mạnh quá!'],
 ['A','下午喝的话确实容易失眠，所以我下午一般改喝绿茶。','Xiàwǔ hē de huà quèshí róngyì shīmián, suǒyǐ wǒ xiàwǔ yìbān gǎi hē lǜchá.','Chiều mà uống đúng là dễ mất ngủ, nên buổi chiều tôi thường chuyển sang uống trà xanh.'],
 ['B','下次我带点儿杭州龙井茶，你带越南咖啡，咱们互相交流一下！','Xià cì wǒ dài diǎnr Hángzhōu Lóngjǐng chá, nǐ dài Yuènán kāfēi, zánmen hùxiāng jiāoliú yíxià!','Lần sau tôi mang ít trà Long Tỉnh Hàng Châu, bạn mang cà phê Việt, mình giao lưu nhé!']],
 q:[['B nhận xét gì về cà phê phin Việt Nam?',['Nhạt và đắng','Thơm đậm nhưng caffeine rất mạnh','Quá ngọt'],1],['Buổi chiều A thường uống gì để tránh mất ngủ?',['Cà phê sữa','Trà xanh','Nước tăng lực'],1]]},

{ id:'h4_10', lv:4, title:'So sánh cuộc sống thành phố lớn và quê', topic:'HSK 4', lines:[
 ['A','毕业五年了，你有没有想过回老家发展？','Bìyè wǔ nián le, nǐ yǒu méiyǒu xiǎng guo huí lǎojiā fāzhǎn?','Tốt nghiệp 5 năm rồi, bạn từng nghĩ chuyện về quê lập nghiệp chưa?'],
 ['B','想过很多次！大城市机会多、收入高，但房租贵、节奏太快，压力很大。','Xiǎng guo hěn duō cì! Dà chéngshì jīhuì duō, shōurù gāo, dàn fángzū guì, jiézòu tài kuài, yālì hěn dà.','Nghĩ nhiều lần rồi! Thành phố lớn nhiều cơ hội, lương cao nhưng tiền nhà đắt, nhịp sống nhanh, áp lực lớn.'],
 ['A','确实，老家生活成本低，还能经常陪在父母身边。','Quèshí, lǎojiā shēnghuó chéngběn dī, hái néng jīngcháng péi zài fùmǔ shēnbiān.','Đúng thật, ở quê chi phí sinh hoạt thấp, lại thường xuyên ở bên bố mẹ được.'],
 ['B','可是小城市的专业岗位少，对我这个行业来说发展空间有限。','Kěshì xiǎo chéngshì de zhuānyè gǎngwèi shǎo, duì wǒ zhège hángyè lái shuō fāzhǎn kōngjiān yǒuxiàn.','Nhưng thành phố nhỏ ít vị trí chuyên môn, với ngành của tôi thì không gian phát triển hạn chế.'],
 ['A','我觉得年轻的时候先在大城市积累经验和人脉，以后选择权会更大。','Wǒ juéde niánqīng de shíhou xiān zài dà chéngshì jīlěi jīngyàn hé rénmài, yǐhòu xuǎnzéquán huì gèng dà.','Tôi thấy lúc trẻ cứ ở thành phố lớn tích luỹ kinh nghiệm và quan hệ trước, sau này sẽ có nhiều lựa chọn hơn.'],
 ['B','有道理，不管是留还是回，关键是清楚自己真正想要什么生活。','Yǒu dàolǐ, bùguǎn shì liú háishi huí, guānjiàn shì qīngchu zìjǐ zhēnzhèng xiǎng yào shénme shēnghuó.','Có lý, dù ở lại hay về quê, then chốt là hiểu rõ mình thực sự muốn cuộc sống thế nào.']],
 q:[['Vì sao B còn do dự chưa về quê?',['Ở quê không có bạn bè','Ít vị trí chuyên môn, không gian phát triển ngành hạn chế','Ở quê chi phí cao'],1],['A khuyên người trẻ nên làm gì trước?',['Về quê ngay','Ở thành phố lớn tích luỹ kinh nghiệm và mối quan hệ','Đổi ngành'],1]]},

{ id:'h4_11', lv:4, title:'Kinh nghiệm lái xe an toàn', topic:'HSK 4', lines:[
 ['A','恭喜你拿到驾照了！最近开始自己开车上班了吗？','Gōngxǐ nǐ nádào jiàzhào le! Zuìjìn kāishǐ zìjǐ kāichē shàngbān le ma?','Chúc mừng bạn lấy được bằng lái nhé! Dạo này bắt đầu tự lái xe đi làm chưa?'],
 ['B','刚开始开，早高峰车太多，每次变道和倒车入库我都特别紧张！','Gāng kāishǐ kāi, zǎogāofēng chē tài duō, měi cì biàndào hé dàochē rùkù wǒ dōu tèbié jǐnzhāng!','Mới bắt đầu lái, giờ cao điểm sáng đông xe quá, mỗi lần chuyển làn với lùi chuồng tôi đều căng thẳng lắm!'],
 ['A','新手都这样，记住最重要的一点：保持安全车距，千万别急躁。','Xīnshǒu dōu zhèyàng, jìzhu zuì zhòngyào de yì diǎn: bǎochí ānquán chējù, qiānwàn bié jízào.','Lái mới ai cũng vậy, nhớ điều quan trọng nhất: giữ khoảng cách an toàn, tuyệt đối đừng nóng vội.'],
 ['B','还有雨天晚上视野不好，我都不敢开太快。','Hái yǒu yǔtiān wǎnshang shìyě bù hǎo, wǒ dōu bù gǎn kāi tài kuài.','Còn trời mưa buổi tối tầm nhìn kém, tôi chẳng dám chạy nhanh.'],
 ['A','开慢点儿完全没错！另外开车时绝对不能看手机，也别疲劳驾驶。','Kāi màn diǎnr wánquán méi cuò! Lìngwài kāichē shí juéduì bù néng kàn shǒujī, yě bié píláo jiàshǐ.','Chạy chậm chút hoàn toàn đúng! Ngoài ra khi lái tuyệt đối không xem điện thoại và không lái xe khi mệt.'],
 ['B','谢谢老司机的提醒，我周末多去空旷路段练练停车！','Xièxie lǎosījī de tíxǐng, wǒ zhōumò duō qù kōngkuàng lùduàn liànlian tíngchē!','Cảm ơn lời nhắc của tài xế lâu năm, cuối tuần tôi ra đoạn đường vắng tập đỗ xe thêm!']],
 q:[['Khi mới lái xe, B căng thẳng nhất lúc nào?',['Chuyển làn và lùi xe vào chuồng','Đổ xăng','Bật điều hoà'],0],['A nhấn mạnh nguyên tắc quan trọng nhất là gì?',['Chạy thật nhanh','Giữ khoảng cách an toàn, không nóng vội','Bấm còi nhiều'],1]]},

{ id:'h4_12', lv:4, title:'Phối hợp nhóm khi chạy dự án gấp', topic:'HSK 4', lines:[
 ['Trưởng nhóm','各位，客户把交付日期提前了三天，我们必须重新调整进度。','Gèwèi, kèhù bǎ jiāofù rìqī tíqián le sān tiān, wǒmen bìxū chóngxīn tiáozhěng jìndù.','Mọi người ơi, khách hàng đẩy ngày giao hàng sớm lên 3 ngày, chúng ta buộc phải điều chỉnh lại tiến độ.'],
 ['Thành viên','时间这么紧，按原来的顺序一步步做肯定来不及。','Shíjiān zhème jǐn, àn yuánlái de shùnxù yíbùbù zuò kěndìng lái bu jí.','Thời gian gấp thế này, làm tuần tự từng bước như cũ chắc chắn không kịp.'],
 ['Trưởng nhóm','对，所以我们把测试和文档编写并行推进，每天下午五点同步一次进展。','Duì, suǒyǐ wǒmen bǎ cèshì hé wéndàng biānxiě bìngxíng tuījìn, měitiān xiàwǔ wǔ diǎn tóngbù yí cì jìnzhǎn.','Đúng, nên mình cho chạy song song kiểm thử và viết tài liệu, mỗi ngày 5 giờ chiều họp nhanh cập nhật tiến độ.'],
 ['Thành viên','如果测试中发现严重问题，怎么保证不耽误整体进度？','Rúguǒ cèshì zhōng fāxiàn yánzhòng wèntí, zěnme bǎozhèng bù dānwu zhěngtǐ jìndù?','Nếu kiểm thử phát hiện lỗi nghiêm trọng, làm sao đảm bảo không trễ tiến độ chung?'],
 ['Trưởng nhóm','发现问题第一时间在群里标记高优先级，大家立刻集中解决。','Fāxiàn wèntí dì-yī shíjiān zài qún li biāojì gāo yōuxiānjí, dàjiā lìkè jízhōng jiějué.','Phát hiện lỗi lập tức gắn mức ưu tiên cao trong nhóm, cả đội tập trung xử lý ngay.'],
 ['Thành viên','明白！只要分工明确、沟通顺畅，我们一定能按时交付！','Míngbai! Zhǐyào fēngōng míngquè, gōutōng shùnchàng, wǒmen yídìng néng ànshí jiāofù!','Rõ rồi! Chỉ cần phân công rõ ràng, giao tiếp thông suốt, nhất định sẽ bàn giao đúng hạn!']],
 q:[['Khách hàng thay đổi lịch giao hàng thế nào?',['Lùi lại 3 ngày','Đẩy sớm lên 3 ngày','Huỷ đơn'],1],['Đội dự án giải quyết bằng cách nào?',['Chạy song song kiểm thử & tài liệu, họp nhanh 5h chiều hàng ngày','Bỏ qua bước kiểm thử','Thuê thêm 10 người'],0]]},

{ id:'h4_13', lv:4, title:'Thích nghi với văn hoá làm việc Trung Quốc', topic:'HSK 4', lines:[
 ['A','你在中国企业工作一年了，觉得最大的文化差异是什么？','Nǐ zài Zhōngguó qǐyè gōngzuò yì nián le, juéde zuì dà de wénhuà chāyì shì shénme?','Bạn làm ở doanh nghiệp Trung Quốc 1 năm rồi, thấy khác biệt văn hoá lớn nhất là gì?'],
 ['B','我觉得他们特别讲究效率，微信群里发消息经常要求马上回复。','Wǒ juéde tāmen tèbié jiǎngjiu xiàolǜ, Wēixìn qún li fā xiāoxi jīngcháng yāoqiú mǎshàng huífù.','Tôi thấy họ rất coi trọng hiệu suất, nhắn trong nhóm WeChat thường yêu cầu phản hồi ngay.'],
 ['A','还有饭桌文化吧？听说很多合作都是在饭桌上谈成的。','Hái yǒu fànzhuō wénhuà ba? Tīngshuō hěn duō hézuò dōu shì zài fànzhuō shang tánchéng de.','Còn văn hoá bàn tiệc nữa phải không? Nghe nói nhiều hợp tác chốt ngay trên bàn ăn.'],
 ['B','是的，吃饭时给领导和客人敬茶、敬酒都有讲究，显得很重视对方。','Shì de, chīfàn shí gěi lǐngdǎo hé kèrén jìngchá, jìngjiǔ dōu yǒu jiǎngjiu, xiǎnde hěn zhòngshì duìfāng.','Đúng vậy, lúc ăn rót trà, nâng ly với lãnh đạo và khách đều có quy tắc, thể hiện sự tôn trọng.'],
 ['A','刚开始你会不会觉得不太适应？','Gāng kāishǐ nǐ huì bu huì juéde bú tài shìyìng?','Lúc đầu bạn có thấy hơi khó thích nghi không?'],
 ['B','有点儿，不过只要保持真诚和尊重，多观察多请教，很快就能融入团队！','Yǒudiǎnr, búguò zhǐyào bǎochí zhēnchéng hé zūnzhòng, duō guānchá duō qǐngjiào, hěn kuài jiù néng róngrù tuánduì!','Có chút, nhưng chỉ cần chân thành và tôn trọng, chịu khó quan sát học hỏi thì hoà nhập rất nhanh!']],
 q:[['B nhận xét điều gì nổi bật nhất ở doanh nghiệp Trung Quốc?',['Rất coi trọng hiệu suất và phản hồi nhanh','Làm việc rất chậm','Không dùng WeChat'],0],['B khuyên gì để nhanh hoà nhập?',['Chân thành, tôn trọng, quan sát và học hỏi','Tránh giao tiếp','Chỉ nói tiếng Anh'],0]]},

{ id:'h4_14', lv:4, title:'Bàn về bộ phim vừa xem', topic:'HSK 4', lines:[
 ['A','昨晚那部科幻电影你看了吗？网上评分高达九分呢！','Zuówǎn nà bù kēhuàn diànyǐng nǐ kàn le ma? Wǎngshang píngfēn gāodá jiǔ fēn ne!','Bộ phim khoa học viễn tưởng tối qua bạn xem chưa? Trên mạng chấm tới 9 điểm đấy!'],
 ['B','看了！特效非常震撼，而且故事节奏紧凑，全程没有冷场。','Kàn le! Tèxiào fēicháng zhènhàn, érqiě gùshi jiézòu jǐncòu, quánchéng méiyǒu lěngchǎng.','Xem rồi! Kỹ xảo choáng ngợp cực kỳ, nhịp phim chặt chẽ, suốt cả phim không lúc nào chán.'],
 ['A','最打动你的是哪个部分？','Zuì dǎdòng nǐ de shì nǎge bùfen?','Phần nào làm bạn xúc động nhất?'],
 ['B','不是高科技，而是灾难面前普通人互相帮助、不放弃希望的精神。','Bú shì gāokējì, érshì zāinàn miànqián pǔtōngrén hùxiāng bāngzhù, bú fàngqì xīwàng de jīngshén.','Không phải công nghệ cao, mà là tinh thần người bình thường giúp đỡ nhau, không bỏ cuộc trước thảm hoạ.'],
 ['A','听你这么推荐，我周末一定要买票去看！','Tīng nǐ zhème tuījiàn, wǒ zhōumò yídìng yào mǎipiào qù kàn!','Nghe bạn khen thế, cuối tuần tôi nhất định mua vé đi xem!'],
 ['B','记得选 IMAX 厅，视觉和音效体验完全不一样！','Jìde xuǎn IMAX tīng, shìjué hé yīnxiào tǐyàn wánquán bù yíyàng!','Nhớ chọn phòng chiếu IMAX nhé, trải nghiệm hình ảnh âm thanh khác hẳn luôn!']],
 q:[['Điều gì làm B xúc động nhất trong phim?',['Kỹ xảo đẹp','Tinh thần giúp đỡ nhau và không bỏ cuộc của người bình thường','Diễn viên nổi tiếng'],1],['B khuyên A chọn phòng chiếu nào?',['Phòng thường','Phòng IMAX','Xem ở nhà'],1]]},

{ id:'h4_15', lv:4, title:'Du lịch tự túc hay đi theo tour?', topic:'HSK 4', lines:[
 ['A','去中国旅游，你觉得跟团好还是自由行好？','Qù Zhōngguó lǚyóu, nǐ juéde gēntuán hǎo háishi zìyóuxíng hǎo?','Đi du lịch Trung Quốc, bạn thấy đi theo tour hay tự túc hơn?'],
 ['B','各有优缺点。如果是第一次去且语言不通，跟团省心，交通住宿全包了。','Gè yǒu yōuquēdiǎn. Rúguǒ shì dì-yī cì qù qiě yǔyán bù tōng, gēntuán shěngxīn, jiāotōng zhùsù quán bāo le.','Mỗi kiểu có ưu nhược riêng. Lần đầu đi mà bất đồng ngôn ngữ thì đi tour đỡ đau đầu, lo trọn gói xe cộ khách sạn.'],
 ['A','可是跟团每天起得很早，每个景点只能逛半小时，太赶了！','Kěshì gēntuán měitiān qǐ de hěn zǎo, měi ge jǐngdiǎn zhǐ néng guàng bàn xiǎoshí, tài gǎn le!','Nhưng đi tour ngày nào cũng dậy sớm, mỗi điểm chỉ dạo nửa tiếng, vội quá!'],
 ['B','没错！现在我们学了汉语，完全可以自由行，想去哪儿吃当地小吃就去哪儿！','Méicuò! Xiànzài wǒmen xué le Hànyǔ, wánquán kěyǐ zìyóuxíng, xiǎng qù nǎr chī dāngdì xiǎochī jiù qù nǎr!','Chuẩn luôn! Giờ mình học tiếng Hán rồi, hoàn toàn có thể đi tự túc, muốn ăn đặc sản ở đâu thì đi!'],
 ['A','自由行出发前要提前做好攻略，特别是办好支付软件和手机卡。','Zìyóuxíng chūfā qián yào tíqián zuò hǎo gōnglüè, tèbié shì bàn hǎo zhīfù ruǎnjiàn hé shǒujīkǎ.','Đi tự túc trước khi đi phải làm lịch trình kỹ, nhất là cài sẵn app thanh toán và sim điện thoại.'],
 ['B','对，有了移动支付和地图导航，在中国自由行简直太爽了！','Duì, yǒu le yídòng zhīfù hé dìtú dǎoháng, zài Zhōngguó zìyóuxíng jiǎnzhí tài shuǎng le!','Đúng, có thanh toán di động với bản đồ dẫn đường, đi tự túc ở Trung Quốc sướng cực kỳ!']],
 q:[['Nhược điểm của đi tour theo A là gì?',['Quá đắt','Lịch trình quá vội, dậy sớm','Không có hướng dẫn viên'],1],['Chuẩn bị đi tự túc Trung Quốc cần đặc biệt chú ý gì?',['App thanh toán và sim điện thoại','Mang thật nhiều tiền mặt','Thuê phiên dịch'],0]]},

{ id:'h4_16', lv:4, title:'Xử lý sự cố mất mạng ở văn phòng', topic:'HSK 4', lines:[
 ['A','哎呀，公司突然断网了，我正要给客户发报价单呢！','Āiyā, gōngsī tūrán duànwǎng le, wǒ zhèng yào gěi kèhù fā bàojiàdān ne!','Ối, công ty tự nhiên mất mạng rồi, tôi đang định gửi bảng báo giá cho khách!'],
 ['B','别慌，我刚问了 IT 部门，说是整栋楼的线路检修，大概二十分钟恢复。','Bié huāng, wǒ gāng wèn le IT bùmén, shuō shì zhěng dòng lóu de xiànlù jiǎnxiū, dàgài èrshí fēnzhōng huīfù.','Đừng cuống, tôi vừa hỏi bên IT, bảo là bảo trì đường dây cả toà nhà, khoảng 20 phút có lại.'],
 ['A','客户十点就要开会，我等不了二十分钟！','Kèhù shí diǎn jiù yào kāihuì, wǒ děng bu liǎo èrshí fēnzhōng!','10 giờ khách họp rồi, tôi không đợi được 20 phút đâu!'],
 ['B','用我的手机开热点连一下吧，信号挺稳的。','Yòng wǒ de shǒujī kāi rèdiǎn lián yíxià ba, xìnhào tǐng wěn de.','Dùng điện thoại tôi phát Wi-Fi tạm đi, sóng ổn lắm.'],
 ['A','太及时了！密码是多少？','Tài jíshí le! Mìmǎ shì duōshao?','Kịp lúc quá! Mật khẩu là gì thế?'],
 ['B','八个八，快连上把邮件发出去吧，别耽误事！','Bā ge bā, kuài liánshàng bǎ yóujiàn fā chūqu ba, bié dānwu shì!','Tám số 8, mau kết nối gửi mail đi kẻo lỡ việc!']],
 q:[['Vì sao văn phòng bị mất mạng?',['Quên đóng tiền','Bảo trì đường dây cả toà nhà','Bị virus'],1],['B giúp A xử lý bằng cách nào?',['Ra quán cà phê','Phát điểm truy cập Wi-Fi từ điện thoại','Gọi điện đọc bảng giá'],1]]},

{ id:'h4_17', lv:4, title:'Tâm sự về cân bằng công việc và gia đình', topic:'HSK 4', lines:[
 ['A','最近看你经常加班到很晚，家里人没意见吗？','Zuìjìn kàn nǐ jīngcháng jiābān dào hěn wǎn, jiālǐrén méi yìjian ma?','Dạo này thấy bạn hay tăng ca muộn, người nhà không phàn nàn à?'],
 ['B','说实话，我心里挺愧疚的，孩子睡前总问爸爸怎么还没回来。','Shuō shíhuà, wǒ xīnli tǐng kuìjiù de, háizi shuìqián zǒng wèn bàba zěnme hái méi huílai.','Nói thật trong lòng tôi khá áy náy, con trước khi ngủ cứ hỏi sao bố chưa về.'],
 ['A','工作是做不完的，长期这样对身体和家庭关系都不好。','Gōngzuò shì zuò bu wán de, chángqī zhèyàng duì shēntǐ hé jiātíng guānxi dōu bù hǎo.','Công việc làm sao hết được, kéo dài thế này hại cả sức khoẻ lẫn tình cảm gia đình.'],
 ['B','我也在调整方法：白天提高专注度，少开无效会议，尽量按时下班。','Wǒ yě zài tiáozhěng fāngfǎ: báitiān tígāo zhuānzhùdù, shǎo kāi wúxiào huìyì, jǐnliàng ànshí xiàbān.','Tôi cũng đang chỉnh lại cách làm: ban ngày tập trung cao độ, bớt họp vô ích, cố gắng tan làm đúng giờ.'],
 ['A','周末呢？周末一定要把工作手机放一边，专心陪家人。','Zhōumò ne? Zhōumò yídìng yào bǎ gōngzuò shǒujī fàng yìbiān, zhuānxīn péi jiārén.','Còn cuối tuần? Cuối tuần nhất định gác điện thoại công việc sang một bên, toàn tâm bên gia đình.'],
 ['B','你说得对，努力工作本来就是为了让家人过得更幸福！','Nǐ shuō de duì, nǔlì gōngzuò běnlái jiùshì wèile ràng jiārén guò de gèng xìngfú!','Bạn nói đúng, cố gắng làm việc vốn dĩ là để gia đình sống hạnh phúc hơn mà!']],
 q:[['B điều chỉnh cách làm việc thế nào để ít tăng ca?',['Tăng tập trung ban ngày, giảm họp vô ích','Xin nghỉ việc','Đẩy việc cho người khác'],0],['A khuyên cuối tuần nên làm gì?',['Làm bù cho xong việc','Gác điện thoại công việc sang một bên để bên gia đình','Đi học thêm'],1]]},

{ id:'h4_18', lv:4, title:'Bàn về việc học thêm kỹ năng mới', topic:'HSK 4', lines:[
 ['A','听说你最近除了学汉语，还在研究人工智能工具？','Tīngshuō nǐ zuìjìn chúle xué Hànyǔ, hái zài yánjiū réngōng zhìnéng gōngjù?','Nghe nói dạo này ngoài học tiếng Hán, bạn còn nghiên cứu công cụ AI à?'],
 ['B','对啊，现在的 AI 助手太强大了，整理数据、写脚本都能省一半时间！','Duì a, xiànzài de AI zhùshǒu tài qiángdà le, zhěnglǐ shùjù, xiě jiǎoběn dōu néng shěng yíbàn shíjiān!','Đúng rồi, trợ lý AI giờ mạnh quá, tổng hợp dữ liệu hay viết script đều tiết kiệm một nửa thời gian!'],
 ['A','我有点儿担心，将来人工智能会不会取代我们很多工作？','Wǒ yǒudiǎnr dānxīn, jiānglái réngōng zhìnéng huì bu huì qǔdài wǒmen hěn duō gōngzuò?','Tôi hơi lo, tương lai AI có thay thế nhiều công việc của mình không?'],
 ['B','重复性的工作确实容易被替代，但会使用 AI 的人反而更有竞争力。','Chóngfùxìng de gōngzuò quèshí róngyì bèi tìdài, dàn huì shǐyòng AI de rén fǎn\'ér gèng yǒu jìngzhēnglì.','Việc lặp đi lặp lại đúng là dễ bị thay thế, nhưng người biết dùng AI ngược lại càng có lợi thế cạnh tranh.'],
 ['A','看来终身学习真的不是一句口号，不进步就会落后。','Kànlái zhōngshēn xuéxí zhēnde bú shì yí jù kǒuhào, bú jìnbù jiù huì luòhòu.','Xem ra học tập suốt đời thật sự không phải khẩu hiệu suông, không tiến bộ là tụt hậu.'],
 ['B','没错！把专业能力、外语和 AI 结合起来，机会多得很！','Méicuò! Bǎ zhuānyè nénglì, wàiyǔ hé AI jiéhé qǐlai, jīhuì duō de hěn!','Chuẩn luôn! Kết hợp chuyên môn, ngoại ngữ và AI thì cơ hội nhiều vô kể!']],
 q:[['Theo B, loại công việc nào dễ bị AI thay thế?',['Công việc lặp đi lặp lại','Công việc sáng tạo','Công việc quản lý con người'],0],['B cho rằng kết hợp 3 yếu tố nào sẽ có nhiều cơ hội?',['Chuyên môn, ngoại ngữ và AI','Tiền bạc, bằng cấp và may mắn','Thể thao, âm nhạc và nấu ăn'],0]]},

{ id:'h4_19', lv:4, title:'Kinh nghiệm quản lý thời gian hiệu quả', topic:'HSK 4', lines:[
 ['A','我每天都觉得忙得团团转，可到了晚上却不知道自己完成了什么。','Wǒ měitiān dōu juéde máng de tuántuánzhuàn, kě dào le wǎnshang què bù zhīdào zìjǐ wánchéng le shénme.','Ngày nào tôi cũng thấy bận tối mắt tối mũi, đến tối lại chẳng biết mình làm xong được gì.'],
 ['B','这说明你可能把时间花在了"紧急但不重要"的琐事上。','Zhè shuōmíng nǐ kěnéng bǎ shíjiān huā zài le "jǐnjí dàn bù zhòngyào" de suǒshì shang.','Điều đó cho thấy có thể bạn đang tốn thời gian cho mấy việc vặt "gấp nhưng không quan trọng".'],
 ['A','那你平时是怎么安排一天的？','Nà nǐ píngshí shì zěnme ānpái yì tiān de?','Thế bình thường bạn sắp xếp một ngày thế nào?'],
 ['B','每天早上我会列出三件最重要的事，先集中精力把它们搞定，再回消息。','Měitiān zǎoshang wǒ huì lièchū sān jiàn zuì zhòngyào de shì, xiān jízhōng jīnglì bǎ tāmen gǎodìng, zài huí xiāoxi.','Mỗi sáng tôi liệt kê 3 việc quan trọng nhất, tập trung xử lý xong chúng trước rồi mới trả lời tin nhắn.'],
 ['A','我老是一边做事一边刷手机消息，思维经常被打断。','Wǒ lǎoshì yìbiān zuòshì yìbiān shuā shǒujī xiāoxi, sīwéi jīngcháng bèi dǎduàn.','Tôi cứ hay vừa làm vừa xem tin nhắn điện thoại, mạch suy nghĩ suốt ngày bị ngắt quãng.'],
 ['B','试试番茄工作法吧：专注二十五分钟，休息五分钟，效率立刻翻倍！','Shìshi fānqié gōngzuòfǎ ba: zhuānzhù èrshíwǔ fēnzhōng, xiūxi wǔ fēnzhōng, xiàolǜ lìkè fānbèi!','Thử phương pháp Pomodoro xem: tập trung 25 phút, nghỉ 5 phút, hiệu suất tăng gấp đôi ngay!']],
 q:[['Mỗi sáng B liệt kê bao nhiêu việc quan trọng nhất?',['1 việc','3 việc','10 việc'],1],['Phương pháp Pomodoro hoạt động theo nhịp nào?',['Tập trung 25 phút, nghỉ 5 phút','Tập trung 2 tiếng, nghỉ 30 phút','Làm liên tục không nghỉ'],0]]},

{ id:'h4_20', lv:4, title:'Chuẩn bị cho chuyến công tác Trung Quốc', topic:'HSK 4', lines:[
 ['A','下个月我要去苏州出差两周，第一次去中国，需要注意什么？','Xià ge yuè wǒ yào qù Sūzhōu chūchāi liǎng zhōu, dì-yī cì qù Zhōngguó, xūyào zhùyì shénme?','Tháng sau tôi đi công tác Tô Châu 2 tuần, lần đầu sang Trung Quốc, cần lưu ý gì?'],
 ['B','首先提前把支付宝和微信绑定国际银行卡，那边几乎没人用现金了。','Shǒuxiān tíqián bǎ Zhīfùbǎo hé Wēixìn bǎngdìng guójì yínhángkǎ, nàbiān jīhū méi rén yòng xiànjīn le.','Đầu tiên liên kết sẵn thẻ quốc tế vào Alipay và WeChat, bên đó gần như không ai dùng tiền mặt nữa.'],
 ['A','打车和查地图用什么软件最方便？','Dǎchē hé chá dìtú yòng shénme ruǎnjiàn zuì fāngbiàn?','Gọi xe với xem bản đồ dùng app gì tiện nhất?'],
 ['B','高德地图查路线很准，打车可以直接在支付宝里用滴滴。','Gāodé dìtú chá lùxiàn hěn zhǔn, dǎchē kěyǐ zhíjiē zài Zhīfùbǎo li yòng Dīdī.','Bản đồ Amap (Gaode) tìm đường rất chuẩn, gọi xe thì dùng Didi ngay trong Alipay.'],
 ['A','苏州的天气和饮食怎么样？','Sūzhōu de tiānqì hé yǐnshí zěnmeyàng?','Thời tiết và đồ ăn Tô Châu thế nào?'],
 ['B','苏州菜偏甜、很精致，周末有空一定去逛逛苏州园林，美极了！','Sūzhōu cài piān tián, hěn jīngzhì, zhōumò yǒukòng yídìng qù guàngguang Sūzhōu yuánlín, měi jí le!','Món Tô Châu hơi ngọt, rất tinh tế, cuối tuần rảnh nhất định đi thăm vườn cổ Tô Châu, đẹp tuyệt vời!']],
 q:[['B khuyên cài đặt trước điều gì quan trọng nhất?',['Liên kết thẻ vào Alipay và WeChat','Đổi thật nhiều tiền xu','Mua bản đồ giấy'],0],['Đặc trưng ẩm thực Tô Châu theo B là gì?',['Rất cay','Hơi ngọt và tinh tế','Rất mặn'],1]]}
);
