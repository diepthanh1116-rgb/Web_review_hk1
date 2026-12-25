/**
 * PHẦN TỰ LUẬN SINH HỌC - KHTN 7 (KẾT NỐI TRI THỨC) - BÀI 28 & 29
 * - 50 câu hỏi (Lý thuyết & Vận dụng)
 * - Lấy ngẫu nhiên 5 câu / lượt
 * - Thời gian không giới hạn
 * - Chấm theo ý đúng (không phân biệt hoa/thường, gạch đầu dòng hay viết liền)
 */

(function () {
  // === NGÂN HÀNG 50 CÂU HỎI & BAREM Ý ===
  // Mỗi câu gồm: id, bai, loai, q (câu hỏi), criteria (mảng các ý đúng: desc = mô tả ý, keys = các cụm từ khóa chấp nhận)
  const BANK_TU_LUAN_SINH = [
    // --- BÀI 28: TRAO ĐỔI KHÍ Ở SINH VẬT (25 câu) ---
    {
      id: 1, bai: "Bài 28", loai: "Lý thuyết",
      q: "Trao đổi khí ở sinh vật là gì? Quá trình này diễn ra theo cơ chế nào?",
      criteria: [
        { desc: "Lấy khí cần thiết (O₂/CO₂) từ môi trường vào cơ thể và thải khí thừa/thải (CO₂/O₂) ra môi trường", keys: ["lấy khí", "thải khí", "lấy o2", "thải co2", "lấy co2", "thải o2", "vào cơ thể", "ra môi trường"] },
        { desc: "Diễn ra theo cơ chế khuếch tán (từ nơi nồng độ cao đến nơi nồng độ thấp)", keys: ["khuếch tán", "nồng độ cao", "nồng độ thấp"] }
      ]
    },
    {
      id: 2, bai: "Bài 28", loai: "Lý thuyết",
      q: "Quá trình trao đổi khí ở thực vật được thực hiện trong những quá trình sinh lý nào?",
      criteria: [
        { desc: "Quá trình quang hợp", keys: ["quang hợp"] },
        { desc: "Quá trình hô hấp", keys: ["hô hấp"] }
      ]
    },
    {
      id: 3, bai: "Bài 28", loai: "Lý thuyết",
      q: "Nêu mối quan hệ giữa quá trình trao đổi khí và hô hấp tế bào.",
      criteria: [
        { desc: "Trao đổi khí cung cấp O₂ cho hô hấp tế bào (để tạo năng lượng)", keys: ["cung cấp o2", "lấy o2", "oxy cho hô hấp", "oxygen cho hô hấp", "o2 cho hô hấp", "tạo năng lượng"] },
        { desc: "Trao đổi khí giúp thải CO₂ sinh ra từ hô hấp tế bào ra ngoài môi trường", keys: ["thải co2", "đưa co2 ra", "loại bỏ co2", "carbon dioxide"] }
      ]
    },
    {
      id: 4, bai: "Bài 28", loai: "Lý thuyết",
      q: "Thực vật trao đổi khí với môi trường chủ yếu qua bộ phận nào? Mô tả cấu tạo của một khí khổng.",
      criteria: [
        { desc: "Chủ yếu qua khí khổng (tập trung ở lá)", keys: ["khí khổng"] },
        { desc: "Gồm 2 tế bào hình hạt đậu (tế bào bảo vệ) xếp úp vào nhau tạo khe khí khổng", keys: ["hình hạt đậu", "hai tế bào", "2 tế bào", "khe khí khổng", "tế bào bảo vệ"] }
      ]
    },
    {
      id: 5, bai: "Bài 28", loai: "Lý thuyết",
      q: "Cấu tạo thành ngoài mỏng, thành trong dày của tế bào khí khổng có tác dụng gì đối với hoạt động đóng mở khí khổng?",
      criteria: [
        { desc: "Khi no nước, thành ngoài mỏng dãn ra nhanh/nhiều hơn thành trong dày làm tế bào cong lại -> khí khổng mở", keys: ["no nước", "dãn", "giãn", "cong", "khí khổng mở", "mở ra"] },
        { desc: "Khi mất nước, thành ngoài co lại làm tế bào duỗi ra -> khí khổng đóng", keys: ["mất nước", "co lại", "khí khổng đóng", "đóng lại", "đóng mở"] }
      ]
    },
    {
      id: 6, bai: "Bài 28", loai: "Lý thuyết",
      q: "Trong quá trình quang hợp, khí nào khuếch tán vào lá và khí nào khuếch tán ra môi trường qua khí khổng?",
      criteria: [
        { desc: "Khí CO₂ (carbon dioxide) khuếch tán vào lá", keys: ["co2 vào", "co2 đi vào", "co2 khuếch tán vào", "carbon dioxide vào", "lấy co2"] },
        { desc: "Khí O₂ (oxygen) khuếch tán ra môi trường", keys: ["o2 ra", "o2 đi ra", "o2 khuếch tán ra", "oxygen ra", "oxy ra", "thải o2"] }
      ]
    },
    {
      id: 7, bai: "Bài 28", loai: "Lý thuyết",
      q: "Trong quá trình hô hấp ở thực vật, khí nào khuếch tán vào lá và khí nào khuếch tán ra môi trường qua khí khổng?",
      criteria: [
        { desc: "Khí O₂ (oxygen) khuếch tán vào lá", keys: ["o2 vào", "o2 đi vào", "o2 khuếch tán vào", "oxygen vào", "oxy vào", "lấy o2"] },
        { desc: "Khí CO₂ (carbon dioxide) khuếch tán ra môi trường", keys: ["co2 ra", "co2 đi ra", "co2 khuếch tán ra", "carbon dioxide ra", "thải co2"] }
      ]
    },
    {
      id: 8, bai: "Bài 28", loai: "Lý thuyết",
      q: "Kể tên các yếu tố môi trường ảnh hưởng đến quá trình trao đổi khí ở thực vật.",
      criteria: [
        { desc: "Ánh sáng và nhiệt độ", keys: ["ánh sáng", "nhiệt độ"] },
        { desc: "Nước (độ ẩm) và nồng độ khí (CO₂, O₂)", keys: ["nước", "độ ẩm", "nồng độ", "co2", "o2"] }
      ]
    },
    {
      id: 9, bai: "Bài 28", loai: "Lý thuyết",
      q: "Kể tên các cơ quan trao đổi khí chính ở các nhóm động vật sau: động vật đơn bào/giun đất, côn trùng (châu chấu), cá/tôm, chim/thú.",
      criteria: [
        { desc: "Đơn bào/giun đất: qua bề mặt cơ thể (da); Côn trùng: hệ thống ống khí", keys: ["bề mặt cơ thể", "qua da", "ống khí"] },
        { desc: "Cá/tôm: mang; Chim/thú: phổi", keys: ["mang", "phổi"] }
      ]
    },
    {
      id: 10, bai: "Bài 28", loai: "Lý thuyết",
      q: "Viết sơ đồ đường đi của khí qua các cơ quan trong hệ hô hấp ở người.",
      criteria: [
        { desc: "Mũi (khoang mũi) -> Hầu (họng) -> Thanh quản -> Khí quản", keys: ["mũi", "hầu", "họng", "thanh quản", "khí quản"] },
        { desc: "-> Phế quản -> Phổi (phế nang)", keys: ["phế quản", "phổi", "phế nang"] }
      ]
    },
    {
      id: 11, bai: "Bài 28", loai: "Lý thuyết",
      q: "Khi hít vào, khí O₂ từ môi trường đi vào máu để cung cấp cho tế bào bằng cách nào?",
      criteria: [
        { desc: "O₂ đi qua đường dẫn khí vào đến phế nang ở phổi", keys: ["đường dẫn khí", "phế nang", "phổi"] },
        { desc: "O₂ khuếch tán qua màng phế nang/mao mạch vào máu để vận chuyển đến tế bào", keys: ["khuếch tán", "vào máu", "mao mạch"] }
      ]
    },
    {
      id: 12, bai: "Bài 28", loai: "Lý thuyết",
      q: "Khi thở ra, khí CO₂ từ tế bào được thải ra ngoài môi trường qua những bước nào?",
      criteria: [
        { desc: "CO₂ từ tế bào khuếch tán vào máu, theo máu về phổi (phế nang)", keys: ["vào máu", "về phổi", "đến phổi", "phế nang", "khuếch tán"] },
        { desc: "Đi qua các cơ quan dẫn khí (phế quản, khí quản, thanh quản, hầu, mũi) ra ngoài", keys: ["phế quản", "khí quản", "mũi", "ra ngoài", "thở ra"] }
      ]
    },
    {
      id: 13, bai: "Bài 28", loai: "Lý thuyết",
      q: "Vì sao quá trình trao đổi khí lại có vai trò quan trọng đối với mọi hoạt động sống của sinh vật?",
      criteria: [
        { desc: "Cung cấp O₂ cho hô hấp tế bào để tạo năng lượng nuôi sống cơ thể", keys: ["cung cấp o2", "năng lượng", "hô hấp tế bào", "o2"] },
        { desc: "Cung cấp CO₂ cho quang hợp (ở thực vật) và đào thải CO₂ độc hại ra ngoài", keys: ["quang hợp", "thải co2", "đào thải", "loại bỏ co2"] }
      ]
    },
    {
      id: 14, bai: "Bài 28", loai: "Vận dụng",
      q: "Giải thích vì sao khi cây bị thiếu nước trong thời gian dài thì quá trình trao đổi khí của cây bị ức chế.",
      criteria: [
        { desc: "Thiếu nước làm tế bào khí khổng mất nước (giảm sức trương)", keys: ["mất nước", "thiếu nước", "tế bào khí khổng"] },
        { desc: "Khí khổng đóng lại (để hạn chế thoát hơi nước) nên khí không ra vào được", keys: ["khí khổng đóng", "đóng lại", "không ra vào", "hạn chế thoát hơi nước"] }
      ]
    },
    {
      id: 15, bai: "Bài 28", loai: "Vận dụng",
      q: "Tại sao độ mở của khí khổng thường tăng từ sáng đến trưa rồi giảm dần về chiều tối?",
      criteria: [
        { desc: "Từ sáng đến trưa cường độ ánh sáng tăng -> khí khổng mở rộng để tăng trao đổi khí/quang hợp", keys: ["ánh sáng tăng", "mở rộng", "buổi sáng", "buổi trưa", "quang hợp"] },
        { desc: "Về chiều tối ánh sáng giảm (hoặc khi trời quá nắng nóng mất nước) -> khí khổng khép dần/đóng lại", keys: ["ánh sáng giảm", "chiều tối", "khép", "đóng lại"] }
      ]
    },
    {
      id: 16, bai: "Bài 28", loai: "Vận dụng",
      q: "Vì sao không nên để quá nhiều cây xanh trong phòng ngủ đóng kín cửa vào ban đêm?",
      criteria: [
        { desc: "Ban đêm không có ánh sáng nên cây không quang hợp mà chỉ hô hấp", keys: ["không quang hợp", "chỉ hô hấp", "ban đêm", "không có ánh sáng"] },
        { desc: "Cây hút khí O₂ và thải khí CO₂, dễ gây ngạt thở/thiếu O₂ cho người trong phòng kín", keys: ["hút o2", "lấy o2", "thải co2", "thiếu o2", "ngạt"] }
      ]
    },
    {
      id: 17, bai: "Bài 28", loai: "Vận dụng",
      q: "Tại sao khi trời mưa to, nước ngập đất, giun đất thường bò lên trên mặt đất?",
      criteria: [
        { desc: "Giun đất trao đổi khí qua da", keys: ["qua da", "bề mặt cơ thể"] },
        { desc: "Nước ngập lấp kín các khe đất làm thiếu O₂ nên giun phải bò lên mặt đất để thở/lấy O₂", keys: ["ngập", "thiếu o2", "thiếu oxy", "hô hấp", "lấy o2", "lấy oxy", "để thở"] }
      ]
    },
    {
      id: 18, bai: "Bài 28", loai: "Vận dụng",
      q: "Khi mua cá, người ta thường nhìn mang cá có màu đỏ tươi hay tím thẫm để biết cá còn tươi hay đã ươn. Hãy giải thích cơ sở khoa học của việc làm này.",
      criteria: [
        { desc: "Mang cá có mạng lưới mao mạch dày đặc để trao đổi khí (chứa nhiều máu)", keys: ["mao mạch", "máu", "trao đổi khí"] },
        { desc: "Cá tươi máu giàu O₂ nên mang đỏ tươi; cá ươn thiếu O₂/máu bị phân hủy nên mang tím thẫm/thâm đen", keys: ["đỏ tươi", "giàu o2", "tím thẫm", "thâm", "phân hủy", "thiếu o2"] }
      ]
    },
    {
      id: 19, bai: "Bài 28", loai: "Vận dụng",
      q: "Nếu bôi một lớp sơn kín lên toàn bộ bề mặt da của một con ếch thì điều gì sẽ xảy ra? Giải thích.",
      criteria: [
        { desc: "Con ếch sẽ bị chết (ngạt thở)", keys: ["chết", "ngạt", "suy yếu"] },
        { desc: "Vì ếch trao đổi khí chủ yếu qua da (phổi kém phát triển), bôi sơn kín làm ếch không lấy được O₂ qua da", keys: ["qua da", "bề mặt da", "không lấy được o2", "không trao đổi khí"] }
      ]
    },
    {
      id: 20, bai: "Bài 28", loai: "Vận dụng",
      q: "Vì sao khi chúng ta chạy bộ nhanh hoặc lao động nặng thì nhịp thở lại tăng lên?",
      criteria: [
        { desc: "Khi vận động mạnh, cơ thể tiêu thụ nhiều năng lượng -> cần nhiều O₂ cho hô hấp tế bào", keys: ["năng lượng", "cần nhiều o2", "nhiều oxy", "hô hấp tế bào"] },
        { desc: "Nhịp thở tăng để lấy nhanh O₂ vào cơ thể và thải nhanh CO₂ ra ngoài", keys: ["lấy o2", "lấy nhanh o2", "thải co2", "thải nhanh co2"] }
      ]
    },
    {
      id: 21, bai: "Bài 28", loai: "Vận dụng",
      q: "Tại sao ở người, khi đường dẫn khí bị tắc nghẽn (do viêm nhiễm hoặc hóc dị vật) lại có thể gây nguy hiểm đến tính mạng?",
      criteria: [
        { desc: "Khí O₂ không thể đi vào phổi để cung cấp cho máu và tế bào", keys: ["o2 không", "không vào phổi", "thiếu o2", "thiếu oxy", "không lấy được khí"] },
        { desc: "Tế bào (đặc biệt là tế bào não) không có năng lượng để hoạt động, CO₂ tích tụ gây ngạt thở/tử vong", keys: ["tử vong", "ngạt", "chết", "không có năng lượng", "tích tụ co2", "não"] }
      ]
    },
    {
      id: 22, bai: "Bài 28", loai: "Vận dụng",
      q: "Hãy nêu ít nhất 3 việc làm có lợi để bảo vệ hệ hô hấp và giúp quá trình trao đổi khí ở người diễn ra tốt.",
      criteria: [
        { desc: "Giữ vệ sinh môi trường, trồng cây xanh, đeo khẩu trang nơi bụi bẩn", keys: ["khẩu trang", "trồng cây", "không khí sạch", "vệ sinh", "tránh bụi"] },
        { desc: "Tập thể dục thường xuyên, không hút thuốc lá, giữ ấm cơ thể", keys: ["tập thể dục", "không hút thuốc", "giữ ấm", "hít thở sâu"] }
      ]
    },
    {
      id: 23, bai: "Bài 28", loai: "Vận dụng",
      q: "Vì sao trong các ao nuôi cá cảnh hoặc nuôi tôm công nghiệp, người ta thường lắp máy sục khí?",
      criteria: [
        { desc: "Tăng lượng khí O₂ hòa tan trong nước", keys: ["tăng o2", "hòa tan", "thêm o2", "oxy hòa tan", "cung cấp o2"] },
        { desc: "Giúp cá/tôm đủ O₂ để trao đổi khí (hô hấp) và sống khỏe mạnh", keys: ["hô hấp", "trao đổi khí", "để thở", "sống khỏe", "không bị ngạt"] }
      ]
    },
    {
      id: 24, bai: "Bài 28", loai: "Vận dụng",
      q: "Tại sao khi trồng cây trong nhà kính vào mùa đông hoặc nơi thiếu sáng, năng suất cây trồng có thể bị giảm?",
      criteria: [
        { desc: "Thiếu ánh sáng làm giảm độ mở của khí khổng, hạn chế trao đổi khí", keys: ["thiếu ánh sáng", "độ mở", "khí khổng", "trao đổi khí"] },
        { desc: "Cường độ quang hợp giảm -> cây tổng hợp ít chất hữu cơ hơn làm giảm năng suất", keys: ["quang hợp giảm", "ít chất hữu cơ", "giảm năng suất"] }
      ]
    },
    {
      id: 25, bai: "Bài 28", loai: "Vận dụng",
      q: "Khi hít thở bằng mũi và hít thở bằng miệng, cách nào có lợi cho hệ hô hấp hơn? Giải thích ngắn gọn.",
      criteria: [
        { desc: "Hít thở bằng mũi có lợi hơn", keys: ["bằng mũi", "hít bằng mũi"] },
        { desc: "Vì khoang mũi có lông mũi, chất nhầy và mao mạch giúp lọc bụi, diệt khuẩn, làm ấm và làm ẩm không khí", keys: ["lọc bụi", "chất nhầy", "lông mũi", "làm ấm", "làm ẩm", "diệt khuẩn"] }
      ]
    },

    // --- BÀI 29: VAI TRÒ CỦA NƯỚC VÀ CHẤT DINH DƯỠNG ĐỐI VỚI SINH VẬT (25 câu) ---
    {
      id: 26, bai: "Bài 29", loai: "Lý thuyết",
      q: "Một phân tử nước được cấu tạo từ những nguyên tử nào và bằng loại liên kết gì?",
      criteria: [
        { desc: "Gồm 1 nguyên tử oxygen (O) và 2 nguyên tử hydrogen (H)", keys: ["1 oxygen", "một oxygen", "1 oxy", "2 hydrogen", "hai hydrogen", "2 hydro", "h2o"] },
        { desc: "Liên kết bằng liên kết cộng hóa trị", keys: ["cộng hóa trị"] }
      ]
    },
    {
      id: 27, bai: "Bài 29", loai: "Lý thuyết",
      q: "Vì sao phân tử nước có tính phân cực?",
      criteria: [
        { desc: "Đôi electron dùng chung bị kéo lệch về phía nguyên tử oxygen (O)", keys: ["lệch", "electron", "oxygen", "oxy"] },
        { desc: "Làm đầu O tích điện âm (δ-) và đầu H tích điện dương (δ+)", keys: ["tích điện âm", "tích điện dương", "đầu o", "đầu h", "phân cực"] }
      ]
    },
    {
      id: 28, bai: "Bài 29", loai: "Lý thuyết",
      q: "Trong phân tử nước, đầu mang nguyên tử oxygen và đầu mang nguyên tử hydrogen lần lượt tích điện gì?",
      criteria: [
        { desc: "Đầu mang nguyên tử oxygen tích điện âm", keys: ["oxygen tích điện âm", "oxy âm", "o tích điện âm", "điện âm", "âm"] },
        { desc: "Đầu mang nguyên tử hydrogen tích điện dương", keys: ["hydrogen tích điện dương", "hydro dương", "h tích điện dương", "điện dương", "dương"] }
      ]
    },
    {
      id: 29, bai: "Bài 29", loai: "Lý thuyết",
      q: "Nêu 4 vai trò chính của nước đối với cơ thể sinh vật.",
      criteria: [
        { desc: "Là thành phần chủ yếu của tế bào/cơ thể và là dung môi hòa tan nhiều chất", keys: ["thành phần", "dung môi", "hòa tan"] },
        { desc: "Môi trường diễn ra các phản ứng trao đổi chất và giúp điều hòa nhiệt độ cơ thể", keys: ["trao đổi chất", "phản ứng", "điều hòa nhiệt", "nhiệt độ"] }
      ]
    },
    {
      id: 30, bai: "Bài 29", loai: "Lý thuyết",
      q: "Điều gì sẽ xảy ra nếu cơ thể sinh vật bị thiếu nước nghiêm trọng?",
      criteria: [
        { desc: "Các quá trình trao đổi chất và chuyển hóa năng lượng bị rối loạn/đình trệ", keys: ["rối loạn", "đình trệ", "giảm", "trao đổi chất"] },
        { desc: "Cơ thể suy yếu, có thể dẫn đến tử vong (cây héo/chết)", keys: ["suy yếu", "héo", "chết", "tử vong"] }
      ]
    },
    {
      id: 31, bai: "Bài 29", loai: "Lý thuyết",
      q: "Chất dinh dưỡng là gì? Nêu vai trò chung của chất dinh dưỡng đối với cơ thể sinh vật.",
      criteria: [
        { desc: "Là các chất có trong thức ăn (hoặc môi trường) cần thiết cho sự sống và phát triển của sinh vật", keys: ["thức ăn", "chất cần thiết", "hấp thụ", "duy trì sự sống"] },
        { desc: "Cung cấp nguyên liệu cấu tạo tế bào/cơ thể và cung cấp năng lượng cho hoạt động sống", keys: ["nguyên liệu", "cấu tạo", "năng lượng", "phát triển"] }
      ]
    },
    {
      id: 32, bai: "Bài 29", loai: "Lý thuyết",
      q: "Ở thực vật, chất dinh dưỡng chủ yếu là gì và được hấp thụ từ đâu?",
      criteria: [
        { desc: "Chủ yếu là các chất khoáng (muối khoáng)", keys: ["chất khoáng", "muối khoáng", "nguyên tố khoáng"] },
        { desc: "Được hấp thụ từ đất (qua rễ)", keys: ["từ đất", "trong đất", "qua rễ"] }
      ]
    },
    {
      id: 33, bai: "Bài 29", loai: "Lý thuyết",
      q: "Phân biệt vai trò của nhóm chất khoáng thực vật cần với số lượng lớn (C, H, O, N...) và nhóm cần với số lượng ít (Fe, Cu, Zn, Mn...).",
      criteria: [
        { desc: "Nhóm đa lượng (số lượng lớn): cấu tạo nên các chất hữu cơ/tế bào và cung cấp năng lượng", keys: ["đa lượng", "số lượng lớn", "cấu tạo", "năng lượng", "chất hữu cơ"] },
        { desc: "Nhóm vi lượng (số lượng ít): hoạt hóa enzyme, điều tiết các hoạt động sinh lý của cây", keys: ["vi lượng", "số lượng ít", "enzyme", "hoạt hóa", "điều tiết"] }
      ]
    },
    {
      id: 34, bai: "Bài 29", loai: "Lý thuyết",
      q: "Nêu một số biểu hiện thường gặp ở thực vật khi bị thiếu hoặc thừa chất dinh dưỡng.",
      criteria: [
        { desc: "Thiếu chất: cây còi cọc, sinh trưởng kém, lá vàng úa/nhạt màu, năng suất thấp", keys: ["còi cọc", "lá vàng", "vàng úa", "sinh trưởng kém", "năng suất thấp"] },
        { desc: "Thừa chất: lá xanh đậm bất thường, dễ sâu bệnh, cháy lá hoặc héo chết", keys: ["xanh đậm", "sâu bệnh", "cháy lá", "héo", "chết"] }
      ]
    },
    {
      id: 35, bai: "Bài 29", loai: "Lý thuyết",
      q: "Người ta thường bổ sung chất dinh dưỡng cho cây trồng bằng cách nào? Kể tên một số loại phân bón phổ biến (ví dụ: đạm, lân) và nguyên tố tương ứng.",
      criteria: [
        { desc: "Bằng cách bón phân (kết hợp tưới nước hợp lý)", keys: ["bón phân", "phân bón"] },
        { desc: "Phân đạm (N - nitrogen), phân lân (P - phosphorus), phân kali (K - potassium)", keys: ["đạm", "nitrogen", "lân", "phosphorus", "kali", "potassium"] }
      ]
    },
    {
      id: 36, bai: "Bài 29", loai: "Lý thuyết",
      q: "Ở động vật, thức ăn cung cấp những nhóm chất dinh dưỡng chính nào? Nhóm nào cần với lượng lớn?",
      criteria: [
        { desc: "Carbohydrate (chất bột đường), lipid (chất béo), protein (chất đạm), vitamin và chất khoáng", keys: ["carbohydrate", "bột đường", "lipid", "chất béo", "protein", "chất đạm", "vitamin", "chất khoáng"] },
        { desc: "Nhóm cần với lượng lớn: carbohydrate, lipid, protein", keys: ["lượng lớn", "bột đường", "chất béo", "chất đạm", "carbohydrate", "lipid", "protein"] }
      ]
    },
    {
      id: 37, bai: "Bài 29", loai: "Lý thuyết",
      q: "Kể tên các nhóm chất dinh dưỡng động vật cần với lượng ít hơn nhưng không thể thiếu.",
      criteria: [
        { desc: "Vitamin", keys: ["vitamin"] },
        { desc: "Chất khoáng (khoáng chất)", keys: ["chất khoáng", "khoáng"] }
      ]
    },
    {
      id: 38, bai: "Bài 29", loai: "Lý thuyết",
      q: "Vì sao nhu cầu chất dinh dưỡng ở mỗi loài sinh vật và ở từng giai đoạn phát triển lại khác nhau?",
      criteria: [
        { desc: "Do đặc điểm cấu tạo cơ thể và tập tính sống khác nhau giữa các loài", keys: ["đặc điểm", "cấu tạo", "mỗi loài", "khác nhau"] },
        { desc: "Do tốc độ sinh trưởng, nhu cầu năng lượng và cường độ hoạt động ở mỗi giai đoạn khác nhau", keys: ["giai đoạn", "năng lượng", "sinh trưởng", "hoạt động"] }
      ]
    },
    {
      id: 39, bai: "Bài 29", loai: "Vận dụng",
      q: "Hãy đề xuất các bước tiến hành thí nghiệm chứng minh khẳng định: \"Nếu thiếu nước trong thời gian dài, cây sẽ bị héo, giảm sức sống và có thể chết\".",
      criteria: [
        { desc: "Chuẩn bị 2 chậu cây giống nhau (chậu đối chứng tưới nước đủ, chậu thí nghiệm không tưới nước)", keys: ["2 chậu", "hai chậu", "giống nhau", "tưới nước", "không tưới"] },
        { desc: "Đặt cùng điều kiện (ánh sáng, nhiệt độ), theo dõi trong vài ngày và so sánh kết quả (chậu không tưới bị héo/chết)", keys: ["cùng điều kiện", "theo dõi", "so sánh", "héo", "chết"] }
      ]
    },
    {
      id: 40, bai: "Bài 29", loai: "Vận dụng",
      q: "Khi một người bị nôn, sốt cao hoặc tiêu chảy nặng, cơ thể bị mất nhiều nước. Em cần làm gì để xử lý an toàn và bù nước cho người đó?",
      criteria: [
        { desc: "Cho uống bù nước và chất điện giải (như dung dịch Oresol pha đúng tỉ lệ) từng ngụm nhỏ", keys: ["oresol", "điện giải", "uống nước", "bù nước", "từng ngụm"] },
        { desc: "Theo dõi sát và đưa đến cơ sở y tế/bác sĩ nếu tình trạng nặng hoặc kéo dài", keys: ["bác sĩ", "y tế", "bệnh viện", "theo dõi"] }
      ]
    },
    {
      id: 41, bai: "Bài 29", loai: "Vận dụng",
      q: "Giải thích vì sao khi chúng ta vận động mạnh, ra nhiều mồ hôi thì cần uống nhiều nước (hoặc nước có điện giải).",
      criteria: [
        { desc: "Ra mồ hôi làm cơ thể mất đi một lượng lớn nước và muối khoáng (điện giải)", keys: ["mất nước", "mất muối", "điện giải", "mồ hôi"] },
        { desc: "Cần bù nước/điện giải để duy trì trao đổi chất, điều hòa nhiệt độ và tránh kiệt sức", keys: ["bù nước", "trao đổi chất", "nhiệt độ", "kiệt sức", "cân bằng"] }
      ]
    },
    {
      id: 42, bai: "Bài 29", loai: "Vận dụng",
      q: "Giải thích vì sao nước có vai trò giúp điều hòa nhiệt độ cơ thể ở người và động vật.",
      criteria: [
        { desc: "Khi trời nóng/vận động, cơ thể tiết mồ hôi (nước) và bay hơi giúp mang nhiệt ra ngoài làm mát cơ thể", keys: ["mồ hôi", "bay hơi", "làm mát", "mang nhiệt", "giảm nhiệt"] },
        { desc: "Nước có khả năng hấp thụ/giữ nhiệt tốt giúp ổn định thân nhiệt", keys: ["ổn định", "hấp thụ nhiệt", "giữ nhiệt", "thân nhiệt"] }
      ]
    },
    {
      id: 43, bai: "Bài 29", loai: "Vận dụng",
      q: "Khi cây bị thiếu đạm (N), trên lá thường xuất hiện những dấu hiệu gì? Nên xử lý như thế nào?",
      criteria: [
        { desc: "Lá chuyển màu vàng nhạt/vàng úa (thường ở lá già trước), cây sinh trưởng chậm/còi cọc", keys: ["lá vàng", "vàng úa", "còi cọc", "chậm lớn"] },
        { desc: "Bón bổ sung phân đạm (N) hoặc phân hữu cơ giàu đạm với liều lượng hợp lý", keys: ["bón phân đạm", "bón đạm", "bổ sung n", "phân hữu cơ"] }
      ]
    },
    {
      id: 44, bai: "Bài 29", loai: "Vận dụng",
      q: "Giải thích tại sao trong trồng trọt, người ta thường luân canh (trồng thay đổi các loài cây khác nhau) trên cùng một diện tích đất qua các mùa vụ.",
      criteria: [
        { desc: "Mỗi loài cây có nhu cầu về các loại chất khoáng với tỉ lệ khác nhau", keys: ["nhu cầu", "khác nhau", "tỉ lệ", "chất khoáng"] },
        { desc: "Giúp tránh làm cạn kiệt một loại chất dinh dưỡng trong đất và hạn chế sâu bệnh", keys: ["cạn kiệt", "đất bạc màu", "dinh dưỡng", "sâu bệnh"] }
      ]
    },
    {
      id: 45, bai: "Bài 29", loai: "Vận dụng",
      q: "Vì sao việc bón quá nhiều phân hóa học cho cây trồng không những không làm cây tốt hơn mà còn có thể làm cây bị héo, chết?",
      criteria: [
        { desc: "Nồng độ chất khoáng/muối ngoài đất trở nên quá cao so với trong rễ cây", keys: ["nồng độ cao", "quá cao", "dung dịch đất", "đặc"] },
        { desc: "Cây khó/không hút được nước (thậm chí mất nước) dẫn đến héo rũ và chết", keys: ["không hút được nước", "mất nước", "héo", "chết", "cháy rễ"] }
      ]
    },
    {
      id: 46, bai: "Bài 29", loai: "Vận dụng",
      q: "Ở người, vì sao trẻ em đang lớn và người lao động nặng lại có nhu cầu chất dinh dưỡng khác nhau?",
      criteria: [
        { desc: "Trẻ em đang lớn cần nhiều protein (chất đạm), canxi để xây dựng cơ thể và phát triển chiều cao", keys: ["trẻ em", "xây dựng cơ thể", "đạm", "protein", "phát triển"] },
        { desc: "Người lao động nặng tiêu hao nhiều năng lượng nên cần nhiều carbohydrate (chất bột đường) và lipid (chất béo)", keys: ["lao động nặng", "năng lượng", "bột đường", "carbohydrate", "chất béo", "lipid"] }
      ]
    },
    {
      id: 47, bai: "Bài 29", loai: "Vận dụng",
      q: "Nếu một người ăn uống thiếu vitamin và chất khoáng trong thời gian dài thì cơ thể sẽ như thế nào?",
      criteria: [
        { desc: "Các quá trình trao đổi chất bị rối loạn, sức đề kháng suy giảm", keys: ["rối loạn", "đề kháng", "miễn dịch", "suy giảm"] },
        { desc: "Dễ mắc các bệnh (như còi xương, thiếu máu, chảy máu chân răng...)", keys: ["bệnh", "còi xương", "thiếu máu", "mệt mỏi", "suy dinh dưỡng"] }
      ]
    },
    {
      id: 48, bai: "Bài 29", loai: "Vận dụng",
      q: "Vì sao trong bữa ăn hằng ngày chúng ta cần ăn đa dạng các loại thực phẩm thay vì chỉ ăn một loại duy nhất?",
      criteria: [
        { desc: "Không có một loại thực phẩm nào chứa đầy đủ tất cả các nhóm chất dinh dưỡng cần thiết", keys: ["không có", "đầy đủ", "một loại"] },
        { desc: "Ăn đa dạng giúp cơ thể nhận đủ carbohydrate, lipid, protein, vitamin và chất khoáng để phát triển khỏe mạnh", keys: ["đủ chất", "cân đối", "khỏe mạnh", "vitamin", "khoáng"] }
      ]
    },
    {
      id: 49, bai: "Bài 29", loai: "Vận dụng",
      q: "Khi mua hạt giống về trồng, vì sao cần giữ ẩm cho đất thì hạt mới nảy mầm và phát triển thành cây con được?",
      criteria: [
        { desc: "Nước giúp làm mềm vỏ hạt, kích thích phôi nảy mầm", keys: ["mềm vỏ", "nảy mầm", "kích thích", "phôi"] },
        { desc: "Nước hòa tan chất dinh dưỡng dự trữ trong hạt và là môi trường cho các phản ứng trao đổi chất diễn ra", keys: ["hòa tan", "dinh dưỡng", "trao đổi chất", "phản ứng"] }
      ]
    },
    {
      id: 50, bai: "Bài 29", loai: "Vận dụng",
      q: "Giải thích vì sao thừa chất béo và chất bột đường kéo dài lại có hại cho sức khỏe động vật và con người.",
      criteria: [
        { desc: "Năng lượng dư thừa được tích trữ thành mỡ gây thừa cân, béo phì", keys: ["béo phì", "thừa cân", "tích mỡ", "dư thừa"] },
        { desc: "Làm tăng nguy cơ mắc các bệnh tim mạch, tiểu đường, huyết áp cao...", keys: ["tim mạch", "tiểu đường", "huyết áp", "bệnh"] }
      ]
    }
  ];

  // Chuẩn hóa chuỗi: chữ thường, bỏ dấu gạch đầu dòng/kí tự thừa, gom khoảng trắng
  function normalizeText(str) {
    return (str || "")
      .toLowerCase()
      .replace(/[\n\r\t]+/g, " ")
      .replace(/[•\-+*–—.,;:!?()[\]{}"'\/\\]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  // Trộn mảng lấy n câu ngẫu nhiên
  function getRandomQuestions(n = 5) {
    const shuffled = [...BANK_TU_LUAN_SINH].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, n);
  }

  // Hàm khởi tạo giao diện vào phần tử có id="tu-luan-sinh-app"
  window.initTuLuanSinh = function (containerId = "tu-luan-sinh-app") {
    const root = document.getElementById(containerId);
    if (!root) {
      console.error(`Không tìm thấy phần tử #${containerId}`);
      return;
    }

    let currentSet = [];
    let isSubmitted = false;

    // CSS nội tuyến gọn nhẹ
    if (!document.getElementById("tu-luan-sinh-style")) {
      const style = document.createElement("style");
      style.id = "tu-luan-sinh-style";
      style.textContent = `
        .tls-wrap { font-family: system-ui, -apple-system, sans-serif; max-width: 820px; margin: 16px auto; padding: 20px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; color: #1e293b; box-shadow: 0 2px 8px rgba(0,0,0,0.04); }
        .tls-header { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; border-bottom: 2px solid #f1f5f9; padding-bottom: 12px; margin-bottom: 16px; }
        .tls-title { font-size: 1.25rem; font-weight: 700; color: #0f766e; margin: 0; }
        .tls-badge { font-size: 0.85rem; background: #ccfbf1; color: #115e59; padding: 4px 10px; border-radius: 99px; font-weight: 600; }
        .tls-note { font-size: 0.9rem; color: #475569; background: #f8fafc; padding: 10px 12px; border-radius: 8px; margin-bottom: 16px; border-left: 4px solid #0d9488; }
        .tls-card { border: 1px solid #e2e8f0; border-radius: 10px; padding: 14px; margin-bottom: 14px; background: #fafafa; }
        .tls-q-meta { font-size: 0.8rem; font-weight: 600; color: #0f766e; margin-bottom: 4px; }
        .tls-q-text { font-size: 1rem; font-weight: 600; margin: 0 0 10px; color: #0f172a; }
        .tls-textarea { width: 100%; min-height: 78px; padding: 10px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 0.95rem; resize: vertical; box-sizing: border-box; font-family: inherit; }
        .tls-textarea:focus { outline: none; border-color: #0d9488; box-shadow: 0 0 0 2px rgba(13,148,136,0.15); }
        .tls-actions { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 16px; }
        .tls-btn { padding: 10px 18px; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; font-size: 0.95rem; transition: 0.15s; }
        .tls-btn-primary { background: #0d9488; color: #fff; }
        .tls-btn-primary:hover { background: #0f766e; }
        .tls-btn-secondary { background: #e2e8f0; color: #1e293b; }
        .tls-btn-secondary:hover { background: #cbd5e1; }
        .tls-result { margin-top: 10px; padding: 10px 12px; border-radius: 8px; background: #fff; border: 1px dashed #cbd5e1; font-size: 0.9rem; }
        .tls-ok { color: #15803d; font-weight: 600; }
        .tls-miss { color: #b91c1c; }
        .tls-summary { margin-top: 16px; padding: 14px; border-radius: 10px; background: #f0fdfa; border: 1px solid #99f6e4; font-size: 1.05rem; font-weight: 700; color: #134e4a; text-align: center; }
      `;
      document.head.appendChild(style);
    }

    function render() {
      currentSet = getRandomQuestions(5);
      isSubmitted = false;

      let html = `
        <div class="tls-wrap">
          <div class="tls-header">
            <h2 class="tls-title">Phần Tự Luận Sinh Học (Bài 28 & 29)</h2>
            <span class="tls-badge">Thời gian: Không giới hạn</span>
          </div>
          <div class="tls-note">
            Mỗi lượt lấy ngẫu nhiên <strong>5 câu</strong> trong ngân hàng <strong>50 câu</strong>. Chấm theo ý đúng (có ý nào cộng điểm ý đó). 
            Không phân biệt chữ hoa/thường, gạch đầu dòng hay viết liền.
          </div>
          <div id="tls-questions">
      `;

      currentSet.forEach((item, idx) => {
        html += `
          <div class="tls-card" id="tls-card-${idx}">
            <div class="tls-q-meta">Câu ${idx + 1}/5 • Mã #${item.id} • ${item.bai} • ${item.loai}</div>
            <p class="tls-q-text">${item.q}</p>
            <textarea class="tls-textarea" id="tls-ans-${idx}" placeholder="Nhập câu trả lời của bạn tại đây..."></textarea>
            <div id="tls-res-${idx}"></div>
          </div>
        `;
      });

      html += `
          </div>
          <div id="tls-summary"></div>
          <div class="tls-actions">
            <button class="tls-btn tls-btn-primary" id="tls-submit-btn">Chấm điểm</button>
            <button class="tls-btn tls-btn-secondary" id="tls-next-btn">Đề mới (5 câu ngẫu nhiên)</button>
          </div>
        </div>
      `;

      root.innerHTML = html;

      document.getElementById("tls-submit-btn").onclick = grade;
      document.getElementById("tls-next-btn").onclick = render;
    }

    function grade() {
      if (isSubmitted) return;
      isSubmitted = true;

      let totalScore = 0;
      const maxTotal = currentSet.length * 2; // Mỗi câu 2 điểm

      currentSet.forEach((item, idx) => {
        const input = document.getElementById(`tls-ans-${idx}`).value;
        const norm = normalizeText(input);
        const pointPerIdea = 2 / item.criteria.length;
        let qScore = 0;

        let details = item.criteria.map(c => {
          const hit = c.keys.some(k => norm.includes(normalizeText(k)));
          if (hit) qScore += pointPerIdea;
          return `<div class="${hit ? "tls-ok" : "tls-miss"}">
            ${hit ? "✓" : "✗"} (${hit ? `+${pointPerIdea.toFixed(1)}` : "0"}đ) ${c.desc}
          </div>`;
        }).join("");

        totalScore += qScore;
        document.getElementById(`tls-res-${idx}`).innerHTML = `
          <div class="tls-result">
            <div><strong>Điểm câu này: ${qScore.toFixed(1)} / 2.0</strong></div>
            ${details}
          </div>
        `;
      });

      document.getElementById("tls-summary").innerHTML = `
        <div class="tls-summary">
          Tổng điểm của bạn: ${totalScore.toFixed(1)} / ${maxTotal.toFixed(1)} điểm
        </div>
      `;
    }

    render();
  };

  // Tự động chạy nếu trang đã có sẵn thẻ <div id="tu-luan-sinh-app"></div>
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      if (document.getElementById("tu-luan-sinh-app")) window.initTuLuanSinh();
    });
  } else if (document.getElementById("tu-luan-sinh-app")) {
    window.initTuLuanSinh();
  }
})();