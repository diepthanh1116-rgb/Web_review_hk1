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
    { tag: 'LS • Lào', q: 'Điểm khác biệt nổi bật về chính sách đối ngoại của Lào so với Cam-pu-chia là:', options: ['thường giữ quan hệ hòa hiếu với các nước láng giềng.', 'thần phục vương quốc Xiêm.', 'đẩy mạnh bành trướng xâm lược bên ngoài.', 'không giao lưu với các nước khác.'], answer: 0, explain: 'Vương quốc Lan Xang luôn chú trọng giữ quan hệ hòa hiếu với các nước láng giềng.' },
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
    { tag: 'ĐL • Châu Á', q: 'Ý nào KHÔNG phải tác động của đặc điểm dân số đến kinh tế - xã hội châu Á?', options: ['Thị trường tiêu thụ rộng lớn.', 'Cung cấp nguồn lao động dồi dào.', 'Tạo áp lực về giải quyết việc làm.', 'Chất lượng nguồn lao động tự nhiên được nâng cao.'], answer: 3, explain: 'Dân số đông tự thân không làm chất lượng lao động tự nâng cao mà cần đầu tư giáo dục, đào tạo.' },
    { tag: 'ĐL • Châu Á', q: 'Vùng có dân cư tập trung đông ở châu Á là:', options: ['Nam Á.', 'Bắc Á.', 'Trung Á.', 'Tây Á.'], answer: 0, explain: 'Nam Á, Đông Nam Á và phía đông của Đông Á là những vùng dân cư tập trung rất đông.' },
    { tag: 'ĐL • Châu Á', q: 'Vùng có dân cư thưa thớt ở châu Á là:', options: ['Nam Á.', 'Trung Á.', 'Đông Nam Á.', 'phía đông của Đông Á.'], answer: 1, explain: 'Trung Á, Bắc Á và Tây Á có điều kiện tự nhiên khắc nghiệt nên dân cư thưa thớt.' }
];

const LSDL_TF_LS = [
    {
        title: 'Về tình hình đất nước thời Ngô:',
        items: [
            { text: 'Ngô Quyền xưng vương, bỏ chức Tiết độ sứ và chọn Cổ Loa làm kinh đô.', answer: true, explain: 'Đúng. Năm 939, Ngô Quyền xưng vương, đóng đô ở Cổ Loa.' },
            { text: 'Ngô Quyền xây dựng mô hình nhà nước theo thể chế cộng hòa quý tộc.', answer: false, explain: 'Sai. Ngô Quyền xây dựng thể chế quân chủ chuyên chế.' },
            { text: 'Việc làm của Ngô Quyền thể hiện ý thức độc lập, tự chủ của dân tộc.', answer: true, explain: 'Đúng.' },
            { text: 'Sau khi Ngô Quyền mất, đất nước lập tức bước vào thời kì thịnh trị kéo dài.', answer: false, explain: 'Sai. Sau khi Ngô Quyền mất, triều đình suy yếu và rơi vào loạn 12 sứ quân.' }
        ]
    },
    {
        title: 'Về tình hình đất nước thời Tiền Lê:',
        items: [
            { text: 'Cả nước được chia thành 12 đạo.', answer: false, explain: 'Sai. Thời Tiền Lê chia cả nước thành 10 đạo.' },
            { text: 'Bộ máy chính quyền trung ương tổ chức theo mô hình quân chủ chuyên chế.', answer: true, explain: 'Đúng.' },
            { text: 'Quân đội được xây dựng gồm hai bộ phận: cấm quân và quân địa phương.', answer: true, explain: 'Đúng.' },
            { text: 'Thực hiện chính sách thần phục nhà Tống.', answer: false, explain: 'Sai. Nhà Tiền Lê giữ vững độc lập, đánh bại quân Tống năm 981 và giữ quan hệ bang giao bình đẳng.' }
        ]
    },
    {
        title: 'Về nước Đại Cồ Việt thời Đinh:',
        items: [
            { text: 'Năm 968, Đinh Bộ Lĩnh lên ngôi hoàng đế, đặt tên nước là Đại Cồ Việt.', answer: true, explain: 'Đúng.' },
            { text: 'Kinh đô nhà Đinh được đóng tại Cổ Loa (Hà Nội).', answer: false, explain: 'Sai. Kinh đô nhà Đinh đặt tại Hoa Lư (Ninh Bình).' },
            { text: 'Đinh Bộ Lĩnh có công dẹp yên loạn 12 sứ quân, thống nhất đất nước.', answer: true, explain: 'Đúng.' },
            { text: 'Tên nước "Đại Cồ Việt" thể hiện tinh thần tự tôn dân tộc.', answer: true, explain: 'Đúng.' }
        ]
    },
    {
        title: 'Về cuộc kháng chiến chống Tống của nhà Tiền Lê:',
        items: [
            { text: 'Trận đánh lớn nhất trong cuộc kháng chiến chống Tống là trận Bạch Đằng.', answer: true, explain: 'Đúng.' },
            { text: 'Lê Hoàn trực tiếp lãnh đạo quân dân đánh bại quân xâm lược nhà Tống.', answer: true, explain: 'Đúng.' },
            { text: 'Sau chiến thắng, Lê Hoàn sai sứ trao trả tù binh để thể hiện thiện chí hòa bình.', answer: true, explain: 'Đúng.' },
            { text: 'Hành động trao trả tù binh thể hiện sự nhu nhược trong ngoại giao.', answer: false, explain: 'Sai. Điều đó thể hiện tinh thần nhân đạo và thiện chí hòa bình.' }
        ]
    }
];

