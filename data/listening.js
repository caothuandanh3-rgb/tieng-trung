/* Bài nghe theo chủ đề – hội thoại do Claude tự soạn. Âm thanh đọc bằng giọng máy (TTS) của trình duyệt.
   lines: [người nói, chữ Hán, pinyin, nghĩa Việt]; q: câu hỏi kiểm tra [câu hỏi, [lựa chọn], chỉ số đáp án đúng] */
window.LISTENING = [
{ id:'l01', lv:1, title:'Chào hỏi lần đầu gặp', topic:'HSK 1', lines:[
 ['A','你好！我叫王明。','Nǐ hǎo! Wǒ jiào Wáng Míng.','Xin chào! Tôi tên là Vương Minh.'],
 ['B','你好！我叫黎文南，我是越南人。','Nǐ hǎo! Wǒ jiào Lí Wén Nán, wǒ shì Yuènán rén.','Xin chào! Tôi tên Lê Văn Nam, tôi là người Việt Nam.'],
 ['A','认识你很高兴。你是学生吗？','Rènshi nǐ hěn gāoxìng. Nǐ shì xuésheng ma?','Rất vui được làm quen. Bạn là sinh viên à?'],
 ['B','不是，我是工程师。','Bú shì, wǒ shì gōngchéngshī.','Không phải, tôi là kỹ sư.'],
 ['A','你在哪儿工作？','Nǐ zài nǎr gōngzuò?','Bạn làm việc ở đâu?'],
 ['B','我在一家汽车工厂工作。','Wǒ zài yì jiā qìchē gōngchǎng gōngzuò.','Tôi làm ở một nhà máy ô tô.']],
 q:[['B làm nghề gì?',['Sinh viên','Kỹ sư','Giáo viên'],1],['B làm việc ở đâu?',['Nhà máy ô tô','Ngân hàng','Trường học'],0]]},
{ id:'l02', lv:1, title:'Hỏi giờ và lịch làm việc', topic:'HSK 1', lines:[
 ['A','现在几点？','Xiànzài jǐ diǎn?','Bây giờ mấy giờ?'],
 ['B','现在七点半。','Xiànzài qī diǎn bàn.','Bây giờ 7 giờ rưỡi.'],
 ['A','你几点上班？','Nǐ jǐ diǎn shàngbān?','Mấy giờ bạn đi làm?'],
 ['B','我八点上班，下午五点下班。','Wǒ bā diǎn shàngbān, xiàwǔ wǔ diǎn xiàbān.','Tôi đi làm lúc 8 giờ, tan làm lúc 5 giờ chiều.'],
 ['A','你们常常加班吗？','Nǐmen chángcháng jiābān ma?','Các bạn có hay tăng ca không?'],
 ['B','有时候加班，星期六也工作。','Yǒu shíhou jiābān, xīngqīliù yě gōngzuò.','Thỉnh thoảng tăng ca, thứ Bảy cũng làm.']],
 q:[['B tan làm lúc mấy giờ?',['4 giờ','5 giờ','7 giờ rưỡi'],1],['Thứ Bảy B có làm không?',['Có','Không'],0]]},
{ id:'l03', lv:1, title:'Ở nhà ăn công ty', topic:'HSK 1', lines:[
 ['A','中午我们一起去食堂吃饭吧。','Zhōngwǔ wǒmen yìqǐ qù shítáng chī fàn ba.','Trưa nay chúng ta cùng đi nhà ăn nhé.'],
 ['B','好啊。今天有什么菜？','Hǎo a. Jīntiān yǒu shénme cài?','Được. Hôm nay có món gì?'],
 ['A','有鸡肉、鱼和米饭，还有面条。','Yǒu jīròu, yú hé mǐfàn, hái yǒu miàntiáo.','Có thịt gà, cá và cơm, còn có mì.'],
 ['B','我想吃面条。你呢？','Wǒ xiǎng chī miàntiáo. Nǐ ne?','Tôi muốn ăn mì. Còn bạn?'],
 ['A','我要米饭和鱼。你能吃辣吗？','Wǒ yào mǐfàn hé yú. Nǐ néng chī là ma?','Tôi lấy cơm và cá. Bạn ăn cay được không?'],
 ['B','能，我很喜欢吃辣的。','Néng, wǒ hěn xǐhuan chī là de.','Được, tôi rất thích ăn cay.']],
 q:[['B muốn ăn gì?',['Cơm và cá','Mì','Sủi cảo'],1],['B có ăn cay được không?',['Được','Không'],0]]},
{ id:'l04', lv:1, title:'Mua đồ, trả giá', topic:'HSK 1', lines:[
 ['A','你好，这个手机壳多少钱？','Nǐ hǎo, zhège shǒujī ké duōshao qián?','Chào chị, cái ốp điện thoại này bao nhiêu tiền?'],
 ['B','三十五块。','Sānshíwǔ kuài.','35 tệ.'],
 ['A','太贵了，便宜一点吧。','Tài guì le, piányi yìdiǎn ba.','Đắt quá, rẻ chút đi.'],
 ['B','三十块，可以吗？','Sānshí kuài, kěyǐ ma?','30 tệ được không?'],
 ['A','好，我买一个。可以扫码吗？','Hǎo, wǒ mǎi yí ge. Kěyǐ sǎo mǎ ma?','Được, tôi mua một cái. Quét mã được không?'],
 ['B','可以，请扫这里。','Kěyǐ, qǐng sǎo zhèlǐ.','Được, mời quét ở đây.']],
 q:[['Giá cuối cùng là bao nhiêu?',['35 tệ','30 tệ','25 tệ'],1]]},
{ id:'l05', lv:1, title:'Hỏi đường đến nhà máy', topic:'HSK 1', lines:[
 ['A','请问，奇瑞工厂在哪儿？','Qǐngwèn, Qíruì gōngchǎng zài nǎr?','Xin hỏi, nhà máy Chery ở đâu?'],
 ['B','一直往前走，到第二个路口往右拐。','Yìzhí wǎng qián zǒu, dào dì èr ge lùkǒu wǎng yòu guǎi.','Đi thẳng, đến ngã tư thứ hai thì rẽ phải.'],
 ['A','远不远？','Yuǎn bu yuǎn?','Có xa không?'],
 ['B','不太远，走路十分钟就到了。','Bú tài yuǎn, zǒulù shí fēnzhōng jiù dào le.','Không xa lắm, đi bộ 10 phút là đến.'],
 ['A','谢谢你！','Xièxie nǐ!','Cảm ơn bạn!'],
 ['B','不客气。','Bú kèqi.','Không có gì.']],
 q:[['Rẽ ở đâu?',['Ngã tư thứ nhất, rẽ trái','Ngã tư thứ hai, rẽ phải','Không rẽ'],1],['Đi bộ mất bao lâu?',['5 phút','10 phút','30 phút'],1]]},
];
