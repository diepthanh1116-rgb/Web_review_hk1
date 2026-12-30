// ============================================================
// MODULE: LỊCH SỬ & ĐỊA LÍ 7 (20 ĐỀ - KNTT 7 - 60 PHÚT)
// Gắn vào HTML bằng: <script src="lsdl7-20-de.js"></script>
// ============================================================

const LSDL_HISTORY_MCQ = [
    { tag: 'LS • ĐNA', q: 'Từ nửa sau thế kỉ X đến nửa đầu thế kỉ XVI, lịch sử khu vực Đông Nam Á có đặc điểm nổi bật là:', options: ['thời kì hình thành các vương quốc cổ.', 'thời kì phát triển của chế độ phong kiến.', 'thời kì bị thực dân phương Tây xâm chiếm.', 'thời kì chế độ phong kiến bắt đầu suy thoái.'], answer: 1, explain: 'Giai đoạn nửa sau thế kỉ X đến nửa đầu thế kỉ XVI là thời kì phát triển thịnh đạt của các quốc gia phong kiến Đông Nam Á.' },
    { tag: 'LS • ĐNA', q: 'Vương quốc Su-khô-thay là tiền thân của quốc gia nào hiện nay?', options: ['Ma-lai-xi-a.', 'Mi-an-ma.', 'In-đô-nê-xi-a.', 'Thái Lan.'], answer: 3, explain: 'Vương quốc Su-khô-thay (thế kỉ XIII) của người Thái là tiền thân của đất nước Thái Lan ngày nay.' },
    { tag: 'LS • ĐNA', q: 'Vương quốc nào đã thống nhất phần lớn các đảo thuộc In-đô-nê-xi-a ngày nay?', options: ['Mô-giô-pa-hít.', 'Xu-ma-tơ-ra.', 'Xu-la-vê-di.', 'Ca-li-man-tan.'], answer: 0, explain: 'Vương quốc Mô-giô-pa-hít đã thống nhất và kiểm soát phần lớn các đảo thuộc In-đô-nê-xi-a hiện nay.' },
    { tag: 'LS • ĐNA', q: 'Thế kỉ XIII, tôn giáo nào được du nhập vào Đông Nam Á và trở thành quốc giáo của nhiều vương quốc vùng hải đảo?', options: ['Phật giáo.', 'Đạo giáo.', 'Hồi giáo.', 'Thiên Chúa giáo.'], answer: 2, explain: 'Thế kỉ XIII, Hồi giáo theo các thương nhân Ả Rập, Ấn Độ du nhập vào Đông Nam Á và trở thành quốc giáo ở nhiều vương quốc hải đảo.' },
    { tag: 'LS • ĐNA', q: 'Cơ sở nào dẫn đến sự phát triển nền văn học, sử học của các quốc gia phong kiến Đông Nam Á?', options: ['Sự xuất hiện của chữ viết.', 'Ảnh hưởng của Phật giáo.', 'Các vương triều không ngừng mở rộng lãnh thổ.', 'Sự phát triển mạnh mẽ của nông nghiệp lúa nước.'], answer: 0, explain: 'Sự xuất hiện và sáng tạo chữ viết riêng là cơ sở trực tiếp để văn học và sử học Đông Nam Á phát triển.' },
    { tag: 'LS • ĐNA', q: 'Nền văn hóa Đông Nam Á từ nửa sau thế kỉ X đến nửa đầu thế kỉ XVI chịu ảnh hưởng sâu sắc của:', options: ['Phật giáo và Hồi giáo.', 'Thiên Chúa giáo và Hồi giáo.', 'Nho giáo và Hin-đu giáo.', 'Hồi giáo và Nho giáo.'], answer: 0, explain: 'Giai đoạn này, Phật giáo và Hồi giáo là hai tôn giáo có ảnh hưởng sâu rộng nhất đến văn hóa Đông Nam Á.' },
    { tag: 'LS • ĐNA', q: 'Đâu KHÔNG phải là công trình kiến trúc nổi tiếng được xây dựng ở Đông Nam Á từ thế kỉ X đến XVI?', options: ['Hoàng thành Thăng Long.', 'Kinh đô chùa Pa-gan.', 'Lăng Ta-giơ Ma-han.', 'Ăng-co Vát.'], answer: 2, explain: 'Lăng Ta-giơ Ma-han nằm ở Ấn Độ (xây dựng thế kỉ XVII), không thuộc Đông Nam Á.' },
    { tag: 'LS • Lào', q: 'Người tập hợp và thống nhất các bộ tộc Lào năm 1353 là:', options: ['Khún Bo-lom.', 'Xu-lin-ha Vông-xa.', 'Pha Ngừm.', 'Chậu A Nụ.'], answer: 2, explain: 'Năm 1353, Pha Ngừm tập hợp và thống nhất các bộ tộc Lào, lập ra vương quốc Lan Xang.' },
    { tag: 'LS • Lào', q: 'Năm 1353, Pha Ngừm thống nhất các bộ tộc Lào và đặt tên nước là gì?', options: ['Chân Lạp.', 'Pa-gan.', 'Cham-pa.', 'Lan Xang.'], answer: 3, explain: 'Lan Xang có nghĩa là "Triệu Voi" — vương quốc thống nhất đầu tiên của người Lào.' },
    { tag: 'LS • Lào', q: 'Chữ viết của Lào cùng dạng với chữ viết của nước nào?', options: ['Cam-pu-chia và Việt Nam.', 'Thái Lan và Mi-an-ma.', 'Cam-pu-chia và Mi-an-ma.', 'Ấn Độ và Trung Quốc.'], answer: 2, explain: 'Chữ viết Lào được sáng tạo dựa trên chữ viết Ấn Độ cổ, cùng dạng với chữ viết của Cam-pu-chia và Mi-an-ma.' },
    { tag: 'LS • Lào', q: 'Văn hóa Lào chịu ảnh hưởng sâu sắc của nền văn hóa nào?', options: ['Văn hóa Ấn Độ.', 'Văn hóa Thái.', 'Văn hóa Khơ-me.', 'Văn hóa Trung Quốc.'], answer: 0, explain: 'Văn hóa Lào chịu ảnh hưởng sâu sắc của văn hóa Ấn Độ (tôn giáo, chữ viết, kiến trúc).' },
    { tag: 'LS • Lào', q: 'Điểm khác biệt nổi bật về chính sách đối ngoại của Lào so với Cam-pu-chia là:', options: ['thường giữ quan hệ hòa hiếu với các nước láng giềng.', 'thần phục vương quốc Xiêm.', 'đẩy mạnh bành trướng xâm lược bên ngoài.', 'không gây chiến tranh xâm lược các nước khác.'], answer: 0, explain: 'SGK: Lan Xang chú ý giữ quan hệ hòa hiếu với láng giềng, đồng thời cương quyết chống xâm lược.' },
    { tag: 'LS • Cam-pu-chia', q: 'Công trình kiến trúc tiêu biểu của người Cam-pu-chia thời phong kiến là:', options: ['Thạt Luổng.', 'Thánh địa Mỹ Sơn.', 'Đền Ăng-co Vát.', 'Đại bảo tháp San-chi.'], answer: 2, explain: 'Đền Ăng-co Vát là kiệt tác kiến trúc tiêu biểu của vương quốc Cam-pu-chia thời kì Ăng-co.' },
    { tag: 'LS • Cam-pu-chia', q: 'Các vị vua của vương quốc Cam-pu-chia không ngừng mở rộng quyền lực vào thời kì nào?', options: ['Thời kì vàng.', 'Thời kì Ăng-co.', 'Thời kì hoàng kim.', 'Thời kì Phnôm Pênh.'], answer: 1, explain: 'Thời kì Ăng-co (802–1432) là giai đoạn phát triển rực rỡ nhất của Cam-pu-chia.' },
    { tag: 'LS • Cam-pu-chia', q: 'Từ cuối thế kỉ XIII, Cam-pu-chia bắt đầu suy yếu do:', options: ['bị quân Mông – Nguyên nhiều lần tấn công.', 'liên tục bị người Thái tấn công và cướp phá.', 'thực dân Pháp xâm chiếm.', 'quân đội Miến Điện xâm chiếm.'], answer: 1, explain: 'Cuối thế kỉ XIII, vương quốc Cam-pu-chia suy yếu dần do sự tấn công liên tục của người Thái.' },
    { tag: 'LS • Ngô-Đinh-TL', q: 'Đinh Bộ Lĩnh là người có công:', options: ['đánh tan giặc Mông – Nguyên.', 'khôi phục nền độc lập.', 'dời đô về Thăng Long.', 'dẹp yên 12 sứ quân, thống nhất đất nước.'], answer: 3, explain: 'Đinh Bộ Lĩnh có công lớn nhất là dẹp loạn 12 sứ quân, thống nhất đất nước năm 968.' },
    { tag: 'LS • Ngô-Đinh-TL', q: 'Ngô Quyền xưng vương, bỏ chức Tiết độ sứ, chọn Cổ Loa làm kinh đô. Những việc làm đó thể hiện:', options: ['lòng tự trọng.', 'ý thức độc lập, tự chủ.', 'tinh thần yêu nước.', 'tinh thần chống giặc ngoại xâm.'], answer: 1, explain: 'Xưng vương và bỏ chức quan của phương Bắc khẳng định nền độc lập, tự chủ hoàn toàn.' },
    { tag: 'LS • Ngô-Đinh-TL', q: 'Đinh Bộ Lĩnh gây dựng căn cứ ở đâu?', options: ['Hoa Lư (Ninh Bình).', 'Lam Sơn (Thanh Hóa).', 'Triệu Sơn (Thanh Hóa).', 'Cẩm Khê (Phú Thọ).'], answer: 0, explain: 'Đinh Bộ Lĩnh chọn vùng núi đá hiểm trở Hoa Lư (Ninh Bình) làm căn cứ và kinh đô.' },
    { tag: 'LS • Ngô-Đinh-TL', q: 'Mô hình nhà nước Ngô Quyền xây dựng sau khi lên ngôi theo thể chế:', options: ['Dân chủ chủ nô.', 'Quân chủ chuyên chế.', 'Quân chủ lập hiến.', 'Cộng hòa quý tộc.'], answer: 1, explain: 'Ngô Quyền đặt nền móng cho thể chế quân chủ chuyên chế đầu tiên ở nước ta.' },
    { tag: 'LS • Ngô-Đinh-TL', q: 'Hành động sai sứ sang nhà Tống trao trả tù binh của Lê Hoàn sau chiến thắng thể hiện:', options: ['vị thế của Đại Cồ Việt.', 'tinh thần nhân đạo, thiện chí hòa bình.', 'sự nhu nhược trong ngoại giao.', 'sự kiên định trước kẻ thù.'], answer: 1, explain: 'Trao trả tù binh và đặt lại bang giao thể hiện tinh thần nhân đạo và mong muốn hòa bình.' },
    { tag: 'LS • Ngô-Đinh-TL', q: 'Năm 968, Đinh Bộ Lĩnh lên ngôi đặt tên nước là gì?', options: ['Đại Việt.', 'Đại Cồ Việt.', 'Đại Nam.', 'Đại Ngu.'], answer: 1, explain: 'Năm 968, Đinh Bộ Lĩnh đặt tên nước là Đại Cồ Việt (nước Việt lớn).' },
    { tag: 'LS • Ngô-Đinh-TL', q: 'Trận đánh lớn nhất trong cuộc kháng chiến chống Tống của nhà Tiền Lê là:', options: ['trận Chi Lăng.', 'trận Đồ Lỗ.', 'trận Bạch Đằng.', 'trận Lục Đầu.'], answer: 2, explain: 'Trận Bạch Đằng năm 981 do Lê Hoàn chỉ huy là trận quyết chiến lớn nhất chống quân Tống.' },
    { tag: 'LS • Nhà Lý', q: 'Năm 1070, Văn Miếu được vị vua nào dưới triều nhà Lý cho xây dựng?', options: ['Lý Thánh Tông.', 'Lý Nhân Tông.', 'Lý Thái Tổ.', 'Lý Thần Tông.'], answer: 0, explain: 'Năm 1070, vua Lý Thánh Tông cho dựng Văn Miếu ở kinh thành Thăng Long.' },
    { tag: 'LS • Nhà Lý', q: 'Việc nhà Lý ban chức tước và gả công chúa cho các tù trưởng miền núi nhằm mục đích:', options: ['nâng cao ý thức tự chủ.', 'ban thưởng công lao.', 'coi trọng nhân tài.', 'thi hành chính sách đoàn kết dân tộc.'], answer: 3, explain: 'Đây là chính sách khôn khéo nhằm củng cố khối đại đoàn kết dân tộc và giữ vững biên cương.' },
    { tag: 'LS • Nhà Lý', q: 'Tại sao luật pháp thời Lý nghiêm cấm việc giết mổ trâu, bò?', options: ['Đạo Phật cấm sát sinh.', 'Trâu bò là động vật quý hiếm.', 'Để bảo vệ sản xuất nông nghiệp.', 'Trâu bò là động vật linh thiêng.'], answer: 2, explain: 'Trâu, bò là sức kéo chủ yếu trong nông nghiệp lúa nước nên phải được bảo vệ nghiêm ngặt.' }
];