const LSDL_TF_GEO = [
    {
        title: 'Về đặc điểm đới thiên nhiên nóng ở châu Á:',
        items: [
            { text: 'Phân bố chủ yếu ở khu vực Đông Nam Á và Nam Á.', answer: true, explain: 'Đúng.' },
            { text: 'Khí hậu nóng quanh năm, lượng mưa lớn ở khu vực chịu ảnh hưởng của gió mùa.', answer: true, explain: 'Đúng.' },
            { text: 'Thảm thực vật điển hình là rừng lá kim (taiga).', answer: false, explain: 'Sai. Rừng lá kim (taiga) thuộc đới ôn hòa.' },
            { text: 'Thiên nhiên tạo điều kiện thuận lợi cho phát triển nông nghiệp nhiệt đới.', answer: true, explain: 'Đúng.' }
        ]
    },
    {
        title: 'Về đặc điểm đới thiên nhiên ôn hòa ở châu Á:',
        items: [
            { text: 'Phân bố rộng lớn ở khu vực Bắc Á, Đông Á và Trung Á.', answer: true, explain: 'Đúng.' },
            { text: 'Mùa đông thường lạnh, có tuyết rơi ở nhiều nơi.', answer: true, explain: 'Đúng.' },
            { text: 'Rừng lá kim (taiga) chiếm diện tích lớn ở phía bắc.', answer: true, explain: 'Đúng.' },
            { text: 'Hoàn toàn không có động vật sinh sống do khí hậu khắc nghiệt.', answer: false, explain: 'Sai. Đới ôn hòa vẫn có nhiều loài động vật thích nghi tốt.' }
        ]
    }
];

const LSDL_SHORT_ANSWERS = [
    [
        { q: 'Diện tích châu Á (44,4 triệu km²) gấp khoảng bao nhiêu lần diện tích châu Âu (10,5 triệu km²)? (làm tròn 1 chữ số thập phân)', answer: ['4.2', '4,2', '4.2 lần', '4,2 lần'], display: '4,2', explain: '44,4 : 10,5 ≈ 4,2 lần.' },
        { q: 'Diện tích châu Á lớn hơn diện tích châu Âu bao nhiêu triệu km²?', answer: ['33.9', '33,9'], display: '33,9', explain: '44,4 − 10,5 = 33,9 triệu km².' },
        { q: 'Một quốc gia có dân số 90 triệu người và diện tích 0,3 triệu km², mật độ dân số là bao nhiêu người/km²?', answer: ['300'], display: '300', explain: '90 000 000 : 300 000 = 300 người/km².' },
        { q: 'Một quốc gia có GDP 400 tỉ USD và dân số 100 triệu người, thu nhập bình quân đầu người là bao nhiêu USD/người?', answer: ['4000', '4 000', '4.000'], display: '4000', explain: '400 000 000 000 : 100 000 000 = 4 000 USD/người.' }
    ],
    [
        { q: 'Diện tích châu Á (44,4 triệu km²) gấp khoảng bao nhiêu lần diện tích châu Phi (30,3 triệu km²)? (làm tròn 1 chữ số thập phân)', answer: ['1.5', '1,5'], display: '1,5', explain: '44,4 : 30,3 ≈ 1,5 lần.' },
        { q: 'Diện tích châu Á lớn hơn diện tích châu Phi bao nhiêu triệu km²?', answer: ['14.1', '14,1'], display: '14,1', explain: '44,4 − 30,3 = 14,1 triệu km².' },
        { q: 'Một vùng có diện tích 200 000 km² và dân số 40 triệu người, mật độ dân số là bao nhiêu người/km²?', answer: ['200'], display: '200', explain: '40 000 000 : 200 000 = 200 người/km².' },
        { q: 'Một quốc gia có GDP 600 tỉ USD và dân số 50 triệu người, thu nhập bình quân đầu người là bao nhiêu USD/người?', answer: ['12000', '12 000', '12.000'], display: '12000', explain: '600 000 000 000 : 50 000 000 = 12 000 USD/người.' }
    ],
    [
        { q: 'Diện tích châu Á (44,4 triệu km²) lớn hơn châu Mỹ (42,0 triệu km²) bao nhiêu triệu km²?', answer: ['2.4', '2,4'], display: '2,4', explain: '44,4 − 42,0 = 2,4 triệu km².' },
        { q: 'Diện tích châu Mỹ (42,0 triệu km²) gấp đúng bao nhiêu lần diện tích châu Âu (10,5 triệu km²)?', answer: ['4', '4.0', '4,0'], display: '4', explain: '42,0 : 10,5 = 4 lần.' },
        { q: 'Một tỉnh có dân số 1,5 triệu người và diện tích 5 000 km², mật độ dân số là bao nhiêu người/km²?', answer: ['300'], display: '300', explain: '1 500 000 : 5 000 = 300 người/km².' },
        { q: 'Một nước có GDP 900 tỉ USD và dân số 30 triệu người, thu nhập bình quân đầu người là bao nhiêu USD/người?', answer: ['30000', '30 000', '30.000'], display: '30000', explain: '900 000 000 000 : 30 000 000 = 30 000 USD/người.' }
    ]
];

