/* Lộ trình 26 tuần (1/12/2026 – 31/5/2027), 2,5–3 giờ/ngày, từ số 0 đến HSK 5.
   Bám theo bộ Giáo trình Hán ngữ bản mới 6 tập (MCBooks). "Nhóm" = nhóm 25 từ trong mục Từ vựng theo cấp HSK. */
window.PLAN = {
  start: '2026-12-01', goal: '2027-05-31',
  daily: [
    ['30 phút','Ôn flashcard "Ôn hôm nay" + học nhóm từ mới của tuần'],
    ['60 phút','Giáo trình Hán ngữ: nghe audio bài khoá (app MCBooks), đọc to, học từ mới, đối chiếu sổ tay'],
    ['20 phút','Ngữ pháp: 1 điểm, đọc to và tự đặt 3 câu'],
    ['30 phút','Nghe: 1 hội thoại trong bộ này + 10 phút nghe ngoài (podcast, video có phụ đề)'],
    ['30 phút','Nói: shadowing, ghi âm, nói 2 phút về chủ đề trong mục Nói'],
    ['10 phút','Viết: tập viết 5–10 chữ Hán (vở tập viết đi kèm sách)']
  ],
  weeks: [
    { w:1,  title:'Phát âm (pinyin, 4 thanh)', book:'Q1 bài 1–4', vocab:'HSK1 nhóm 1–2', grammar:'g01–g02', listen:'l01', speak:'Phát âm: cả 7 phần' },
    { w:2,  title:'Chào hỏi, giới thiệu', book:'Q1 bài 5–8', vocab:'HSK1 nhóm 3–4', grammar:'g03–g05', listen:'l02–l03', speak:'Chủ đề: Giới thiệu bản thân' },
    { w:3,  title:'Mua sắm, đổi tiền, chỗ ở', book:'Q1 bài 9–12', vocab:'HSK1 nhóm 5–6', grammar:'g06–g08', listen:'l04–l05', speak:'Chủ đề: Gia đình' },
    { w:4,  title:'Hoàn thành quyển 1 · ôn HSK 1', book:'Q1 bài 13–15', vocab:'Ôn toàn bộ HSK1', grammar:'g09–g11', listen:'d01–d02', speak:'Chủ đề: Ăn uống · thi thử HSK 1' },
    { w:5,  title:'Thói quen, hành động đang diễn ra', book:'Q2 bài 16–19', vocab:'HSK2 nhóm 1–2', grammar:'g12, g14', listen:'d03–d04', speak:'Chủ đề: Một ngày của tôi' },
    { w:6,  title:'Ngày tháng, giờ giấc, dự định', book:'Q2 bài 20–23', vocab:'HSK2 nhóm 3–4', grammar:'g15, g17', listen:'d05–d06', speak:'Chủ đề: Công việc' },
    { w:7,  title:'Năng lực, đánh giá, đã xảy ra', book:'Q2 bài 24–27', vocab:'HSK2 nhóm 5–6', grammar:'g13, g16, g18', listen:'d07–d08', speak:'Chủ đề: Sở thích' },
    { w:8,  title:'Hoàn thành quyển 2 · thi thử HSK 2', book:'Q2 bài 28–30', vocab:'Ôn toàn bộ HSK2', grammar:'g19–g22', listen:'d09', speak:'Chủ đề: Thời tiết, mùa · thi thử HSK 2' },
    { w:9,  title:'Quyển 3 (phần 1)', book:'Q3 bài 1–3 (so sánh 比, 跟…一样, sắp 要…了)', vocab:'HSK3 nhóm 1–3', grammar:'g29–g30', listen:'d10', speak:'Chủ đề: Đi lại, hỏi đường' },
    { w:10, title:'Quyển 3 (phần 2)', book:'Q3 bài 4–5 (bổ ngữ xu hướng 来/去, 过)', vocab:'HSK3 nhóm 4–6', grammar:'g23, g31', listen:'d11', speak:'Chủ đề: Mua sắm, mặc cả' },
    { w:11, title:'Quyển 3 (phần 3)', book:'Q3 bài 6–8 (是…的, bổ ngữ kết quả, 被)', vocab:'HSK3 nhóm 7–9', grammar:'g24, g32', listen:'d12', speak:'Chủ đề: Sức khoẻ, đi khám' },
    { w:12, title:'Hoàn thành quyển 3', book:'Q3 bài 9–10 (xu hướng kép, 着)', vocab:'HSK3 nhóm 10–12', grammar:'g25–g26', listen:'d13', speak:'Chủ đề: Du lịch' },
    { w:13, title:'Quyển 4 (phần 1)', book:'Q4 bài 11–13 (存现句, 越来越, câu chữ 把)', vocab:'HSK3 ôn · HSK4 nhóm 1–3', grammar:'g27–g28', listen:'d14', speak:'Chủ đề: Học tiếng Trung' },
    { w:14, title:'Quyển 4 (phần 2)', book:'Q4 bài 14–15 (bị động 被/让, bổ ngữ khả năng)', vocab:'HSK4 nhóm 4–7', grammar:'g33–g34', listen:'d15', speak:'Chủ đề: Bạn bè, tình bạn' },
    { w:15, title:'Quyển 4 (phần 3)', book:'Q4 bài 16–17 (只要…就, 只有…才, nghĩa mở rộng 起来/下去)', vocab:'HSK4 nhóm 8–11', grammar:'g35–g36', listen:'d16', speak:'Chủ đề: Thành phố, quê hương' },
    { w:16, title:'Hoàn thành quyển 4 · thi thử HSK 3', book:'Q4 bài 18–20 (什么都, 一边…一边, 连…都, phản vấn)', vocab:'HSK4 nhóm 12–14', grammar:'g37', listen:'d17', speak:'Chủ đề: Kỷ niệm đáng nhớ · thi thử HSK 3' },
    { w:17, title:'Quyển 5 (phần 1)', book:'Q5 bài 1–3', vocab:'HSK4 nhóm 15–19', grammar:'g38', listen:'d18', speak:'Chủ đề: Công nghệ, điện thoại' },
    { w:18, title:'Quyển 5 (phần 2)', book:'Q5 bài 4–6', vocab:'HSK4 nhóm 20–24', grammar:'g39', listen:'d19', speak:'Chủ đề: Môi trường' },
    { w:19, title:'Quyển 5 (phần 3)', book:'Q5 bài 7–9', vocab:'HSK5 nhóm 1–6', grammar:'g40', listen:'d20', speak:'Chủ đề: Tiền bạc, tiêu dùng' },
    { w:20, title:'Hoàn thành quyển 5 · thi thử HSK 4', book:'Q5 bài 10–13', vocab:'HSK5 nhóm 7–12', grammar:'g41', listen:'d21', speak:'Chủ đề: Văn hoá Việt – Trung · thi thử HSK 4' },
    { w:21, title:'Quyển 6 (phần 1)', book:'Q6 bài 14–16', vocab:'HSK5 nhóm 13–19', grammar:'g42', listen:'d22', speak:'Chủ đề: Nghề nghiệp, tương lai' },
    { w:22, title:'Quyển 6 (phần 2)', book:'Q6 bài 17–19', vocab:'HSK5 nhóm 20–26', grammar:'g43', listen:'d23', speak:'Chủ đề: Giáo dục' },
    { w:23, title:'Quyển 6 (phần 3)', book:'Q6 bài 20–22', vocab:'HSK5 nhóm 27–33', grammar:'g44', listen:'d24', speak:'Chủ đề: Sức khoẻ và lối sống' },
    { w:24, title:'Hoàn thành quyển 6', book:'Q6 bài 23–26', vocab:'HSK5 nhóm 34–40', grammar:'g45', listen:'d25', speak:'Chủ đề: Tranh luận ý kiến' },
    { w:25, title:'Luyện đề HSK 5', book:'Ôn ngữ pháp Q4–Q6', vocab:'HSK5 nhóm 41–52 + ôn thẻ "Chưa nhớ"', grammar:'Ôn tất cả', listen:'Nghe lại toàn bộ ở tốc độ 1.0', speak:'Nói 10 phút mỗi chủ đề không chuẩn bị' },
    { w:26, title:'Thi thử & tổng ôn', book:'—', vocab:'Ôn thẻ đến hạn', grammar:'—', listen:'2 đề nghe HSK 5', speak:'Hội thoại 30–60 phút với người bản ngữ (gia sư/bạn)' }
  ],
  milestones: [['Tuần 4','HSK 1'],['Tuần 8','HSK 2'],['Tuần 16','HSK 3'],['Tuần 20','HSK 4'],['Tuần 26','HSK 5']]
};