const LSDL_GEO_MCQ = [
    { tag: 'ĐL • EU', q: 'Tiền thân của Liên minh châu Âu (EU) theo sách giáo khoa KNTT 7 là:', options: ['Cộng đồng Kinh tế châu Âu (EEC).', 'Cộng đồng Than và Thép châu Âu.', 'Cộng đồng Nguyên tử châu Âu.', 'Cộng đồng châu Âu.'], answer: 0, explain: 'Đúng theo SGK Lịch sử & Địa lí 7 (KNTT): Tiền thân của Liên minh châu Âu (EU) là Cộng đồng Kinh tế châu Âu (EEC, thành lập năm 1957).' },
    { tag: 'ĐL • EU', q: 'Liên minh châu Âu được thành lập chính thức vào năm nào?', options: ['Năm 1992.', 'Năm 1993.', 'Năm 1994.', 'Năm 1995.'], answer: 1, explain: 'Ngày 1/11/1993, Liên minh châu Âu (EU) chính thức được thành lập theo Hiệp ước Ma-xtrích.' },
    { tag: 'ĐL • EU', q: 'Tính đến năm 2020, Liên minh châu Âu có bao nhiêu thành viên?', options: ['24.', '25.', '26.', '27.'], answer: 3, explain: 'Sau khi Anh rời EU (Brexit đầu năm 2020), EU có 27 quốc gia thành viên.' },
    { tag: 'ĐL • EU', q: 'Đồng tiền chung của Liên minh châu Âu là:', options: ['đồng Ơ-rô.', 'đồng Đô-la.', 'đồng bảng Anh.', 'đồng Yên.'], answer: 0, explain: 'Đồng Ơ-rô (€) là đồng tiền chung của phần lớn các nước trong Liên minh châu Âu.' },
    { tag: 'ĐL • EU', q: 'Các quốc gia của Liên minh châu Âu trong nhóm G7 là:', options: ['Anh, Pháp, Đức.', 'Pháp, Đức, Ý.', 'Đức, Ý, Hà Lan.', 'Ý, Hà Lan, Hy Lạp.'], answer: 1, explain: 'Trong nhóm 7 nước công nghiệp phát triển G7, có 3 nước thuộc EU là Pháp, Đức và Ý.' },
    { tag: 'ĐL • EU', q: 'Liên minh châu Âu là đối tác thương mại hàng đầu của bao nhiêu quốc gia?', options: ['60 quốc gia.', '70 quốc gia.', '80 quốc gia.', '90 quốc gia.'], answer: 2, explain: 'EU là trung tâm kinh tế lớn, là đối tác thương mại hàng đầu của khoảng 80 quốc gia.' },
    { tag: 'ĐL • Châu Á', q: 'Diện tích của châu Á là:', options: ['10,5 triệu km².', '30,3 triệu km².', '42,0 triệu km².', '44,4 triệu km².'], answer: 3, explain: 'Châu Á có diện tích khoảng 44,4 triệu km², là châu lục lớn nhất thế giới.' },
    { tag: 'ĐL • Châu Á', q: 'Châu Á KHÔNG tiếp giáp với đại dương nào?', options: ['Bắc Băng Dương.', 'Thái Bình Dương.', 'Nam Đại Dương.', 'Ấn Độ Dương.'], answer: 2, explain: 'Châu Á giáp Bắc Băng Dương, Thái Bình Dương và Ấn Độ Dương; không giáp Nam Đại Dương.' },
    { tag: 'ĐL • Châu Á', q: 'Ý nào sau đây KHÔNG đúng với đặc điểm vị trí địa lí, hình dáng lãnh thổ châu Á?', options: ['Tiếp giáp với châu Âu và châu Phi.', 'Kéo dài từ vùng cực Bắc xuống phía nam Xích đạo.', 'Có dạng hình khối rõ rệt.', 'Là châu lục có diện tích lớn thứ hai thế giới.'], answer: 3, explain: 'Châu Á là châu lục lớn thứ NHẤT thế giới, không phải thứ hai.' },
    { tag: 'ĐL • Châu Á', q: 'Đặc điểm địa hình khu vực phía bắc châu Á là:', options: ['núi, sơn nguyên cao, đồ sộ nhất thế giới.', 'đồng bằng và cao nguyên thấp, bằng phẳng.', 'các dãy núi trẻ, sơn nguyên, đồng bằng xen kẽ nhau.', 'núi, cao nguyên, đồng bằng; thấp dần về phía biển.'], answer: 1, explain: 'Phía bắc châu Á (Bắc Á) chủ yếu là các đồng bằng và cao nguyên thấp, bằng phẳng.' },
    { tag: 'ĐL • Châu Á', q: 'Đặc điểm địa hình khu vực phía đông châu Á là:', options: ['núi, sơn nguyên cao, đồ sộ nhất thế giới.', 'đồng bằng và cao nguyên thấp, bằng phẳng.', 'các dãy núi trẻ, sơn nguyên, đồng bằng xen kẽ nhau.', 'núi, cao nguyên, đồng bằng; thấp dần về phía biển.'], answer: 3, explain: 'Phía đông châu Á gồm núi, cao nguyên và đồng bằng ven biển, thấp dần về phía đông (ra biển).' },
    { tag: 'ĐL • Châu Á', q: 'Đặc điểm địa hình khu vực phía nam và tây nam châu Á là:', options: ['núi, sơn nguyên cao, đồ sộ nhất thế giới.', 'đồng bằng và cao nguyên thấp, bằng phẳng.', 'các dãy núi trẻ, sơn nguyên, đồng bằng xen kẽ nhau.', 'núi, cao nguyên, đồng bằng; thấp dần về phía biển.'], answer: 2, explain: 'Nam Á và Tây Nam Á nổi bật với các dãy núi trẻ, sơn nguyên và đồng bằng xen kẽ nhau.' },
    { tag: 'ĐL • Châu Á', q: 'Đặc điểm địa hình khu vực trung tâm châu Á là:', options: ['núi, sơn nguyên cao, đồ sộ nhất thế giới.', 'đồng bằng và cao nguyên thấp, bằng phẳng.', 'các dãy núi trẻ, sơn nguyên, đồng bằng xen kẽ nhau.', 'núi, cao nguyên, đồng bằng; thấp dần về phía biển.'], answer: 0, explain: 'Khu vực trung tâm châu Á tập trung những dãy núi và sơn nguyên cao, đồ sộ nhất thế giới (như Hi-ma-lay-a, Tây Tạng).' },
    { tag: 'ĐL • Châu Á', q: 'Ý nào sau đây KHÔNG phải đặc điểm sông ngòi châu Á?', options: ['Mạng lưới sông ngòi kém phát triển.', 'Có nhiều hệ thống sông lớn.', 'Chế độ nước sông phức tạp.', 'Sông ngòi phân bố không đều.'], answer: 0, explain: 'Châu Á có mạng lưới sông ngòi phát triển với nhiều hệ thống sông lớn như Mê Kông, Trường Giang, Ấn, Hằng...' },
    { tag: 'ĐL • Châu Á', q: 'Khu vực nào dưới đây KHÔNG có gió mùa hoạt động?', options: ['Đông Á.', 'Nam Á.', 'Đông Nam Á.', 'Bắc Á.'], answer: 3, explain: 'Bắc Á nằm ở vĩ độ cao, có khí hậu ôn đới lục địa lạnh giá, không có gió mùa hoạt động.' },
    { tag: 'ĐL • Châu Á', q: 'Đặc điểm của các kiểu khí hậu lục địa ở châu Á là:', options: ['mùa đông lạnh và ẩm, mùa hạ nóng và khô.', 'mùa đông lạnh và khô, mùa hạ nóng và khô.', 'mùa đông lạnh và khô, mùa hạ nóng và ẩm.', 'mùa đông lạnh và ẩm, mùa hạ nóng và ẩm.'], answer: 1, explain: 'Khí hậu lục địa châu Á mang tính chất khô hạn: mùa đông lạnh và khô, mùa hạ nóng và khô.' },
    { tag: 'ĐL • Châu Á', q: 'Ý nào sau đây KHÔNG đúng với đặc điểm dân cư châu Á?', options: ['Số dân đông nhất trong các châu lục.', 'Tỉ lệ gia tăng dân số có xu hướng giảm.', 'Châu Á có cơ cấu dân số già.', 'Cư dân châu Á thuộc nhiều chủng tộc.'], answer: 2, explain: 'Châu Á có cơ cấu dân số trẻ (đang có xu hướng già hóa), không phải cơ cấu dân số già.' },
    { tag: 'ĐL • Châu Á', q: 'Ý nào KHÔNG phải tác động của đặc điểm dân số đến kinh tế - xã hội châu Á?', options: ['Thị trường tiêu thụ rộng lớn.', 'Cung cấp nguồn lao động dồi dào.', 'Tạo áp lực về giải quyết việc làm.', 'Chất lượng nguồn lao động được nâng cao.'], answer: 3, explain: 'Dân số đông tự thân không làm chất lượng lao động tự nâng cao mà cần đầu tư giáo dục, đào tạo.' },
    { tag: 'ĐL • Châu Á', q: 'Vùng có dân cư tập trung đông ở châu Á là:', options: ['Nam Á.', 'Bắc Á.', 'Trung Á.', 'Tây Á.'], answer: 0, explain: 'Nam Á, Đông Nam Á và phía đông của Đông Á là những vùng dân cư tập trung rất đông.' },
    { tag: 'ĐL • Châu Á', q: 'Vùng có dân cư thưa thớt ở châu Á là:', options: ['Nam Á.', 'Trung Á.', 'Đông Nam Á.', 'phía đông của Đông Á.'], answer: 1, explain: 'Trung Á, Bắc Á và Tây Á có điều kiện tự nhiên khắc nghiệt nên dân cư thưa thớt.' }
];