const LSDL_FIB_POOL = [
    {
        title: 'Sự thành lập nhà Lý và việc dời đô về Thăng Long',
        wordBank: ['1009', '1010', 'Lý', 'Trần', 'Đại La', 'Hoa Lư', 'Thăng Long', 'Cổ Loa'],
        textParts: [
            'Sau khi vua Lê Ngọa Triều mất, triều đình suy yếu, các quan lại đã tôn Điện tiền chỉ huy sứ Lý Công Uẩn lên ngôi vua vào năm ',
            ', lập ra nhà ',
            '. Nhận thấy kinh đô cũ chật hẹp, không thuận lợi cho sự phát triển lâu dài, năm 1010 ông quyết định ban Chiếu dời đô từ Hoa Lư về thành ',
            ' và đổi tên là ',
            ', mở ra thời kì phát triển phồn thịnh của đất nước Đại Việt.'
        ],
        answers: [['1009'], ['ly'], ['dai la'], ['thang long']],
        displayAnswers: ['1009', 'Lý', 'Đại La', 'Thăng Long'],
        appQ: 'Từ việc vua Lý Công Uẩn ban Chiếu dời đô về Thăng Long (1010), em rút ra bài học gì về tầm nhìn và sự chuẩn bị cho tương lai trong học tập?',
        appKeywords: ['tam nhin', 'chuan bi', 'phat trien', 'tuong lai', 'ke hoach', 'chu dong', 'kien tri', 'no luc'],
        appModel: 'Gợi ý: Cần có tầm nhìn xa, biết lựa chọn môi trường và phương pháp học tập phù hợp, lập kế hoạch rõ ràng để phát triển bản thân bền vững.'
    },
    {
        title: 'Văn hóa và giáo dục thời Lý',
        wordBank: ['Lý Thánh Tông', 'Lý Thái Tổ', 'Văn Miếu', 'Quốc Tử Giám', 'Phật', 'Nho', 'Một Cột', 'Bút Tháp'],
        textParts: [
            'Dưới thời nhà Lý, giáo dục và văn hóa rất được coi trọng. Năm 1070, vua ',
            ' cho xây dựng ',
            ' ở kinh thành Thăng Long để thờ Khổng Tử và các bậc hiền triết. Đồng thời, ',
            ' giáo rất phát triển và được xem là chỗ dựa tinh thần của nhân dân; nhiều ngôi chùa có kiến trúc độc đáo được xây dựng, tiêu biểu nhất là chùa ',
            '.'
        ],
        answers: [['ly thanh tong'], ['van mieu'], ['phat'], ['mot cot']],
        displayAnswers: ['Lý Thánh Tông', 'Văn Miếu', 'Phật', 'Một Cột'],
        appQ: 'Từ việc nhà Lý xây dựng Văn Miếu (1070) để đề cao học tập và nhân tài, em rút ra bài học gì cho bản thân hôm nay?',
        appKeywords: ['hoc tap', 'nhan tai', 'kien thuc', 'ren luyen', 'co gang', 'cham chi', 'hieu hoc', 'tu giac'],
        appModel: 'Gợi ý: Bản thân cần phát huy truyền thống hiếu học, chăm chỉ rèn luyện kiến thức và đạo đức để trở thành người có ích cho đất nước.'
    }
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

function buildLsDl20Exams() {
    const list = [];
    for (let i = 0; i < 20; i++) {
        const lsPick = [];
        for (let j = 0; j < 6; j++) lsPick.push(LSDL_HISTORY_MCQ[(i * 3 + j) % LSDL_HISTORY_MCQ.length]);
        const geoPick = [];
        for (let j = 0; j < 6; j++) geoPick.push(LSDL_GEO_MCQ[(i * 3 + j) % LSDL_GEO_MCQ.length]);
        const tfLs1 = LSDL_TF_LS[i % LSDL_TF_LS.length];
        const tfLs2 = LSDL_TF_LS[(i + 1) % LSDL_TF_LS.length];
        const tfGeo = LSDL_TF_GEO[i % LSDL_TF_GEO.length];
        const sa = LSDL_SHORT_ANSWERS[i % LSDL_SHORT_ANSWERS.length];
        const fib = LSDL_FIB_POOL[i % LSDL_FIB_POOL.length];
        const geoEssay = LSDL_GEO_ESSAY_POOL[i % LSDL_GEO_ESSAY_POOL.length];
        list.push({
            num: i + 1,
            mcq: [...lsPick, ...geoPick],
            trueFalse: [tfLs1, tfLs2, tfGeo],
            shortAnswers: sa,
            fib: { ...fib, shuffledBank: lsdlShuffleArray(fib.wordBank) },
            geoEssay
        });
    }
    return list;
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

function fillLsDlBlank(word) {
    for (let i = 0; i < 4; i++) {
        const inp = document.getElementById(`lsdl-fib-${i}`);
        if (inp && !inp.value.trim()) {
            inp.value = word;
            inp.focus();
            return;
        }
    }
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
                            <input type="text" id="lsdl-sa-${idx}" placeholder="Nhập kết quả (chỉ cần số)..." class="w-full sm:w-64 px-4 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm">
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
                    <p class="text-sm font-bold text-slate-900">Câu 1 (1,0 điểm): Điền khuyết — <em>${ex.fib.title}</em> (nhấn vào từ trong hộp 8 từ để điền nhanh):</p>
                    <div class="flex flex-wrap gap-2 p-3 rounded-xl bg-sky-50 border border-sky-100">
                        ${ex.fib.shuffledBank.map(w => `
                            <button type="button" onclick="fillLsDlBlank('${w}')" class="px-3 py-1.5 rounded-lg bg-white border border-sky-200 hover:bg-sky-600 hover:text-white text-xs sm:text-sm font-semibold transition shadow-sm">${w}</button>
                        `).join('')}
                    </div>
                    <p class="text-sm sm:text-base text-slate-800 leading-8">
                        ${ex.fib.textParts[0]}
                        <input id="lsdl-fib-0" type="text" placeholder="(1)" class="w-32 px-2 py-1 mx-1 rounded-lg border-b-2 border-sky-500 bg-slate-50 text-center font-semibold text-sm focus:outline-none">
                        ${ex.fib.textParts[1]}
                        <input id="lsdl-fib-1" type="text" placeholder="(2)" class="w-32 px-2 py-1 mx-1 rounded-lg border-b-2 border-sky-500 bg-slate-50 text-center font-semibold text-sm focus:outline-none">
                        ${ex.fib.textParts[2]}
                        <input id="lsdl-fib-2" type="text" placeholder="(3)" class="w-32 px-2 py-1 mx-1 rounded-lg border-b-2 border-sky-500 bg-slate-50 text-center font-semibold text-sm focus:outline-none">
                        ${ex.fib.textParts[3]}
                        <input id="lsdl-fib-3" type="text" placeholder="(4)" class="w-32 px-2 py-1 mx-1 rounded-lg border-b-2 border-sky-500 bg-slate-50 text-center font-semibold text-sm focus:outline-none">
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
        const normVal = raw.toLowerCase().replace(/\s+/g, '').replace(',', '.');
        const ok = normVal !== '' && sa.answer.some(a => normVal === a.toLowerCase().replace(/\s+/g, '').replace(',', '.') || normVal.includes(a.toLowerCase().replace(/\s+/g, '').replace(',', '.')));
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
                            <p>Bạn nhập: <strong>${r.raw || '(Trống)'}</strong> • Đáp án: <strong class="text-emerald-700">${r.display}</strong> • Cách tính: ${r.explain}</p>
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