const LSDL_GEO_ESSAY_POOL = [
    {
        source: 'Ở châu Âu, sự phát triển công nghiệp và đô thị hóa từ sớm đã làm gia tăng lượng khí thải gây ô nhiễm không khí, dẫn đến hiện tượng mưa axit và biến đổi khí hậu. Nhiều cánh rừng bị suy giảm, nguồn nước sông ngòi chịu áp lực lớn từ chất thải sinh hoạt và sản xuất. Trước thực trạng đó, nhiều quốc gia châu Âu đã đẩy mạnh phát triển năng lượng tái tạo (điện gió, điện mặt trời) và ban hành luật bảo vệ môi trường nghiêm ngặt.',
        q1: 'Dựa vào đoạn tư liệu, nêu những vấn đề môi trường đang xảy ra ở châu Âu và nguyên nhân chính.',
        q1Keys: ['o nhiem', 'khong khi', 'mua axit', 'bien doi khi hau', 'rung', 'nguon nuoc', 'cong nghiep', 'do thi hoa', 'chat thai'],
        q1Model: 'Vấn đề: ô nhiễm không khí, mưa axit, biến đổi khí hậu, suy giảm rừng, ô nhiễm nguồn nước. Nguyên nhân chính: công nghiệp hóa, đô thị hóa sớm và chất thải từ sản xuất, sinh hoạt.',
        q2: 'Nêu ít nhất 2 giải pháp để bảo vệ thiên nhiên và môi trường.',
        q2Keys: ['nang luong tai tao', 'dien gio', 'dien mat troi', 'trong cay', 'bao ve rung', 'xu li nuoc thai', 'giao thong cong cong', 'xe dap', 'giam rac', 'tai che', 'tiet kiem'],
        q2Model: 'Gợi ý: Sử dụng năng lượng tái tạo, trồng và bảo vệ rừng, xử lí nước thải trước khi xả ra môi trường, tăng cường phương tiện công cộng và tái chế rác thải.'
    }
];

function lsdlShuffleArray(arr) {
    if (typeof shuffleArray === 'function') {
        return shuffleArray(arr);
    }
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

// ===== NGÂN HÀNG BỔ SUNG =====
function lsdlTF(title, rows) {
    return { title, items: rows.map(([text, answer, note]) => ({ text, answer, explain: (answer ? 'Đúng. ' : 'Sai. ') + (note || '') })) };
}
function lsdlEssay(source, q1, k1, m1, q2, k2, m2) {
    return { source, q1, q1Keys: k1.split('|'), q1Model: m1, q2, q2Keys: k2.split('|'), q2Model: 'Gợi ý: ' + m2 };
}
LSDL_GEO_ESSAY_POOL.push(
    lsdlEssay('Nhiều nước châu Âu phát triển điện gió, điện mặt trời, thủy điện, hỗ trợ chuyển sang năng lượng sạch và đóng dần nhà máy điện than. Khí nhà kính giảm, không khí nhiều thành phố được cải thiện.', 'Châu Âu làm gì để giảm phụ thuộc nhiên liệu hóa thạch? Kết quả?', 'dien gio|mat troi|thuy dien|nang luong sach|than|khi thai|khong khi', 'Phát triển năng lượng tái tạo, đóng nhà máy điện than; khí thải giảm, không khí tốt hơn.', 'Nêu 2 việc học sinh có thể làm để bảo vệ không khí.', 'xe dap|di bo|xe buyt|trong cay|tiet kiem|khong dot rac', 'Đi bộ, xe đạp, xe buýt; trồng cây; tiết kiệm điện.'),
    lsdlEssay('Sông Đa-nuýp, Rai-nơ chảy qua nhiều nước. Các nước ven sông kí hiệp định quản lí nước thải, xây nhà máy xử lí và tuyên truyền tiết kiệm nước.', 'Các nước châu Âu hợp tác làm gì để bảo vệ nước ngọt?', 'hiep dinh|hop tac|nuoc thai|xu li|tuyen truyen|tiet kiem', 'Kí hiệp định, kiểm soát và xử lí nước thải, tuyên truyền tiết kiệm nước.', 'Nêu 2 giải pháp giữ nguồn nước sạch ở địa phương.', 'khong xa rac|xu li|tiet kiem|tuyen truyen|don ve sinh', 'Không xả rác xuống sông, xử lí nước thải, tiết kiệm nước.'),
    lsdlEssay('Đa dạng sinh học châu Âu từng bị đe dọa do khai thác gỗ, mở rộng nông nghiệp và đô thị. Nay nhiều vườn quốc gia, khu bảo tồn cấm săn bắt và phá rừng trái phép.', 'Châu Âu đã làm gì để bảo vệ đa dạng sinh học?', 'vuon quoc gia|bao ton|du tru|cam san bat|cam|rung', 'Lập vườn quốc gia, khu bảo tồn; cấm săn bắt, phá rừng.', 'Nêu 2 giải pháp bảo vệ rừng, động vật hoang dã ở Việt Nam.', 'trong cay|trong rung|khong san bat|khong mua|tuyen truyen|bao ton', 'Trồng rừng, không mua bán động vật hoang dã.'),
    lsdlEssay('Châu Âu khuyến khích dùng giao thông công cộng, xe đạp và xe điện để giảm khí nhà kính ở đô thị.', 'Nêu các biện pháp giao thông xanh ở châu Âu.', 'cong cong|xe dap|xe dien', 'Giao thông công cộng, xe đạp, xe điện.', 'Đề xuất 2 giải pháp giảm ô nhiễm không khí ở thành phố lớn.', 'trong cay|xe buyt|metro|xe dap|khong dot rac|loc bui', 'Trồng cây, mở rộng xe buýt và metro, cấm đốt rác.'),
    lsdlEssay('Rừng ở châu Âu đang phục hồi nhờ trồng mới và quản lí khai thác bền vững, giúp hấp thụ CO2.', 'Vì sao rừng châu Âu được phục hồi? Lợi ích là gì?', 'trong|quan li|khai thac|ben vung|co2|hap thu', 'Nhờ trồng mới và khai thác bền vững; rừng hấp thụ CO2.', 'Nêu 2 việc em làm để bảo vệ cây xanh.', 'trong cay|cham soc|tuoi|khong be|tuyen truyen', 'Trồng và chăm sóc cây, không bẻ cành.'),
    lsdlEssay('Châu Âu áp thuế các-bon với ngành phát thải lớn để khuyến khích công nghệ sạch.', 'Mục đích của thuế các-bon là gì?', 'giam|phat thai|khi thai|cong nghe sach|bien doi khi hau', 'Giảm phát thải, thúc đẩy công nghệ sạch.', 'Nêu 2 cách tiết kiệm năng lượng ở gia đình.', 'tat den|tat|tiet kiem dien|anh sang tu nhien|rut phich|dieu hoa', 'Tắt thiết bị khi không dùng, tận dụng ánh sáng tự nhiên.'),
    lsdlEssay('Châu Âu khuyến khích tái chế và hạn chế nhựa dùng một lần để giảm ô nhiễm đại dương.', 'Nêu biện pháp giảm rác nhựa của châu Âu và mục đích.', 'tai che|han che|mot lan|dai duong|o nhiem', 'Tái chế, hạn chế nhựa một lần để giảm ô nhiễm đại dương.', 'Nêu 2 giải pháp hạn chế rác nhựa ở trường.', 'binh nuoc|phan loai|tai che|tui vai|khong dung|han che', 'Mang bình nước cá nhân, phân loại rác.'),
    lsdlEssay('Nông nghiệp sinh thái ở châu Âu giúp giảm phân hóa học, thuốc trừ sâu và bảo vệ độ phì của đất.', 'Lợi ích của nông nghiệp sinh thái là gì?', 'phan|hoa hoc|thuoc tru sau|do phi|dat|moi truong', 'Giảm hóa chất, giữ độ phì của đất.', 'Đề xuất 2 giải pháp bảo vệ đất nông nghiệp.', 'huu co|luan canh|xoi mon|trong cay|han che', 'Bón phân hữu cơ, luân canh.'),
    lsdlEssay('Biến đổi khí hậu gây nắng nóng cực đoan và hạn hán vào mùa hè ở châu Âu, ảnh hưởng lớn đến nông nghiệp.', 'Biến đổi khí hậu gây hệ quả gì ở châu Âu?', 'nang nong|han han|nong nghiep|mua he', 'Nắng nóng cực đoan, hạn hán, ảnh hưởng nông nghiệp.', 'Nêu 2 giải pháp ứng phó hạn hán, nắng nóng.', 'tiet kiem nuoc|tru nuoc|trong cay|giong chiu han|tuoi', 'Trữ và tiết kiệm nước, trồng cây, dùng giống chịu hạn.')
);

// ===== ĐÚNG/SAI: đúng phạm vi đề cương. {đúng|sai} =====
const LSDL_TF_LS_GROUPS = [
['Thời Ngô', 'Ngô Quyền xưng vương năm {939|968}', 'Kinh đô đặt ở {Cổ Loa|Hoa Lư}', 'Ngô Quyền {bỏ|giữ nguyên} chức Tiết độ sứ', 'Sau khi Ngô Quyền mất, đất nước {rối loạn|thịnh trị}', 'Ngô Quyền xây dựng chính quyền theo thể chế {quân chủ|cộng hòa}', 'Việc xưng vương thể hiện ý thức {độc lập, tự chủ|lệ thuộc phương Bắc}', 'Đứng đầu triều đình là {vua|Tiết độ sứ}', 'Ngô Quyền mất năm {944|981}'],
['Thời Đinh', 'Đinh Bộ Lĩnh dẹp yên {12 sứ quân|quân Tống}', 'Tên nước là {Đại Cồ Việt|Đại Việt}', 'Kinh đô nhà Đinh là {Hoa Lư|Thăng Long}', 'Đinh Bộ Lĩnh lên ngôi hoàng đế năm {968|939}', 'Đinh Bộ Lĩnh gây dựng căn cứ ở {Hoa Lư|Lam Sơn}', 'Việc dẹp loạn đã {thống nhất|chia cắt} đất nước', 'Vua Đinh {đặt niên hiệu Thái Bình|chỉ xưng Tiết độ sứ}', 'Nhà Đinh {cho đúc tiền riêng|chỉ dùng tiền nhà Tống}'],
['Tổ chức nhà nước thời Tiền Lê', 'Người lập ra nhà Tiền Lê là {Lê Hoàn|Đinh Toàn}', 'Cả nước được chia thành {10 đạo|12 đạo}', 'Quân đội gồm {cấm quân và quân địa phương|chỉ có cấm quân}', 'Chính quyền trung ương theo mô hình quân chủ {chuyên chế|lập hiến}', 'Kinh đô đặt ở {Hoa Lư|Cổ Loa}', 'Vua Lê Đại Hành {tổ chức|bãi bỏ} lễ cày tịch điền', 'Nhà nước {chú trọng|bỏ mặc} việc đào vét kênh mương', 'Nhiều nhà sư {được trọng dụng|bị cấm hoạt động}'],
['Kháng chiến chống Tống năm 981', 'Người lãnh đạo kháng chiến là {Lê Hoàn|Ngô Quyền}', 'Quân xâm lược là quân {Tống|Nam Hán}', 'Trận đánh lớn nhất là trận {Bạch Đằng|Chi Lăng}', 'Cuộc kháng chiến kết thúc {thắng lợi|thất bại}', 'Sau chiến thắng, Lê Hoàn {trao trả tù binh|xử tử toàn bộ tù binh}', 'Lê Hoàn {đặt lại quan hệ bang giao|cắt đứt hẳn quan hệ} với nhà Tống', 'Việc trao trả tù binh thể hiện {thiện chí hòa bình|sự nhu nhược}', 'Thắng lợi {giữ vững|làm mất} nền độc lập dân tộc']
];
const LSDL_TF_GEO_GROUPS = [
['Đới nóng', 'Đới nóng phân bố chủ yếu ở {Đông Nam Á và Nam Á|Bắc Á}', 'Cảnh quan tiêu biểu là rừng {nhiệt đới|lá kim}', 'Nhiệt độ {cao quanh năm|thấp quanh năm}', 'Sinh vật trong rừng nhiệt đới {phong phú|rất nghèo nàn}', 'Nơi có gió mùa thường mưa {theo mùa|rất ít quanh năm}', 'Đồng bằng châu thổ {thuận lợi|không thể dùng} để trồng lúa nước', 'Nhiều diện tích rừng đã bị {thu hẹp do khai thác|mở rộng gấp đôi}', 'Băng tuyết {hiếm gặp ở vùng đồng bằng|phủ quanh năm ở đồng bằng}', 'Nông nghiệp tiêu biểu là cây trồng {nhiệt đới|chịu băng giá}', 'Bảo vệ rừng giúp {giữ đa dạng sinh học|giảm số loài sinh vật}'],
['Đới ôn hòa', 'Đới ôn hòa chiếm diện tích {rộng lớn|rất nhỏ hẹp}', 'Vùng Xi-bia phát triển mạnh rừng {lá kim|nhiệt đới ẩm}', 'Đất chính dưới rừng lá kim là đất {pốt dôn|phù sa}', 'Vùng Xi-bia có mùa đông {lạnh và khô|nóng và ẩm}', 'Sâu trong lục địa thường có {thảo nguyên, hoang mạc|rừng ngập mặn}', 'Thiên nhiên {có|không có} sự phân hóa bắc nam và đông tây', 'Hệ động vật ở rừng Xi-bia {tương đối phong phú|hoàn toàn không có}', 'Đông Á có rừng {lá rộng cận nhiệt|xích đạo ẩm là chủ yếu}', 'Nhiều rừng và thảo nguyên đã bị {chuyển thành đất nông nghiệp|bỏ hoang hoàn toàn từ xưa}', 'Đới ôn hòa nằm {phía nam đới lạnh|phía bắc đới lạnh}']
];
function lsdlMakeTF(group, idx, mask) {
    const [title, ...facts] = group;
    return { title: 'Về ' + title.toLowerCase() + ':', items: idx.map((k, j) => {
        const answer = Boolean(mask >> j & 1);
        const fill = right => facts[k].replace(/\{(.*?)\|(.*?)\}/, (_, a, b) => right ? a : b) + '.';
        return { text: fill(answer), answer, explain: answer ? 'Đúng.' : 'Sai. Đúng là: ' + fill(true) };
    }) };
}

// ===== ĐIỀN TỪ: chỉ 2 chủ đề trong đề cương. 'câu [đáp án]|từ nhiễu' =====
const LSDL_FIB_TOPICS = [
    { title: 'Sự thành lập nhà Lý', facts: ['Năm 1009, vua [Lê Long Đĩnh] mất, nhà Tiền Lê chấm dứt.|Lê Hoàn', 'Triều thần tôn [Lý Công Uẩn] lên làm vua.|Lý Thường Kiệt', 'Người sáng lập nhà Lý từng giữ chức [Điện tiền chỉ huy sứ].|Tiết độ sứ', 'Vị vua đầu tiên của nhà Lý đặt niên hiệu là [Thuận Thiên].|Thái Bình', 'Trước khi dời đô, nhà Lý đóng đô ở [Hoa Lư].|Cổ Loa', 'Năm [1010], nhà vua quyết định dời đô.|1054', 'Quyết định dời đô được nêu trong [Chiếu dời đô].|Hịch tướng sĩ', 'Kinh đô mới được chọn là thành [Đại La].|Phú Xuân', 'Kinh đô mới của nhà Lý mang tên [Thăng Long].|Đông Đô'],
      apps: ['Việc dời đô cho thấy tầm nhìn gì của Lý Công Uẩn?', 'Vì sao Đại La thích hợp làm kinh đô?', 'Em học được gì về việc lập kế hoạch cho tương lai?', 'Vì sao nhà Lý ra đời được triều thần ủng hộ?', 'Thăng Long - Hà Nội có ý nghĩa gì với đất nước hôm nay?'], models: ['Tầm nhìn xa, muốn đất nước phát triển lâu dài.', 'Ở trung tâm, đất rộng, bằng phẳng, giao thông thuận lợi.', 'Đặt mục tiêu, chuẩn bị sớm, chủ động.', 'Triều Lê suy yếu, Lý Công Uẩn có tài đức, được tin cậy.', 'Là thủ đô, trung tâm chính trị, văn hóa của cả nước.'], keys: 'tam nhin|phat trien|trung tam|thuan loi|dong bang|tuong lai|ke hoach|thu do|on dinh|tai duc' },
    { title: 'Văn hóa thời Lý', facts: ['Năm [1070], nhà Lý cho dựng Văn Miếu.|1009', 'Người cho xây dựng Văn Miếu là vua [Lý Thánh Tông].|Lý Thái Tổ', 'Khoa thi đầu tiên được mở năm [1075].|1042', 'Năm 1076, trường [Quốc Tử Giám] được lập.|Quốc sử quán', 'Tôn giáo được đông đảo nhân dân sùng mộ là [đạo Phật].|đạo Hồi', 'Văn học chữ [Hán] bước đầu phát triển.|Quốc ngữ', 'Công trình kiến trúc độc đáo là chùa [Một Cột].|Thiên Mụ', 'Sân khấu dân gian có hát [chèo].|cải lương', 'Nghệ thuật múa [rối nước] phát triển.|lân sư'],
      apps: ['Việc dựng Văn Miếu thể hiện điều gì?', 'Em sẽ làm gì để phát huy truyền thống hiếu học?', 'Vì sao cần giữ gìn di tích thời Lý?', 'Mở khoa thi có ý nghĩa gì?', 'Em làm gì để bảo tồn nghệ thuật dân gian?'], models: ['Đề cao việc học và đạo Nho.', 'Chăm chỉ, tự giác học tập.', 'Đó là di sản, chứng tích lịch sử của dân tộc.', 'Tuyển chọn người tài giúp nước.', 'Tìm hiểu, tham gia và giới thiệu với bạn bè.'], keys: 'hoc|nhan tai|giao duc|bao ve|giu gin|tim hieu|van hoa|di san|cham chi|truyen thong' }
];
// 10 bộ chỉ số khác nhau cho mỗi chủ đề
const LSDL_PATTERNS = [[0,1,2,3],[4,5,6,7],[0,2,4,6],[1,3,5,7],[0,1,5,8],[2,3,6,8],[1,4,6,8],[0,3,4,7],[2,5,7,8],[1,2,4,5]];
const LSDL_LS_PATTERNS = [[0,1,2,3],[4,5,6,7],[0,2,4,6],[1,3,5,7],[0,1,4,5],[2,3,6,7],[0,3,5,6],[1,2,4,7],[0,1,6,7],[2,3,4,5]];
function lsdlMakeFib(i) {
    const t = LSDL_FIB_TOPICS[i % 2], n = Math.floor(i / 2);
    const rows = LSDL_PATTERNS[n].map(k => t.facts[k].split('|'));
    const ans = rows.map(r => r[0].match(/\[(.*?)\]/)[1]);
    const textParts = rows.map(r => r[0]).join(' ').split(/\[.*?\]/);
    const wordBank = [...ans, ...rows.map(r => r[1])];
    return { title: t.title, textParts, wordBank, answers: ans.map(a => [a]), displayAnswers: ans,
        appQ: t.apps[n % 5], appKeywords: t.keys.split('|'), appModel: 'Gợi ý: ' + t.models[n % 5] };
}

// ===== TỰ LUẬN ĐỊA: thêm 10 câu, tất cả về châu Âu =====
LSDL_GEO_ESSAY_POOL.push(
    lsdlEssay('Ở châu Âu, khí thải từ nhà máy và xe cộ làm không khí nhiều đô thị bị ô nhiễm.', 'Nêu nguyên nhân và hậu quả.', 'nha may|xe|khi thai|suc khoe|mua axit|bien doi khi hau', 'Do công nghiệp, giao thông; hại sức khỏe, gây mưa axit.', 'Nêu 2 giải pháp.', 'cong cong|xe dap|tai tao|cay|thue', 'Năng lượng sạch, giao thông công cộng.'),
    lsdlEssay('Nhiều sông, hồ ở châu Âu từng bị ô nhiễm do nước thải công nghiệp, nông nghiệp và sinh hoạt.', 'Nêu nguyên nhân và hậu quả.', 'nuoc thai|cong nghiep|phan bon|sinh hoat|thuy san|nuoc sach', 'Do nước thải, phân bón; hại thủy sinh, thiếu nước sạch.', 'Nêu 2 biện pháp bảo vệ nguồn nước.', 'xu li|kiem soat|hiep dinh|tiet kiem|thue|phat', 'Xử lí nước thải, kiểm soát chặt.'),
    lsdlEssay('Đất nông nghiệp ở một số nơi của châu Âu bị thoái hóa do dùng nhiều hóa chất và canh tác liên tục.', 'Vì sao đất bị thoái hóa?', 'hoa chat|phan bon|thuoc|lien tuc|xoi mon', 'Do lạm dụng hóa chất, canh tác liên tục.', 'Nêu 2 giải pháp.', 'huu co|luan canh|sinh thai|cay|han che', 'Bón hữu cơ, luân canh.'),
    lsdlEssay('Các nước châu Âu quy định hạn mức đánh bắt cá để tránh cạn kiệt nguồn lợi biển.', 'Vì sao phải quy định hạn mức?', 'can kiet|phuc hoi|sinh san|qua muc|lau dai', 'Tránh đánh bắt quá mức, để cá kịp sinh sản.', 'Nêu 2 cách bảo vệ biển.', 'rac|nhua|nuoc thai|bao ton|cam|luoi', 'Giảm rác nhựa, lập khu bảo tồn biển.'),
    lsdlEssay('Khí thải chứa lưu huỳnh và ni-tơ gây mưa axit, làm nhiều cánh rừng châu Âu bị hại.', 'Mưa axit gây tác hại gì?', 'rung|cay|dat|nuoc|cong trinh|ca', 'Hại rừng, đất, nguồn nước, công trình.', 'Nêu 2 cách hạn chế.', 'loc|than|tai tao|cong cong|khi thai', 'Lọc khí thải, giảm dùng than.'),
    lsdlEssay('Châu Âu giảm dần than, dầu và tăng điện gió, điện mặt trời.', 'Vì sao cần chuyển đổi năng lượng?', 'can kiet|o nhiem|khi thai|bien doi khi hau|nhap khau', 'Giảm ô nhiễm, khí nhà kính, phụ thuộc nhiên liệu.', 'Nêu 2 cách tiết kiệm điện.', 'tat|den led|anh sang|rut|dieu hoa', 'Tắt thiết bị, dùng đèn LED.'),
    lsdlEssay('Nhiều thành phố châu Âu phân loại rác tại nguồn và thu hồi chai lọ để tái chế.', 'Phân loại rác có lợi gì?', 'tai che|tiet kiem|o nhiem|tai nguyen|bai rac', 'Dễ tái chế, tiết kiệm tài nguyên, giảm ô nhiễm.', 'Nêu 2 việc em làm được.', 'phan loai|tui vai|binh nuoc|tai su dung|han che', 'Phân loại, dùng bình nước cá nhân.'),
    lsdlEssay('Một số đô thị châu Âu mở rộng công viên, trồng cây và trồng cỏ trên mái nhà.', 'Cây xanh đô thị có vai trò gì?', 'khong khi|mat|bui|tieng on|nuoc mua|sinh vat', 'Lọc không khí, làm mát, giảm ồn.', 'Nêu 2 cách tăng mảng xanh ở trường.', 'trong|cham soc|vuon|chau|tuyen truyen', 'Trồng và chăm sóc cây, làm vườn trường.'),
    lsdlEssay('Nam Âu thường gặp khô hạn vào mùa hè, trong khi nhu cầu nước cho tưới tiêu và du lịch lớn.', 'Vì sao Nam Âu dễ thiếu nước?', 'kho|han|tuoi|du lich|bien doi khi hau|mua he', 'Mùa hạ khô, nhu cầu nước lớn.', 'Nêu 2 giải pháp.', 'nho giot|tiet kiem|tai su dung|tru nuoc|loc', 'Tưới nhỏ giọt, tái sử dụng nước.'),
    lsdlEssay('Châu Âu khai thác rừng kèm trồng lại để vừa có gỗ vừa giữ được rừng.', 'Thế nào là khai thác bền vững?', 'trong lai|phuc hoi|ke hoach|lau dai|tuong lai', 'Khai thác có kế hoạch đi đôi trồng lại.', 'Nêu 2 việc bảo vệ rừng.', 'tiet kiem giay|trong|khong dot|tuyen truyen|tai che', 'Tiết kiệm giấy, trồng cây.')
);

// Trả lời ngắn: chọn 1 trong 8
function lsdlOptions(v) {
    const out = [];
    for (const m of [1, 0.5, 2, 10, 0.1, 1.5, 1.2, 0.8, 3, 4]) {
        const x = String(Math.round(v * m * 10) / 10).replace('.', ',');
        if (out.length < 8 && x !== '0' && !out.includes(x)) out.push(x);
    }
    return lsdlShuffleArray(out);
}
function lsdlSelect(id, list, label) {
    return `<select id="${id}" class="px-3 py-2 mx-1 rounded-lg border border-sky-400 bg-white text-sm font-semibold"><option value="">${label}</option>${list.map(w => `<option value="${w}">${w}</option>`).join('')}</select>`;
}

// Trả lời ngắn: mỗi đề một bộ số riêng
function lsdlShort(i) {
    const vn = n => String(n).replace('.', ',');
    const areas = [['Á', 44.4], ['Mỹ', 42], ['Phi', 30.3], ['Âu', 10.5]];
    const pairs = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]].map(p => p.map(k => areas[k]));
    const [a, b] = pairs[i % 6], [c, d] = pairs[(i + 1) % 6];
    const item = (q, val, explain) => ({ q, answer: [String(val)], display: vn(val), explain, options: lsdlOptions(val) });
    const ratio = Math.round(a[1] / b[1] * 10) / 10, diff = Math.round((c[1] - d[1]) * 10) / 10;
    const density = 120 + 15 * i, pop = density * 20000 / 1e6;
    const income = 3000 + 500 * i, people = 20 + 2 * i, gdp = (6 + i) * (10 + i);
    return [
        item(`Diện tích châu ${a[0]} (${vn(a[1])} triệu km²) gấp khoảng bao nhiêu lần châu ${b[0]} (${vn(b[1])} triệu km²)? (làm tròn 1 chữ số thập phân)`, ratio, `${vn(a[1])} : ${vn(b[1])} ≈ ${vn(ratio)}`),
        item(`Diện tích châu ${c[0]} (${vn(c[1])} triệu km²) lớn hơn châu ${d[0]} (${vn(d[1])} triệu km²) bao nhiêu triệu km²?`, diff, `${vn(c[1])} − ${vn(d[1])} = ${vn(diff)}`),
        item(`Một vùng có ${vn(pop)} triệu dân, diện tích 20 000 km². Mật độ dân số là bao nhiêu người/km²?`, density, `${vn(pop)} triệu : 20 000 = ${density}`),
        item(`Một nước có GDP ${gdp} tỉ USD, dân số ${people} triệu người. GDP bình quân đầu người là bao nhiêu USD?`, income, `${gdp} tỉ : ${people} triệu = ${income}`)
    ];
}

function buildLsDl20Exams() {
    const masks = [5, 3, 9, 6, 7, 1, 13, 4, 10, 12];
    const pick = (pool, start) => Array.from({ length: 6 }, (_, j) => pool[(start + j) % pool.length]);
    return Array.from({ length: 20 }, (_, i) => {
        // mỗi nhóm ý được dùng 10 lần, mỗi lần một bộ 4 ý khác nhau
        const ls = (g, n) => lsdlMakeTF(LSDL_TF_LS_GROUPS[g], LSDL_LS_PATTERNS[n], masks[n]);
        const q = Math.floor(i / 4), k = Math.floor(i / 2);
        const geoIdx = [0, 3, 5, 6].map(x => (x + k) % 10);
        const fib = lsdlMakeFib(i);
        return {
            num: i + 1,
            mcq: [...pick(LSDL_HISTORY_MCQ, i * 6), ...pick(LSDL_GEO_MCQ, i * 6 + Math.floor(i / 10) * 3)],
            trueFalse: [ls(i % 4, q), ls((i + 1) % 4, q + 5), lsdlMakeTF(LSDL_TF_GEO_GROUPS[i % 2], geoIdx, masks[k])],
            shortAnswers: lsdlShort(i),
            fib: { ...fib, shuffledBank: lsdlShuffleArray(fib.wordBank) },
            geoEssay: LSDL_GEO_ESSAY_POOL[i]
        };
    });
}

const LSDL_EXAMS = buildLsDl20Exams();
let activeLsDlExam = null;

function mountLsDlTabInMainNav() {
    const nav = document.querySelector('header nav[aria-label="Chọn môn học"]');
    if (!nav) return;

    if (!document.getElementById('tab-lsdl-20')) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'tab-lsdl-20';
        btn.className = 'subject-tab shrink-0 px-4 py-2 rounded-xl text-sm font-semibold transition flex items-center gap-2 border';
        btn.innerHTML = `
            <span>🗺️</span>
            <span>Lịch sử &amp; Địa lí 7</span>
            <span class="text-[11px] px-1.5 py-0.5 rounded-md bg-white/70 font-bold">20 đề</span>
        `;
        btn.addEventListener('click', () => renderLsDlHub());

        const congNgheTab = document.getElementById('tab-cong-nghe');
        if (congNgheTab && congNgheTab.parentElement === nav) {
            nav.insertBefore(btn, congNgheTab);
        } else {
            nav.appendChild(btn);
        }
    }

    // Tránh trùng thanh nav phụ ở cuối trang nếu có
    const strayNav = document.getElementById('top-subject-nav');
    if (strayNav) {
        strayNav.style.display = 'none';
    }

    if (typeof window.updateTabStyles === 'function' && !window.__lsdlTabStylesHooked) {
        window.__lsdlTabStylesHooked = true;
        const origUpdateTabStyles = window.updateTabStyles;
        window.updateTabStyles = function () {
            origUpdateTabStyles();
            const lsdlBtn = document.getElementById('tab-lsdl-20');
            if (!lsdlBtn) return;
            if (typeof currentSubjectId !== 'undefined' && currentSubjectId === 'lsdl-20') {
                lsdlBtn.className = 'subject-tab shrink-0 px-4 py-2 rounded-xl text-sm font-bold transition flex items-center gap-2 border bg-sky-600 text-white border-sky-600 shadow-sm';
            } else {
                lsdlBtn.className = 'subject-tab shrink-0 px-4 py-2 rounded-xl text-sm font-semibold transition flex items-center gap-2 border bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200';
            }
        };
        window.updateTabStyles();
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountLsDlTabInMainNav);
} else {
    mountLsDlTabInMainNav();
}

function renderLsDlHub() {
    if (typeof activeExamData !== 'undefined' && activeExamData && !isSubmitted && currentSubjectId !== 'lsdl-20') {
        openModal('Chuyển môn thi?', 'Bạn đang làm bài chưa nộp. Nếu chuyển sang Lịch sử & Địa lí 7, bài làm hiện tại sẽ không được lưu.', () => {
            stopTimer();
            activeExamData = null;
            _showLsDlHub();
        }, 'Chuyển môn');
        return;
    }
    stopTimer();
    activeExamData = null;
    isSubmitted = false;
    _showLsDlHub();
}

function _showLsDlHub() {
    currentSubjectId = 'lsdl-20';
    updateTabStyles();
    document.getElementById('header-timer-container').classList.add('hidden');
    document.getElementById('header-timer-container').classList.remove('flex');
    document.getElementById('exam-view').classList.add('hidden');
    document.getElementById('result-view').classList.add('hidden');
    const intro = document.getElementById('intro-view');
    intro.classList.remove('hidden');

    intro.innerHTML = `
        <div class="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
            <div class="bg-gradient-to-r from-sky-600 to-indigo-700 p-6 sm:p-8 text-white">
                <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-xs font-bold mb-3 backdrop-blur-sm">
                    <span>⏱️ Thời gian: 60 phút</span>
                    <span>•</span>
                    <span>20 Đề hoàn chỉnh</span>
                    <span>•</span>
                    <span>Thang điểm 10</span>
                </div>
                <h2 class="text-2xl sm:text-3xl font-extrabold flex items-center gap-3">
                    <span>🗺️</span>
                    <span>Lịch sử &amp; Địa lí 7 (KNTT)</span>
                </h2>
                <p class="text-white/90 mt-2 text-sm sm:text-base font-medium">Bám sát đề cương cuối Học kì I — Đã cập nhật chuẩn sách giáo khoa Kết nối tri thức với cuộc sống</p>
            </div>
            <div class="p-6 sm:p-8 space-y-6">
                <div>
                    <h3 class="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">Cấu trúc mỗi đề thi (10,0 điểm)</h3>
                    <ul class="space-y-2 text-sm text-slate-700">
                        <li class="flex items-start gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-100"><span class="text-sky-600 font-bold">I.</span><span><strong>12 câu Trắc nghiệm ABCD (3,0đ):</strong> 6 câu Lịch sử + 6 câu Địa lí (0,25đ/câu).</span></li>
                        <li class="flex items-start gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-100"><span class="text-sky-600 font-bold">II.</span><span><strong>3 câu Đúng / Sai (3,0đ):</strong> 2 câu Lịch sử + 1 câu Địa lí (mỗi câu 4 ý, 0,25đ/ý).</span></li>
                        <li class="flex items-start gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-100"><span class="text-sky-600 font-bold">III.</span><span><strong>Trả lời ngắn Địa lí (1,0đ):</strong> 4 ý tính toán so sánh, mật độ dân số, thu nhập bình quân (0,25đ/ý).</span></li>
                        <li class="flex items-start gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-100"><span class="text-sky-600 font-bold">IV.</span><span><strong>Tự luận Lịch sử (1,5đ):</strong> Điền khuyết 4 chỗ từ hộp 8 từ gợi ý (1,0đ) + Câu vận dụng (0,5đ).</span></li>
                        <li class="flex items-start gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-100"><span class="text-sky-600 font-bold">V.</span><span><strong>Tự luận Địa lí (1,5đ):</strong> Đọc tư liệu bảo vệ thiên nhiên châu Âu (1,0đ) + Nêu giải pháp (0,5đ).</span></li>
                    </ul>
                </div>

                <div class="flex flex-col sm:flex-row gap-3">
                    <button type="button" onclick="startLsDlExam(Math.floor(Math.random()*20))" class="px-7 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-base shadow-md transition flex items-center justify-center gap-2">
                        <span>🎲</span>
                        <span>Bắt đầu làm (Chọn ngẫu nhiên 1/20 đề)</span>
                    </button>
                </div>

                <div>
                    <h3 class="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">Hoặc tự chọn 1 trong 20 đề bên dưới:</h3>
                    <div class="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-10 gap-2">
                        ${LSDL_EXAMS.map((ex, idx) => `
                            <button type="button" onclick="startLsDlExam(${idx})" class="py-2.5 px-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-sky-600 hover:text-white hover:border-sky-600 font-bold text-sm transition shadow-sm">
                                Đề ${ex.num}
                            </button>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
}

function startLsDlExam(index) {
    isSubmitted = false;
    isPaused = false;
    activeLsDlExam = LSDL_EXAMS[index];
    activeExamData = { isLsDl: true };
    remainingSeconds = 60 * 60;
    startTimer();
    renderLsDlExam();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}


function renderLsDlExam() {
    const ex = activeLsDlExam;
    const letters = ['A', 'B', 'C', 'D'];
    document.getElementById('intro-view').classList.add('hidden');
    document.getElementById('result-view').classList.add('hidden');
    const view = document.getElementById('exam-view');
    view.classList.remove('hidden');

    let html = `
        <div id="pause-overlay" class="hidden fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div class="bg-white rounded-2xl p-6 text-center max-w-sm w-full shadow-xl">
                <div class="text-4xl mb-2">⏸️</div>
                <h3 class="text-lg font-bold text-slate-900">Đang tạm dừng</h3>
                <p class="text-sm text-slate-600 mt-1 mb-5">Đồng hồ đã tạm dừng. Nhấn tiếp tục để làm bài.</p>
                <button type="button" onclick="togglePause()" class="w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold transition">Tiếp tục làm bài</button>
            </div>
        </div>

        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
                <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900">🗺️ Lịch sử &amp; Địa lí 7 — Đề số ${ex.num}</h2>
                <p class="text-xs sm:text-sm text-slate-500">Thời gian: 60 phút • Thang điểm 10,0</p>
            </div>
            <div class="flex items-center gap-2">
                <button type="button" onclick="renderLsDlHub()" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-bold transition">Chọn đề khác</button>
                <button type="button" onclick="confirmSubmitLsDl()" class="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold shadow-sm transition">Nộp bài</button>
            </div>
        </div>

        <div class="space-y-8">
            <div class="space-y-4">
                <div class="flex items-center justify-between border-b border-slate-200 pb-2">
                    <h3 class="text-base sm:text-lg font-extrabold text-slate-900">I. Trắc nghiệm nhiều lựa chọn</h3>
                    <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-sky-50 text-sky-700">12 câu — 3,0 điểm</span>
                </div>
                ${ex.mcq.map((q, idx) => `
                    <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
                        <div class="flex items-start justify-between gap-2 mb-2">
                            <p class="text-sm sm:text-base font-semibold text-slate-900"><span class="text-sky-600 font-extrabold">Câu ${idx + 1}.</span> ${q.q}</p>
                            <span class="shrink-0 text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">${q.tag}</span>
                        </div>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3">
                            ${q.options.map((opt, oIdx) => `
                                <label class="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 hover:border-sky-300 hover:bg-sky-50/40 cursor-pointer transition text-sm">
                                    <input type="radio" name="lsdl-mcq-${idx}" value="${oIdx}" class="mt-0.5 accent-sky-600 w-4 h-4 shrink-0">
                                    <span><strong>${letters[oIdx]}.</strong> ${opt}</span>
                                </label>
                            `).join('')}
                        </div>
                    </div>
                `).join('')}
            </div>

            <div class="space-y-4">
                <div class="flex items-center justify-between border-b border-slate-200 pb-2">
                    <h3 class="text-base sm:text-lg font-extrabold text-slate-900">II. Trắc nghiệm Đúng / Sai</h3>
                    <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-50 text-amber-700">3 câu — 3,0 điểm</span>
                </div>
                ${ex.trueFalse.map((tf, tIdx) => `
                    <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-2">
                        <p class="text-sm sm:text-base font-bold text-slate-900">Câu ${tIdx + 1}: ${tf.title}</p>
                        <div class="divide-y divide-slate-100">
                            ${tf.items.map((it, iIdx) => `
                                <div class="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                    <p class="text-sm text-slate-800"><strong>${String.fromCharCode(97 + iIdx)})</strong> ${it.text}</p>
                                    <div class="flex items-center gap-2 shrink-0">
                                        <label class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-emerald-50 cursor-pointer text-xs font-bold">
                                            <input type="radio" name="lsdl-tf-${tIdx}-${iIdx}" value="true" class="accent-emerald-600"> Đúng
                                        </label>
                                        <label class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-rose-50 cursor-pointer text-xs font-bold">
                                            <input type="radio" name="lsdl-tf-${tIdx}-${iIdx}" value="false" class="accent-rose-600"> Sai
                                        </label>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `).join('')}
            </div>

            <div class="space-y-4">
                <div class="flex items-center justify-between border-b border-slate-200 pb-2">
                    <h3 class="text-base sm:text-lg font-extrabold text-slate-900">III. Trả lời ngắn (Địa lí)</h3>
                    <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700">4 ý — 1,0 điểm</span>
                </div>
                <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
                    ${ex.shortAnswers.map((sa, idx) => `
                        <div class="space-y-1.5">
                            <label class="text-sm font-semibold text-slate-800 block"><strong>${String.fromCharCode(97 + idx)})</strong> ${sa.q}</label>
                            ${lsdlSelect(`lsdl-sa-${idx}`, sa.options, 'Chọn đáp án')}
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="space-y-4">
                <div class="flex items-center justify-between border-b border-slate-200 pb-2">
                    <h3 class="text-base sm:text-lg font-extrabold text-slate-900">IV. Tự luận Lịch sử</h3>
                    <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-violet-50 text-violet-700">1,5 điểm</span>
                </div>
                <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
                    <p class="text-sm font-bold text-slate-900">Câu 1 (1,0 điểm): Điền khuyết — <em>${ex.fib.title}</em> (mỗi chỗ trống chọn 1 trong 8 từ):</p>
                    <p class="text-sm sm:text-base text-slate-800 leading-8">
                        ${ex.fib.textParts[0]}
                        ${lsdlSelect('lsdl-fib-0', ex.fib.shuffledBank, '(1)')}
                        ${ex.fib.textParts[1]}
                        ${lsdlSelect('lsdl-fib-1', ex.fib.shuffledBank, '(2)')}
                        ${ex.fib.textParts[2]}
                        ${lsdlSelect('lsdl-fib-2', ex.fib.shuffledBank, '(3)')}
                        ${ex.fib.textParts[3]}
                        ${lsdlSelect('lsdl-fib-3', ex.fib.shuffledBank, '(4)')}
                        ${ex.fib.textParts[4]}
                    </p>
                    <div class="pt-3 border-t border-slate-100">
                        <p class="text-sm font-bold text-slate-900 mb-2">Câu 2 (0,5 điểm — Vận dụng): ${ex.fib.appQ}</p>
                        <textarea id="lsdl-app-ls" rows="3" placeholder="Nhập câu trả lời vận dụng của bạn..." class="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"></textarea>
                    </div>
                </div>
            </div>

            <div class="space-y-4">
                <div class="flex items-center justify-between border-b border-slate-200 pb-2">
                    <h3 class="text-base sm:text-lg font-extrabold text-slate-900">V. Tự luận Địa lí (Đọc tư liệu)</h3>
                    <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700">1,5 điểm</span>
                </div>
                <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
                    <div class="p-4 rounded-xl bg-slate-50 border-l-4 border-sky-500 italic text-sm text-slate-700 leading-relaxed">“${ex.geoEssay.source}”</div>
                    <div>
                        <p class="text-sm font-bold text-slate-900 mb-2">a) (1,0 điểm): ${ex.geoEssay.q1}</p>
                        <textarea id="lsdl-geo-q1" rows="3" placeholder="Trả lời dựa trên đoạn tư liệu..." class="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"></textarea>
                    </div>
                    <div>
                        <p class="text-sm font-bold text-slate-900 mb-2">b) (0,5 điểm): ${ex.geoEssay.q2}</p>
                        <textarea id="lsdl-geo-q2" rows="3" placeholder="Nêu ít nhất 2 giải pháp..." class="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"></textarea>
                    </div>
                </div>
            </div>

            <div class="pt-4 pb-8 flex justify-end border-t border-slate-200">
                <button type="button" onclick="confirmSubmitLsDl()" class="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-base shadow-md transition">
                    ✅ Nộp bài &amp; Xem kết quả chi tiết
                </button>
            </div>
        </div>
    `;
    view.innerHTML = html;
}

function confirmSubmitLsDl() {
    openModal('Nộp bài Lịch sử & Địa lí 7?', 'Hệ thống sẽ chấm điểm toàn bộ 5 phần và hiển thị giải thích chi tiết từng câu.', () => submitLsDlExam(), 'Nộp bài ngay');
}

function submitLsDlExam() {
    if (isSubmitted || !activeLsDlExam) return;
    isSubmitted = true;
    stopTimer();
    document.getElementById('header-timer-container').classList.add('hidden');
    document.getElementById('header-timer-container').classList.remove('flex');

    const ex = activeLsDlExam;
    const letters = ['A', 'B', 'C', 'D'];

    let mcqScore = 0;
    const mcqRes = ex.mcq.map((q, idx) => {
        const checked = document.querySelector(`input[name="lsdl-mcq-${idx}"]:checked`);
        const chosen = checked ? Number(checked.value) : null;
        const ok = chosen === q.answer;
        if (ok) mcqScore += 0.25;
        return { ...q, chosen, ok };
    });

    let tfScore = 0;
    const tfRes = ex.trueFalse.map((tf, tIdx) => ({
        title: tf.title,
        items: tf.items.map((it, iIdx) => {
            const checked = document.querySelector(`input[name="lsdl-tf-${tIdx}-${iIdx}"]:checked`);
            const chosen = checked ? (checked.value === 'true') : null;
            const ok = chosen === it.answer;
            if (ok) tfScore += 0.25;
            return { ...it, chosen, ok };
        })
    }));

    let saScore = 0;
    const saRes = ex.shortAnswers.map((sa, idx) => {
        const raw = (document.getElementById(`lsdl-sa-${idx}`)?.value || '').trim();
        // So khớp đúng giá trị số (bản cũ dùng includes nên gõ 3000 vẫn đúng khi đáp án là 300)
        const num = raw.toLowerCase().replace(/km[²2]/g, '').replace(/[^0-9.,]/g, '').replace(/[.,](?=\d{3}(?!\d))/g, '').replace(',', '.');
        const ok = num !== '' && Number(num) === Number(sa.answer[0].replace(/\s/g, '').replace(',', '.'));
        if (ok) saScore += 0.25;
        return { ...sa, raw, ok };
    });

 let fibScore = 0;

const fibRes = ex.fib.answers.map((ansList, idx) => {
    const input = document.getElementById(`lsdl-fib-${idx}`);
    const raw = String(input?.value ?? '').trim();

    const normalize = value =>
        String(value)
            .normalize('NFC')
            .trim()
            .toLowerCase()
            .replace(/\s+/g, '');

    const normVal = normalize(raw);

    const ok = ansList.some(answer =>
        normVal === normalize(answer)
    );

    if (ok) fibScore += 0.25;

    return {
        raw,
        display: ex.fib.displayAnswers[idx],
        ok
    };
});
    const appRaw = document.getElementById('lsdl-app-ls')?.value || '';
    const appNorm = normalizeText(appRaw);
    const appScore = appNorm.length >= 10 && ex.fib.appKeywords.some(k => appNorm.includes(k)) ? 0.5 : (appNorm.length >= 15 ? 0.25 : 0);

    const geoQ1Raw = document.getElementById('lsdl-geo-q1')?.value || '';
    const geoQ1Norm = normalizeText(geoQ1Raw);
    const q1Hits = ex.geoEssay.q1Keys.filter(k => geoQ1Norm.includes(k)).length;
    const geoQ1Score = Math.min(1.0, q1Hits >= 3 ? 1.0 : (q1Hits >= 1 ? 0.5 : 0));

    const geoQ2Raw = document.getElementById('lsdl-geo-q2')?.value || '';
    const geoQ2Norm = normalizeText(geoQ2Raw);
    const q2Hits = ex.geoEssay.q2Keys.filter(k => geoQ2Norm.includes(k)).length;
    const geoQ2Score = Math.min(0.5, q2Hits >= 2 ? 0.5 : (q2Hits >= 1 ? 0.25 : 0));

    const total = Math.min(10, Math.round((mcqScore + tfScore + saScore + fibScore + appScore + geoQ1Score + geoQ2Score) * 100) / 100);
    const banner = total >= 8 ? 'from-emerald-500 to-teal-600' : (total >= 5 ? 'from-amber-500 to-orange-600' : 'from-rose-500 to-red-600');

    document.getElementById('exam-view').classList.add('hidden');
    const resView = document.getElementById('result-view');
    resView.classList.remove('hidden');

    resView.innerHTML = `
        <div class="space-y-6 fade-in">
            <div class="bg-gradient-to-r ${banner} rounded-3xl p-6 sm:p-8 text-white shadow-md">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <span class="inline-block px-3 py-1 rounded-full bg-white/25 text-xs font-bold mb-2">🗺️ Lịch sử &amp; Địa lí 7 — Đề số ${ex.num}</span>
                        <h2 class="text-2xl sm:text-3xl font-extrabold">Kết quả bài làm</h2>
                        <p class="text-white/90 text-sm mt-1">Xem phân tích và giải thích chi tiết từng phần ở bên dưới.</p>
                    </div>
                    <div class="bg-white/20 backdrop-blur-sm rounded-2xl px-6 py-4 text-center shrink-0">
                        <div class="text-xs uppercase font-bold opacity-90">Tổng điểm</div>
                        <div class="text-4xl sm:text-5xl font-extrabold tabular-nums mt-0.5">${total.toFixed(2).replace('.', ',')}</div>
                        <div class="text-xs opacity-90">/ 10,0 điểm</div>
                    </div>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-5 gap-2 mt-5 text-xs">
                    <div class="bg-white/15 p-2.5 rounded-xl"><div>I. Trắc nghiệm</div><div class="font-bold text-sm">${mcqScore.toFixed(2).replace('.', ',')} / 3,0</div></div>
                    <div class="bg-white/15 p-2.5 rounded-xl"><div>II. Đúng/Sai</div><div class="font-bold text-sm">${tfScore.toFixed(2).replace('.', ',')} / 3,0</div></div>
                    <div class="bg-white/15 p-2.5 rounded-xl"><div>III. TL ngắn</div><div class="font-bold text-sm">${saScore.toFixed(2).replace('.', ',')} / 1,0</div></div>
                    <div class="bg-white/15 p-2.5 rounded-xl"><div>IV. TL Lịch sử</div><div class="font-bold text-sm">${(fibScore + appScore).toFixed(2).replace('.', ',')} / 1,5</div></div>
                    <div class="bg-white/15 p-2.5 rounded-xl"><div>V. TL Địa lí</div><div class="font-bold text-sm">${(geoQ1Score + geoQ2Score).toFixed(2).replace('.', ',')} / 1,5</div></div>
                </div>
                <div class="flex flex-wrap gap-2.5 mt-5">
                    <button type="button" onclick="startLsDlExam(${ex.num - 1})" class="px-5 py-2.5 rounded-xl bg-white text-slate-900 font-bold text-sm hover:bg-slate-100 transition">🔄 Làm lại Đề ${ex.num}</button>
                    <button type="button" onclick="startLsDlExam(Math.floor(Math.random()*20))" class="px-5 py-2.5 rounded-xl bg-white/20 hover:bg-white/30 text-white font-bold text-sm transition">🎲 Đề ngẫu nhiên khác</button>
                    <button type="button" onclick="renderLsDlHub()" class="px-5 py-2.5 rounded-xl bg-white/20 hover:bg-white/30 text-white font-bold text-sm transition">← Danh sách 20 đề</button>
                </div>
            </div>

            <div class="space-y-3">
                <h3 class="text-lg font-extrabold text-slate-900 border-b border-slate-200 pb-2">Chi tiết Phần I — Trắc nghiệm ABCD</h3>
                ${mcqRes.map((r, i) => `
                    <div class="bg-white rounded-2xl p-4 border ${r.ok ? 'border-emerald-200' : 'border-rose-200'} text-sm">
                        <p class="font-bold text-slate-900 mb-1"><span class="${r.ok ? 'text-emerald-600' : 'text-rose-600'}">Câu ${i + 1}.</span> ${r.q}</p>
                        <p class="text-xs sm:text-sm text-slate-600">Bạn chọn: <strong class="${r.ok ? 'text-emerald-700' : 'text-rose-700'}">${r.chosen === null ? 'Bỏ trống' : letters[r.chosen] + '. ' + r.options[r.chosen]}</strong> • Đáp án: <strong class="text-emerald-700">${letters[r.answer]}. ${r.options[r.answer]}</strong></p>
                        <p class="mt-2 p-2.5 rounded-lg text-xs sm:text-sm ${r.ok ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'}"><strong>💡 Giải thích:</strong> ${r.explain}</p>
                    </div>
                `).join('')}
            </div>

            <div class="space-y-3">
                <h3 class="text-lg font-extrabold text-slate-900 border-b border-slate-200 pb-2">Chi tiết Phần II — Đúng / Sai</h3>
                ${tfRes.map((tf, tIdx) => `
                    <div class="bg-white rounded-2xl p-4 border border-slate-200 space-y-2 text-sm">
                        <p class="font-bold text-slate-900">Câu ${tIdx + 1}: ${tf.title}</p>
                        ${tf.items.map((it, i) => `
                            <div class="p-2.5 rounded-xl border ${it.ok ? 'bg-emerald-50/70 border-emerald-200' : 'bg-rose-50/70 border-rose-200'} text-xs sm:text-sm">
                                <p class="font-semibold">${String.fromCharCode(97 + i)}) ${it.text}</p>
                                <p>Bạn chọn: <strong>${it.chosen === null ? 'Bỏ trống' : (it.chosen ? 'Đúng' : 'Sai')}</strong> • Đáp án: <strong class="text-emerald-700">${it.answer ? 'Đúng' : 'Sai'}</strong> — ${it.explain}</p>
                            </div>
                        `).join('')}
                    </div>
                `).join('')}
            </div>

            <div class="space-y-3">
                <h3 class="text-lg font-extrabold text-slate-900 border-b border-slate-200 pb-2">Chi tiết Phần III — Trả lời ngắn</h3>
                <div class="bg-white rounded-2xl p-4 border border-slate-200 space-y-2 text-sm">
                    ${saRes.map((r, i) => `
                        <div class="p-2.5 rounded-xl border ${r.ok ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'} text-xs sm:text-sm">
                            <p class="font-semibold">${String.fromCharCode(97 + i)}) ${r.q}</p>
                            <p>Bạn chọn: <strong>${r.raw || '(Trống)'}</strong> • Đáp án: <strong class="text-emerald-700">${r.display}</strong> • Cách tính: ${r.explain}</p>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="space-y-3">
                <h3 class="text-lg font-extrabold text-slate-900 border-b border-slate-200 pb-2">Chi tiết Phần IV &amp; V — Tự luận</h3>
                <div class="bg-white rounded-2xl p-4 border border-slate-200 space-y-3 text-xs sm:text-sm">
                    <p class="font-bold text-slate-900">Điền khuyết Lịch sử (${fibScore.toFixed(2).replace('.', ',')} / 1,0đ):</p>
                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        ${fibRes.map((f, i) => `<div class="p-2 rounded-lg border ${f.ok ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'}">(${i + 1}) Bạn: <strong>${f.raw || '—'}</strong><br>Đúng: <strong class="text-emerald-700">${f.display}</strong></div>`).join('')}
                    </div>
                    <div class="p-3 rounded-xl bg-sky-50 border border-sky-200">
                        <p class="font-bold">Vận dụng Lịch sử (${appScore.toFixed(2).replace('.', ',')} / 0,5đ):</p>
                        <p class="mt-1">${ex.fib.appModel}</p>
                    </div>
                    <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                        <p class="font-bold">Tự luận Địa lí — Ý a (${geoQ1Score.toFixed(2).replace('.', ',')} / 1,0đ): ${ex.geoEssay.q1Model}</p>
                        <p class="font-bold mt-2">Tự luận Địa lí — Ý b (${geoQ2Score.toFixed(2).replace('.', ',')} / 0,5đ): ${ex.geoEssay.q2Model}</p>
                    </div>
                </div>
            </div>
        </div>
    `;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
