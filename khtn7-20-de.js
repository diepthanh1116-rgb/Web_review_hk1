// ============================================================================
// BỘ 20 ĐỀ THI KHOA HỌC TỰ NHIÊN 7 (ĐÃ GHI ĐẦY ĐỦ 20 ĐỀ ĐỘC LẬP, KHÔNG DÙNG POOL)
// - Mỗi đề: 28 câu trắc nghiệm (10 Hóa, 10 Lí, 8 Sinh × 0,25đ = 7,0đ) + 3 câu TL (3,0đ)
// - Mỗi lần bắt đầu làm bài: tự động xáo trộn vị trí câu hỏi & phương án (60 phút)
// - Tự luận: chấm linh hoạt theo ý chính (đúng ý là có điểm)
// ============================================================================

window.KHTN_20_EXAMS = [
  {
    "id": 1,
    "name": "Đề số 1",
    "mcq": [
      {
        "tag": "Hóa học",
        "q": "Hạt mang điện tích dương trong nguyên tử là:",
        "options": [
          "Electron.",
          "Neutron.",
          "Proton.",
          "Hạt nhân và vỏ nguyên tử."
        ],
        "answer": 2,
        "whyRight": "Proton mang điện tích dương (+).",
        "whyWrong": "Electron mang điện âm (-), neutron không mang điện."
      },
      {
        "tag": "Hóa học",
        "q": "Một đơn vị khối lượng nguyên tử (1 amu) có giá trị bằng:",
        "options": [
          "1/12 khối lượng của một nguyên tử carbon.",
          "1/16 khối lượng của một nguyên tử oxygen.",
          "1/32 khối lượng của một nguyên tử sulfur.",
          "1/10 khối lượng của một nguyên tử boron."
        ],
        "answer": 0,
        "whyRight": "Theo quy ước quốc tế, 1 amu = 1/12 khối lượng nguyên tử carbon-12.",
        "whyWrong": "Không dùng oxygen, sulfur hay boron làm chuẩn."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tử X có 19 proton. Số hạt electron trong nguyên tử X là:",
        "options": [
          "17.",
          "18.",
          "19.",
          "20."
        ],
        "answer": 2,
        "whyRight": "Nguyên tử trung hòa về điện nên số electron = số proton = 19.",
        "whyWrong": "Số e luôn bằng số p trong nguyên tử."
      },
      {
        "tag": "Hóa học",
        "q": "Trong hạt nhân nguyên tử fluorine có 9 proton. Số electron ở lớp ngoài cùng của vỏ nguyên tử fluorine là:",
        "options": [
          "2.",
          "5.",
          "7.",
          "8."
        ],
        "answer": 2,
        "whyRight": "Cấu hình electron theo lớp của F (Z=9) là 2, 7 → lớp ngoài cùng có 7 electron.",
        "whyWrong": "Lớp 1 có 2 electron, lớp 2 còn lại 9 - 2 = 7."
      },
      {
        "tag": "Hóa học",
        "q": "Kí hiệu hóa học của nguyên tố chlorine là:",
        "options": [
          "CL.",
          "cl.",
          "Cl.",
          "cL."
        ],
        "answer": 2,
        "whyRight": "Quy tắc viết kí hiệu hóa học: chữ cái đầu viết hoa, chữ sau viết thường → Cl.",
        "whyWrong": "Các cách viết khác sai quy tắc hoa/thường."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tố hóa học là tập hợp những nguyên tử cùng loại có cùng:",
        "options": [
          "Số neutron trong hạt nhân.",
          "Số proton trong hạt nhân.",
          "Số electron ở lớp ngoài cùng.",
          "Khối lượng nguyên tử."
        ],
        "answer": 1,
        "whyRight": "Số proton là số đặc trưng cho mỗi nguyên tố hóa học.",
        "whyWrong": "Cùng nguyên tố có thể khác số neutron."
      },
      {
        "tag": "Hóa học",
        "q": "Bốn nguyên tố thiết yếu nhất đối với cơ thể sinh vật là:",
        "options": [
          "C, H, Na, Ca.",
          "C, H, O, Na.",
          "C, H, S, O.",
          "C, H, O, N."
        ],
        "answer": 3,
        "whyRight": "Carbon (C), Hydrogen (H), Oxygen (O) và Nitrogen (N) chiếm phần lớn khối lượng cơ thể sinh vật.",
        "whyWrong": "Thiếu N hoặc thừa Na/Ca."
      },
      {
        "tag": "Hóa học",
        "q": "Bảng tuần hoàn các nguyên tố hóa học hiện nay có bao nhiêu chu kì?",
        "options": [
          "5.",
          "7.",
          "8.",
          "9."
        ],
        "answer": 1,
        "whyRight": "Bảng tuần hoàn gồm 7 chu kì (3 chu kì nhỏ và 4 chu kì lớn).",
        "whyWrong": "Không nhầm với 8 nhóm A."
      },
      {
        "tag": "Hóa học",
        "q": "Số thứ tự của chu kì trong bảng tuần hoàn cho biết:",
        "options": [
          "Số lớp electron của nguyên tử.",
          "Số electron lớp ngoài cùng.",
          "Số proton trong hạt nhân.",
          "Khối lượng nguyên tử."
        ],
        "answer": 0,
        "whyRight": "Số thứ tự chu kì bằng số lớp electron.",
        "whyWrong": "Số electron lớp ngoài cùng tương ứng với số thứ tự nhóm A."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tố X ở chu kì 3, nhóm IIIA. Số hiệu nguyên tử của X là:",
        "options": [
          "Z = 13.",
          "Z = 10.",
          "Z = 12.",
          "Z = 11."
        ],
        "answer": 0,
        "whyRight": "Chu kì 3 (3 lớp e), nhóm IIIA (3e lớp ngoài) → 2, 8, 3 → Z = 13 (Al).",
        "whyWrong": "Z=11 là nhóm IA, Z=12 là nhóm IIA."
      },
      {
        "tag": "Vật lí",
        "q": "Đồ thị quãng đường – thời gian mô tả:",
        "options": [
          "Liên hệ giữa quãng đường đi được của vật và thời gian.",
          "Liên hệ giữa vận tốc của vật và thời gian.",
          "Liên hệ giữa hướng chuyển động và thời gian.",
          "Liên hệ giữa vận tốc và hướng chuyển động."
        ],
        "answer": 0,
        "whyRight": "Đồ thị s–t mô tả quãng đường đi được theo thời gian.",
        "whyWrong": "Không trực tiếp biểu diễn vận tốc hay hướng đi."
      },
      {
        "tag": "Vật lí",
        "q": "Đồ thị quãng đường – thời gian của một vật đứng yên có dạng là:",
        "options": [
          "Đường thẳng song song với trục thời gian.",
          "Đường thẳng nằm nghiêng so với trục thời gian.",
          "Đường cong đi lên.",
          "Đường gấp khúc."
        ],
        "answer": 0,
        "whyRight": "Khi vật đứng yên, quãng đường không đổi theo thời gian nên đường đồ thị nằm ngang.",
        "whyWrong": "Đường nằm nghiêng là chuyển động đều."
      },
      {
        "tag": "Vật lí",
        "q": "Từ đồ thị quãng đường – thời gian, ta KHÔNG thể xác định được thông tin nào?",
        "options": [
          "Thời gian chuyển động.",
          "Quãng đường đi được.",
          "Tốc độ chuyển động.",
          "Hướng chuyển động."
        ],
        "answer": 3,
        "whyRight": "Đồ thị s–t không biểu diễn hướng chuyển động (Đông, Tây, Nam, Bắc).",
        "whyWrong": "Có thể đọc s, t và tính v = s/t."
      },
      {
        "tag": "Vật lí",
        "q": "Thiết bị cảnh sát giao thông dùng để đo tốc độ của xe ô tô là:",
        "options": [
          "Đồng hồ bấm giây.",
          "Thước dây.",
          "Súng bắn tốc độ.",
          "Đồng hồ đo quãng đường."
        ],
        "answer": 2,
        "whyRight": "Súng bắn tốc độ đo tốc độ phương tiện nhanh và chính xác.",
        "whyWrong": "Thước dây và đồng hồ bấm giây không dùng trên đường cao tốc."
      },
      {
        "tag": "Vật lí",
        "q": "Theo quy tắc '3 giây' khi đi xe trên đường cao tốc, công thức tính khoảng cách an toàn là:",
        "options": [
          "Tốc độ (m/s) + 3 (s).",
          "Tốc độ (m/s) – 3 (s).",
          "Tốc độ (m/s) × 3 (s).",
          "Tốc độ (m/s) : 3 (s)."
        ],
        "answer": 2,
        "whyRight": "Khoảng cách an toàn (m) = tốc độ (m/s) × 3 (s).",
        "whyWrong": "Đừng nhầm phép nhân với cộng/trừ/chia."
      },
      {
        "tag": "Vật lí",
        "q": "Phát biểu nào sau đây KHÔNG đúng về khoảng cách an toàn?",
        "options": [
          "Tốc độ càng cao thì khoảng cách an toàn phải giữ càng lớn.",
          "Khi trời mưa hoặc đường trơn, lái xe nên giảm khoảng cách an toàn.",
          "Khoảng cách an toàn đủ để người lái phản ứng kịp thời.",
          "Khoảng cách an toàn tối thiểu được quy định bởi Luật Giao thông đường bộ."
        ],
        "answer": 1,
        "whyRight": "Khi trời mưa đường trơn, phải TĂNG khoảng cách an toàn, không được giảm.",
        "whyWrong": "Các phát biểu còn lại đều đúng."
      },
      {
        "tag": "Vật lí",
        "q": "Dao động là:",
        "options": [
          "Chuyển động thẳng đều của vật theo một hướng xác định.",
          "Sự chuyển động qua lại quanh một vị trí cân bằng.",
          "Chuyển động tròn đều quanh một trục cố định.",
          "Sự thay đổi khoảng cách liên tục giữa hai vật bất kì."
        ],
        "answer": 1,
        "whyRight": "Dao động là chuyển động qua lại quanh vị trí cân bằng.",
        "whyWrong": "Không phải chuyển động thẳng đều hay tròn đều."
      },
      {
        "tag": "Vật lí",
        "q": "Môi trường nào sau đây KHÔNG truyền được sóng âm?",
        "options": [
          "Nước biển.",
          "Chân không.",
          "Thanh kim loại.",
          "Không khí."
        ],
        "answer": 1,
        "whyRight": "Sóng âm cần môi trường vật chất để truyền, không truyền được trong chân không.",
        "whyWrong": "Âm truyền được trong rắn, lỏng, khí."
      },
      {
        "tag": "Vật lí",
        "q": "Khi gảy một sợi dây đàn ghi-ta, bộ phận trực tiếp dao động phát ra âm thanh là:",
        "options": [
          "Thùng đàn ghi-ta.",
          "Cần đàn ghi-ta.",
          "Sợi dây đàn ghi-ta.",
          "Không khí xung quanh."
        ],
        "answer": 2,
        "whyRight": "Sợi dây đàn dao động trực tiếp phát ra âm.",
        "whyWrong": "Thùng đàn có tác dụng khuếch đại âm."
      },
      {
        "tag": "Vật lí",
        "q": "Sóng âm truyền nhanh nhất trong môi trường nào sau đây?",
        "options": [
          "Chất rắn.",
          "Chất lỏng.",
          "Chất khí.",
          "Chân không."
        ],
        "answer": 0,
        "whyRight": "Tốc độ truyền âm: Rắn > Lỏng > Khí.",
        "whyWrong": "Chân không không truyền âm."
      },
      {
        "tag": "Sinh học",
        "q": "Quá trình quang hợp ở cây xanh thải ra môi trường khí nào?",
        "options": [
          "Oxygen.",
          "Carbon dioxide.",
          "Nitrogen.",
          "Hydrogen."
        ],
        "answer": 0,
        "whyRight": "Quang hợp hấp thụ CO₂ và thải ra O₂.",
        "whyWrong": "Hô hấp mới thải ra CO₂."
      },
      {
        "tag": "Sinh học",
        "q": "Động vật hô hấp bằng hệ thống ống khí là:",
        "options": [
          "Chim bồ câu.",
          "Kiến.",
          "Cá chép.",
          "Chó."
        ],
        "answer": 1,
        "whyRight": "Kiến (côn trùng) hô hấp qua hệ thống ống khí.",
        "whyWrong": "Chim/chó dùng phổi, cá dùng mang."
      },
      {
        "tag": "Sinh học",
        "q": "Hai tế bào tạo thành khí khổng ở lá cây có hình dạng gì?",
        "options": [
          "Hình hạt đậu.",
          "Hình yên ngựa.",
          "Hình lõm hai mặt.",
          "Hình thoi."
        ],
        "answer": 0,
        "whyRight": "Tế bào khí khổng có hình hạt đậu.",
        "whyWrong": "Không nhầm với hình đĩa lõm 2 mặt (hồng cầu)."
      },
      {
        "tag": "Sinh học",
        "q": "Khí khổng phân bố nhiều nhất ở bộ phận nào của thực vật?",
        "options": [
          "Rễ cây.",
          "Thân cây.",
          "Lá cây.",
          "Quả chín."
        ],
        "answer": 2,
        "whyRight": "Khí khổng tập trung chủ yếu ở lá cây (nhiều ở mặt dưới).",
        "whyWrong": "Rễ không có khí khổng."
      },
      {
        "tag": "Sinh học",
        "q": "Vai trò nào dưới đây KHÔNG phải là vai trò của vitamin?",
        "options": [
          "Là thành phần thiết yếu cấu tạo tế bào.",
          "Tham gia vào quá trình trao đổi chất.",
          "Bảo vệ tế bào và cơ thể.",
          "Cung cấp và dự trữ năng lượng."
        ],
        "answer": 3,
        "whyRight": "Vitamin không cung cấp hay dự trữ năng lượng.",
        "whyWrong": "Carbohydrate, lipid, protein mới cung cấp năng lượng."
      },
      {
        "tag": "Sinh học",
        "q": "Trẻ em bị bệnh còi xương là do cơ thể thiếu vitamin nào?",
        "options": [
          "Vitamin A.",
          "Vitamin C.",
          "Vitamin B.",
          "Vitamin D."
        ],
        "answer": 3,
        "whyRight": "Thiếu vitamin D làm giảm hấp thụ canxi, gây còi xương.",
        "whyWrong": "Thiếu A gây quáng gà, thiếu C gây chảy máu chân răng."
      },
      {
        "tag": "Sinh học",
        "q": "Loại liên kết giữa nguyên tử oxygen và nguyên tử hydrogen trong phân tử nước là:",
        "options": [
          "Liên kết cộng hóa trị.",
          "Liên kết tĩnh điện.",
          "Liên kết trái dấu.",
          "Liên kết kim loại."
        ],
        "answer": 0,
        "whyRight": "Trong phân tử H₂O, H và O liên kết cộng hóa trị phân cực.",
        "whyWrong": "Không phải liên kết ion/tĩnh điện hay kim loại."
      },
      {
        "tag": "Sinh học",
        "q": "Ở người, trình tự đường đi của không khí từ môi trường ngoài vào phổi là:",
        "options": [
          "Khoang mũi → phế quản → khí quản → phế nang.",
          "Khoang mũi → khí quản → phế nang → phế quản.",
          "Khoang mũi → khí quản → phế quản → phế nang.",
          "Khoang mũi → phế quản → phế nang → khí quản."
        ],
        "answer": 2,
        "whyRight": "Đường đi chuẩn: Khoang mũi → khí quản → phế quản → phế nang.",
        "whyWrong": "Khí quản luôn đứng trước phế quản."
      }
    ],
    "essays": [
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "Vì sao vào ban đêm, chúng ta không nên để quá nhiều hoa hoặc cây xanh trong phòng ngủ đóng kín cửa?",
        "concepts": [
          {
            "label": "Ban đêm cây ngừng quang hợp",
            "points": 0.3,
            "synonyms": [
              "ngung quang hop",
              "khong quang hop",
              "khong co anh sang",
              "ban dem"
            ]
          },
          {
            "label": "Cây chỉ hô hấp: hấp thụ oxygen (O2)",
            "points": 0.35,
            "synonyms": [
              "ho hap",
              "hut oxygen",
              "lay oxi",
              "lay oxygen",
              "hut o2",
              "tieu thu o2",
              "tieu thu oxi"
            ]
          },
          {
            "label": "Thải khí carbon dioxide (CO2) làm thiếu khí thở/ngạt thở",
            "points": 0.35,
            "synonyms": [
              "thai co2",
              "carbon dioxide",
              "cacbonic",
              "thieu oxi",
              "ngat tho",
              "kho tho",
              "met moi"
            ]
          }
        ],
        "reference": "Ban đêm cây ngừng quang hợp, chỉ hô hấp hấp thụ O2 và thải CO2 gây thiếu khí thở trong phòng kín."
      },
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "Phân tích cấu trúc hóa học của phân tử nước và giải thích vì sao nước có tính phân cực.",
        "concepts": [
          {
            "label": "Gồm 1 nguyên tử oxygen (O) và 2 nguyên tử hydrogen (H)",
            "points": 0.35,
            "synonyms": [
              "1 o",
              "2 h",
              "mot oxygen",
              "hai hydrogen",
              "h2o",
              "1 oxi",
              "2 hidro"
            ]
          },
          {
            "label": "Liên kết cộng hóa trị",
            "points": 0.3,
            "synonyms": [
              "cong hoa tri",
              "dung chung electron"
            ]
          },
          {
            "label": "Oxygen hút electron mạnh hơn → O mang điện âm, H mang điện dương",
            "points": 0.35,
            "synonyms": [
              "hut electron",
              "lech ve phia oxygen",
              "mang dien am",
              "mang dien duong",
              "phan cuc"
            ]
          }
        ],
        "reference": "Phân tử H2O gồm 1 O liên kết cộng hóa trị với 2 H; O hút electron mạnh hơn nên mang điện âm một phần, H mang điện dương một phần."
      },
      {
        "tag": "Sinh học — Bài 29 (1,0đ)",
        "points": 1.0,
        "q": "Kể tên 4 nhóm chất dinh dưỡng chính cung cấp cho cơ thể động vật và nêu ngắn gọn vai trò của từng nhóm.",
        "concepts": [
          {
            "label": "Carbohydrate: năng lượng chính",
            "points": 0.25,
            "synonyms": [
              "carbohydrate",
              "duong bot",
              "tinh bot",
              "nang luong chinh",
              "cung cap nang luong"
            ]
          },
          {
            "label": "Lipid: dự trữ năng lượng, giữ ấm",
            "points": 0.25,
            "synonyms": [
              "lipid",
              "chat beo",
              "du tru",
              "cach nhiet",
              "giu am"
            ]
          },
          {
            "label": "Protein: cấu tạo, phát triển",
            "points": 0.25,
            "synonyms": [
              "protein",
              "chat dam",
              "xay dung",
              "cau tao te bao",
              "co bap",
              "phat trien"
            ]
          },
          {
            "label": "Vitamin & muối khoáng: điều hòa, bảo vệ",
            "points": 0.25,
            "synonyms": [
              "vitamin",
              "muoi khoang",
              "chat khoang",
              "dieu hoa",
              "bao ve co the",
              "khong sinh nang luong"
            ]
          }
        ],
        "reference": "4 nhóm: Carbohydrate (năng lượng chính), Lipid (dự trữ, giữ ấm), Protein (cấu tạo), Vitamin & muối khoáng (điều hòa, bảo vệ)."
      }
    ]
  },
  {
    "id": 2,
    "name": "Đề số 2",
    "mcq": [
      {
        "tag": "Hóa học",
        "q": "Nguyên tử X có 19 proton. Số hạt electron trong nguyên tử X là:",
        "options": [
          "17.",
          "18.",
          "19.",
          "20."
        ],
        "answer": 2,
        "whyRight": "Nguyên tử trung hòa về điện nên số electron = số proton = 19.",
        "whyWrong": "Số e luôn bằng số p trong nguyên tử."
      },
      {
        "tag": "Hóa học",
        "q": "Trong hạt nhân nguyên tử fluorine có 9 proton. Số electron ở lớp ngoài cùng của vỏ nguyên tử fluorine là:",
        "options": [
          "2.",
          "5.",
          "7.",
          "8."
        ],
        "answer": 2,
        "whyRight": "Cấu hình electron theo lớp của F (Z=9) là 2, 7 → lớp ngoài cùng có 7 electron.",
        "whyWrong": "Lớp 1 có 2 electron, lớp 2 còn lại 9 - 2 = 7."
      },
      {
        "tag": "Hóa học",
        "q": "Kí hiệu hóa học của nguyên tố chlorine là:",
        "options": [
          "CL.",
          "cl.",
          "Cl.",
          "cL."
        ],
        "answer": 2,
        "whyRight": "Quy tắc viết kí hiệu hóa học: chữ cái đầu viết hoa, chữ sau viết thường → Cl.",
        "whyWrong": "Các cách viết khác sai quy tắc hoa/thường."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tố hóa học là tập hợp những nguyên tử cùng loại có cùng:",
        "options": [
          "Số neutron trong hạt nhân.",
          "Số proton trong hạt nhân.",
          "Số electron ở lớp ngoài cùng.",
          "Khối lượng nguyên tử."
        ],
        "answer": 1,
        "whyRight": "Số proton là số đặc trưng cho mỗi nguyên tố hóa học.",
        "whyWrong": "Cùng nguyên tố có thể khác số neutron."
      },
      {
        "tag": "Hóa học",
        "q": "Bốn nguyên tố thiết yếu nhất đối với cơ thể sinh vật là:",
        "options": [
          "C, H, Na, Ca.",
          "C, H, O, Na.",
          "C, H, S, O.",
          "C, H, O, N."
        ],
        "answer": 3,
        "whyRight": "Carbon (C), Hydrogen (H), Oxygen (O) và Nitrogen (N) chiếm phần lớn khối lượng cơ thể sinh vật.",
        "whyWrong": "Thiếu N hoặc thừa Na/Ca."
      },
      {
        "tag": "Hóa học",
        "q": "Bảng tuần hoàn các nguyên tố hóa học hiện nay có bao nhiêu chu kì?",
        "options": [
          "5.",
          "7.",
          "8.",
          "9."
        ],
        "answer": 1,
        "whyRight": "Bảng tuần hoàn gồm 7 chu kì (3 chu kì nhỏ và 4 chu kì lớn).",
        "whyWrong": "Không nhầm với 8 nhóm A."
      },
      {
        "tag": "Hóa học",
        "q": "Số thứ tự của chu kì trong bảng tuần hoàn cho biết:",
        "options": [
          "Số lớp electron của nguyên tử.",
          "Số electron lớp ngoài cùng.",
          "Số proton trong hạt nhân.",
          "Khối lượng nguyên tử."
        ],
        "answer": 0,
        "whyRight": "Số thứ tự chu kì bằng số lớp electron.",
        "whyWrong": "Số electron lớp ngoài cùng tương ứng với số thứ tự nhóm A."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tố X ở chu kì 3, nhóm IIIA. Số hiệu nguyên tử của X là:",
        "options": [
          "Z = 13.",
          "Z = 10.",
          "Z = 12.",
          "Z = 11."
        ],
        "answer": 0,
        "whyRight": "Chu kì 3 (3 lớp e), nhóm IIIA (3e lớp ngoài) → 2, 8, 3 → Z = 13 (Al).",
        "whyWrong": "Z=11 là nhóm IA, Z=12 là nhóm IIA."
      },
      {
        "tag": "Hóa học",
        "q": "Trong nguyên tử, hạt KHÔNG mang điện là:",
        "options": [
          "Electron.",
          "Proton.",
          "Neutron.",
          "Cả proton và neutron."
        ],
        "answer": 2,
        "whyRight": "Neutron không mang điện.",
        "whyWrong": "Proton mang điện (+), electron mang điện (-)."
      },
      {
        "tag": "Hóa học",
        "q": "Khối lượng của các hạt dưới nguyên tử (proton, neutron) được đo bằng đơn vị:",
        "options": [
          "gam.",
          "amu.",
          "mL.",
          "kg."
        ],
        "answer": 1,
        "whyRight": "Đơn vị amu dùng để đo khối lượng nguyên tử và hạt dưới nguyên tử.",
        "whyWrong": "gam và kg quá lớn; mL đo thể tích."
      },
      {
        "tag": "Vật lí",
        "q": "Từ đồ thị quãng đường – thời gian, ta KHÔNG thể xác định được thông tin nào?",
        "options": [
          "Thời gian chuyển động.",
          "Quãng đường đi được.",
          "Tốc độ chuyển động.",
          "Hướng chuyển động."
        ],
        "answer": 3,
        "whyRight": "Đồ thị s–t không biểu diễn hướng chuyển động (Đông, Tây, Nam, Bắc).",
        "whyWrong": "Có thể đọc s, t và tính v = s/t."
      },
      {
        "tag": "Vật lí",
        "q": "Thiết bị cảnh sát giao thông dùng để đo tốc độ của xe ô tô là:",
        "options": [
          "Đồng hồ bấm giây.",
          "Thước dây.",
          "Súng bắn tốc độ.",
          "Đồng hồ đo quãng đường."
        ],
        "answer": 2,
        "whyRight": "Súng bắn tốc độ đo tốc độ phương tiện nhanh và chính xác.",
        "whyWrong": "Thước dây và đồng hồ bấm giây không dùng trên đường cao tốc."
      },
      {
        "tag": "Vật lí",
        "q": "Theo quy tắc '3 giây' khi đi xe trên đường cao tốc, công thức tính khoảng cách an toàn là:",
        "options": [
          "Tốc độ (m/s) + 3 (s).",
          "Tốc độ (m/s) – 3 (s).",
          "Tốc độ (m/s) × 3 (s).",
          "Tốc độ (m/s) : 3 (s)."
        ],
        "answer": 2,
        "whyRight": "Khoảng cách an toàn (m) = tốc độ (m/s) × 3 (s).",
        "whyWrong": "Đừng nhầm phép nhân với cộng/trừ/chia."
      },
      {
        "tag": "Vật lí",
        "q": "Phát biểu nào sau đây KHÔNG đúng về khoảng cách an toàn?",
        "options": [
          "Tốc độ càng cao thì khoảng cách an toàn phải giữ càng lớn.",
          "Khi trời mưa hoặc đường trơn, lái xe nên giảm khoảng cách an toàn.",
          "Khoảng cách an toàn đủ để người lái phản ứng kịp thời.",
          "Khoảng cách an toàn tối thiểu được quy định bởi Luật Giao thông đường bộ."
        ],
        "answer": 1,
        "whyRight": "Khi trời mưa đường trơn, phải TĂNG khoảng cách an toàn, không được giảm.",
        "whyWrong": "Các phát biểu còn lại đều đúng."
      },
      {
        "tag": "Vật lí",
        "q": "Dao động là:",
        "options": [
          "Chuyển động thẳng đều của vật theo một hướng xác định.",
          "Sự chuyển động qua lại quanh một vị trí cân bằng.",
          "Chuyển động tròn đều quanh một trục cố định.",
          "Sự thay đổi khoảng cách liên tục giữa hai vật bất kì."
        ],
        "answer": 1,
        "whyRight": "Dao động là chuyển động qua lại quanh vị trí cân bằng.",
        "whyWrong": "Không phải chuyển động thẳng đều hay tròn đều."
      },
      {
        "tag": "Vật lí",
        "q": "Môi trường nào sau đây KHÔNG truyền được sóng âm?",
        "options": [
          "Nước biển.",
          "Chân không.",
          "Thanh kim loại.",
          "Không khí."
        ],
        "answer": 1,
        "whyRight": "Sóng âm cần môi trường vật chất để truyền, không truyền được trong chân không.",
        "whyWrong": "Âm truyền được trong rắn, lỏng, khí."
      },
      {
        "tag": "Vật lí",
        "q": "Khi gảy một sợi dây đàn ghi-ta, bộ phận trực tiếp dao động phát ra âm thanh là:",
        "options": [
          "Thùng đàn ghi-ta.",
          "Cần đàn ghi-ta.",
          "Sợi dây đàn ghi-ta.",
          "Không khí xung quanh."
        ],
        "answer": 2,
        "whyRight": "Sợi dây đàn dao động trực tiếp phát ra âm.",
        "whyWrong": "Thùng đàn có tác dụng khuếch đại âm."
      },
      {
        "tag": "Vật lí",
        "q": "Sóng âm truyền nhanh nhất trong môi trường nào sau đây?",
        "options": [
          "Chất rắn.",
          "Chất lỏng.",
          "Chất khí.",
          "Chân không."
        ],
        "answer": 0,
        "whyRight": "Tốc độ truyền âm: Rắn > Lỏng > Khí.",
        "whyWrong": "Chân không không truyền âm."
      },
      {
        "tag": "Vật lí",
        "q": "Đồ thị quãng đường – thời gian của vật chuyển động thẳng với tốc độ không đổi có dạng là:",
        "options": [
          "Đường thẳng song song với trục thời gian.",
          "Đường thẳng nằm nghiêng so với trục thời gian.",
          "Đường cong.",
          "Đường gấp khúc."
        ],
        "answer": 1,
        "whyRight": "Đồ thị s–t của chuyển động thẳng đều là đường thẳng nghiêng.",
        "whyWrong": "Song song trục thời gian là đứng yên."
      },
      {
        "tag": "Vật lí",
        "q": "Một ca nô xuất phát lúc 6 h 00, chạy đều và đến 8 h 00 đi được quãng đường 60 km. Tốc độ của ca nô là:",
        "options": [
          "20 km/h.",
          "30 km/h.",
          "40 km/h.",
          "60 km/h."
        ],
        "answer": 1,
        "whyRight": "t = 8 - 6 = 2 h; s = 60 km → v = 60/2 = 30 km/h.",
        "whyWrong": "Áp dụng công thức v = s/t."
      },
      {
        "tag": "Sinh học",
        "q": "Hai tế bào tạo thành khí khổng ở lá cây có hình dạng gì?",
        "options": [
          "Hình hạt đậu.",
          "Hình yên ngựa.",
          "Hình lõm hai mặt.",
          "Hình thoi."
        ],
        "answer": 0,
        "whyRight": "Tế bào khí khổng có hình hạt đậu.",
        "whyWrong": "Không nhầm với hình đĩa lõm 2 mặt (hồng cầu)."
      },
      {
        "tag": "Sinh học",
        "q": "Khí khổng phân bố nhiều nhất ở bộ phận nào của thực vật?",
        "options": [
          "Rễ cây.",
          "Thân cây.",
          "Lá cây.",
          "Quả chín."
        ],
        "answer": 2,
        "whyRight": "Khí khổng tập trung chủ yếu ở lá cây (nhiều ở mặt dưới).",
        "whyWrong": "Rễ không có khí khổng."
      },
      {
        "tag": "Sinh học",
        "q": "Vai trò nào dưới đây KHÔNG phải là vai trò của vitamin?",
        "options": [
          "Là thành phần thiết yếu cấu tạo tế bào.",
          "Tham gia vào quá trình trao đổi chất.",
          "Bảo vệ tế bào và cơ thể.",
          "Cung cấp và dự trữ năng lượng."
        ],
        "answer": 3,
        "whyRight": "Vitamin không cung cấp hay dự trữ năng lượng.",
        "whyWrong": "Carbohydrate, lipid, protein mới cung cấp năng lượng."
      },
      {
        "tag": "Sinh học",
        "q": "Trẻ em bị bệnh còi xương là do cơ thể thiếu vitamin nào?",
        "options": [
          "Vitamin A.",
          "Vitamin C.",
          "Vitamin B.",
          "Vitamin D."
        ],
        "answer": 3,
        "whyRight": "Thiếu vitamin D làm giảm hấp thụ canxi, gây còi xương.",
        "whyWrong": "Thiếu A gây quáng gà, thiếu C gây chảy máu chân răng."
      },
      {
        "tag": "Sinh học",
        "q": "Loại liên kết giữa nguyên tử oxygen và nguyên tử hydrogen trong phân tử nước là:",
        "options": [
          "Liên kết cộng hóa trị.",
          "Liên kết tĩnh điện.",
          "Liên kết trái dấu.",
          "Liên kết kim loại."
        ],
        "answer": 0,
        "whyRight": "Trong phân tử H₂O, H và O liên kết cộng hóa trị phân cực.",
        "whyWrong": "Không phải liên kết ion/tĩnh điện hay kim loại."
      },
      {
        "tag": "Sinh học",
        "q": "Ở người, trình tự đường đi của không khí từ môi trường ngoài vào phổi là:",
        "options": [
          "Khoang mũi → phế quản → khí quản → phế nang.",
          "Khoang mũi → khí quản → phế nang → phế quản.",
          "Khoang mũi → khí quản → phế quản → phế nang.",
          "Khoang mũi → phế quản → phế nang → khí quản."
        ],
        "answer": 2,
        "whyRight": "Đường đi chuẩn: Khoang mũi → khí quản → phế quản → phế nang.",
        "whyWrong": "Khí quản luôn đứng trước phế quản."
      },
      {
        "tag": "Sinh học",
        "q": "Quá trình hô hấp ở cây xanh lấy từ môi trường khí nào?",
        "options": [
          "Oxygen.",
          "Carbon dioxide.",
          "Nitrogen.",
          "Hơi nước."
        ],
        "answer": 0,
        "whyRight": "Hô hấp lấy vào khí oxygen (O₂).",
        "whyWrong": "Quang hợp mới lấy CO₂."
      },
      {
        "tag": "Sinh học",
        "q": "Khí khổng có vai trò chính gì đối với lá cây?",
        "options": [
          "Giúp cây quang hợp tạo tinh bột.",
          "Giúp trao đổi các loại khí và thoát hơi nước.",
          "Giúp lá có màu xanh.",
          "Giúp lá hấp thụ ánh sáng mặt trời."
        ],
        "answer": 1,
        "whyRight": "Khí khổng mở đóng giúp trao đổi khí và thoát hơi nước.",
        "whyWrong": "Lục lạp giúp quang hợp tạo màu xanh."
      }
    ],
    "essays": [
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "Phân tích cấu trúc hóa học của phân tử nước và giải thích vì sao nước có tính phân cực.",
        "concepts": [
          {
            "label": "Gồm 1 nguyên tử oxygen (O) và 2 nguyên tử hydrogen (H)",
            "points": 0.35,
            "synonyms": [
              "1 o",
              "2 h",
              "mot oxygen",
              "hai hydrogen",
              "h2o",
              "1 oxi",
              "2 hidro"
            ]
          },
          {
            "label": "Liên kết cộng hóa trị",
            "points": 0.3,
            "synonyms": [
              "cong hoa tri",
              "dung chung electron"
            ]
          },
          {
            "label": "Oxygen hút electron mạnh hơn → O mang điện âm, H mang điện dương",
            "points": 0.35,
            "synonyms": [
              "hut electron",
              "lech ve phia oxygen",
              "mang dien am",
              "mang dien duong",
              "phan cuc"
            ]
          }
        ],
        "reference": "Phân tử H2O gồm 1 O liên kết cộng hóa trị với 2 H; O hút electron mạnh hơn nên mang điện âm một phần, H mang điện dương một phần."
      },
      {
        "tag": "Sinh học — Bài 29 (1,0đ)",
        "points": 1.0,
        "q": "Kể tên 4 nhóm chất dinh dưỡng chính cung cấp cho cơ thể động vật và nêu ngắn gọn vai trò của từng nhóm.",
        "concepts": [
          {
            "label": "Carbohydrate: năng lượng chính",
            "points": 0.25,
            "synonyms": [
              "carbohydrate",
              "duong bot",
              "tinh bot",
              "nang luong chinh",
              "cung cap nang luong"
            ]
          },
          {
            "label": "Lipid: dự trữ năng lượng, giữ ấm",
            "points": 0.25,
            "synonyms": [
              "lipid",
              "chat beo",
              "du tru",
              "cach nhiet",
              "giu am"
            ]
          },
          {
            "label": "Protein: cấu tạo, phát triển",
            "points": 0.25,
            "synonyms": [
              "protein",
              "chat dam",
              "xay dung",
              "cau tao te bao",
              "co bap",
              "phat trien"
            ]
          },
          {
            "label": "Vitamin & muối khoáng: điều hòa, bảo vệ",
            "points": 0.25,
            "synonyms": [
              "vitamin",
              "muoi khoang",
              "chat khoang",
              "dieu hoa",
              "bao ve co the",
              "khong sinh nang luong"
            ]
          }
        ],
        "reference": "4 nhóm: Carbohydrate (năng lượng chính), Lipid (dự trữ, giữ ấm), Protein (cấu tạo), Vitamin & muối khoáng (điều hòa, bảo vệ)."
      },
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "Giải thích vì sao khi bị sốt cao hoặc tiêu chảy kéo dài, người bệnh cần được bù nước và chất điện giải kịp thời?",
        "concepts": [
          {
            "label": "Mất nhiều nước và muối khoáng/điện giải",
            "points": 0.35,
            "synonyms": [
              "mat nuoc",
              "muoi khoang",
              "dien giai",
              "mo hoi"
            ]
          },
          {
            "label": "Nước là môi trường trao đổi chất và điều hòa thân nhiệt",
            "points": 0.35,
            "synonyms": [
              "trao doi chat",
              "dieu hoa than nhiet",
              "than nhiet",
              "van chuyen"
            ]
          },
          {
            "label": "Tránh kiệt sức, rối loạn cơ thể",
            "points": 0.3,
            "synonyms": [
              "kiet suc",
              "roi loan",
              "nguy hiem",
              "tinh tao",
              "phuc hoi",
              "oresol"
            ]
          }
        ],
        "reference": "Sốt cao/tiêu chảy làm mất nước và điện giải; bù kịp thời giúp ổn định thân nhiệt, trao đổi chất và tránh kiệt sức."
      }
    ]
  },
  {
    "id": 3,
    "name": "Đề số 3",
    "mcq": [
      {
        "tag": "Hóa học",
        "q": "Kí hiệu hóa học của nguyên tố chlorine là:",
        "options": [
          "CL.",
          "cl.",
          "Cl.",
          "cL."
        ],
        "answer": 2,
        "whyRight": "Quy tắc viết kí hiệu hóa học: chữ cái đầu viết hoa, chữ sau viết thường → Cl.",
        "whyWrong": "Các cách viết khác sai quy tắc hoa/thường."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tố hóa học là tập hợp những nguyên tử cùng loại có cùng:",
        "options": [
          "Số neutron trong hạt nhân.",
          "Số proton trong hạt nhân.",
          "Số electron ở lớp ngoài cùng.",
          "Khối lượng nguyên tử."
        ],
        "answer": 1,
        "whyRight": "Số proton là số đặc trưng cho mỗi nguyên tố hóa học.",
        "whyWrong": "Cùng nguyên tố có thể khác số neutron."
      },
      {
        "tag": "Hóa học",
        "q": "Bốn nguyên tố thiết yếu nhất đối với cơ thể sinh vật là:",
        "options": [
          "C, H, Na, Ca.",
          "C, H, O, Na.",
          "C, H, S, O.",
          "C, H, O, N."
        ],
        "answer": 3,
        "whyRight": "Carbon (C), Hydrogen (H), Oxygen (O) và Nitrogen (N) chiếm phần lớn khối lượng cơ thể sinh vật.",
        "whyWrong": "Thiếu N hoặc thừa Na/Ca."
      },
      {
        "tag": "Hóa học",
        "q": "Bảng tuần hoàn các nguyên tố hóa học hiện nay có bao nhiêu chu kì?",
        "options": [
          "5.",
          "7.",
          "8.",
          "9."
        ],
        "answer": 1,
        "whyRight": "Bảng tuần hoàn gồm 7 chu kì (3 chu kì nhỏ và 4 chu kì lớn).",
        "whyWrong": "Không nhầm với 8 nhóm A."
      },
      {
        "tag": "Hóa học",
        "q": "Số thứ tự của chu kì trong bảng tuần hoàn cho biết:",
        "options": [
          "Số lớp electron của nguyên tử.",
          "Số electron lớp ngoài cùng.",
          "Số proton trong hạt nhân.",
          "Khối lượng nguyên tử."
        ],
        "answer": 0,
        "whyRight": "Số thứ tự chu kì bằng số lớp electron.",
        "whyWrong": "Số electron lớp ngoài cùng tương ứng với số thứ tự nhóm A."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tố X ở chu kì 3, nhóm IIIA. Số hiệu nguyên tử của X là:",
        "options": [
          "Z = 13.",
          "Z = 10.",
          "Z = 12.",
          "Z = 11."
        ],
        "answer": 0,
        "whyRight": "Chu kì 3 (3 lớp e), nhóm IIIA (3e lớp ngoài) → 2, 8, 3 → Z = 13 (Al).",
        "whyWrong": "Z=11 là nhóm IA, Z=12 là nhóm IIA."
      },
      {
        "tag": "Hóa học",
        "q": "Trong nguyên tử, hạt KHÔNG mang điện là:",
        "options": [
          "Electron.",
          "Proton.",
          "Neutron.",
          "Cả proton và neutron."
        ],
        "answer": 2,
        "whyRight": "Neutron không mang điện.",
        "whyWrong": "Proton mang điện (+), electron mang điện (-)."
      },
      {
        "tag": "Hóa học",
        "q": "Khối lượng của các hạt dưới nguyên tử (proton, neutron) được đo bằng đơn vị:",
        "options": [
          "gam.",
          "amu.",
          "mL.",
          "kg."
        ],
        "answer": 1,
        "whyRight": "Đơn vị amu dùng để đo khối lượng nguyên tử và hạt dưới nguyên tử.",
        "whyWrong": "gam và kg quá lớn; mL đo thể tích."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tử X có 11 proton và 12 neutron. Tổng số hạt trong nguyên tử X là:",
        "options": [
          "23.",
          "34.",
          "35.",
          "46."
        ],
        "answer": 1,
        "whyRight": "p = e = 11, n = 12 → tổng số hạt = 11 + 11 + 12 = 34.",
        "whyWrong": "Quên cộng số electron."
      },
      {
        "tag": "Hóa học",
        "q": "Trong hạt nhân nguyên tử nitrogen có 7 proton. Số electron ở các lớp của vỏ nguyên tử nitrogen từ trong ra ngoài lần lượt là:",
        "options": [
          "1, 6.",
          "2, 5.",
          "2, 2, 3.",
          "2, 4, 1."
        ],
        "answer": 1,
        "whyRight": "Lớp 1 tối đa 2 electron, lớp 2 chứa 7 - 2 = 5 electron.",
        "whyWrong": "Phải lấp đầy lớp 1 (2e) trước."
      },
      {
        "tag": "Vật lí",
        "q": "Theo quy tắc '3 giây' khi đi xe trên đường cao tốc, công thức tính khoảng cách an toàn là:",
        "options": [
          "Tốc độ (m/s) + 3 (s).",
          "Tốc độ (m/s) – 3 (s).",
          "Tốc độ (m/s) × 3 (s).",
          "Tốc độ (m/s) : 3 (s)."
        ],
        "answer": 2,
        "whyRight": "Khoảng cách an toàn (m) = tốc độ (m/s) × 3 (s).",
        "whyWrong": "Đừng nhầm phép nhân với cộng/trừ/chia."
      },
      {
        "tag": "Vật lí",
        "q": "Phát biểu nào sau đây KHÔNG đúng về khoảng cách an toàn?",
        "options": [
          "Tốc độ càng cao thì khoảng cách an toàn phải giữ càng lớn.",
          "Khi trời mưa hoặc đường trơn, lái xe nên giảm khoảng cách an toàn.",
          "Khoảng cách an toàn đủ để người lái phản ứng kịp thời.",
          "Khoảng cách an toàn tối thiểu được quy định bởi Luật Giao thông đường bộ."
        ],
        "answer": 1,
        "whyRight": "Khi trời mưa đường trơn, phải TĂNG khoảng cách an toàn, không được giảm.",
        "whyWrong": "Các phát biểu còn lại đều đúng."
      },
      {
        "tag": "Vật lí",
        "q": "Dao động là:",
        "options": [
          "Chuyển động thẳng đều của vật theo một hướng xác định.",
          "Sự chuyển động qua lại quanh một vị trí cân bằng.",
          "Chuyển động tròn đều quanh một trục cố định.",
          "Sự thay đổi khoảng cách liên tục giữa hai vật bất kì."
        ],
        "answer": 1,
        "whyRight": "Dao động là chuyển động qua lại quanh vị trí cân bằng.",
        "whyWrong": "Không phải chuyển động thẳng đều hay tròn đều."
      },
      {
        "tag": "Vật lí",
        "q": "Môi trường nào sau đây KHÔNG truyền được sóng âm?",
        "options": [
          "Nước biển.",
          "Chân không.",
          "Thanh kim loại.",
          "Không khí."
        ],
        "answer": 1,
        "whyRight": "Sóng âm cần môi trường vật chất để truyền, không truyền được trong chân không.",
        "whyWrong": "Âm truyền được trong rắn, lỏng, khí."
      },
      {
        "tag": "Vật lí",
        "q": "Khi gảy một sợi dây đàn ghi-ta, bộ phận trực tiếp dao động phát ra âm thanh là:",
        "options": [
          "Thùng đàn ghi-ta.",
          "Cần đàn ghi-ta.",
          "Sợi dây đàn ghi-ta.",
          "Không khí xung quanh."
        ],
        "answer": 2,
        "whyRight": "Sợi dây đàn dao động trực tiếp phát ra âm.",
        "whyWrong": "Thùng đàn có tác dụng khuếch đại âm."
      },
      {
        "tag": "Vật lí",
        "q": "Sóng âm truyền nhanh nhất trong môi trường nào sau đây?",
        "options": [
          "Chất rắn.",
          "Chất lỏng.",
          "Chất khí.",
          "Chân không."
        ],
        "answer": 0,
        "whyRight": "Tốc độ truyền âm: Rắn > Lỏng > Khí.",
        "whyWrong": "Chân không không truyền âm."
      },
      {
        "tag": "Vật lí",
        "q": "Đồ thị quãng đường – thời gian của vật chuyển động thẳng với tốc độ không đổi có dạng là:",
        "options": [
          "Đường thẳng song song với trục thời gian.",
          "Đường thẳng nằm nghiêng so với trục thời gian.",
          "Đường cong.",
          "Đường gấp khúc."
        ],
        "answer": 1,
        "whyRight": "Đồ thị s–t của chuyển động thẳng đều là đường thẳng nghiêng.",
        "whyWrong": "Song song trục thời gian là đứng yên."
      },
      {
        "tag": "Vật lí",
        "q": "Một ca nô xuất phát lúc 6 h 00, chạy đều và đến 8 h 00 đi được quãng đường 60 km. Tốc độ của ca nô là:",
        "options": [
          "20 km/h.",
          "30 km/h.",
          "40 km/h.",
          "60 km/h."
        ],
        "answer": 1,
        "whyRight": "t = 8 - 6 = 2 h; s = 60 km → v = 60/2 = 30 km/h.",
        "whyWrong": "Áp dụng công thức v = s/t."
      },
      {
        "tag": "Vật lí",
        "q": "Trên đồ thị s–t của hai xe xuất phát cùng lúc, đường biểu diễn của xe A dốc hơn xe B. Điều này cho thấy:",
        "options": [
          "Xe A chạy chậm hơn xe B.",
          "Xe A chạy nhanh hơn xe B.",
          "Hai xe chạy cùng tốc độ.",
          "Xe A dừng lại nhiều lần hơn xe B."
        ],
        "answer": 1,
        "whyRight": "Độ dốc lớn hơn nghĩa là trong cùng thời gian xe A đi được xa hơn → nhanh hơn.",
        "whyWrong": "Càng dốc thì tốc độ càng lớn."
      },
      {
        "tag": "Vật lí",
        "q": "Biển báo khoảng cách an toàn trên đường ghi '8m' có ý nghĩa là:",
        "options": [
          "Giữ khoảng cách tối đa giữa các xe là 8 m.",
          "Giữ khoảng cách an toàn tối thiểu giữa các xe là 8 m.",
          "Tốc độ tối thiểu là 8 m/s.",
          "Chiều dài tối đa của xe là 8 m."
        ],
        "answer": 1,
        "whyRight": "Biển báo quy định khoảng cách tối thiểu là 8 m.",
        "whyWrong": "Không phải tối đa hay tốc độ."
      },
      {
        "tag": "Sinh học",
        "q": "Vai trò nào dưới đây KHÔNG phải là vai trò của vitamin?",
        "options": [
          "Là thành phần thiết yếu cấu tạo tế bào.",
          "Tham gia vào quá trình trao đổi chất.",
          "Bảo vệ tế bào và cơ thể.",
          "Cung cấp và dự trữ năng lượng."
        ],
        "answer": 3,
        "whyRight": "Vitamin không cung cấp hay dự trữ năng lượng.",
        "whyWrong": "Carbohydrate, lipid, protein mới cung cấp năng lượng."
      },
      {
        "tag": "Sinh học",
        "q": "Trẻ em bị bệnh còi xương là do cơ thể thiếu vitamin nào?",
        "options": [
          "Vitamin A.",
          "Vitamin C.",
          "Vitamin B.",
          "Vitamin D."
        ],
        "answer": 3,
        "whyRight": "Thiếu vitamin D làm giảm hấp thụ canxi, gây còi xương.",
        "whyWrong": "Thiếu A gây quáng gà, thiếu C gây chảy máu chân răng."
      },
      {
        "tag": "Sinh học",
        "q": "Loại liên kết giữa nguyên tử oxygen và nguyên tử hydrogen trong phân tử nước là:",
        "options": [
          "Liên kết cộng hóa trị.",
          "Liên kết tĩnh điện.",
          "Liên kết trái dấu.",
          "Liên kết kim loại."
        ],
        "answer": 0,
        "whyRight": "Trong phân tử H₂O, H và O liên kết cộng hóa trị phân cực.",
        "whyWrong": "Không phải liên kết ion/tĩnh điện hay kim loại."
      },
      {
        "tag": "Sinh học",
        "q": "Ở người, trình tự đường đi của không khí từ môi trường ngoài vào phổi là:",
        "options": [
          "Khoang mũi → phế quản → khí quản → phế nang.",
          "Khoang mũi → khí quản → phế nang → phế quản.",
          "Khoang mũi → khí quản → phế quản → phế nang.",
          "Khoang mũi → phế quản → phế nang → khí quản."
        ],
        "answer": 2,
        "whyRight": "Đường đi chuẩn: Khoang mũi → khí quản → phế quản → phế nang.",
        "whyWrong": "Khí quản luôn đứng trước phế quản."
      },
      {
        "tag": "Sinh học",
        "q": "Quá trình hô hấp ở cây xanh lấy từ môi trường khí nào?",
        "options": [
          "Oxygen.",
          "Carbon dioxide.",
          "Nitrogen.",
          "Hơi nước."
        ],
        "answer": 0,
        "whyRight": "Hô hấp lấy vào khí oxygen (O₂).",
        "whyWrong": "Quang hợp mới lấy CO₂."
      },
      {
        "tag": "Sinh học",
        "q": "Khí khổng có vai trò chính gì đối với lá cây?",
        "options": [
          "Giúp cây quang hợp tạo tinh bột.",
          "Giúp trao đổi các loại khí và thoát hơi nước.",
          "Giúp lá có màu xanh.",
          "Giúp lá hấp thụ ánh sáng mặt trời."
        ],
        "answer": 1,
        "whyRight": "Khí khổng mở đóng giúp trao đổi khí và thoát hơi nước.",
        "whyWrong": "Lục lạp giúp quang hợp tạo màu xanh."
      },
      {
        "tag": "Sinh học",
        "q": "Tập thể dục và hít thở sâu thường xuyên có tác dụng gì đối với cơ thể người?",
        "options": [
          "Giúp cơ thể lấy được nhiều khí oxygen hơn, các hoạt động sống diễn ra thuận lợi.",
          "Giúp cơ thể tránh bị ngộ độc khí oxygen.",
          "Làm phổi ngừng trao đổi khí tạm thời.",
          "Làm giảm lượng khí carbon dioxide cần cho tế bào."
        ],
        "answer": 0,
        "whyRight": "Hít thở sâu tăng hiệu quả trao đổi khí O₂ cho tế bào.",
        "whyWrong": "Các đáp án khác vô lí."
      },
      {
        "tag": "Sinh học",
        "q": "Nhóm chất nào sau đây KHÔNG cung cấp năng lượng nhưng rất cần thiết cho cơ thể động vật?",
        "options": [
          "Vitamin và muối khoáng.",
          "Carbohydrate và vitamin.",
          "Protein và muối khoáng.",
          "Lipid và protein."
        ],
        "answer": 0,
        "whyRight": "Vitamin và muối khoáng không sinh năng lượng.",
        "whyWrong": "Carbohydrate, protein, lipid có sinh năng lượng."
      }
    ],
    "essays": [
      {
        "tag": "Sinh học — Bài 29 (1,0đ)",
        "points": 1.0,
        "q": "Kể tên 4 nhóm chất dinh dưỡng chính cung cấp cho cơ thể động vật và nêu ngắn gọn vai trò của từng nhóm.",
        "concepts": [
          {
            "label": "Carbohydrate: năng lượng chính",
            "points": 0.25,
            "synonyms": [
              "carbohydrate",
              "duong bot",
              "tinh bot",
              "nang luong chinh",
              "cung cap nang luong"
            ]
          },
          {
            "label": "Lipid: dự trữ năng lượng, giữ ấm",
            "points": 0.25,
            "synonyms": [
              "lipid",
              "chat beo",
              "du tru",
              "cach nhiet",
              "giu am"
            ]
          },
          {
            "label": "Protein: cấu tạo, phát triển",
            "points": 0.25,
            "synonyms": [
              "protein",
              "chat dam",
              "xay dung",
              "cau tao te bao",
              "co bap",
              "phat trien"
            ]
          },
          {
            "label": "Vitamin & muối khoáng: điều hòa, bảo vệ",
            "points": 0.25,
            "synonyms": [
              "vitamin",
              "muoi khoang",
              "chat khoang",
              "dieu hoa",
              "bao ve co the",
              "khong sinh nang luong"
            ]
          }
        ],
        "reference": "4 nhóm: Carbohydrate (năng lượng chính), Lipid (dự trữ, giữ ấm), Protein (cấu tạo), Vitamin & muối khoáng (điều hòa, bảo vệ)."
      },
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "Giải thích vì sao khi bị sốt cao hoặc tiêu chảy kéo dài, người bệnh cần được bù nước và chất điện giải kịp thời?",
        "concepts": [
          {
            "label": "Mất nhiều nước và muối khoáng/điện giải",
            "points": 0.35,
            "synonyms": [
              "mat nuoc",
              "muoi khoang",
              "dien giai",
              "mo hoi"
            ]
          },
          {
            "label": "Nước là môi trường trao đổi chất và điều hòa thân nhiệt",
            "points": 0.35,
            "synonyms": [
              "trao doi chat",
              "dieu hoa than nhiet",
              "than nhiet",
              "van chuyen"
            ]
          },
          {
            "label": "Tránh kiệt sức, rối loạn cơ thể",
            "points": 0.3,
            "synonyms": [
              "kiet suc",
              "roi loan",
              "nguy hiem",
              "tinh tao",
              "phuc hoi",
              "oresol"
            ]
          }
        ],
        "reference": "Sốt cao/tiêu chảy làm mất nước và điện giải; bù kịp thời giúp ổn định thân nhiệt, trao đổi chất và tránh kiệt sức."
      },
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "So sánh cơ chế đóng, mở của khí khổng ở lá cây khi tế bào khí khổng no nước và khi thiếu nước.",
        "concepts": [
          {
            "label": "Khi no nước: khí khổng mở",
            "points": 0.5,
            "synonyms": [
              "no nuoc",
              "khong mo",
              "khi khong mo",
              "thanh mong",
              "mo rong"
            ]
          },
          {
            "label": "Khi thiếu nước: khí khổng đóng hạn chế mất nước",
            "points": 0.5,
            "synonyms": [
              "thieu nuoc",
              "xep xuong",
              "khong dong",
              "khi khong dong",
              "han che mat nuoc",
              "dong lai"
            ]
          }
        ],
        "reference": "No nước → khí khổng mở; thiếu nước → khí khổng đóng để hạn chế thoát hơi nước."
      }
    ]
  },
  {
    "id": 4,
    "name": "Đề số 4",
    "mcq": [
      {
        "tag": "Hóa học",
        "q": "Bốn nguyên tố thiết yếu nhất đối với cơ thể sinh vật là:",
        "options": [
          "C, H, Na, Ca.",
          "C, H, O, Na.",
          "C, H, S, O.",
          "C, H, O, N."
        ],
        "answer": 3,
        "whyRight": "Carbon (C), Hydrogen (H), Oxygen (O) và Nitrogen (N) chiếm phần lớn khối lượng cơ thể sinh vật.",
        "whyWrong": "Thiếu N hoặc thừa Na/Ca."
      },
      {
        "tag": "Hóa học",
        "q": "Bảng tuần hoàn các nguyên tố hóa học hiện nay có bao nhiêu chu kì?",
        "options": [
          "5.",
          "7.",
          "8.",
          "9."
        ],
        "answer": 1,
        "whyRight": "Bảng tuần hoàn gồm 7 chu kì (3 chu kì nhỏ và 4 chu kì lớn).",
        "whyWrong": "Không nhầm với 8 nhóm A."
      },
      {
        "tag": "Hóa học",
        "q": "Số thứ tự của chu kì trong bảng tuần hoàn cho biết:",
        "options": [
          "Số lớp electron của nguyên tử.",
          "Số electron lớp ngoài cùng.",
          "Số proton trong hạt nhân.",
          "Khối lượng nguyên tử."
        ],
        "answer": 0,
        "whyRight": "Số thứ tự chu kì bằng số lớp electron.",
        "whyWrong": "Số electron lớp ngoài cùng tương ứng với số thứ tự nhóm A."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tố X ở chu kì 3, nhóm IIIA. Số hiệu nguyên tử của X là:",
        "options": [
          "Z = 13.",
          "Z = 10.",
          "Z = 12.",
          "Z = 11."
        ],
        "answer": 0,
        "whyRight": "Chu kì 3 (3 lớp e), nhóm IIIA (3e lớp ngoài) → 2, 8, 3 → Z = 13 (Al).",
        "whyWrong": "Z=11 là nhóm IA, Z=12 là nhóm IIA."
      },
      {
        "tag": "Hóa học",
        "q": "Trong nguyên tử, hạt KHÔNG mang điện là:",
        "options": [
          "Electron.",
          "Proton.",
          "Neutron.",
          "Cả proton và neutron."
        ],
        "answer": 2,
        "whyRight": "Neutron không mang điện.",
        "whyWrong": "Proton mang điện (+), electron mang điện (-)."
      },
      {
        "tag": "Hóa học",
        "q": "Khối lượng của các hạt dưới nguyên tử (proton, neutron) được đo bằng đơn vị:",
        "options": [
          "gam.",
          "amu.",
          "mL.",
          "kg."
        ],
        "answer": 1,
        "whyRight": "Đơn vị amu dùng để đo khối lượng nguyên tử và hạt dưới nguyên tử.",
        "whyWrong": "gam và kg quá lớn; mL đo thể tích."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tử X có 11 proton và 12 neutron. Tổng số hạt trong nguyên tử X là:",
        "options": [
          "23.",
          "34.",
          "35.",
          "46."
        ],
        "answer": 1,
        "whyRight": "p = e = 11, n = 12 → tổng số hạt = 11 + 11 + 12 = 34.",
        "whyWrong": "Quên cộng số electron."
      },
      {
        "tag": "Hóa học",
        "q": "Trong hạt nhân nguyên tử nitrogen có 7 proton. Số electron ở các lớp của vỏ nguyên tử nitrogen từ trong ra ngoài lần lượt là:",
        "options": [
          "1, 6.",
          "2, 5.",
          "2, 2, 3.",
          "2, 4, 1."
        ],
        "answer": 1,
        "whyRight": "Lớp 1 tối đa 2 electron, lớp 2 chứa 7 - 2 = 5 electron.",
        "whyWrong": "Phải lấp đầy lớp 1 (2e) trước."
      },
      {
        "tag": "Hóa học",
        "q": "Kí hiệu hóa học của kim loại calcium là:",
        "options": [
          "Ca.",
          "Ba.",
          "Al.",
          "C."
        ],
        "answer": 0,
        "whyRight": "Calcium có kí hiệu Ca.",
        "whyWrong": "Ba là Barium, Al là Aluminium, C là Carbon."
      },
      {
        "tag": "Hóa học",
        "q": "Cách biểu diễn '4H' có nghĩa là:",
        "options": [
          "4 nguyên tố hydrogen.",
          "4 phân tử hydrogen.",
          "4 nguyên tử hydrogen.",
          "4 nguyên tử helium."
        ],
        "answer": 2,
        "whyRight": "Hệ số 4 đứng trước kí hiệu H chỉ 4 nguyên tử hydrogen.",
        "whyWrong": "Helium là He."
      },
      {
        "tag": "Vật lí",
        "q": "Dao động là:",
        "options": [
          "Chuyển động thẳng đều của vật theo một hướng xác định.",
          "Sự chuyển động qua lại quanh một vị trí cân bằng.",
          "Chuyển động tròn đều quanh một trục cố định.",
          "Sự thay đổi khoảng cách liên tục giữa hai vật bất kì."
        ],
        "answer": 1,
        "whyRight": "Dao động là chuyển động qua lại quanh vị trí cân bằng.",
        "whyWrong": "Không phải chuyển động thẳng đều hay tròn đều."
      },
      {
        "tag": "Vật lí",
        "q": "Môi trường nào sau đây KHÔNG truyền được sóng âm?",
        "options": [
          "Nước biển.",
          "Chân không.",
          "Thanh kim loại.",
          "Không khí."
        ],
        "answer": 1,
        "whyRight": "Sóng âm cần môi trường vật chất để truyền, không truyền được trong chân không.",
        "whyWrong": "Âm truyền được trong rắn, lỏng, khí."
      },
      {
        "tag": "Vật lí",
        "q": "Khi gảy một sợi dây đàn ghi-ta, bộ phận trực tiếp dao động phát ra âm thanh là:",
        "options": [
          "Thùng đàn ghi-ta.",
          "Cần đàn ghi-ta.",
          "Sợi dây đàn ghi-ta.",
          "Không khí xung quanh."
        ],
        "answer": 2,
        "whyRight": "Sợi dây đàn dao động trực tiếp phát ra âm.",
        "whyWrong": "Thùng đàn có tác dụng khuếch đại âm."
      },
      {
        "tag": "Vật lí",
        "q": "Sóng âm truyền nhanh nhất trong môi trường nào sau đây?",
        "options": [
          "Chất rắn.",
          "Chất lỏng.",
          "Chất khí.",
          "Chân không."
        ],
        "answer": 0,
        "whyRight": "Tốc độ truyền âm: Rắn > Lỏng > Khí.",
        "whyWrong": "Chân không không truyền âm."
      },
      {
        "tag": "Vật lí",
        "q": "Đồ thị quãng đường – thời gian của vật chuyển động thẳng với tốc độ không đổi có dạng là:",
        "options": [
          "Đường thẳng song song với trục thời gian.",
          "Đường thẳng nằm nghiêng so với trục thời gian.",
          "Đường cong.",
          "Đường gấp khúc."
        ],
        "answer": 1,
        "whyRight": "Đồ thị s–t của chuyển động thẳng đều là đường thẳng nghiêng.",
        "whyWrong": "Song song trục thời gian là đứng yên."
      },
      {
        "tag": "Vật lí",
        "q": "Một ca nô xuất phát lúc 6 h 00, chạy đều và đến 8 h 00 đi được quãng đường 60 km. Tốc độ của ca nô là:",
        "options": [
          "20 km/h.",
          "30 km/h.",
          "40 km/h.",
          "60 km/h."
        ],
        "answer": 1,
        "whyRight": "t = 8 - 6 = 2 h; s = 60 km → v = 60/2 = 30 km/h.",
        "whyWrong": "Áp dụng công thức v = s/t."
      },
      {
        "tag": "Vật lí",
        "q": "Trên đồ thị s–t của hai xe xuất phát cùng lúc, đường biểu diễn của xe A dốc hơn xe B. Điều này cho thấy:",
        "options": [
          "Xe A chạy chậm hơn xe B.",
          "Xe A chạy nhanh hơn xe B.",
          "Hai xe chạy cùng tốc độ.",
          "Xe A dừng lại nhiều lần hơn xe B."
        ],
        "answer": 1,
        "whyRight": "Độ dốc lớn hơn nghĩa là trong cùng thời gian xe A đi được xa hơn → nhanh hơn.",
        "whyWrong": "Càng dốc thì tốc độ càng lớn."
      },
      {
        "tag": "Vật lí",
        "q": "Biển báo khoảng cách an toàn trên đường ghi '8m' có ý nghĩa là:",
        "options": [
          "Giữ khoảng cách tối đa giữa các xe là 8 m.",
          "Giữ khoảng cách an toàn tối thiểu giữa các xe là 8 m.",
          "Tốc độ tối thiểu là 8 m/s.",
          "Chiều dài tối đa của xe là 8 m."
        ],
        "answer": 1,
        "whyRight": "Biển báo quy định khoảng cách tối thiểu là 8 m.",
        "whyWrong": "Không phải tối đa hay tốc độ."
      },
      {
        "tag": "Vật lí",
        "q": "Camera bắn tốc độ ghi nhận một ô tô đi qua hai vạch mốc cách nhau 10 m trong 0,5 s. Tốc độ của ô tô là:",
        "options": [
          "5 m/s.",
          "10 m/s.",
          "20 m/s.",
          "25 m/s."
        ],
        "answer": 2,
        "whyRight": "v = s / t = 10 / 0,5 = 20 m/s.",
        "whyWrong": "Lấy s chia t, không nhân."
      },
      {
        "tag": "Vật lí",
        "q": "Khi hai ô tô giống hệt nhau chạy trên cùng một đoạn đường nhưng xe 1 chạy nhanh hơn xe 2, thì khi phanh gấp:",
        "options": [
          "Xe 1 có quãng đường phanh ngắn hơn xe 2.",
          "Xe 1 có quãng đường phanh dài hơn xe 2.",
          "Hai xe có quãng đường phanh bằng nhau.",
          "Xe 1 dừng lại ngay lập tức."
        ],
        "answer": 1,
        "whyRight": "Tốc độ càng lớn thì quãng đường phanh càng dài, khó tránh va chạm hơn.",
        "whyWrong": "Xe nhanh không thể dừng ngắn hơn."
      },
      {
        "tag": "Sinh học",
        "q": "Loại liên kết giữa nguyên tử oxygen và nguyên tử hydrogen trong phân tử nước là:",
        "options": [
          "Liên kết cộng hóa trị.",
          "Liên kết tĩnh điện.",
          "Liên kết trái dấu.",
          "Liên kết kim loại."
        ],
        "answer": 0,
        "whyRight": "Trong phân tử H₂O, H và O liên kết cộng hóa trị phân cực.",
        "whyWrong": "Không phải liên kết ion/tĩnh điện hay kim loại."
      },
      {
        "tag": "Sinh học",
        "q": "Ở người, trình tự đường đi của không khí từ môi trường ngoài vào phổi là:",
        "options": [
          "Khoang mũi → phế quản → khí quản → phế nang.",
          "Khoang mũi → khí quản → phế nang → phế quản.",
          "Khoang mũi → khí quản → phế quản → phế nang.",
          "Khoang mũi → phế quản → phế nang → khí quản."
        ],
        "answer": 2,
        "whyRight": "Đường đi chuẩn: Khoang mũi → khí quản → phế quản → phế nang.",
        "whyWrong": "Khí quản luôn đứng trước phế quản."
      },
      {
        "tag": "Sinh học",
        "q": "Quá trình hô hấp ở cây xanh lấy từ môi trường khí nào?",
        "options": [
          "Oxygen.",
          "Carbon dioxide.",
          "Nitrogen.",
          "Hơi nước."
        ],
        "answer": 0,
        "whyRight": "Hô hấp lấy vào khí oxygen (O₂).",
        "whyWrong": "Quang hợp mới lấy CO₂."
      },
      {
        "tag": "Sinh học",
        "q": "Khí khổng có vai trò chính gì đối với lá cây?",
        "options": [
          "Giúp cây quang hợp tạo tinh bột.",
          "Giúp trao đổi các loại khí và thoát hơi nước.",
          "Giúp lá có màu xanh.",
          "Giúp lá hấp thụ ánh sáng mặt trời."
        ],
        "answer": 1,
        "whyRight": "Khí khổng mở đóng giúp trao đổi khí và thoát hơi nước.",
        "whyWrong": "Lục lạp giúp quang hợp tạo màu xanh."
      },
      {
        "tag": "Sinh học",
        "q": "Tập thể dục và hít thở sâu thường xuyên có tác dụng gì đối với cơ thể người?",
        "options": [
          "Giúp cơ thể lấy được nhiều khí oxygen hơn, các hoạt động sống diễn ra thuận lợi.",
          "Giúp cơ thể tránh bị ngộ độc khí oxygen.",
          "Làm phổi ngừng trao đổi khí tạm thời.",
          "Làm giảm lượng khí carbon dioxide cần cho tế bào."
        ],
        "answer": 0,
        "whyRight": "Hít thở sâu tăng hiệu quả trao đổi khí O₂ cho tế bào.",
        "whyWrong": "Các đáp án khác vô lí."
      },
      {
        "tag": "Sinh học",
        "q": "Nhóm chất nào sau đây KHÔNG cung cấp năng lượng nhưng rất cần thiết cho cơ thể động vật?",
        "options": [
          "Vitamin và muối khoáng.",
          "Carbohydrate và vitamin.",
          "Protein và muối khoáng.",
          "Lipid và protein."
        ],
        "answer": 0,
        "whyRight": "Vitamin và muối khoáng không sinh năng lượng.",
        "whyWrong": "Carbohydrate, protein, lipid có sinh năng lượng."
      },
      {
        "tag": "Sinh học",
        "q": "Khi trời nóng, cơ thể người toát mồ hôi. Hiện tượng này thể hiện vai trò nào của nước?",
        "options": [
          "Vận chuyển các chất.",
          "Điều hòa thân nhiệt.",
          "Dung môi hòa tan các chất.",
          "Cung cấp năng lượng."
        ],
        "answer": 1,
        "whyRight": "Bay hơi mồ hôi giúp hạ nhiệt cơ thể.",
        "whyWrong": "Nước không cung cấp năng lượng."
      },
      {
        "tag": "Sinh học",
        "q": "Ở thực vật, muối khoáng hấp thụ từ đất được chia thành hai nhóm nào?",
        "options": [
          "Nhóm dễ hấp thụ và nhóm khó hấp thụ.",
          "Nhóm hòa tan và nhóm không hòa tan.",
          "Nhóm nguyên tố đa lượng và nhóm nguyên tố vi lượng.",
          "Nhóm nhiều năng lượng và nhóm ít năng lượng."
        ],
        "answer": 2,
        "whyRight": "Gồm nguyên tố đa lượng (N, P, K...) và vi lượng (Fe, Zn, Cu...).",
        "whyWrong": "Nhớ phân loại sinh học 7."
      }
    ],
    "essays": [
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "Giải thích vì sao khi bị sốt cao hoặc tiêu chảy kéo dài, người bệnh cần được bù nước và chất điện giải kịp thời?",
        "concepts": [
          {
            "label": "Mất nhiều nước và muối khoáng/điện giải",
            "points": 0.35,
            "synonyms": [
              "mat nuoc",
              "muoi khoang",
              "dien giai",
              "mo hoi"
            ]
          },
          {
            "label": "Nước là môi trường trao đổi chất và điều hòa thân nhiệt",
            "points": 0.35,
            "synonyms": [
              "trao doi chat",
              "dieu hoa than nhiet",
              "than nhiet",
              "van chuyen"
            ]
          },
          {
            "label": "Tránh kiệt sức, rối loạn cơ thể",
            "points": 0.3,
            "synonyms": [
              "kiet suc",
              "roi loan",
              "nguy hiem",
              "tinh tao",
              "phuc hoi",
              "oresol"
            ]
          }
        ],
        "reference": "Sốt cao/tiêu chảy làm mất nước và điện giải; bù kịp thời giúp ổn định thân nhiệt, trao đổi chất và tránh kiệt sức."
      },
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "So sánh cơ chế đóng, mở của khí khổng ở lá cây khi tế bào khí khổng no nước và khi thiếu nước.",
        "concepts": [
          {
            "label": "Khi no nước: khí khổng mở",
            "points": 0.5,
            "synonyms": [
              "no nuoc",
              "khong mo",
              "khi khong mo",
              "thanh mong",
              "mo rong"
            ]
          },
          {
            "label": "Khi thiếu nước: khí khổng đóng hạn chế mất nước",
            "points": 0.5,
            "synonyms": [
              "thieu nuoc",
              "xep xuong",
              "khong dong",
              "khi khong dong",
              "han che mat nuoc",
              "dong lai"
            ]
          }
        ],
        "reference": "No nước → khí khổng mở; thiếu nước → khí khổng đóng để hạn chế thoát hơi nước."
      },
      {
        "tag": "Sinh học — Bài 29 (1,0đ)",
        "points": 1.0,
        "q": "Tại sao nói 'không có nước sẽ không có sự sống trên Trái Đất'? Nêu ví dụ vai trò nước ở thực vật.",
        "concepts": [
          {
            "label": "Nước là thành phần chính tế bào, dung môi, môi trường sống",
            "points": 0.4,
            "synonyms": [
              "thanh phan chinh",
              "dung moi",
              "moi truong",
              "phan ung",
              "hoa tan",
              "chuyen hoa"
            ]
          },
          {
            "label": "Ví dụ ở thực vật (quang hợp, vận chuyển, thoát hơi nước)",
            "points": 0.6,
            "synonyms": [
              "quang hop",
              "van chuyen",
              "tuoi tot",
              "hoa tan muoi khoang",
              "mach go",
              "thoat hoi nuoc",
              "dieu hoa nhiet"
            ]
          }
        ],
        "reference": "Nước tham gia mọi phản ứng sống; ở thực vật: quang hợp, vận chuyển muối khoáng, điều hòa nhiệt độ."
      }
    ]
  },
  {
    "id": 5,
    "name": "Đề số 5",
    "mcq": [
      {
        "tag": "Hóa học",
        "q": "Số thứ tự của chu kì trong bảng tuần hoàn cho biết:",
        "options": [
          "Số lớp electron của nguyên tử.",
          "Số electron lớp ngoài cùng.",
          "Số proton trong hạt nhân.",
          "Khối lượng nguyên tử."
        ],
        "answer": 0,
        "whyRight": "Số thứ tự chu kì bằng số lớp electron.",
        "whyWrong": "Số electron lớp ngoài cùng tương ứng với số thứ tự nhóm A."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tố X ở chu kì 3, nhóm IIIA. Số hiệu nguyên tử của X là:",
        "options": [
          "Z = 13.",
          "Z = 10.",
          "Z = 12.",
          "Z = 11."
        ],
        "answer": 0,
        "whyRight": "Chu kì 3 (3 lớp e), nhóm IIIA (3e lớp ngoài) → 2, 8, 3 → Z = 13 (Al).",
        "whyWrong": "Z=11 là nhóm IA, Z=12 là nhóm IIA."
      },
      {
        "tag": "Hóa học",
        "q": "Trong nguyên tử, hạt KHÔNG mang điện là:",
        "options": [
          "Electron.",
          "Proton.",
          "Neutron.",
          "Cả proton và neutron."
        ],
        "answer": 2,
        "whyRight": "Neutron không mang điện.",
        "whyWrong": "Proton mang điện (+), electron mang điện (-)."
      },
      {
        "tag": "Hóa học",
        "q": "Khối lượng của các hạt dưới nguyên tử (proton, neutron) được đo bằng đơn vị:",
        "options": [
          "gam.",
          "amu.",
          "mL.",
          "kg."
        ],
        "answer": 1,
        "whyRight": "Đơn vị amu dùng để đo khối lượng nguyên tử và hạt dưới nguyên tử.",
        "whyWrong": "gam và kg quá lớn; mL đo thể tích."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tử X có 11 proton và 12 neutron. Tổng số hạt trong nguyên tử X là:",
        "options": [
          "23.",
          "34.",
          "35.",
          "46."
        ],
        "answer": 1,
        "whyRight": "p = e = 11, n = 12 → tổng số hạt = 11 + 11 + 12 = 34.",
        "whyWrong": "Quên cộng số electron."
      },
      {
        "tag": "Hóa học",
        "q": "Trong hạt nhân nguyên tử nitrogen có 7 proton. Số electron ở các lớp của vỏ nguyên tử nitrogen từ trong ra ngoài lần lượt là:",
        "options": [
          "1, 6.",
          "2, 5.",
          "2, 2, 3.",
          "2, 4, 1."
        ],
        "answer": 1,
        "whyRight": "Lớp 1 tối đa 2 electron, lớp 2 chứa 7 - 2 = 5 electron.",
        "whyWrong": "Phải lấp đầy lớp 1 (2e) trước."
      },
      {
        "tag": "Hóa học",
        "q": "Kí hiệu hóa học của kim loại calcium là:",
        "options": [
          "Ca.",
          "Ba.",
          "Al.",
          "C."
        ],
        "answer": 0,
        "whyRight": "Calcium có kí hiệu Ca.",
        "whyWrong": "Ba là Barium, Al là Aluminium, C là Carbon."
      },
      {
        "tag": "Hóa học",
        "q": "Cách biểu diễn '4H' có nghĩa là:",
        "options": [
          "4 nguyên tố hydrogen.",
          "4 phân tử hydrogen.",
          "4 nguyên tử hydrogen.",
          "4 nguyên tử helium."
        ],
        "answer": 2,
        "whyRight": "Hệ số 4 đứng trước kí hiệu H chỉ 4 nguyên tử hydrogen.",
        "whyWrong": "Helium là He."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tử nhẹ nhất trong tự nhiên là:",
        "options": [
          "Hydrogen.",
          "Oxygen.",
          "Carbon.",
          "Iron."
        ],
        "answer": 0,
        "whyRight": "Hydrogen có khối lượng nguyên tử ≈ 1 amu, nhẹ nhất.",
        "whyWrong": "C=12, O=16, Fe=56."
      },
      {
        "tag": "Hóa học",
        "q": "Nhà khoa học người Nga có công lớn trong việc xây dựng bảng tuần hoàn các nguyên tố hóa học là:",
        "options": [
          "Dmitri I. Mendeleev.",
          "Ernest Rutherford.",
          "Niels Bohr.",
          "John Dalton."
        ],
        "answer": 0,
        "whyRight": "Mendeleev là nhà hóa học người Nga sáng lập bảng tuần hoàn.",
        "whyWrong": "Rutherford và Bohr nghiên cứu mô hình nguyên tử."
      },
      {
        "tag": "Vật lí",
        "q": "Khi gảy một sợi dây đàn ghi-ta, bộ phận trực tiếp dao động phát ra âm thanh là:",
        "options": [
          "Thùng đàn ghi-ta.",
          "Cần đàn ghi-ta.",
          "Sợi dây đàn ghi-ta.",
          "Không khí xung quanh."
        ],
        "answer": 2,
        "whyRight": "Sợi dây đàn dao động trực tiếp phát ra âm.",
        "whyWrong": "Thùng đàn có tác dụng khuếch đại âm."
      },
      {
        "tag": "Vật lí",
        "q": "Sóng âm truyền nhanh nhất trong môi trường nào sau đây?",
        "options": [
          "Chất rắn.",
          "Chất lỏng.",
          "Chất khí.",
          "Chân không."
        ],
        "answer": 0,
        "whyRight": "Tốc độ truyền âm: Rắn > Lỏng > Khí.",
        "whyWrong": "Chân không không truyền âm."
      },
      {
        "tag": "Vật lí",
        "q": "Đồ thị quãng đường – thời gian của vật chuyển động thẳng với tốc độ không đổi có dạng là:",
        "options": [
          "Đường thẳng song song với trục thời gian.",
          "Đường thẳng nằm nghiêng so với trục thời gian.",
          "Đường cong.",
          "Đường gấp khúc."
        ],
        "answer": 1,
        "whyRight": "Đồ thị s–t của chuyển động thẳng đều là đường thẳng nghiêng.",
        "whyWrong": "Song song trục thời gian là đứng yên."
      },
      {
        "tag": "Vật lí",
        "q": "Một ca nô xuất phát lúc 6 h 00, chạy đều và đến 8 h 00 đi được quãng đường 60 km. Tốc độ của ca nô là:",
        "options": [
          "20 km/h.",
          "30 km/h.",
          "40 km/h.",
          "60 km/h."
        ],
        "answer": 1,
        "whyRight": "t = 8 - 6 = 2 h; s = 60 km → v = 60/2 = 30 km/h.",
        "whyWrong": "Áp dụng công thức v = s/t."
      },
      {
        "tag": "Vật lí",
        "q": "Trên đồ thị s–t của hai xe xuất phát cùng lúc, đường biểu diễn của xe A dốc hơn xe B. Điều này cho thấy:",
        "options": [
          "Xe A chạy chậm hơn xe B.",
          "Xe A chạy nhanh hơn xe B.",
          "Hai xe chạy cùng tốc độ.",
          "Xe A dừng lại nhiều lần hơn xe B."
        ],
        "answer": 1,
        "whyRight": "Độ dốc lớn hơn nghĩa là trong cùng thời gian xe A đi được xa hơn → nhanh hơn.",
        "whyWrong": "Càng dốc thì tốc độ càng lớn."
      },
      {
        "tag": "Vật lí",
        "q": "Biển báo khoảng cách an toàn trên đường ghi '8m' có ý nghĩa là:",
        "options": [
          "Giữ khoảng cách tối đa giữa các xe là 8 m.",
          "Giữ khoảng cách an toàn tối thiểu giữa các xe là 8 m.",
          "Tốc độ tối thiểu là 8 m/s.",
          "Chiều dài tối đa của xe là 8 m."
        ],
        "answer": 1,
        "whyRight": "Biển báo quy định khoảng cách tối thiểu là 8 m.",
        "whyWrong": "Không phải tối đa hay tốc độ."
      },
      {
        "tag": "Vật lí",
        "q": "Camera bắn tốc độ ghi nhận một ô tô đi qua hai vạch mốc cách nhau 10 m trong 0,5 s. Tốc độ của ô tô là:",
        "options": [
          "5 m/s.",
          "10 m/s.",
          "20 m/s.",
          "25 m/s."
        ],
        "answer": 2,
        "whyRight": "v = s / t = 10 / 0,5 = 20 m/s.",
        "whyWrong": "Lấy s chia t, không nhân."
      },
      {
        "tag": "Vật lí",
        "q": "Khi hai ô tô giống hệt nhau chạy trên cùng một đoạn đường nhưng xe 1 chạy nhanh hơn xe 2, thì khi phanh gấp:",
        "options": [
          "Xe 1 có quãng đường phanh ngắn hơn xe 2.",
          "Xe 1 có quãng đường phanh dài hơn xe 2.",
          "Hai xe có quãng đường phanh bằng nhau.",
          "Xe 1 dừng lại ngay lập tức."
        ],
        "answer": 1,
        "whyRight": "Tốc độ càng lớn thì quãng đường phanh càng dài, khó tránh va chạm hơn.",
        "whyWrong": "Xe nhanh không thể dừng ngắn hơn."
      },
      {
        "tag": "Vật lí",
        "q": "Đặc điểm chung của mọi nguồn âm khi đang phát ra âm thanh là:",
        "options": [
          "Đều đứng yên.",
          "Đều bị biến dạng vĩnh viễn.",
          "Đều dao động.",
          "Đều phát sáng."
        ],
        "answer": 2,
        "whyRight": "Mọi nguồn âm đều dao động.",
        "whyWrong": "Đứng yên không phát âm."
      },
      {
        "tag": "Vật lí",
        "q": "Sóng âm truyền đi trong môi trường xung quanh theo hướng nào?",
        "options": [
          "Chỉ theo phương thẳng đứng.",
          "Chỉ theo phương nằm ngang.",
          "Theo mọi phương.",
          "Chỉ truyền thẳng từ trên xuống dưới."
        ],
        "answer": 2,
        "whyRight": "Sóng âm lan truyền theo mọi phương ra môi trường xung quanh.",
        "whyWrong": "Không giới hạn một phương."
      },
      {
        "tag": "Sinh học",
        "q": "Quá trình hô hấp ở cây xanh lấy từ môi trường khí nào?",
        "options": [
          "Oxygen.",
          "Carbon dioxide.",
          "Nitrogen.",
          "Hơi nước."
        ],
        "answer": 0,
        "whyRight": "Hô hấp lấy vào khí oxygen (O₂).",
        "whyWrong": "Quang hợp mới lấy CO₂."
      },
      {
        "tag": "Sinh học",
        "q": "Khí khổng có vai trò chính gì đối với lá cây?",
        "options": [
          "Giúp cây quang hợp tạo tinh bột.",
          "Giúp trao đổi các loại khí và thoát hơi nước.",
          "Giúp lá có màu xanh.",
          "Giúp lá hấp thụ ánh sáng mặt trời."
        ],
        "answer": 1,
        "whyRight": "Khí khổng mở đóng giúp trao đổi khí và thoát hơi nước.",
        "whyWrong": "Lục lạp giúp quang hợp tạo màu xanh."
      },
      {
        "tag": "Sinh học",
        "q": "Tập thể dục và hít thở sâu thường xuyên có tác dụng gì đối với cơ thể người?",
        "options": [
          "Giúp cơ thể lấy được nhiều khí oxygen hơn, các hoạt động sống diễn ra thuận lợi.",
          "Giúp cơ thể tránh bị ngộ độc khí oxygen.",
          "Làm phổi ngừng trao đổi khí tạm thời.",
          "Làm giảm lượng khí carbon dioxide cần cho tế bào."
        ],
        "answer": 0,
        "whyRight": "Hít thở sâu tăng hiệu quả trao đổi khí O₂ cho tế bào.",
        "whyWrong": "Các đáp án khác vô lí."
      },
      {
        "tag": "Sinh học",
        "q": "Nhóm chất nào sau đây KHÔNG cung cấp năng lượng nhưng rất cần thiết cho cơ thể động vật?",
        "options": [
          "Vitamin và muối khoáng.",
          "Carbohydrate và vitamin.",
          "Protein và muối khoáng.",
          "Lipid và protein."
        ],
        "answer": 0,
        "whyRight": "Vitamin và muối khoáng không sinh năng lượng.",
        "whyWrong": "Carbohydrate, protein, lipid có sinh năng lượng."
      },
      {
        "tag": "Sinh học",
        "q": "Khi trời nóng, cơ thể người toát mồ hôi. Hiện tượng này thể hiện vai trò nào của nước?",
        "options": [
          "Vận chuyển các chất.",
          "Điều hòa thân nhiệt.",
          "Dung môi hòa tan các chất.",
          "Cung cấp năng lượng."
        ],
        "answer": 1,
        "whyRight": "Bay hơi mồ hôi giúp hạ nhiệt cơ thể.",
        "whyWrong": "Nước không cung cấp năng lượng."
      },
      {
        "tag": "Sinh học",
        "q": "Ở thực vật, muối khoáng hấp thụ từ đất được chia thành hai nhóm nào?",
        "options": [
          "Nhóm dễ hấp thụ và nhóm khó hấp thụ.",
          "Nhóm hòa tan và nhóm không hòa tan.",
          "Nhóm nguyên tố đa lượng và nhóm nguyên tố vi lượng.",
          "Nhóm nhiều năng lượng và nhóm ít năng lượng."
        ],
        "answer": 2,
        "whyRight": "Gồm nguyên tố đa lượng (N, P, K...) và vi lượng (Fe, Zn, Cu...).",
        "whyWrong": "Nhớ phân loại sinh học 7."
      },
      {
        "tag": "Sinh học",
        "q": "Ở động vật có mấy nhóm chất dinh dưỡng chính?",
        "options": [
          "4.",
          "3.",
          "2.",
          "1."
        ],
        "answer": 0,
        "whyRight": "Có 4 nhóm chất: Carbohydrate, Lipid, Protein, Vitamin & muối khoáng.",
        "whyWrong": "Đừng quên vitamin và muối khoáng."
      },
      {
        "tag": "Sinh học",
        "q": "Đặc điểm nào của lá cây giúp tăng hiệu quả trao đổi khí?",
        "options": [
          "Lá dày và bề mặt nhỏ.",
          "Lá hình phiến mỏng, diện tích bề mặt lớn.",
          "Lá có lớp sáp cực dày bịt kín mọi khí khổng.",
          "Lá không có gân lá."
        ],
        "answer": 1,
        "whyRight": "Phiến mỏng, diện tích lớn giúp tăng khả năng khuếch tán khí.",
        "whyWrong": "Bịt kín khí khổng sẽ làm cây ngừng trao đổi khí."
      }
    ],
    "essays": [
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "So sánh cơ chế đóng, mở của khí khổng ở lá cây khi tế bào khí khổng no nước và khi thiếu nước.",
        "concepts": [
          {
            "label": "Khi no nước: khí khổng mở",
            "points": 0.5,
            "synonyms": [
              "no nuoc",
              "khong mo",
              "khi khong mo",
              "thanh mong",
              "mo rong"
            ]
          },
          {
            "label": "Khi thiếu nước: khí khổng đóng hạn chế mất nước",
            "points": 0.5,
            "synonyms": [
              "thieu nuoc",
              "xep xuong",
              "khong dong",
              "khi khong dong",
              "han che mat nuoc",
              "dong lai"
            ]
          }
        ],
        "reference": "No nước → khí khổng mở; thiếu nước → khí khổng đóng để hạn chế thoát hơi nước."
      },
      {
        "tag": "Sinh học — Bài 29 (1,0đ)",
        "points": 1.0,
        "q": "Tại sao nói 'không có nước sẽ không có sự sống trên Trái Đất'? Nêu ví dụ vai trò nước ở thực vật.",
        "concepts": [
          {
            "label": "Nước là thành phần chính tế bào, dung môi, môi trường sống",
            "points": 0.4,
            "synonyms": [
              "thanh phan chinh",
              "dung moi",
              "moi truong",
              "phan ung",
              "hoa tan",
              "chuyen hoa"
            ]
          },
          {
            "label": "Ví dụ ở thực vật (quang hợp, vận chuyển, thoát hơi nước)",
            "points": 0.6,
            "synonyms": [
              "quang hop",
              "van chuyen",
              "tuoi tot",
              "hoa tan muoi khoang",
              "mach go",
              "thoat hoi nuoc",
              "dieu hoa nhiet"
            ]
          }
        ],
        "reference": "Nước tham gia mọi phản ứng sống; ở thực vật: quang hợp, vận chuyển muối khoáng, điều hòa nhiệt độ."
      },
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "Vì sao vào ban đêm, chúng ta không nên để quá nhiều hoa hoặc cây xanh trong phòng ngủ đóng kín cửa?",
        "concepts": [
          {
            "label": "Ban đêm cây ngừng quang hợp",
            "points": 0.3,
            "synonyms": [
              "ngung quang hop",
              "khong quang hop",
              "khong co anh sang",
              "ban dem"
            ]
          },
          {
            "label": "Cây chỉ hô hấp: hấp thụ oxygen (O2)",
            "points": 0.35,
            "synonyms": [
              "ho hap",
              "hut oxygen",
              "lay oxi",
              "lay oxygen",
              "hut o2",
              "tieu thu o2",
              "tieu thu oxi"
            ]
          },
          {
            "label": "Thải khí carbon dioxide (CO2) làm thiếu khí thở/ngạt thở",
            "points": 0.35,
            "synonyms": [
              "thai co2",
              "carbon dioxide",
              "cacbonic",
              "thieu oxi",
              "ngat tho",
              "kho tho",
              "met moi"
            ]
          }
        ],
        "reference": "Ban đêm cây ngừng quang hợp, chỉ hô hấp hấp thụ O2 và thải CO2 gây thiếu khí thở trong phòng kín."
      }
    ]
  },
  {
    "id": 6,
    "name": "Đề số 6",
    "mcq": [
      {
        "tag": "Hóa học",
        "q": "Trong nguyên tử, hạt KHÔNG mang điện là:",
        "options": [
          "Electron.",
          "Proton.",
          "Neutron.",
          "Cả proton và neutron."
        ],
        "answer": 2,
        "whyRight": "Neutron không mang điện.",
        "whyWrong": "Proton mang điện (+), electron mang điện (-)."
      },
      {
        "tag": "Hóa học",
        "q": "Khối lượng của các hạt dưới nguyên tử (proton, neutron) được đo bằng đơn vị:",
        "options": [
          "gam.",
          "amu.",
          "mL.",
          "kg."
        ],
        "answer": 1,
        "whyRight": "Đơn vị amu dùng để đo khối lượng nguyên tử và hạt dưới nguyên tử.",
        "whyWrong": "gam và kg quá lớn; mL đo thể tích."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tử X có 11 proton và 12 neutron. Tổng số hạt trong nguyên tử X là:",
        "options": [
          "23.",
          "34.",
          "35.",
          "46."
        ],
        "answer": 1,
        "whyRight": "p = e = 11, n = 12 → tổng số hạt = 11 + 11 + 12 = 34.",
        "whyWrong": "Quên cộng số electron."
      },
      {
        "tag": "Hóa học",
        "q": "Trong hạt nhân nguyên tử nitrogen có 7 proton. Số electron ở các lớp của vỏ nguyên tử nitrogen từ trong ra ngoài lần lượt là:",
        "options": [
          "1, 6.",
          "2, 5.",
          "2, 2, 3.",
          "2, 4, 1."
        ],
        "answer": 1,
        "whyRight": "Lớp 1 tối đa 2 electron, lớp 2 chứa 7 - 2 = 5 electron.",
        "whyWrong": "Phải lấp đầy lớp 1 (2e) trước."
      },
      {
        "tag": "Hóa học",
        "q": "Kí hiệu hóa học của kim loại calcium là:",
        "options": [
          "Ca.",
          "Ba.",
          "Al.",
          "C."
        ],
        "answer": 0,
        "whyRight": "Calcium có kí hiệu Ca.",
        "whyWrong": "Ba là Barium, Al là Aluminium, C là Carbon."
      },
      {
        "tag": "Hóa học",
        "q": "Cách biểu diễn '4H' có nghĩa là:",
        "options": [
          "4 nguyên tố hydrogen.",
          "4 phân tử hydrogen.",
          "4 nguyên tử hydrogen.",
          "4 nguyên tử helium."
        ],
        "answer": 2,
        "whyRight": "Hệ số 4 đứng trước kí hiệu H chỉ 4 nguyên tử hydrogen.",
        "whyWrong": "Helium là He."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tử nhẹ nhất trong tự nhiên là:",
        "options": [
          "Hydrogen.",
          "Oxygen.",
          "Carbon.",
          "Iron."
        ],
        "answer": 0,
        "whyRight": "Hydrogen có khối lượng nguyên tử ≈ 1 amu, nhẹ nhất.",
        "whyWrong": "C=12, O=16, Fe=56."
      },
      {
        "tag": "Hóa học",
        "q": "Nhà khoa học người Nga có công lớn trong việc xây dựng bảng tuần hoàn các nguyên tố hóa học là:",
        "options": [
          "Dmitri I. Mendeleev.",
          "Ernest Rutherford.",
          "Niels Bohr.",
          "John Dalton."
        ],
        "answer": 0,
        "whyRight": "Mendeleev là nhà hóa học người Nga sáng lập bảng tuần hoàn.",
        "whyWrong": "Rutherford và Bohr nghiên cứu mô hình nguyên tử."
      },
      {
        "tag": "Hóa học",
        "q": "Trong bảng tuần hoàn, các nguyên tố hóa học được sắp xếp theo thứ tự tăng dần của:",
        "options": [
          "Khối lượng nguyên tử.",
          "Điện tích hạt nhân (số proton).",
          "Số hạt neutron.",
          "Tỉ khối."
        ],
        "answer": 1,
        "whyRight": "Nguyên tắc hiện đại sắp xếp theo chiều tăng dần điện tích hạt nhân.",
        "whyWrong": "Không phải khối lượng hay số neutron."
      },
      {
        "tag": "Hóa học",
        "q": "Các kim loại kiềm trong nhóm IA đều có số electron lớp ngoài cùng là:",
        "options": [
          "1.",
          "2.",
          "3.",
          "7."
        ],
        "answer": 0,
        "whyRight": "Số thứ tự nhóm A bằng số electron lớp ngoài cùng → 1.",
        "whyWrong": "Nhóm VIIA mới có 7e lớp ngoài."
      },
      {
        "tag": "Vật lí",
        "q": "Đồ thị quãng đường – thời gian của vật chuyển động thẳng với tốc độ không đổi có dạng là:",
        "options": [
          "Đường thẳng song song với trục thời gian.",
          "Đường thẳng nằm nghiêng so với trục thời gian.",
          "Đường cong.",
          "Đường gấp khúc."
        ],
        "answer": 1,
        "whyRight": "Đồ thị s–t của chuyển động thẳng đều là đường thẳng nghiêng.",
        "whyWrong": "Song song trục thời gian là đứng yên."
      },
      {
        "tag": "Vật lí",
        "q": "Một ca nô xuất phát lúc 6 h 00, chạy đều và đến 8 h 00 đi được quãng đường 60 km. Tốc độ của ca nô là:",
        "options": [
          "20 km/h.",
          "30 km/h.",
          "40 km/h.",
          "60 km/h."
        ],
        "answer": 1,
        "whyRight": "t = 8 - 6 = 2 h; s = 60 km → v = 60/2 = 30 km/h.",
        "whyWrong": "Áp dụng công thức v = s/t."
      },
      {
        "tag": "Vật lí",
        "q": "Trên đồ thị s–t của hai xe xuất phát cùng lúc, đường biểu diễn của xe A dốc hơn xe B. Điều này cho thấy:",
        "options": [
          "Xe A chạy chậm hơn xe B.",
          "Xe A chạy nhanh hơn xe B.",
          "Hai xe chạy cùng tốc độ.",
          "Xe A dừng lại nhiều lần hơn xe B."
        ],
        "answer": 1,
        "whyRight": "Độ dốc lớn hơn nghĩa là trong cùng thời gian xe A đi được xa hơn → nhanh hơn.",
        "whyWrong": "Càng dốc thì tốc độ càng lớn."
      },
      {
        "tag": "Vật lí",
        "q": "Biển báo khoảng cách an toàn trên đường ghi '8m' có ý nghĩa là:",
        "options": [
          "Giữ khoảng cách tối đa giữa các xe là 8 m.",
          "Giữ khoảng cách an toàn tối thiểu giữa các xe là 8 m.",
          "Tốc độ tối thiểu là 8 m/s.",
          "Chiều dài tối đa của xe là 8 m."
        ],
        "answer": 1,
        "whyRight": "Biển báo quy định khoảng cách tối thiểu là 8 m.",
        "whyWrong": "Không phải tối đa hay tốc độ."
      },
      {
        "tag": "Vật lí",
        "q": "Camera bắn tốc độ ghi nhận một ô tô đi qua hai vạch mốc cách nhau 10 m trong 0,5 s. Tốc độ của ô tô là:",
        "options": [
          "5 m/s.",
          "10 m/s.",
          "20 m/s.",
          "25 m/s."
        ],
        "answer": 2,
        "whyRight": "v = s / t = 10 / 0,5 = 20 m/s.",
        "whyWrong": "Lấy s chia t, không nhân."
      },
      {
        "tag": "Vật lí",
        "q": "Khi hai ô tô giống hệt nhau chạy trên cùng một đoạn đường nhưng xe 1 chạy nhanh hơn xe 2, thì khi phanh gấp:",
        "options": [
          "Xe 1 có quãng đường phanh ngắn hơn xe 2.",
          "Xe 1 có quãng đường phanh dài hơn xe 2.",
          "Hai xe có quãng đường phanh bằng nhau.",
          "Xe 1 dừng lại ngay lập tức."
        ],
        "answer": 1,
        "whyRight": "Tốc độ càng lớn thì quãng đường phanh càng dài, khó tránh va chạm hơn.",
        "whyWrong": "Xe nhanh không thể dừng ngắn hơn."
      },
      {
        "tag": "Vật lí",
        "q": "Đặc điểm chung của mọi nguồn âm khi đang phát ra âm thanh là:",
        "options": [
          "Đều đứng yên.",
          "Đều bị biến dạng vĩnh viễn.",
          "Đều dao động.",
          "Đều phát sáng."
        ],
        "answer": 2,
        "whyRight": "Mọi nguồn âm đều dao động.",
        "whyWrong": "Đứng yên không phát âm."
      },
      {
        "tag": "Vật lí",
        "q": "Sóng âm truyền đi trong môi trường xung quanh theo hướng nào?",
        "options": [
          "Chỉ theo phương thẳng đứng.",
          "Chỉ theo phương nằm ngang.",
          "Theo mọi phương.",
          "Chỉ truyền thẳng từ trên xuống dưới."
        ],
        "answer": 2,
        "whyRight": "Sóng âm lan truyền theo mọi phương ra môi trường xung quanh.",
        "whyWrong": "Không giới hạn một phương."
      },
      {
        "tag": "Vật lí",
        "q": "Khi một người thổi sáo, âm thanh phát ra chủ yếu là do sự dao động của:",
        "options": [
          "Cột không khí bên trong ống sáo.",
          "Thân sáo bằng trúc.",
          "Lỗ thổi của cây sáo.",
          "Các ngón tay bấm lỗ sáo."
        ],
        "answer": 0,
        "whyRight": "Cột không khí trong ống sáo dao động tạo ra âm thanh.",
        "whyWrong": "Thân sáo không dao động chính."
      },
      {
        "tag": "Vật lí",
        "q": "Hai bạn học sinh chơi 'điện thoại cốc giấy' nối bằng dây chỉ căng. Hiện tượng này chứng minh sóng âm truyền được trong môi trường:",
        "options": [
          "Chân không.",
          "Chất rắn.",
          "Chỉ trong chất khí.",
          "Chỉ trong chất lỏng."
        ],
        "answer": 1,
        "whyRight": "Đáy cốc và sợi dây là chất rắn truyền âm.",
        "whyWrong": "Không phải chân không."
      },
      {
        "tag": "Sinh học",
        "q": "Tập thể dục và hít thở sâu thường xuyên có tác dụng gì đối với cơ thể người?",
        "options": [
          "Giúp cơ thể lấy được nhiều khí oxygen hơn, các hoạt động sống diễn ra thuận lợi.",
          "Giúp cơ thể tránh bị ngộ độc khí oxygen.",
          "Làm phổi ngừng trao đổi khí tạm thời.",
          "Làm giảm lượng khí carbon dioxide cần cho tế bào."
        ],
        "answer": 0,
        "whyRight": "Hít thở sâu tăng hiệu quả trao đổi khí O₂ cho tế bào.",
        "whyWrong": "Các đáp án khác vô lí."
      },
      {
        "tag": "Sinh học",
        "q": "Nhóm chất nào sau đây KHÔNG cung cấp năng lượng nhưng rất cần thiết cho cơ thể động vật?",
        "options": [
          "Vitamin và muối khoáng.",
          "Carbohydrate và vitamin.",
          "Protein và muối khoáng.",
          "Lipid và protein."
        ],
        "answer": 0,
        "whyRight": "Vitamin và muối khoáng không sinh năng lượng.",
        "whyWrong": "Carbohydrate, protein, lipid có sinh năng lượng."
      },
      {
        "tag": "Sinh học",
        "q": "Khi trời nóng, cơ thể người toát mồ hôi. Hiện tượng này thể hiện vai trò nào của nước?",
        "options": [
          "Vận chuyển các chất.",
          "Điều hòa thân nhiệt.",
          "Dung môi hòa tan các chất.",
          "Cung cấp năng lượng."
        ],
        "answer": 1,
        "whyRight": "Bay hơi mồ hôi giúp hạ nhiệt cơ thể.",
        "whyWrong": "Nước không cung cấp năng lượng."
      },
      {
        "tag": "Sinh học",
        "q": "Ở thực vật, muối khoáng hấp thụ từ đất được chia thành hai nhóm nào?",
        "options": [
          "Nhóm dễ hấp thụ và nhóm khó hấp thụ.",
          "Nhóm hòa tan và nhóm không hòa tan.",
          "Nhóm nguyên tố đa lượng và nhóm nguyên tố vi lượng.",
          "Nhóm nhiều năng lượng và nhóm ít năng lượng."
        ],
        "answer": 2,
        "whyRight": "Gồm nguyên tố đa lượng (N, P, K...) và vi lượng (Fe, Zn, Cu...).",
        "whyWrong": "Nhớ phân loại sinh học 7."
      },
      {
        "tag": "Sinh học",
        "q": "Ở động vật có mấy nhóm chất dinh dưỡng chính?",
        "options": [
          "4.",
          "3.",
          "2.",
          "1."
        ],
        "answer": 0,
        "whyRight": "Có 4 nhóm chất: Carbohydrate, Lipid, Protein, Vitamin & muối khoáng.",
        "whyWrong": "Đừng quên vitamin và muối khoáng."
      },
      {
        "tag": "Sinh học",
        "q": "Đặc điểm nào của lá cây giúp tăng hiệu quả trao đổi khí?",
        "options": [
          "Lá dày và bề mặt nhỏ.",
          "Lá hình phiến mỏng, diện tích bề mặt lớn.",
          "Lá có lớp sáp cực dày bịt kín mọi khí khổng.",
          "Lá không có gân lá."
        ],
        "answer": 1,
        "whyRight": "Phiến mỏng, diện tích lớn giúp tăng khả năng khuếch tán khí.",
        "whyWrong": "Bịt kín khí khổng sẽ làm cây ngừng trao đổi khí."
      },
      {
        "tag": "Sinh học",
        "q": "Quá trình quang hợp ở cây xanh thải ra môi trường khí nào?",
        "options": [
          "Oxygen.",
          "Carbon dioxide.",
          "Nitrogen.",
          "Hydrogen."
        ],
        "answer": 0,
        "whyRight": "Quang hợp hấp thụ CO₂ và thải ra O₂.",
        "whyWrong": "Hô hấp mới thải ra CO₂."
      },
      {
        "tag": "Sinh học",
        "q": "Động vật hô hấp bằng hệ thống ống khí là:",
        "options": [
          "Chim bồ câu.",
          "Kiến.",
          "Cá chép.",
          "Chó."
        ],
        "answer": 1,
        "whyRight": "Kiến (côn trùng) hô hấp qua hệ thống ống khí.",
        "whyWrong": "Chim/chó dùng phổi, cá dùng mang."
      }
    ],
    "essays": [
      {
        "tag": "Sinh học — Bài 29 (1,0đ)",
        "points": 1.0,
        "q": "Tại sao nói 'không có nước sẽ không có sự sống trên Trái Đất'? Nêu ví dụ vai trò nước ở thực vật.",
        "concepts": [
          {
            "label": "Nước là thành phần chính tế bào, dung môi, môi trường sống",
            "points": 0.4,
            "synonyms": [
              "thanh phan chinh",
              "dung moi",
              "moi truong",
              "phan ung",
              "hoa tan",
              "chuyen hoa"
            ]
          },
          {
            "label": "Ví dụ ở thực vật (quang hợp, vận chuyển, thoát hơi nước)",
            "points": 0.6,
            "synonyms": [
              "quang hop",
              "van chuyen",
              "tuoi tot",
              "hoa tan muoi khoang",
              "mach go",
              "thoat hoi nuoc",
              "dieu hoa nhiet"
            ]
          }
        ],
        "reference": "Nước tham gia mọi phản ứng sống; ở thực vật: quang hợp, vận chuyển muối khoáng, điều hòa nhiệt độ."
      },
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "Vì sao vào ban đêm, chúng ta không nên để quá nhiều hoa hoặc cây xanh trong phòng ngủ đóng kín cửa?",
        "concepts": [
          {
            "label": "Ban đêm cây ngừng quang hợp",
            "points": 0.3,
            "synonyms": [
              "ngung quang hop",
              "khong quang hop",
              "khong co anh sang",
              "ban dem"
            ]
          },
          {
            "label": "Cây chỉ hô hấp: hấp thụ oxygen (O2)",
            "points": 0.35,
            "synonyms": [
              "ho hap",
              "hut oxygen",
              "lay oxi",
              "lay oxygen",
              "hut o2",
              "tieu thu o2",
              "tieu thu oxi"
            ]
          },
          {
            "label": "Thải khí carbon dioxide (CO2) làm thiếu khí thở/ngạt thở",
            "points": 0.35,
            "synonyms": [
              "thai co2",
              "carbon dioxide",
              "cacbonic",
              "thieu oxi",
              "ngat tho",
              "kho tho",
              "met moi"
            ]
          }
        ],
        "reference": "Ban đêm cây ngừng quang hợp, chỉ hô hấp hấp thụ O2 và thải CO2 gây thiếu khí thở trong phòng kín."
      },
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "Phân tích cấu trúc hóa học của phân tử nước và giải thích vì sao nước có tính phân cực.",
        "concepts": [
          {
            "label": "Gồm 1 nguyên tử oxygen (O) và 2 nguyên tử hydrogen (H)",
            "points": 0.35,
            "synonyms": [
              "1 o",
              "2 h",
              "mot oxygen",
              "hai hydrogen",
              "h2o",
              "1 oxi",
              "2 hidro"
            ]
          },
          {
            "label": "Liên kết cộng hóa trị",
            "points": 0.3,
            "synonyms": [
              "cong hoa tri",
              "dung chung electron"
            ]
          },
          {
            "label": "Oxygen hút electron mạnh hơn → O mang điện âm, H mang điện dương",
            "points": 0.35,
            "synonyms": [
              "hut electron",
              "lech ve phia oxygen",
              "mang dien am",
              "mang dien duong",
              "phan cuc"
            ]
          }
        ],
        "reference": "Phân tử H2O gồm 1 O liên kết cộng hóa trị với 2 H; O hút electron mạnh hơn nên mang điện âm một phần, H mang điện dương một phần."
      }
    ]
  },
  {
    "id": 7,
    "name": "Đề số 7",
    "mcq": [
      {
        "tag": "Hóa học",
        "q": "Nguyên tử X có 11 proton và 12 neutron. Tổng số hạt trong nguyên tử X là:",
        "options": [
          "23.",
          "34.",
          "35.",
          "46."
        ],
        "answer": 1,
        "whyRight": "p = e = 11, n = 12 → tổng số hạt = 11 + 11 + 12 = 34.",
        "whyWrong": "Quên cộng số electron."
      },
      {
        "tag": "Hóa học",
        "q": "Trong hạt nhân nguyên tử nitrogen có 7 proton. Số electron ở các lớp của vỏ nguyên tử nitrogen từ trong ra ngoài lần lượt là:",
        "options": [
          "1, 6.",
          "2, 5.",
          "2, 2, 3.",
          "2, 4, 1."
        ],
        "answer": 1,
        "whyRight": "Lớp 1 tối đa 2 electron, lớp 2 chứa 7 - 2 = 5 electron.",
        "whyWrong": "Phải lấp đầy lớp 1 (2e) trước."
      },
      {
        "tag": "Hóa học",
        "q": "Kí hiệu hóa học của kim loại calcium là:",
        "options": [
          "Ca.",
          "Ba.",
          "Al.",
          "C."
        ],
        "answer": 0,
        "whyRight": "Calcium có kí hiệu Ca.",
        "whyWrong": "Ba là Barium, Al là Aluminium, C là Carbon."
      },
      {
        "tag": "Hóa học",
        "q": "Cách biểu diễn '4H' có nghĩa là:",
        "options": [
          "4 nguyên tố hydrogen.",
          "4 phân tử hydrogen.",
          "4 nguyên tử hydrogen.",
          "4 nguyên tử helium."
        ],
        "answer": 2,
        "whyRight": "Hệ số 4 đứng trước kí hiệu H chỉ 4 nguyên tử hydrogen.",
        "whyWrong": "Helium là He."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tử nhẹ nhất trong tự nhiên là:",
        "options": [
          "Hydrogen.",
          "Oxygen.",
          "Carbon.",
          "Iron."
        ],
        "answer": 0,
        "whyRight": "Hydrogen có khối lượng nguyên tử ≈ 1 amu, nhẹ nhất.",
        "whyWrong": "C=12, O=16, Fe=56."
      },
      {
        "tag": "Hóa học",
        "q": "Nhà khoa học người Nga có công lớn trong việc xây dựng bảng tuần hoàn các nguyên tố hóa học là:",
        "options": [
          "Dmitri I. Mendeleev.",
          "Ernest Rutherford.",
          "Niels Bohr.",
          "John Dalton."
        ],
        "answer": 0,
        "whyRight": "Mendeleev là nhà hóa học người Nga sáng lập bảng tuần hoàn.",
        "whyWrong": "Rutherford và Bohr nghiên cứu mô hình nguyên tử."
      },
      {
        "tag": "Hóa học",
        "q": "Trong bảng tuần hoàn, các nguyên tố hóa học được sắp xếp theo thứ tự tăng dần của:",
        "options": [
          "Khối lượng nguyên tử.",
          "Điện tích hạt nhân (số proton).",
          "Số hạt neutron.",
          "Tỉ khối."
        ],
        "answer": 1,
        "whyRight": "Nguyên tắc hiện đại sắp xếp theo chiều tăng dần điện tích hạt nhân.",
        "whyWrong": "Không phải khối lượng hay số neutron."
      },
      {
        "tag": "Hóa học",
        "q": "Các kim loại kiềm trong nhóm IA đều có số electron lớp ngoài cùng là:",
        "options": [
          "1.",
          "2.",
          "3.",
          "7."
        ],
        "answer": 0,
        "whyRight": "Số thứ tự nhóm A bằng số electron lớp ngoài cùng → 1.",
        "whyWrong": "Nhóm VIIA mới có 7e lớp ngoài."
      },
      {
        "tag": "Hóa học",
        "q": "Hạt mang điện tích dương trong nguyên tử là:",
        "options": [
          "Electron.",
          "Neutron.",
          "Proton.",
          "Hạt nhân và vỏ nguyên tử."
        ],
        "answer": 2,
        "whyRight": "Proton mang điện tích dương (+).",
        "whyWrong": "Electron mang điện âm (-), neutron không mang điện."
      },
      {
        "tag": "Hóa học",
        "q": "Một đơn vị khối lượng nguyên tử (1 amu) có giá trị bằng:",
        "options": [
          "1/12 khối lượng của một nguyên tử carbon.",
          "1/16 khối lượng của một nguyên tử oxygen.",
          "1/32 khối lượng của một nguyên tử sulfur.",
          "1/10 khối lượng của một nguyên tử boron."
        ],
        "answer": 0,
        "whyRight": "Theo quy ước quốc tế, 1 amu = 1/12 khối lượng nguyên tử carbon-12.",
        "whyWrong": "Không dùng oxygen, sulfur hay boron làm chuẩn."
      },
      {
        "tag": "Vật lí",
        "q": "Trên đồ thị s–t của hai xe xuất phát cùng lúc, đường biểu diễn của xe A dốc hơn xe B. Điều này cho thấy:",
        "options": [
          "Xe A chạy chậm hơn xe B.",
          "Xe A chạy nhanh hơn xe B.",
          "Hai xe chạy cùng tốc độ.",
          "Xe A dừng lại nhiều lần hơn xe B."
        ],
        "answer": 1,
        "whyRight": "Độ dốc lớn hơn nghĩa là trong cùng thời gian xe A đi được xa hơn → nhanh hơn.",
        "whyWrong": "Càng dốc thì tốc độ càng lớn."
      },
      {
        "tag": "Vật lí",
        "q": "Biển báo khoảng cách an toàn trên đường ghi '8m' có ý nghĩa là:",
        "options": [
          "Giữ khoảng cách tối đa giữa các xe là 8 m.",
          "Giữ khoảng cách an toàn tối thiểu giữa các xe là 8 m.",
          "Tốc độ tối thiểu là 8 m/s.",
          "Chiều dài tối đa của xe là 8 m."
        ],
        "answer": 1,
        "whyRight": "Biển báo quy định khoảng cách tối thiểu là 8 m.",
        "whyWrong": "Không phải tối đa hay tốc độ."
      },
      {
        "tag": "Vật lí",
        "q": "Camera bắn tốc độ ghi nhận một ô tô đi qua hai vạch mốc cách nhau 10 m trong 0,5 s. Tốc độ của ô tô là:",
        "options": [
          "5 m/s.",
          "10 m/s.",
          "20 m/s.",
          "25 m/s."
        ],
        "answer": 2,
        "whyRight": "v = s / t = 10 / 0,5 = 20 m/s.",
        "whyWrong": "Lấy s chia t, không nhân."
      },
      {
        "tag": "Vật lí",
        "q": "Khi hai ô tô giống hệt nhau chạy trên cùng một đoạn đường nhưng xe 1 chạy nhanh hơn xe 2, thì khi phanh gấp:",
        "options": [
          "Xe 1 có quãng đường phanh ngắn hơn xe 2.",
          "Xe 1 có quãng đường phanh dài hơn xe 2.",
          "Hai xe có quãng đường phanh bằng nhau.",
          "Xe 1 dừng lại ngay lập tức."
        ],
        "answer": 1,
        "whyRight": "Tốc độ càng lớn thì quãng đường phanh càng dài, khó tránh va chạm hơn.",
        "whyWrong": "Xe nhanh không thể dừng ngắn hơn."
      },
      {
        "tag": "Vật lí",
        "q": "Đặc điểm chung của mọi nguồn âm khi đang phát ra âm thanh là:",
        "options": [
          "Đều đứng yên.",
          "Đều bị biến dạng vĩnh viễn.",
          "Đều dao động.",
          "Đều phát sáng."
        ],
        "answer": 2,
        "whyRight": "Mọi nguồn âm đều dao động.",
        "whyWrong": "Đứng yên không phát âm."
      },
      {
        "tag": "Vật lí",
        "q": "Sóng âm truyền đi trong môi trường xung quanh theo hướng nào?",
        "options": [
          "Chỉ theo phương thẳng đứng.",
          "Chỉ theo phương nằm ngang.",
          "Theo mọi phương.",
          "Chỉ truyền thẳng từ trên xuống dưới."
        ],
        "answer": 2,
        "whyRight": "Sóng âm lan truyền theo mọi phương ra môi trường xung quanh.",
        "whyWrong": "Không giới hạn một phương."
      },
      {
        "tag": "Vật lí",
        "q": "Khi một người thổi sáo, âm thanh phát ra chủ yếu là do sự dao động của:",
        "options": [
          "Cột không khí bên trong ống sáo.",
          "Thân sáo bằng trúc.",
          "Lỗ thổi của cây sáo.",
          "Các ngón tay bấm lỗ sáo."
        ],
        "answer": 0,
        "whyRight": "Cột không khí trong ống sáo dao động tạo ra âm thanh.",
        "whyWrong": "Thân sáo không dao động chính."
      },
      {
        "tag": "Vật lí",
        "q": "Hai bạn học sinh chơi 'điện thoại cốc giấy' nối bằng dây chỉ căng. Hiện tượng này chứng minh sóng âm truyền được trong môi trường:",
        "options": [
          "Chân không.",
          "Chất rắn.",
          "Chỉ trong chất khí.",
          "Chỉ trong chất lỏng."
        ],
        "answer": 1,
        "whyRight": "Đáy cốc và sợi dây là chất rắn truyền âm.",
        "whyWrong": "Không phải chân không."
      },
      {
        "tag": "Vật lí",
        "q": "Đồ thị quãng đường – thời gian mô tả:",
        "options": [
          "Liên hệ giữa quãng đường đi được của vật và thời gian.",
          "Liên hệ giữa vận tốc của vật và thời gian.",
          "Liên hệ giữa hướng chuyển động và thời gian.",
          "Liên hệ giữa vận tốc và hướng chuyển động."
        ],
        "answer": 0,
        "whyRight": "Đồ thị s–t mô tả quãng đường đi được theo thời gian.",
        "whyWrong": "Không trực tiếp biểu diễn vận tốc hay hướng đi."
      },
      {
        "tag": "Vật lí",
        "q": "Đồ thị quãng đường – thời gian của một vật đứng yên có dạng là:",
        "options": [
          "Đường thẳng song song với trục thời gian.",
          "Đường thẳng nằm nghiêng so với trục thời gian.",
          "Đường cong đi lên.",
          "Đường gấp khúc."
        ],
        "answer": 0,
        "whyRight": "Khi vật đứng yên, quãng đường không đổi theo thời gian nên đường đồ thị nằm ngang.",
        "whyWrong": "Đường nằm nghiêng là chuyển động đều."
      },
      {
        "tag": "Sinh học",
        "q": "Khi trời nóng, cơ thể người toát mồ hôi. Hiện tượng này thể hiện vai trò nào của nước?",
        "options": [
          "Vận chuyển các chất.",
          "Điều hòa thân nhiệt.",
          "Dung môi hòa tan các chất.",
          "Cung cấp năng lượng."
        ],
        "answer": 1,
        "whyRight": "Bay hơi mồ hôi giúp hạ nhiệt cơ thể.",
        "whyWrong": "Nước không cung cấp năng lượng."
      },
      {
        "tag": "Sinh học",
        "q": "Ở thực vật, muối khoáng hấp thụ từ đất được chia thành hai nhóm nào?",
        "options": [
          "Nhóm dễ hấp thụ và nhóm khó hấp thụ.",
          "Nhóm hòa tan và nhóm không hòa tan.",
          "Nhóm nguyên tố đa lượng và nhóm nguyên tố vi lượng.",
          "Nhóm nhiều năng lượng và nhóm ít năng lượng."
        ],
        "answer": 2,
        "whyRight": "Gồm nguyên tố đa lượng (N, P, K...) và vi lượng (Fe, Zn, Cu...).",
        "whyWrong": "Nhớ phân loại sinh học 7."
      },
      {
        "tag": "Sinh học",
        "q": "Ở động vật có mấy nhóm chất dinh dưỡng chính?",
        "options": [
          "4.",
          "3.",
          "2.",
          "1."
        ],
        "answer": 0,
        "whyRight": "Có 4 nhóm chất: Carbohydrate, Lipid, Protein, Vitamin & muối khoáng.",
        "whyWrong": "Đừng quên vitamin và muối khoáng."
      },
      {
        "tag": "Sinh học",
        "q": "Đặc điểm nào của lá cây giúp tăng hiệu quả trao đổi khí?",
        "options": [
          "Lá dày và bề mặt nhỏ.",
          "Lá hình phiến mỏng, diện tích bề mặt lớn.",
          "Lá có lớp sáp cực dày bịt kín mọi khí khổng.",
          "Lá không có gân lá."
        ],
        "answer": 1,
        "whyRight": "Phiến mỏng, diện tích lớn giúp tăng khả năng khuếch tán khí.",
        "whyWrong": "Bịt kín khí khổng sẽ làm cây ngừng trao đổi khí."
      },
      {
        "tag": "Sinh học",
        "q": "Quá trình quang hợp ở cây xanh thải ra môi trường khí nào?",
        "options": [
          "Oxygen.",
          "Carbon dioxide.",
          "Nitrogen.",
          "Hydrogen."
        ],
        "answer": 0,
        "whyRight": "Quang hợp hấp thụ CO₂ và thải ra O₂.",
        "whyWrong": "Hô hấp mới thải ra CO₂."
      },
      {
        "tag": "Sinh học",
        "q": "Động vật hô hấp bằng hệ thống ống khí là:",
        "options": [
          "Chim bồ câu.",
          "Kiến.",
          "Cá chép.",
          "Chó."
        ],
        "answer": 1,
        "whyRight": "Kiến (côn trùng) hô hấp qua hệ thống ống khí.",
        "whyWrong": "Chim/chó dùng phổi, cá dùng mang."
      },
      {
        "tag": "Sinh học",
        "q": "Hai tế bào tạo thành khí khổng ở lá cây có hình dạng gì?",
        "options": [
          "Hình hạt đậu.",
          "Hình yên ngựa.",
          "Hình lõm hai mặt.",
          "Hình thoi."
        ],
        "answer": 0,
        "whyRight": "Tế bào khí khổng có hình hạt đậu.",
        "whyWrong": "Không nhầm với hình đĩa lõm 2 mặt (hồng cầu)."
      },
      {
        "tag": "Sinh học",
        "q": "Khí khổng phân bố nhiều nhất ở bộ phận nào của thực vật?",
        "options": [
          "Rễ cây.",
          "Thân cây.",
          "Lá cây.",
          "Quả chín."
        ],
        "answer": 2,
        "whyRight": "Khí khổng tập trung chủ yếu ở lá cây (nhiều ở mặt dưới).",
        "whyWrong": "Rễ không có khí khổng."
      }
    ],
    "essays": [
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "Vì sao vào ban đêm, chúng ta không nên để quá nhiều hoa hoặc cây xanh trong phòng ngủ đóng kín cửa?",
        "concepts": [
          {
            "label": "Ban đêm cây ngừng quang hợp",
            "points": 0.3,
            "synonyms": [
              "ngung quang hop",
              "khong quang hop",
              "khong co anh sang",
              "ban dem"
            ]
          },
          {
            "label": "Cây chỉ hô hấp: hấp thụ oxygen (O2)",
            "points": 0.35,
            "synonyms": [
              "ho hap",
              "hut oxygen",
              "lay oxi",
              "lay oxygen",
              "hut o2",
              "tieu thu o2",
              "tieu thu oxi"
            ]
          },
          {
            "label": "Thải khí carbon dioxide (CO2) làm thiếu khí thở/ngạt thở",
            "points": 0.35,
            "synonyms": [
              "thai co2",
              "carbon dioxide",
              "cacbonic",
              "thieu oxi",
              "ngat tho",
              "kho tho",
              "met moi"
            ]
          }
        ],
        "reference": "Ban đêm cây ngừng quang hợp, chỉ hô hấp hấp thụ O2 và thải CO2 gây thiếu khí thở trong phòng kín."
      },
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "Phân tích cấu trúc hóa học của phân tử nước và giải thích vì sao nước có tính phân cực.",
        "concepts": [
          {
            "label": "Gồm 1 nguyên tử oxygen (O) và 2 nguyên tử hydrogen (H)",
            "points": 0.35,
            "synonyms": [
              "1 o",
              "2 h",
              "mot oxygen",
              "hai hydrogen",
              "h2o",
              "1 oxi",
              "2 hidro"
            ]
          },
          {
            "label": "Liên kết cộng hóa trị",
            "points": 0.3,
            "synonyms": [
              "cong hoa tri",
              "dung chung electron"
            ]
          },
          {
            "label": "Oxygen hút electron mạnh hơn → O mang điện âm, H mang điện dương",
            "points": 0.35,
            "synonyms": [
              "hut electron",
              "lech ve phia oxygen",
              "mang dien am",
              "mang dien duong",
              "phan cuc"
            ]
          }
        ],
        "reference": "Phân tử H2O gồm 1 O liên kết cộng hóa trị với 2 H; O hút electron mạnh hơn nên mang điện âm một phần, H mang điện dương một phần."
      },
      {
        "tag": "Sinh học — Bài 29 (1,0đ)",
        "points": 1.0,
        "q": "Kể tên 4 nhóm chất dinh dưỡng chính cung cấp cho cơ thể động vật và nêu ngắn gọn vai trò của từng nhóm.",
        "concepts": [
          {
            "label": "Carbohydrate: năng lượng chính",
            "points": 0.25,
            "synonyms": [
              "carbohydrate",
              "duong bot",
              "tinh bot",
              "nang luong chinh",
              "cung cap nang luong"
            ]
          },
          {
            "label": "Lipid: dự trữ năng lượng, giữ ấm",
            "points": 0.25,
            "synonyms": [
              "lipid",
              "chat beo",
              "du tru",
              "cach nhiet",
              "giu am"
            ]
          },
          {
            "label": "Protein: cấu tạo, phát triển",
            "points": 0.25,
            "synonyms": [
              "protein",
              "chat dam",
              "xay dung",
              "cau tao te bao",
              "co bap",
              "phat trien"
            ]
          },
          {
            "label": "Vitamin & muối khoáng: điều hòa, bảo vệ",
            "points": 0.25,
            "synonyms": [
              "vitamin",
              "muoi khoang",
              "chat khoang",
              "dieu hoa",
              "bao ve co the",
              "khong sinh nang luong"
            ]
          }
        ],
        "reference": "4 nhóm: Carbohydrate (năng lượng chính), Lipid (dự trữ, giữ ấm), Protein (cấu tạo), Vitamin & muối khoáng (điều hòa, bảo vệ)."
      }
    ]
  },
  {
    "id": 8,
    "name": "Đề số 8",
    "mcq": [
      {
        "tag": "Hóa học",
        "q": "Kí hiệu hóa học của kim loại calcium là:",
        "options": [
          "Ca.",
          "Ba.",
          "Al.",
          "C."
        ],
        "answer": 0,
        "whyRight": "Calcium có kí hiệu Ca.",
        "whyWrong": "Ba là Barium, Al là Aluminium, C là Carbon."
      },
      {
        "tag": "Hóa học",
        "q": "Cách biểu diễn '4H' có nghĩa là:",
        "options": [
          "4 nguyên tố hydrogen.",
          "4 phân tử hydrogen.",
          "4 nguyên tử hydrogen.",
          "4 nguyên tử helium."
        ],
        "answer": 2,
        "whyRight": "Hệ số 4 đứng trước kí hiệu H chỉ 4 nguyên tử hydrogen.",
        "whyWrong": "Helium là He."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tử nhẹ nhất trong tự nhiên là:",
        "options": [
          "Hydrogen.",
          "Oxygen.",
          "Carbon.",
          "Iron."
        ],
        "answer": 0,
        "whyRight": "Hydrogen có khối lượng nguyên tử ≈ 1 amu, nhẹ nhất.",
        "whyWrong": "C=12, O=16, Fe=56."
      },
      {
        "tag": "Hóa học",
        "q": "Nhà khoa học người Nga có công lớn trong việc xây dựng bảng tuần hoàn các nguyên tố hóa học là:",
        "options": [
          "Dmitri I. Mendeleev.",
          "Ernest Rutherford.",
          "Niels Bohr.",
          "John Dalton."
        ],
        "answer": 0,
        "whyRight": "Mendeleev là nhà hóa học người Nga sáng lập bảng tuần hoàn.",
        "whyWrong": "Rutherford và Bohr nghiên cứu mô hình nguyên tử."
      },
      {
        "tag": "Hóa học",
        "q": "Trong bảng tuần hoàn, các nguyên tố hóa học được sắp xếp theo thứ tự tăng dần của:",
        "options": [
          "Khối lượng nguyên tử.",
          "Điện tích hạt nhân (số proton).",
          "Số hạt neutron.",
          "Tỉ khối."
        ],
        "answer": 1,
        "whyRight": "Nguyên tắc hiện đại sắp xếp theo chiều tăng dần điện tích hạt nhân.",
        "whyWrong": "Không phải khối lượng hay số neutron."
      },
      {
        "tag": "Hóa học",
        "q": "Các kim loại kiềm trong nhóm IA đều có số electron lớp ngoài cùng là:",
        "options": [
          "1.",
          "2.",
          "3.",
          "7."
        ],
        "answer": 0,
        "whyRight": "Số thứ tự nhóm A bằng số electron lớp ngoài cùng → 1.",
        "whyWrong": "Nhóm VIIA mới có 7e lớp ngoài."
      },
      {
        "tag": "Hóa học",
        "q": "Hạt mang điện tích dương trong nguyên tử là:",
        "options": [
          "Electron.",
          "Neutron.",
          "Proton.",
          "Hạt nhân và vỏ nguyên tử."
        ],
        "answer": 2,
        "whyRight": "Proton mang điện tích dương (+).",
        "whyWrong": "Electron mang điện âm (-), neutron không mang điện."
      },
      {
        "tag": "Hóa học",
        "q": "Một đơn vị khối lượng nguyên tử (1 amu) có giá trị bằng:",
        "options": [
          "1/12 khối lượng của một nguyên tử carbon.",
          "1/16 khối lượng của một nguyên tử oxygen.",
          "1/32 khối lượng của một nguyên tử sulfur.",
          "1/10 khối lượng của một nguyên tử boron."
        ],
        "answer": 0,
        "whyRight": "Theo quy ước quốc tế, 1 amu = 1/12 khối lượng nguyên tử carbon-12.",
        "whyWrong": "Không dùng oxygen, sulfur hay boron làm chuẩn."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tử X có 19 proton. Số hạt electron trong nguyên tử X là:",
        "options": [
          "17.",
          "18.",
          "19.",
          "20."
        ],
        "answer": 2,
        "whyRight": "Nguyên tử trung hòa về điện nên số electron = số proton = 19.",
        "whyWrong": "Số e luôn bằng số p trong nguyên tử."
      },
      {
        "tag": "Hóa học",
        "q": "Trong hạt nhân nguyên tử fluorine có 9 proton. Số electron ở lớp ngoài cùng của vỏ nguyên tử fluorine là:",
        "options": [
          "2.",
          "5.",
          "7.",
          "8."
        ],
        "answer": 2,
        "whyRight": "Cấu hình electron theo lớp của F (Z=9) là 2, 7 → lớp ngoài cùng có 7 electron.",
        "whyWrong": "Lớp 1 có 2 electron, lớp 2 còn lại 9 - 2 = 7."
      },
      {
        "tag": "Vật lí",
        "q": "Camera bắn tốc độ ghi nhận một ô tô đi qua hai vạch mốc cách nhau 10 m trong 0,5 s. Tốc độ của ô tô là:",
        "options": [
          "5 m/s.",
          "10 m/s.",
          "20 m/s.",
          "25 m/s."
        ],
        "answer": 2,
        "whyRight": "v = s / t = 10 / 0,5 = 20 m/s.",
        "whyWrong": "Lấy s chia t, không nhân."
      },
      {
        "tag": "Vật lí",
        "q": "Khi hai ô tô giống hệt nhau chạy trên cùng một đoạn đường nhưng xe 1 chạy nhanh hơn xe 2, thì khi phanh gấp:",
        "options": [
          "Xe 1 có quãng đường phanh ngắn hơn xe 2.",
          "Xe 1 có quãng đường phanh dài hơn xe 2.",
          "Hai xe có quãng đường phanh bằng nhau.",
          "Xe 1 dừng lại ngay lập tức."
        ],
        "answer": 1,
        "whyRight": "Tốc độ càng lớn thì quãng đường phanh càng dài, khó tránh va chạm hơn.",
        "whyWrong": "Xe nhanh không thể dừng ngắn hơn."
      },
      {
        "tag": "Vật lí",
        "q": "Đặc điểm chung của mọi nguồn âm khi đang phát ra âm thanh là:",
        "options": [
          "Đều đứng yên.",
          "Đều bị biến dạng vĩnh viễn.",
          "Đều dao động.",
          "Đều phát sáng."
        ],
        "answer": 2,
        "whyRight": "Mọi nguồn âm đều dao động.",
        "whyWrong": "Đứng yên không phát âm."
      },
      {
        "tag": "Vật lí",
        "q": "Sóng âm truyền đi trong môi trường xung quanh theo hướng nào?",
        "options": [
          "Chỉ theo phương thẳng đứng.",
          "Chỉ theo phương nằm ngang.",
          "Theo mọi phương.",
          "Chỉ truyền thẳng từ trên xuống dưới."
        ],
        "answer": 2,
        "whyRight": "Sóng âm lan truyền theo mọi phương ra môi trường xung quanh.",
        "whyWrong": "Không giới hạn một phương."
      },
      {
        "tag": "Vật lí",
        "q": "Khi một người thổi sáo, âm thanh phát ra chủ yếu là do sự dao động của:",
        "options": [
          "Cột không khí bên trong ống sáo.",
          "Thân sáo bằng trúc.",
          "Lỗ thổi của cây sáo.",
          "Các ngón tay bấm lỗ sáo."
        ],
        "answer": 0,
        "whyRight": "Cột không khí trong ống sáo dao động tạo ra âm thanh.",
        "whyWrong": "Thân sáo không dao động chính."
      },
      {
        "tag": "Vật lí",
        "q": "Hai bạn học sinh chơi 'điện thoại cốc giấy' nối bằng dây chỉ căng. Hiện tượng này chứng minh sóng âm truyền được trong môi trường:",
        "options": [
          "Chân không.",
          "Chất rắn.",
          "Chỉ trong chất khí.",
          "Chỉ trong chất lỏng."
        ],
        "answer": 1,
        "whyRight": "Đáy cốc và sợi dây là chất rắn truyền âm.",
        "whyWrong": "Không phải chân không."
      },
      {
        "tag": "Vật lí",
        "q": "Đồ thị quãng đường – thời gian mô tả:",
        "options": [
          "Liên hệ giữa quãng đường đi được của vật và thời gian.",
          "Liên hệ giữa vận tốc của vật và thời gian.",
          "Liên hệ giữa hướng chuyển động và thời gian.",
          "Liên hệ giữa vận tốc và hướng chuyển động."
        ],
        "answer": 0,
        "whyRight": "Đồ thị s–t mô tả quãng đường đi được theo thời gian.",
        "whyWrong": "Không trực tiếp biểu diễn vận tốc hay hướng đi."
      },
      {
        "tag": "Vật lí",
        "q": "Đồ thị quãng đường – thời gian của một vật đứng yên có dạng là:",
        "options": [
          "Đường thẳng song song với trục thời gian.",
          "Đường thẳng nằm nghiêng so với trục thời gian.",
          "Đường cong đi lên.",
          "Đường gấp khúc."
        ],
        "answer": 0,
        "whyRight": "Khi vật đứng yên, quãng đường không đổi theo thời gian nên đường đồ thị nằm ngang.",
        "whyWrong": "Đường nằm nghiêng là chuyển động đều."
      },
      {
        "tag": "Vật lí",
        "q": "Từ đồ thị quãng đường – thời gian, ta KHÔNG thể xác định được thông tin nào?",
        "options": [
          "Thời gian chuyển động.",
          "Quãng đường đi được.",
          "Tốc độ chuyển động.",
          "Hướng chuyển động."
        ],
        "answer": 3,
        "whyRight": "Đồ thị s–t không biểu diễn hướng chuyển động (Đông, Tây, Nam, Bắc).",
        "whyWrong": "Có thể đọc s, t và tính v = s/t."
      },
      {
        "tag": "Vật lí",
        "q": "Thiết bị cảnh sát giao thông dùng để đo tốc độ của xe ô tô là:",
        "options": [
          "Đồng hồ bấm giây.",
          "Thước dây.",
          "Súng bắn tốc độ.",
          "Đồng hồ đo quãng đường."
        ],
        "answer": 2,
        "whyRight": "Súng bắn tốc độ đo tốc độ phương tiện nhanh và chính xác.",
        "whyWrong": "Thước dây và đồng hồ bấm giây không dùng trên đường cao tốc."
      },
      {
        "tag": "Sinh học",
        "q": "Ở động vật có mấy nhóm chất dinh dưỡng chính?",
        "options": [
          "4.",
          "3.",
          "2.",
          "1."
        ],
        "answer": 0,
        "whyRight": "Có 4 nhóm chất: Carbohydrate, Lipid, Protein, Vitamin & muối khoáng.",
        "whyWrong": "Đừng quên vitamin và muối khoáng."
      },
      {
        "tag": "Sinh học",
        "q": "Đặc điểm nào của lá cây giúp tăng hiệu quả trao đổi khí?",
        "options": [
          "Lá dày và bề mặt nhỏ.",
          "Lá hình phiến mỏng, diện tích bề mặt lớn.",
          "Lá có lớp sáp cực dày bịt kín mọi khí khổng.",
          "Lá không có gân lá."
        ],
        "answer": 1,
        "whyRight": "Phiến mỏng, diện tích lớn giúp tăng khả năng khuếch tán khí.",
        "whyWrong": "Bịt kín khí khổng sẽ làm cây ngừng trao đổi khí."
      },
      {
        "tag": "Sinh học",
        "q": "Quá trình quang hợp ở cây xanh thải ra môi trường khí nào?",
        "options": [
          "Oxygen.",
          "Carbon dioxide.",
          "Nitrogen.",
          "Hydrogen."
        ],
        "answer": 0,
        "whyRight": "Quang hợp hấp thụ CO₂ và thải ra O₂.",
        "whyWrong": "Hô hấp mới thải ra CO₂."
      },
      {
        "tag": "Sinh học",
        "q": "Động vật hô hấp bằng hệ thống ống khí là:",
        "options": [
          "Chim bồ câu.",
          "Kiến.",
          "Cá chép.",
          "Chó."
        ],
        "answer": 1,
        "whyRight": "Kiến (côn trùng) hô hấp qua hệ thống ống khí.",
        "whyWrong": "Chim/chó dùng phổi, cá dùng mang."
      },
      {
        "tag": "Sinh học",
        "q": "Hai tế bào tạo thành khí khổng ở lá cây có hình dạng gì?",
        "options": [
          "Hình hạt đậu.",
          "Hình yên ngựa.",
          "Hình lõm hai mặt.",
          "Hình thoi."
        ],
        "answer": 0,
        "whyRight": "Tế bào khí khổng có hình hạt đậu.",
        "whyWrong": "Không nhầm với hình đĩa lõm 2 mặt (hồng cầu)."
      },
      {
        "tag": "Sinh học",
        "q": "Khí khổng phân bố nhiều nhất ở bộ phận nào của thực vật?",
        "options": [
          "Rễ cây.",
          "Thân cây.",
          "Lá cây.",
          "Quả chín."
        ],
        "answer": 2,
        "whyRight": "Khí khổng tập trung chủ yếu ở lá cây (nhiều ở mặt dưới).",
        "whyWrong": "Rễ không có khí khổng."
      },
      {
        "tag": "Sinh học",
        "q": "Vai trò nào dưới đây KHÔNG phải là vai trò của vitamin?",
        "options": [
          "Là thành phần thiết yếu cấu tạo tế bào.",
          "Tham gia vào quá trình trao đổi chất.",
          "Bảo vệ tế bào và cơ thể.",
          "Cung cấp và dự trữ năng lượng."
        ],
        "answer": 3,
        "whyRight": "Vitamin không cung cấp hay dự trữ năng lượng.",
        "whyWrong": "Carbohydrate, lipid, protein mới cung cấp năng lượng."
      },
      {
        "tag": "Sinh học",
        "q": "Trẻ em bị bệnh còi xương là do cơ thể thiếu vitamin nào?",
        "options": [
          "Vitamin A.",
          "Vitamin C.",
          "Vitamin B.",
          "Vitamin D."
        ],
        "answer": 3,
        "whyRight": "Thiếu vitamin D làm giảm hấp thụ canxi, gây còi xương.",
        "whyWrong": "Thiếu A gây quáng gà, thiếu C gây chảy máu chân răng."
      }
    ],
    "essays": [
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "Phân tích cấu trúc hóa học của phân tử nước và giải thích vì sao nước có tính phân cực.",
        "concepts": [
          {
            "label": "Gồm 1 nguyên tử oxygen (O) và 2 nguyên tử hydrogen (H)",
            "points": 0.35,
            "synonyms": [
              "1 o",
              "2 h",
              "mot oxygen",
              "hai hydrogen",
              "h2o",
              "1 oxi",
              "2 hidro"
            ]
          },
          {
            "label": "Liên kết cộng hóa trị",
            "points": 0.3,
            "synonyms": [
              "cong hoa tri",
              "dung chung electron"
            ]
          },
          {
            "label": "Oxygen hút electron mạnh hơn → O mang điện âm, H mang điện dương",
            "points": 0.35,
            "synonyms": [
              "hut electron",
              "lech ve phia oxygen",
              "mang dien am",
              "mang dien duong",
              "phan cuc"
            ]
          }
        ],
        "reference": "Phân tử H2O gồm 1 O liên kết cộng hóa trị với 2 H; O hút electron mạnh hơn nên mang điện âm một phần, H mang điện dương một phần."
      },
      {
        "tag": "Sinh học — Bài 29 (1,0đ)",
        "points": 1.0,
        "q": "Kể tên 4 nhóm chất dinh dưỡng chính cung cấp cho cơ thể động vật và nêu ngắn gọn vai trò của từng nhóm.",
        "concepts": [
          {
            "label": "Carbohydrate: năng lượng chính",
            "points": 0.25,
            "synonyms": [
              "carbohydrate",
              "duong bot",
              "tinh bot",
              "nang luong chinh",
              "cung cap nang luong"
            ]
          },
          {
            "label": "Lipid: dự trữ năng lượng, giữ ấm",
            "points": 0.25,
            "synonyms": [
              "lipid",
              "chat beo",
              "du tru",
              "cach nhiet",
              "giu am"
            ]
          },
          {
            "label": "Protein: cấu tạo, phát triển",
            "points": 0.25,
            "synonyms": [
              "protein",
              "chat dam",
              "xay dung",
              "cau tao te bao",
              "co bap",
              "phat trien"
            ]
          },
          {
            "label": "Vitamin & muối khoáng: điều hòa, bảo vệ",
            "points": 0.25,
            "synonyms": [
              "vitamin",
              "muoi khoang",
              "chat khoang",
              "dieu hoa",
              "bao ve co the",
              "khong sinh nang luong"
            ]
          }
        ],
        "reference": "4 nhóm: Carbohydrate (năng lượng chính), Lipid (dự trữ, giữ ấm), Protein (cấu tạo), Vitamin & muối khoáng (điều hòa, bảo vệ)."
      },
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "Giải thích vì sao khi bị sốt cao hoặc tiêu chảy kéo dài, người bệnh cần được bù nước và chất điện giải kịp thời?",
        "concepts": [
          {
            "label": "Mất nhiều nước và muối khoáng/điện giải",
            "points": 0.35,
            "synonyms": [
              "mat nuoc",
              "muoi khoang",
              "dien giai",
              "mo hoi"
            ]
          },
          {
            "label": "Nước là môi trường trao đổi chất và điều hòa thân nhiệt",
            "points": 0.35,
            "synonyms": [
              "trao doi chat",
              "dieu hoa than nhiet",
              "than nhiet",
              "van chuyen"
            ]
          },
          {
            "label": "Tránh kiệt sức, rối loạn cơ thể",
            "points": 0.3,
            "synonyms": [
              "kiet suc",
              "roi loan",
              "nguy hiem",
              "tinh tao",
              "phuc hoi",
              "oresol"
            ]
          }
        ],
        "reference": "Sốt cao/tiêu chảy làm mất nước và điện giải; bù kịp thời giúp ổn định thân nhiệt, trao đổi chất và tránh kiệt sức."
      }
    ]
  },
  {
    "id": 9,
    "name": "Đề số 9",
    "mcq": [
      {
        "tag": "Hóa học",
        "q": "Nguyên tử nhẹ nhất trong tự nhiên là:",
        "options": [
          "Hydrogen.",
          "Oxygen.",
          "Carbon.",
          "Iron."
        ],
        "answer": 0,
        "whyRight": "Hydrogen có khối lượng nguyên tử ≈ 1 amu, nhẹ nhất.",
        "whyWrong": "C=12, O=16, Fe=56."
      },
      {
        "tag": "Hóa học",
        "q": "Nhà khoa học người Nga có công lớn trong việc xây dựng bảng tuần hoàn các nguyên tố hóa học là:",
        "options": [
          "Dmitri I. Mendeleev.",
          "Ernest Rutherford.",
          "Niels Bohr.",
          "John Dalton."
        ],
        "answer": 0,
        "whyRight": "Mendeleev là nhà hóa học người Nga sáng lập bảng tuần hoàn.",
        "whyWrong": "Rutherford và Bohr nghiên cứu mô hình nguyên tử."
      },
      {
        "tag": "Hóa học",
        "q": "Trong bảng tuần hoàn, các nguyên tố hóa học được sắp xếp theo thứ tự tăng dần của:",
        "options": [
          "Khối lượng nguyên tử.",
          "Điện tích hạt nhân (số proton).",
          "Số hạt neutron.",
          "Tỉ khối."
        ],
        "answer": 1,
        "whyRight": "Nguyên tắc hiện đại sắp xếp theo chiều tăng dần điện tích hạt nhân.",
        "whyWrong": "Không phải khối lượng hay số neutron."
      },
      {
        "tag": "Hóa học",
        "q": "Các kim loại kiềm trong nhóm IA đều có số electron lớp ngoài cùng là:",
        "options": [
          "1.",
          "2.",
          "3.",
          "7."
        ],
        "answer": 0,
        "whyRight": "Số thứ tự nhóm A bằng số electron lớp ngoài cùng → 1.",
        "whyWrong": "Nhóm VIIA mới có 7e lớp ngoài."
      },
      {
        "tag": "Hóa học",
        "q": "Hạt mang điện tích dương trong nguyên tử là:",
        "options": [
          "Electron.",
          "Neutron.",
          "Proton.",
          "Hạt nhân và vỏ nguyên tử."
        ],
        "answer": 2,
        "whyRight": "Proton mang điện tích dương (+).",
        "whyWrong": "Electron mang điện âm (-), neutron không mang điện."
      },
      {
        "tag": "Hóa học",
        "q": "Một đơn vị khối lượng nguyên tử (1 amu) có giá trị bằng:",
        "options": [
          "1/12 khối lượng của một nguyên tử carbon.",
          "1/16 khối lượng của một nguyên tử oxygen.",
          "1/32 khối lượng của một nguyên tử sulfur.",
          "1/10 khối lượng của một nguyên tử boron."
        ],
        "answer": 0,
        "whyRight": "Theo quy ước quốc tế, 1 amu = 1/12 khối lượng nguyên tử carbon-12.",
        "whyWrong": "Không dùng oxygen, sulfur hay boron làm chuẩn."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tử X có 19 proton. Số hạt electron trong nguyên tử X là:",
        "options": [
          "17.",
          "18.",
          "19.",
          "20."
        ],
        "answer": 2,
        "whyRight": "Nguyên tử trung hòa về điện nên số electron = số proton = 19.",
        "whyWrong": "Số e luôn bằng số p trong nguyên tử."
      },
      {
        "tag": "Hóa học",
        "q": "Trong hạt nhân nguyên tử fluorine có 9 proton. Số electron ở lớp ngoài cùng của vỏ nguyên tử fluorine là:",
        "options": [
          "2.",
          "5.",
          "7.",
          "8."
        ],
        "answer": 2,
        "whyRight": "Cấu hình electron theo lớp của F (Z=9) là 2, 7 → lớp ngoài cùng có 7 electron.",
        "whyWrong": "Lớp 1 có 2 electron, lớp 2 còn lại 9 - 2 = 7."
      },
      {
        "tag": "Hóa học",
        "q": "Kí hiệu hóa học của nguyên tố chlorine là:",
        "options": [
          "CL.",
          "cl.",
          "Cl.",
          "cL."
        ],
        "answer": 2,
        "whyRight": "Quy tắc viết kí hiệu hóa học: chữ cái đầu viết hoa, chữ sau viết thường → Cl.",
        "whyWrong": "Các cách viết khác sai quy tắc hoa/thường."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tố hóa học là tập hợp những nguyên tử cùng loại có cùng:",
        "options": [
          "Số neutron trong hạt nhân.",
          "Số proton trong hạt nhân.",
          "Số electron ở lớp ngoài cùng.",
          "Khối lượng nguyên tử."
        ],
        "answer": 1,
        "whyRight": "Số proton là số đặc trưng cho mỗi nguyên tố hóa học.",
        "whyWrong": "Cùng nguyên tố có thể khác số neutron."
      },
      {
        "tag": "Vật lí",
        "q": "Đặc điểm chung của mọi nguồn âm khi đang phát ra âm thanh là:",
        "options": [
          "Đều đứng yên.",
          "Đều bị biến dạng vĩnh viễn.",
          "Đều dao động.",
          "Đều phát sáng."
        ],
        "answer": 2,
        "whyRight": "Mọi nguồn âm đều dao động.",
        "whyWrong": "Đứng yên không phát âm."
      },
      {
        "tag": "Vật lí",
        "q": "Sóng âm truyền đi trong môi trường xung quanh theo hướng nào?",
        "options": [
          "Chỉ theo phương thẳng đứng.",
          "Chỉ theo phương nằm ngang.",
          "Theo mọi phương.",
          "Chỉ truyền thẳng từ trên xuống dưới."
        ],
        "answer": 2,
        "whyRight": "Sóng âm lan truyền theo mọi phương ra môi trường xung quanh.",
        "whyWrong": "Không giới hạn một phương."
      },
      {
        "tag": "Vật lí",
        "q": "Khi một người thổi sáo, âm thanh phát ra chủ yếu là do sự dao động của:",
        "options": [
          "Cột không khí bên trong ống sáo.",
          "Thân sáo bằng trúc.",
          "Lỗ thổi của cây sáo.",
          "Các ngón tay bấm lỗ sáo."
        ],
        "answer": 0,
        "whyRight": "Cột không khí trong ống sáo dao động tạo ra âm thanh.",
        "whyWrong": "Thân sáo không dao động chính."
      },
      {
        "tag": "Vật lí",
        "q": "Hai bạn học sinh chơi 'điện thoại cốc giấy' nối bằng dây chỉ căng. Hiện tượng này chứng minh sóng âm truyền được trong môi trường:",
        "options": [
          "Chân không.",
          "Chất rắn.",
          "Chỉ trong chất khí.",
          "Chỉ trong chất lỏng."
        ],
        "answer": 1,
        "whyRight": "Đáy cốc và sợi dây là chất rắn truyền âm.",
        "whyWrong": "Không phải chân không."
      },
      {
        "tag": "Vật lí",
        "q": "Đồ thị quãng đường – thời gian mô tả:",
        "options": [
          "Liên hệ giữa quãng đường đi được của vật và thời gian.",
          "Liên hệ giữa vận tốc của vật và thời gian.",
          "Liên hệ giữa hướng chuyển động và thời gian.",
          "Liên hệ giữa vận tốc và hướng chuyển động."
        ],
        "answer": 0,
        "whyRight": "Đồ thị s–t mô tả quãng đường đi được theo thời gian.",
        "whyWrong": "Không trực tiếp biểu diễn vận tốc hay hướng đi."
      },
      {
        "tag": "Vật lí",
        "q": "Đồ thị quãng đường – thời gian của một vật đứng yên có dạng là:",
        "options": [
          "Đường thẳng song song với trục thời gian.",
          "Đường thẳng nằm nghiêng so với trục thời gian.",
          "Đường cong đi lên.",
          "Đường gấp khúc."
        ],
        "answer": 0,
        "whyRight": "Khi vật đứng yên, quãng đường không đổi theo thời gian nên đường đồ thị nằm ngang.",
        "whyWrong": "Đường nằm nghiêng là chuyển động đều."
      },
      {
        "tag": "Vật lí",
        "q": "Từ đồ thị quãng đường – thời gian, ta KHÔNG thể xác định được thông tin nào?",
        "options": [
          "Thời gian chuyển động.",
          "Quãng đường đi được.",
          "Tốc độ chuyển động.",
          "Hướng chuyển động."
        ],
        "answer": 3,
        "whyRight": "Đồ thị s–t không biểu diễn hướng chuyển động (Đông, Tây, Nam, Bắc).",
        "whyWrong": "Có thể đọc s, t và tính v = s/t."
      },
      {
        "tag": "Vật lí",
        "q": "Thiết bị cảnh sát giao thông dùng để đo tốc độ của xe ô tô là:",
        "options": [
          "Đồng hồ bấm giây.",
          "Thước dây.",
          "Súng bắn tốc độ.",
          "Đồng hồ đo quãng đường."
        ],
        "answer": 2,
        "whyRight": "Súng bắn tốc độ đo tốc độ phương tiện nhanh và chính xác.",
        "whyWrong": "Thước dây và đồng hồ bấm giây không dùng trên đường cao tốc."
      },
      {
        "tag": "Vật lí",
        "q": "Theo quy tắc '3 giây' khi đi xe trên đường cao tốc, công thức tính khoảng cách an toàn là:",
        "options": [
          "Tốc độ (m/s) + 3 (s).",
          "Tốc độ (m/s) – 3 (s).",
          "Tốc độ (m/s) × 3 (s).",
          "Tốc độ (m/s) : 3 (s)."
        ],
        "answer": 2,
        "whyRight": "Khoảng cách an toàn (m) = tốc độ (m/s) × 3 (s).",
        "whyWrong": "Đừng nhầm phép nhân với cộng/trừ/chia."
      },
      {
        "tag": "Vật lí",
        "q": "Phát biểu nào sau đây KHÔNG đúng về khoảng cách an toàn?",
        "options": [
          "Tốc độ càng cao thì khoảng cách an toàn phải giữ càng lớn.",
          "Khi trời mưa hoặc đường trơn, lái xe nên giảm khoảng cách an toàn.",
          "Khoảng cách an toàn đủ để người lái phản ứng kịp thời.",
          "Khoảng cách an toàn tối thiểu được quy định bởi Luật Giao thông đường bộ."
        ],
        "answer": 1,
        "whyRight": "Khi trời mưa đường trơn, phải TĂNG khoảng cách an toàn, không được giảm.",
        "whyWrong": "Các phát biểu còn lại đều đúng."
      },
      {
        "tag": "Sinh học",
        "q": "Quá trình quang hợp ở cây xanh thải ra môi trường khí nào?",
        "options": [
          "Oxygen.",
          "Carbon dioxide.",
          "Nitrogen.",
          "Hydrogen."
        ],
        "answer": 0,
        "whyRight": "Quang hợp hấp thụ CO₂ và thải ra O₂.",
        "whyWrong": "Hô hấp mới thải ra CO₂."
      },
      {
        "tag": "Sinh học",
        "q": "Động vật hô hấp bằng hệ thống ống khí là:",
        "options": [
          "Chim bồ câu.",
          "Kiến.",
          "Cá chép.",
          "Chó."
        ],
        "answer": 1,
        "whyRight": "Kiến (côn trùng) hô hấp qua hệ thống ống khí.",
        "whyWrong": "Chim/chó dùng phổi, cá dùng mang."
      },
      {
        "tag": "Sinh học",
        "q": "Hai tế bào tạo thành khí khổng ở lá cây có hình dạng gì?",
        "options": [
          "Hình hạt đậu.",
          "Hình yên ngựa.",
          "Hình lõm hai mặt.",
          "Hình thoi."
        ],
        "answer": 0,
        "whyRight": "Tế bào khí khổng có hình hạt đậu.",
        "whyWrong": "Không nhầm với hình đĩa lõm 2 mặt (hồng cầu)."
      },
      {
        "tag": "Sinh học",
        "q": "Khí khổng phân bố nhiều nhất ở bộ phận nào của thực vật?",
        "options": [
          "Rễ cây.",
          "Thân cây.",
          "Lá cây.",
          "Quả chín."
        ],
        "answer": 2,
        "whyRight": "Khí khổng tập trung chủ yếu ở lá cây (nhiều ở mặt dưới).",
        "whyWrong": "Rễ không có khí khổng."
      },
      {
        "tag": "Sinh học",
        "q": "Vai trò nào dưới đây KHÔNG phải là vai trò của vitamin?",
        "options": [
          "Là thành phần thiết yếu cấu tạo tế bào.",
          "Tham gia vào quá trình trao đổi chất.",
          "Bảo vệ tế bào và cơ thể.",
          "Cung cấp và dự trữ năng lượng."
        ],
        "answer": 3,
        "whyRight": "Vitamin không cung cấp hay dự trữ năng lượng.",
        "whyWrong": "Carbohydrate, lipid, protein mới cung cấp năng lượng."
      },
      {
        "tag": "Sinh học",
        "q": "Trẻ em bị bệnh còi xương là do cơ thể thiếu vitamin nào?",
        "options": [
          "Vitamin A.",
          "Vitamin C.",
          "Vitamin B.",
          "Vitamin D."
        ],
        "answer": 3,
        "whyRight": "Thiếu vitamin D làm giảm hấp thụ canxi, gây còi xương.",
        "whyWrong": "Thiếu A gây quáng gà, thiếu C gây chảy máu chân răng."
      },
      {
        "tag": "Sinh học",
        "q": "Loại liên kết giữa nguyên tử oxygen và nguyên tử hydrogen trong phân tử nước là:",
        "options": [
          "Liên kết cộng hóa trị.",
          "Liên kết tĩnh điện.",
          "Liên kết trái dấu.",
          "Liên kết kim loại."
        ],
        "answer": 0,
        "whyRight": "Trong phân tử H₂O, H và O liên kết cộng hóa trị phân cực.",
        "whyWrong": "Không phải liên kết ion/tĩnh điện hay kim loại."
      },
      {
        "tag": "Sinh học",
        "q": "Ở người, trình tự đường đi của không khí từ môi trường ngoài vào phổi là:",
        "options": [
          "Khoang mũi → phế quản → khí quản → phế nang.",
          "Khoang mũi → khí quản → phế nang → phế quản.",
          "Khoang mũi → khí quản → phế quản → phế nang.",
          "Khoang mũi → phế quản → phế nang → khí quản."
        ],
        "answer": 2,
        "whyRight": "Đường đi chuẩn: Khoang mũi → khí quản → phế quản → phế nang.",
        "whyWrong": "Khí quản luôn đứng trước phế quản."
      }
    ],
    "essays": [
      {
        "tag": "Sinh học — Bài 29 (1,0đ)",
        "points": 1.0,
        "q": "Kể tên 4 nhóm chất dinh dưỡng chính cung cấp cho cơ thể động vật và nêu ngắn gọn vai trò của từng nhóm.",
        "concepts": [
          {
            "label": "Carbohydrate: năng lượng chính",
            "points": 0.25,
            "synonyms": [
              "carbohydrate",
              "duong bot",
              "tinh bot",
              "nang luong chinh",
              "cung cap nang luong"
            ]
          },
          {
            "label": "Lipid: dự trữ năng lượng, giữ ấm",
            "points": 0.25,
            "synonyms": [
              "lipid",
              "chat beo",
              "du tru",
              "cach nhiet",
              "giu am"
            ]
          },
          {
            "label": "Protein: cấu tạo, phát triển",
            "points": 0.25,
            "synonyms": [
              "protein",
              "chat dam",
              "xay dung",
              "cau tao te bao",
              "co bap",
              "phat trien"
            ]
          },
          {
            "label": "Vitamin & muối khoáng: điều hòa, bảo vệ",
            "points": 0.25,
            "synonyms": [
              "vitamin",
              "muoi khoang",
              "chat khoang",
              "dieu hoa",
              "bao ve co the",
              "khong sinh nang luong"
            ]
          }
        ],
        "reference": "4 nhóm: Carbohydrate (năng lượng chính), Lipid (dự trữ, giữ ấm), Protein (cấu tạo), Vitamin & muối khoáng (điều hòa, bảo vệ)."
      },
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "Giải thích vì sao khi bị sốt cao hoặc tiêu chảy kéo dài, người bệnh cần được bù nước và chất điện giải kịp thời?",
        "concepts": [
          {
            "label": "Mất nhiều nước và muối khoáng/điện giải",
            "points": 0.35,
            "synonyms": [
              "mat nuoc",
              "muoi khoang",
              "dien giai",
              "mo hoi"
            ]
          },
          {
            "label": "Nước là môi trường trao đổi chất và điều hòa thân nhiệt",
            "points": 0.35,
            "synonyms": [
              "trao doi chat",
              "dieu hoa than nhiet",
              "than nhiet",
              "van chuyen"
            ]
          },
          {
            "label": "Tránh kiệt sức, rối loạn cơ thể",
            "points": 0.3,
            "synonyms": [
              "kiet suc",
              "roi loan",
              "nguy hiem",
              "tinh tao",
              "phuc hoi",
              "oresol"
            ]
          }
        ],
        "reference": "Sốt cao/tiêu chảy làm mất nước và điện giải; bù kịp thời giúp ổn định thân nhiệt, trao đổi chất và tránh kiệt sức."
      },
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "So sánh cơ chế đóng, mở của khí khổng ở lá cây khi tế bào khí khổng no nước và khi thiếu nước.",
        "concepts": [
          {
            "label": "Khi no nước: khí khổng mở",
            "points": 0.5,
            "synonyms": [
              "no nuoc",
              "khong mo",
              "khi khong mo",
              "thanh mong",
              "mo rong"
            ]
          },
          {
            "label": "Khi thiếu nước: khí khổng đóng hạn chế mất nước",
            "points": 0.5,
            "synonyms": [
              "thieu nuoc",
              "xep xuong",
              "khong dong",
              "khi khong dong",
              "han che mat nuoc",
              "dong lai"
            ]
          }
        ],
        "reference": "No nước → khí khổng mở; thiếu nước → khí khổng đóng để hạn chế thoát hơi nước."
      }
    ]
  },
  {
    "id": 10,
    "name": "Đề số 10",
    "mcq": [
      {
        "tag": "Hóa học",
        "q": "Trong bảng tuần hoàn, các nguyên tố hóa học được sắp xếp theo thứ tự tăng dần của:",
        "options": [
          "Khối lượng nguyên tử.",
          "Điện tích hạt nhân (số proton).",
          "Số hạt neutron.",
          "Tỉ khối."
        ],
        "answer": 1,
        "whyRight": "Nguyên tắc hiện đại sắp xếp theo chiều tăng dần điện tích hạt nhân.",
        "whyWrong": "Không phải khối lượng hay số neutron."
      },
      {
        "tag": "Hóa học",
        "q": "Các kim loại kiềm trong nhóm IA đều có số electron lớp ngoài cùng là:",
        "options": [
          "1.",
          "2.",
          "3.",
          "7."
        ],
        "answer": 0,
        "whyRight": "Số thứ tự nhóm A bằng số electron lớp ngoài cùng → 1.",
        "whyWrong": "Nhóm VIIA mới có 7e lớp ngoài."
      },
      {
        "tag": "Hóa học",
        "q": "Hạt mang điện tích dương trong nguyên tử là:",
        "options": [
          "Electron.",
          "Neutron.",
          "Proton.",
          "Hạt nhân và vỏ nguyên tử."
        ],
        "answer": 2,
        "whyRight": "Proton mang điện tích dương (+).",
        "whyWrong": "Electron mang điện âm (-), neutron không mang điện."
      },
      {
        "tag": "Hóa học",
        "q": "Một đơn vị khối lượng nguyên tử (1 amu) có giá trị bằng:",
        "options": [
          "1/12 khối lượng của một nguyên tử carbon.",
          "1/16 khối lượng của một nguyên tử oxygen.",
          "1/32 khối lượng của một nguyên tử sulfur.",
          "1/10 khối lượng của một nguyên tử boron."
        ],
        "answer": 0,
        "whyRight": "Theo quy ước quốc tế, 1 amu = 1/12 khối lượng nguyên tử carbon-12.",
        "whyWrong": "Không dùng oxygen, sulfur hay boron làm chuẩn."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tử X có 19 proton. Số hạt electron trong nguyên tử X là:",
        "options": [
          "17.",
          "18.",
          "19.",
          "20."
        ],
        "answer": 2,
        "whyRight": "Nguyên tử trung hòa về điện nên số electron = số proton = 19.",
        "whyWrong": "Số e luôn bằng số p trong nguyên tử."
      },
      {
        "tag": "Hóa học",
        "q": "Trong hạt nhân nguyên tử fluorine có 9 proton. Số electron ở lớp ngoài cùng của vỏ nguyên tử fluorine là:",
        "options": [
          "2.",
          "5.",
          "7.",
          "8."
        ],
        "answer": 2,
        "whyRight": "Cấu hình electron theo lớp của F (Z=9) là 2, 7 → lớp ngoài cùng có 7 electron.",
        "whyWrong": "Lớp 1 có 2 electron, lớp 2 còn lại 9 - 2 = 7."
      },
      {
        "tag": "Hóa học",
        "q": "Kí hiệu hóa học của nguyên tố chlorine là:",
        "options": [
          "CL.",
          "cl.",
          "Cl.",
          "cL."
        ],
        "answer": 2,
        "whyRight": "Quy tắc viết kí hiệu hóa học: chữ cái đầu viết hoa, chữ sau viết thường → Cl.",
        "whyWrong": "Các cách viết khác sai quy tắc hoa/thường."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tố hóa học là tập hợp những nguyên tử cùng loại có cùng:",
        "options": [
          "Số neutron trong hạt nhân.",
          "Số proton trong hạt nhân.",
          "Số electron ở lớp ngoài cùng.",
          "Khối lượng nguyên tử."
        ],
        "answer": 1,
        "whyRight": "Số proton là số đặc trưng cho mỗi nguyên tố hóa học.",
        "whyWrong": "Cùng nguyên tố có thể khác số neutron."
      },
      {
        "tag": "Hóa học",
        "q": "Bốn nguyên tố thiết yếu nhất đối với cơ thể sinh vật là:",
        "options": [
          "C, H, Na, Ca.",
          "C, H, O, Na.",
          "C, H, S, O.",
          "C, H, O, N."
        ],
        "answer": 3,
        "whyRight": "Carbon (C), Hydrogen (H), Oxygen (O) và Nitrogen (N) chiếm phần lớn khối lượng cơ thể sinh vật.",
        "whyWrong": "Thiếu N hoặc thừa Na/Ca."
      },
      {
        "tag": "Hóa học",
        "q": "Bảng tuần hoàn các nguyên tố hóa học hiện nay có bao nhiêu chu kì?",
        "options": [
          "5.",
          "7.",
          "8.",
          "9."
        ],
        "answer": 1,
        "whyRight": "Bảng tuần hoàn gồm 7 chu kì (3 chu kì nhỏ và 4 chu kì lớn).",
        "whyWrong": "Không nhầm với 8 nhóm A."
      },
      {
        "tag": "Vật lí",
        "q": "Khi một người thổi sáo, âm thanh phát ra chủ yếu là do sự dao động của:",
        "options": [
          "Cột không khí bên trong ống sáo.",
          "Thân sáo bằng trúc.",
          "Lỗ thổi của cây sáo.",
          "Các ngón tay bấm lỗ sáo."
        ],
        "answer": 0,
        "whyRight": "Cột không khí trong ống sáo dao động tạo ra âm thanh.",
        "whyWrong": "Thân sáo không dao động chính."
      },
      {
        "tag": "Vật lí",
        "q": "Hai bạn học sinh chơi 'điện thoại cốc giấy' nối bằng dây chỉ căng. Hiện tượng này chứng minh sóng âm truyền được trong môi trường:",
        "options": [
          "Chân không.",
          "Chất rắn.",
          "Chỉ trong chất khí.",
          "Chỉ trong chất lỏng."
        ],
        "answer": 1,
        "whyRight": "Đáy cốc và sợi dây là chất rắn truyền âm.",
        "whyWrong": "Không phải chân không."
      },
      {
        "tag": "Vật lí",
        "q": "Đồ thị quãng đường – thời gian mô tả:",
        "options": [
          "Liên hệ giữa quãng đường đi được của vật và thời gian.",
          "Liên hệ giữa vận tốc của vật và thời gian.",
          "Liên hệ giữa hướng chuyển động và thời gian.",
          "Liên hệ giữa vận tốc và hướng chuyển động."
        ],
        "answer": 0,
        "whyRight": "Đồ thị s–t mô tả quãng đường đi được theo thời gian.",
        "whyWrong": "Không trực tiếp biểu diễn vận tốc hay hướng đi."
      },
      {
        "tag": "Vật lí",
        "q": "Đồ thị quãng đường – thời gian của một vật đứng yên có dạng là:",
        "options": [
          "Đường thẳng song song với trục thời gian.",
          "Đường thẳng nằm nghiêng so với trục thời gian.",
          "Đường cong đi lên.",
          "Đường gấp khúc."
        ],
        "answer": 0,
        "whyRight": "Khi vật đứng yên, quãng đường không đổi theo thời gian nên đường đồ thị nằm ngang.",
        "whyWrong": "Đường nằm nghiêng là chuyển động đều."
      },
      {
        "tag": "Vật lí",
        "q": "Từ đồ thị quãng đường – thời gian, ta KHÔNG thể xác định được thông tin nào?",
        "options": [
          "Thời gian chuyển động.",
          "Quãng đường đi được.",
          "Tốc độ chuyển động.",
          "Hướng chuyển động."
        ],
        "answer": 3,
        "whyRight": "Đồ thị s–t không biểu diễn hướng chuyển động (Đông, Tây, Nam, Bắc).",
        "whyWrong": "Có thể đọc s, t và tính v = s/t."
      },
      {
        "tag": "Vật lí",
        "q": "Thiết bị cảnh sát giao thông dùng để đo tốc độ của xe ô tô là:",
        "options": [
          "Đồng hồ bấm giây.",
          "Thước dây.",
          "Súng bắn tốc độ.",
          "Đồng hồ đo quãng đường."
        ],
        "answer": 2,
        "whyRight": "Súng bắn tốc độ đo tốc độ phương tiện nhanh và chính xác.",
        "whyWrong": "Thước dây và đồng hồ bấm giây không dùng trên đường cao tốc."
      },
      {
        "tag": "Vật lí",
        "q": "Theo quy tắc '3 giây' khi đi xe trên đường cao tốc, công thức tính khoảng cách an toàn là:",
        "options": [
          "Tốc độ (m/s) + 3 (s).",
          "Tốc độ (m/s) – 3 (s).",
          "Tốc độ (m/s) × 3 (s).",
          "Tốc độ (m/s) : 3 (s)."
        ],
        "answer": 2,
        "whyRight": "Khoảng cách an toàn (m) = tốc độ (m/s) × 3 (s).",
        "whyWrong": "Đừng nhầm phép nhân với cộng/trừ/chia."
      },
      {
        "tag": "Vật lí",
        "q": "Phát biểu nào sau đây KHÔNG đúng về khoảng cách an toàn?",
        "options": [
          "Tốc độ càng cao thì khoảng cách an toàn phải giữ càng lớn.",
          "Khi trời mưa hoặc đường trơn, lái xe nên giảm khoảng cách an toàn.",
          "Khoảng cách an toàn đủ để người lái phản ứng kịp thời.",
          "Khoảng cách an toàn tối thiểu được quy định bởi Luật Giao thông đường bộ."
        ],
        "answer": 1,
        "whyRight": "Khi trời mưa đường trơn, phải TĂNG khoảng cách an toàn, không được giảm.",
        "whyWrong": "Các phát biểu còn lại đều đúng."
      },
      {
        "tag": "Vật lí",
        "q": "Dao động là:",
        "options": [
          "Chuyển động thẳng đều của vật theo một hướng xác định.",
          "Sự chuyển động qua lại quanh một vị trí cân bằng.",
          "Chuyển động tròn đều quanh một trục cố định.",
          "Sự thay đổi khoảng cách liên tục giữa hai vật bất kì."
        ],
        "answer": 1,
        "whyRight": "Dao động là chuyển động qua lại quanh vị trí cân bằng.",
        "whyWrong": "Không phải chuyển động thẳng đều hay tròn đều."
      },
      {
        "tag": "Vật lí",
        "q": "Môi trường nào sau đây KHÔNG truyền được sóng âm?",
        "options": [
          "Nước biển.",
          "Chân không.",
          "Thanh kim loại.",
          "Không khí."
        ],
        "answer": 1,
        "whyRight": "Sóng âm cần môi trường vật chất để truyền, không truyền được trong chân không.",
        "whyWrong": "Âm truyền được trong rắn, lỏng, khí."
      },
      {
        "tag": "Sinh học",
        "q": "Hai tế bào tạo thành khí khổng ở lá cây có hình dạng gì?",
        "options": [
          "Hình hạt đậu.",
          "Hình yên ngựa.",
          "Hình lõm hai mặt.",
          "Hình thoi."
        ],
        "answer": 0,
        "whyRight": "Tế bào khí khổng có hình hạt đậu.",
        "whyWrong": "Không nhầm với hình đĩa lõm 2 mặt (hồng cầu)."
      },
      {
        "tag": "Sinh học",
        "q": "Khí khổng phân bố nhiều nhất ở bộ phận nào của thực vật?",
        "options": [
          "Rễ cây.",
          "Thân cây.",
          "Lá cây.",
          "Quả chín."
        ],
        "answer": 2,
        "whyRight": "Khí khổng tập trung chủ yếu ở lá cây (nhiều ở mặt dưới).",
        "whyWrong": "Rễ không có khí khổng."
      },
      {
        "tag": "Sinh học",
        "q": "Vai trò nào dưới đây KHÔNG phải là vai trò của vitamin?",
        "options": [
          "Là thành phần thiết yếu cấu tạo tế bào.",
          "Tham gia vào quá trình trao đổi chất.",
          "Bảo vệ tế bào và cơ thể.",
          "Cung cấp và dự trữ năng lượng."
        ],
        "answer": 3,
        "whyRight": "Vitamin không cung cấp hay dự trữ năng lượng.",
        "whyWrong": "Carbohydrate, lipid, protein mới cung cấp năng lượng."
      },
      {
        "tag": "Sinh học",
        "q": "Trẻ em bị bệnh còi xương là do cơ thể thiếu vitamin nào?",
        "options": [
          "Vitamin A.",
          "Vitamin C.",
          "Vitamin B.",
          "Vitamin D."
        ],
        "answer": 3,
        "whyRight": "Thiếu vitamin D làm giảm hấp thụ canxi, gây còi xương.",
        "whyWrong": "Thiếu A gây quáng gà, thiếu C gây chảy máu chân răng."
      },
      {
        "tag": "Sinh học",
        "q": "Loại liên kết giữa nguyên tử oxygen và nguyên tử hydrogen trong phân tử nước là:",
        "options": [
          "Liên kết cộng hóa trị.",
          "Liên kết tĩnh điện.",
          "Liên kết trái dấu.",
          "Liên kết kim loại."
        ],
        "answer": 0,
        "whyRight": "Trong phân tử H₂O, H và O liên kết cộng hóa trị phân cực.",
        "whyWrong": "Không phải liên kết ion/tĩnh điện hay kim loại."
      },
      {
        "tag": "Sinh học",
        "q": "Ở người, trình tự đường đi của không khí từ môi trường ngoài vào phổi là:",
        "options": [
          "Khoang mũi → phế quản → khí quản → phế nang.",
          "Khoang mũi → khí quản → phế nang → phế quản.",
          "Khoang mũi → khí quản → phế quản → phế nang.",
          "Khoang mũi → phế quản → phế nang → khí quản."
        ],
        "answer": 2,
        "whyRight": "Đường đi chuẩn: Khoang mũi → khí quản → phế quản → phế nang.",
        "whyWrong": "Khí quản luôn đứng trước phế quản."
      },
      {
        "tag": "Sinh học",
        "q": "Quá trình hô hấp ở cây xanh lấy từ môi trường khí nào?",
        "options": [
          "Oxygen.",
          "Carbon dioxide.",
          "Nitrogen.",
          "Hơi nước."
        ],
        "answer": 0,
        "whyRight": "Hô hấp lấy vào khí oxygen (O₂).",
        "whyWrong": "Quang hợp mới lấy CO₂."
      },
      {
        "tag": "Sinh học",
        "q": "Khí khổng có vai trò chính gì đối với lá cây?",
        "options": [
          "Giúp cây quang hợp tạo tinh bột.",
          "Giúp trao đổi các loại khí và thoát hơi nước.",
          "Giúp lá có màu xanh.",
          "Giúp lá hấp thụ ánh sáng mặt trời."
        ],
        "answer": 1,
        "whyRight": "Khí khổng mở đóng giúp trao đổi khí và thoát hơi nước.",
        "whyWrong": "Lục lạp giúp quang hợp tạo màu xanh."
      }
    ],
    "essays": [
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "Giải thích vì sao khi bị sốt cao hoặc tiêu chảy kéo dài, người bệnh cần được bù nước và chất điện giải kịp thời?",
        "concepts": [
          {
            "label": "Mất nhiều nước và muối khoáng/điện giải",
            "points": 0.35,
            "synonyms": [
              "mat nuoc",
              "muoi khoang",
              "dien giai",
              "mo hoi"
            ]
          },
          {
            "label": "Nước là môi trường trao đổi chất và điều hòa thân nhiệt",
            "points": 0.35,
            "synonyms": [
              "trao doi chat",
              "dieu hoa than nhiet",
              "than nhiet",
              "van chuyen"
            ]
          },
          {
            "label": "Tránh kiệt sức, rối loạn cơ thể",
            "points": 0.3,
            "synonyms": [
              "kiet suc",
              "roi loan",
              "nguy hiem",
              "tinh tao",
              "phuc hoi",
              "oresol"
            ]
          }
        ],
        "reference": "Sốt cao/tiêu chảy làm mất nước và điện giải; bù kịp thời giúp ổn định thân nhiệt, trao đổi chất và tránh kiệt sức."
      },
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "So sánh cơ chế đóng, mở của khí khổng ở lá cây khi tế bào khí khổng no nước và khi thiếu nước.",
        "concepts": [
          {
            "label": "Khi no nước: khí khổng mở",
            "points": 0.5,
            "synonyms": [
              "no nuoc",
              "khong mo",
              "khi khong mo",
              "thanh mong",
              "mo rong"
            ]
          },
          {
            "label": "Khi thiếu nước: khí khổng đóng hạn chế mất nước",
            "points": 0.5,
            "synonyms": [
              "thieu nuoc",
              "xep xuong",
              "khong dong",
              "khi khong dong",
              "han che mat nuoc",
              "dong lai"
            ]
          }
        ],
        "reference": "No nước → khí khổng mở; thiếu nước → khí khổng đóng để hạn chế thoát hơi nước."
      },
      {
        "tag": "Sinh học — Bài 29 (1,0đ)",
        "points": 1.0,
        "q": "Tại sao nói 'không có nước sẽ không có sự sống trên Trái Đất'? Nêu ví dụ vai trò nước ở thực vật.",
        "concepts": [
          {
            "label": "Nước là thành phần chính tế bào, dung môi, môi trường sống",
            "points": 0.4,
            "synonyms": [
              "thanh phan chinh",
              "dung moi",
              "moi truong",
              "phan ung",
              "hoa tan",
              "chuyen hoa"
            ]
          },
          {
            "label": "Ví dụ ở thực vật (quang hợp, vận chuyển, thoát hơi nước)",
            "points": 0.6,
            "synonyms": [
              "quang hop",
              "van chuyen",
              "tuoi tot",
              "hoa tan muoi khoang",
              "mach go",
              "thoat hoi nuoc",
              "dieu hoa nhiet"
            ]
          }
        ],
        "reference": "Nước tham gia mọi phản ứng sống; ở thực vật: quang hợp, vận chuyển muối khoáng, điều hòa nhiệt độ."
      }
    ]
  },
  {
    "id": 11,
    "name": "Đề số 11",
    "mcq": [
      {
        "tag": "Hóa học",
        "q": "Hạt mang điện tích dương trong nguyên tử là:",
        "options": [
          "Electron.",
          "Neutron.",
          "Proton.",
          "Hạt nhân và vỏ nguyên tử."
        ],
        "answer": 2,
        "whyRight": "Proton mang điện tích dương (+).",
        "whyWrong": "Electron mang điện âm (-), neutron không mang điện."
      },
      {
        "tag": "Hóa học",
        "q": "Một đơn vị khối lượng nguyên tử (1 amu) có giá trị bằng:",
        "options": [
          "1/12 khối lượng của một nguyên tử carbon.",
          "1/16 khối lượng của một nguyên tử oxygen.",
          "1/32 khối lượng của một nguyên tử sulfur.",
          "1/10 khối lượng của một nguyên tử boron."
        ],
        "answer": 0,
        "whyRight": "Theo quy ước quốc tế, 1 amu = 1/12 khối lượng nguyên tử carbon-12.",
        "whyWrong": "Không dùng oxygen, sulfur hay boron làm chuẩn."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tử X có 19 proton. Số hạt electron trong nguyên tử X là:",
        "options": [
          "17.",
          "18.",
          "19.",
          "20."
        ],
        "answer": 2,
        "whyRight": "Nguyên tử trung hòa về điện nên số electron = số proton = 19.",
        "whyWrong": "Số e luôn bằng số p trong nguyên tử."
      },
      {
        "tag": "Hóa học",
        "q": "Trong hạt nhân nguyên tử fluorine có 9 proton. Số electron ở lớp ngoài cùng của vỏ nguyên tử fluorine là:",
        "options": [
          "2.",
          "5.",
          "7.",
          "8."
        ],
        "answer": 2,
        "whyRight": "Cấu hình electron theo lớp của F (Z=9) là 2, 7 → lớp ngoài cùng có 7 electron.",
        "whyWrong": "Lớp 1 có 2 electron, lớp 2 còn lại 9 - 2 = 7."
      },
      {
        "tag": "Hóa học",
        "q": "Kí hiệu hóa học của nguyên tố chlorine là:",
        "options": [
          "CL.",
          "cl.",
          "Cl.",
          "cL."
        ],
        "answer": 2,
        "whyRight": "Quy tắc viết kí hiệu hóa học: chữ cái đầu viết hoa, chữ sau viết thường → Cl.",
        "whyWrong": "Các cách viết khác sai quy tắc hoa/thường."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tố hóa học là tập hợp những nguyên tử cùng loại có cùng:",
        "options": [
          "Số neutron trong hạt nhân.",
          "Số proton trong hạt nhân.",
          "Số electron ở lớp ngoài cùng.",
          "Khối lượng nguyên tử."
        ],
        "answer": 1,
        "whyRight": "Số proton là số đặc trưng cho mỗi nguyên tố hóa học.",
        "whyWrong": "Cùng nguyên tố có thể khác số neutron."
      },
      {
        "tag": "Hóa học",
        "q": "Bốn nguyên tố thiết yếu nhất đối với cơ thể sinh vật là:",
        "options": [
          "C, H, Na, Ca.",
          "C, H, O, Na.",
          "C, H, S, O.",
          "C, H, O, N."
        ],
        "answer": 3,
        "whyRight": "Carbon (C), Hydrogen (H), Oxygen (O) và Nitrogen (N) chiếm phần lớn khối lượng cơ thể sinh vật.",
        "whyWrong": "Thiếu N hoặc thừa Na/Ca."
      },
      {
        "tag": "Hóa học",
        "q": "Bảng tuần hoàn các nguyên tố hóa học hiện nay có bao nhiêu chu kì?",
        "options": [
          "5.",
          "7.",
          "8.",
          "9."
        ],
        "answer": 1,
        "whyRight": "Bảng tuần hoàn gồm 7 chu kì (3 chu kì nhỏ và 4 chu kì lớn).",
        "whyWrong": "Không nhầm với 8 nhóm A."
      },
      {
        "tag": "Hóa học",
        "q": "Số thứ tự của chu kì trong bảng tuần hoàn cho biết:",
        "options": [
          "Số lớp electron của nguyên tử.",
          "Số electron lớp ngoài cùng.",
          "Số proton trong hạt nhân.",
          "Khối lượng nguyên tử."
        ],
        "answer": 0,
        "whyRight": "Số thứ tự chu kì bằng số lớp electron.",
        "whyWrong": "Số electron lớp ngoài cùng tương ứng với số thứ tự nhóm A."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tố X ở chu kì 3, nhóm IIIA. Số hiệu nguyên tử của X là:",
        "options": [
          "Z = 13.",
          "Z = 10.",
          "Z = 12.",
          "Z = 11."
        ],
        "answer": 0,
        "whyRight": "Chu kì 3 (3 lớp e), nhóm IIIA (3e lớp ngoài) → 2, 8, 3 → Z = 13 (Al).",
        "whyWrong": "Z=11 là nhóm IA, Z=12 là nhóm IIA."
      },
      {
        "tag": "Vật lí",
        "q": "Đồ thị quãng đường – thời gian mô tả:",
        "options": [
          "Liên hệ giữa quãng đường đi được của vật và thời gian.",
          "Liên hệ giữa vận tốc của vật và thời gian.",
          "Liên hệ giữa hướng chuyển động và thời gian.",
          "Liên hệ giữa vận tốc và hướng chuyển động."
        ],
        "answer": 0,
        "whyRight": "Đồ thị s–t mô tả quãng đường đi được theo thời gian.",
        "whyWrong": "Không trực tiếp biểu diễn vận tốc hay hướng đi."
      },
      {
        "tag": "Vật lí",
        "q": "Đồ thị quãng đường – thời gian của một vật đứng yên có dạng là:",
        "options": [
          "Đường thẳng song song với trục thời gian.",
          "Đường thẳng nằm nghiêng so với trục thời gian.",
          "Đường cong đi lên.",
          "Đường gấp khúc."
        ],
        "answer": 0,
        "whyRight": "Khi vật đứng yên, quãng đường không đổi theo thời gian nên đường đồ thị nằm ngang.",
        "whyWrong": "Đường nằm nghiêng là chuyển động đều."
      },
      {
        "tag": "Vật lí",
        "q": "Từ đồ thị quãng đường – thời gian, ta KHÔNG thể xác định được thông tin nào?",
        "options": [
          "Thời gian chuyển động.",
          "Quãng đường đi được.",
          "Tốc độ chuyển động.",
          "Hướng chuyển động."
        ],
        "answer": 3,
        "whyRight": "Đồ thị s–t không biểu diễn hướng chuyển động (Đông, Tây, Nam, Bắc).",
        "whyWrong": "Có thể đọc s, t và tính v = s/t."
      },
      {
        "tag": "Vật lí",
        "q": "Thiết bị cảnh sát giao thông dùng để đo tốc độ của xe ô tô là:",
        "options": [
          "Đồng hồ bấm giây.",
          "Thước dây.",
          "Súng bắn tốc độ.",
          "Đồng hồ đo quãng đường."
        ],
        "answer": 2,
        "whyRight": "Súng bắn tốc độ đo tốc độ phương tiện nhanh và chính xác.",
        "whyWrong": "Thước dây và đồng hồ bấm giây không dùng trên đường cao tốc."
      },
      {
        "tag": "Vật lí",
        "q": "Theo quy tắc '3 giây' khi đi xe trên đường cao tốc, công thức tính khoảng cách an toàn là:",
        "options": [
          "Tốc độ (m/s) + 3 (s).",
          "Tốc độ (m/s) – 3 (s).",
          "Tốc độ (m/s) × 3 (s).",
          "Tốc độ (m/s) : 3 (s)."
        ],
        "answer": 2,
        "whyRight": "Khoảng cách an toàn (m) = tốc độ (m/s) × 3 (s).",
        "whyWrong": "Đừng nhầm phép nhân với cộng/trừ/chia."
      },
      {
        "tag": "Vật lí",
        "q": "Phát biểu nào sau đây KHÔNG đúng về khoảng cách an toàn?",
        "options": [
          "Tốc độ càng cao thì khoảng cách an toàn phải giữ càng lớn.",
          "Khi trời mưa hoặc đường trơn, lái xe nên giảm khoảng cách an toàn.",
          "Khoảng cách an toàn đủ để người lái phản ứng kịp thời.",
          "Khoảng cách an toàn tối thiểu được quy định bởi Luật Giao thông đường bộ."
        ],
        "answer": 1,
        "whyRight": "Khi trời mưa đường trơn, phải TĂNG khoảng cách an toàn, không được giảm.",
        "whyWrong": "Các phát biểu còn lại đều đúng."
      },
      {
        "tag": "Vật lí",
        "q": "Dao động là:",
        "options": [
          "Chuyển động thẳng đều của vật theo một hướng xác định.",
          "Sự chuyển động qua lại quanh một vị trí cân bằng.",
          "Chuyển động tròn đều quanh một trục cố định.",
          "Sự thay đổi khoảng cách liên tục giữa hai vật bất kì."
        ],
        "answer": 1,
        "whyRight": "Dao động là chuyển động qua lại quanh vị trí cân bằng.",
        "whyWrong": "Không phải chuyển động thẳng đều hay tròn đều."
      },
      {
        "tag": "Vật lí",
        "q": "Môi trường nào sau đây KHÔNG truyền được sóng âm?",
        "options": [
          "Nước biển.",
          "Chân không.",
          "Thanh kim loại.",
          "Không khí."
        ],
        "answer": 1,
        "whyRight": "Sóng âm cần môi trường vật chất để truyền, không truyền được trong chân không.",
        "whyWrong": "Âm truyền được trong rắn, lỏng, khí."
      },
      {
        "tag": "Vật lí",
        "q": "Khi gảy một sợi dây đàn ghi-ta, bộ phận trực tiếp dao động phát ra âm thanh là:",
        "options": [
          "Thùng đàn ghi-ta.",
          "Cần đàn ghi-ta.",
          "Sợi dây đàn ghi-ta.",
          "Không khí xung quanh."
        ],
        "answer": 2,
        "whyRight": "Sợi dây đàn dao động trực tiếp phát ra âm.",
        "whyWrong": "Thùng đàn có tác dụng khuếch đại âm."
      },
      {
        "tag": "Vật lí",
        "q": "Sóng âm truyền nhanh nhất trong môi trường nào sau đây?",
        "options": [
          "Chất rắn.",
          "Chất lỏng.",
          "Chất khí.",
          "Chân không."
        ],
        "answer": 0,
        "whyRight": "Tốc độ truyền âm: Rắn > Lỏng > Khí.",
        "whyWrong": "Chân không không truyền âm."
      },
      {
        "tag": "Sinh học",
        "q": "Vai trò nào dưới đây KHÔNG phải là vai trò của vitamin?",
        "options": [
          "Là thành phần thiết yếu cấu tạo tế bào.",
          "Tham gia vào quá trình trao đổi chất.",
          "Bảo vệ tế bào và cơ thể.",
          "Cung cấp và dự trữ năng lượng."
        ],
        "answer": 3,
        "whyRight": "Vitamin không cung cấp hay dự trữ năng lượng.",
        "whyWrong": "Carbohydrate, lipid, protein mới cung cấp năng lượng."
      },
      {
        "tag": "Sinh học",
        "q": "Trẻ em bị bệnh còi xương là do cơ thể thiếu vitamin nào?",
        "options": [
          "Vitamin A.",
          "Vitamin C.",
          "Vitamin B.",
          "Vitamin D."
        ],
        "answer": 3,
        "whyRight": "Thiếu vitamin D làm giảm hấp thụ canxi, gây còi xương.",
        "whyWrong": "Thiếu A gây quáng gà, thiếu C gây chảy máu chân răng."
      },
      {
        "tag": "Sinh học",
        "q": "Loại liên kết giữa nguyên tử oxygen và nguyên tử hydrogen trong phân tử nước là:",
        "options": [
          "Liên kết cộng hóa trị.",
          "Liên kết tĩnh điện.",
          "Liên kết trái dấu.",
          "Liên kết kim loại."
        ],
        "answer": 0,
        "whyRight": "Trong phân tử H₂O, H và O liên kết cộng hóa trị phân cực.",
        "whyWrong": "Không phải liên kết ion/tĩnh điện hay kim loại."
      },
      {
        "tag": "Sinh học",
        "q": "Ở người, trình tự đường đi của không khí từ môi trường ngoài vào phổi là:",
        "options": [
          "Khoang mũi → phế quản → khí quản → phế nang.",
          "Khoang mũi → khí quản → phế nang → phế quản.",
          "Khoang mũi → khí quản → phế quản → phế nang.",
          "Khoang mũi → phế quản → phế nang → khí quản."
        ],
        "answer": 2,
        "whyRight": "Đường đi chuẩn: Khoang mũi → khí quản → phế quản → phế nang.",
        "whyWrong": "Khí quản luôn đứng trước phế quản."
      },
      {
        "tag": "Sinh học",
        "q": "Quá trình hô hấp ở cây xanh lấy từ môi trường khí nào?",
        "options": [
          "Oxygen.",
          "Carbon dioxide.",
          "Nitrogen.",
          "Hơi nước."
        ],
        "answer": 0,
        "whyRight": "Hô hấp lấy vào khí oxygen (O₂).",
        "whyWrong": "Quang hợp mới lấy CO₂."
      },
      {
        "tag": "Sinh học",
        "q": "Khí khổng có vai trò chính gì đối với lá cây?",
        "options": [
          "Giúp cây quang hợp tạo tinh bột.",
          "Giúp trao đổi các loại khí và thoát hơi nước.",
          "Giúp lá có màu xanh.",
          "Giúp lá hấp thụ ánh sáng mặt trời."
        ],
        "answer": 1,
        "whyRight": "Khí khổng mở đóng giúp trao đổi khí và thoát hơi nước.",
        "whyWrong": "Lục lạp giúp quang hợp tạo màu xanh."
      },
      {
        "tag": "Sinh học",
        "q": "Tập thể dục và hít thở sâu thường xuyên có tác dụng gì đối với cơ thể người?",
        "options": [
          "Giúp cơ thể lấy được nhiều khí oxygen hơn, các hoạt động sống diễn ra thuận lợi.",
          "Giúp cơ thể tránh bị ngộ độc khí oxygen.",
          "Làm phổi ngừng trao đổi khí tạm thời.",
          "Làm giảm lượng khí carbon dioxide cần cho tế bào."
        ],
        "answer": 0,
        "whyRight": "Hít thở sâu tăng hiệu quả trao đổi khí O₂ cho tế bào.",
        "whyWrong": "Các đáp án khác vô lí."
      },
      {
        "tag": "Sinh học",
        "q": "Nhóm chất nào sau đây KHÔNG cung cấp năng lượng nhưng rất cần thiết cho cơ thể động vật?",
        "options": [
          "Vitamin và muối khoáng.",
          "Carbohydrate và vitamin.",
          "Protein và muối khoáng.",
          "Lipid và protein."
        ],
        "answer": 0,
        "whyRight": "Vitamin và muối khoáng không sinh năng lượng.",
        "whyWrong": "Carbohydrate, protein, lipid có sinh năng lượng."
      }
    ],
    "essays": [
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "So sánh cơ chế đóng, mở của khí khổng ở lá cây khi tế bào khí khổng no nước và khi thiếu nước.",
        "concepts": [
          {
            "label": "Khi no nước: khí khổng mở",
            "points": 0.5,
            "synonyms": [
              "no nuoc",
              "khong mo",
              "khi khong mo",
              "thanh mong",
              "mo rong"
            ]
          },
          {
            "label": "Khi thiếu nước: khí khổng đóng hạn chế mất nước",
            "points": 0.5,
            "synonyms": [
              "thieu nuoc",
              "xep xuong",
              "khong dong",
              "khi khong dong",
              "han che mat nuoc",
              "dong lai"
            ]
          }
        ],
        "reference": "No nước → khí khổng mở; thiếu nước → khí khổng đóng để hạn chế thoát hơi nước."
      },
      {
        "tag": "Sinh học — Bài 29 (1,0đ)",
        "points": 1.0,
        "q": "Tại sao nói 'không có nước sẽ không có sự sống trên Trái Đất'? Nêu ví dụ vai trò nước ở thực vật.",
        "concepts": [
          {
            "label": "Nước là thành phần chính tế bào, dung môi, môi trường sống",
            "points": 0.4,
            "synonyms": [
              "thanh phan chinh",
              "dung moi",
              "moi truong",
              "phan ung",
              "hoa tan",
              "chuyen hoa"
            ]
          },
          {
            "label": "Ví dụ ở thực vật (quang hợp, vận chuyển, thoát hơi nước)",
            "points": 0.6,
            "synonyms": [
              "quang hop",
              "van chuyen",
              "tuoi tot",
              "hoa tan muoi khoang",
              "mach go",
              "thoat hoi nuoc",
              "dieu hoa nhiet"
            ]
          }
        ],
        "reference": "Nước tham gia mọi phản ứng sống; ở thực vật: quang hợp, vận chuyển muối khoáng, điều hòa nhiệt độ."
      },
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "Vì sao vào ban đêm, chúng ta không nên để quá nhiều hoa hoặc cây xanh trong phòng ngủ đóng kín cửa?",
        "concepts": [
          {
            "label": "Ban đêm cây ngừng quang hợp",
            "points": 0.3,
            "synonyms": [
              "ngung quang hop",
              "khong quang hop",
              "khong co anh sang",
              "ban dem"
            ]
          },
          {
            "label": "Cây chỉ hô hấp: hấp thụ oxygen (O2)",
            "points": 0.35,
            "synonyms": [
              "ho hap",
              "hut oxygen",
              "lay oxi",
              "lay oxygen",
              "hut o2",
              "tieu thu o2",
              "tieu thu oxi"
            ]
          },
          {
            "label": "Thải khí carbon dioxide (CO2) làm thiếu khí thở/ngạt thở",
            "points": 0.35,
            "synonyms": [
              "thai co2",
              "carbon dioxide",
              "cacbonic",
              "thieu oxi",
              "ngat tho",
              "kho tho",
              "met moi"
            ]
          }
        ],
        "reference": "Ban đêm cây ngừng quang hợp, chỉ hô hấp hấp thụ O2 và thải CO2 gây thiếu khí thở trong phòng kín."
      }
    ]
  },
  {
    "id": 12,
    "name": "Đề số 12",
    "mcq": [
      {
        "tag": "Hóa học",
        "q": "Nguyên tử X có 19 proton. Số hạt electron trong nguyên tử X là:",
        "options": [
          "17.",
          "18.",
          "19.",
          "20."
        ],
        "answer": 2,
        "whyRight": "Nguyên tử trung hòa về điện nên số electron = số proton = 19.",
        "whyWrong": "Số e luôn bằng số p trong nguyên tử."
      },
      {
        "tag": "Hóa học",
        "q": "Trong hạt nhân nguyên tử fluorine có 9 proton. Số electron ở lớp ngoài cùng của vỏ nguyên tử fluorine là:",
        "options": [
          "2.",
          "5.",
          "7.",
          "8."
        ],
        "answer": 2,
        "whyRight": "Cấu hình electron theo lớp của F (Z=9) là 2, 7 → lớp ngoài cùng có 7 electron.",
        "whyWrong": "Lớp 1 có 2 electron, lớp 2 còn lại 9 - 2 = 7."
      },
      {
        "tag": "Hóa học",
        "q": "Kí hiệu hóa học của nguyên tố chlorine là:",
        "options": [
          "CL.",
          "cl.",
          "Cl.",
          "cL."
        ],
        "answer": 2,
        "whyRight": "Quy tắc viết kí hiệu hóa học: chữ cái đầu viết hoa, chữ sau viết thường → Cl.",
        "whyWrong": "Các cách viết khác sai quy tắc hoa/thường."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tố hóa học là tập hợp những nguyên tử cùng loại có cùng:",
        "options": [
          "Số neutron trong hạt nhân.",
          "Số proton trong hạt nhân.",
          "Số electron ở lớp ngoài cùng.",
          "Khối lượng nguyên tử."
        ],
        "answer": 1,
        "whyRight": "Số proton là số đặc trưng cho mỗi nguyên tố hóa học.",
        "whyWrong": "Cùng nguyên tố có thể khác số neutron."
      },
      {
        "tag": "Hóa học",
        "q": "Bốn nguyên tố thiết yếu nhất đối với cơ thể sinh vật là:",
        "options": [
          "C, H, Na, Ca.",
          "C, H, O, Na.",
          "C, H, S, O.",
          "C, H, O, N."
        ],
        "answer": 3,
        "whyRight": "Carbon (C), Hydrogen (H), Oxygen (O) và Nitrogen (N) chiếm phần lớn khối lượng cơ thể sinh vật.",
        "whyWrong": "Thiếu N hoặc thừa Na/Ca."
      },
      {
        "tag": "Hóa học",
        "q": "Bảng tuần hoàn các nguyên tố hóa học hiện nay có bao nhiêu chu kì?",
        "options": [
          "5.",
          "7.",
          "8.",
          "9."
        ],
        "answer": 1,
        "whyRight": "Bảng tuần hoàn gồm 7 chu kì (3 chu kì nhỏ và 4 chu kì lớn).",
        "whyWrong": "Không nhầm với 8 nhóm A."
      },
      {
        "tag": "Hóa học",
        "q": "Số thứ tự của chu kì trong bảng tuần hoàn cho biết:",
        "options": [
          "Số lớp electron của nguyên tử.",
          "Số electron lớp ngoài cùng.",
          "Số proton trong hạt nhân.",
          "Khối lượng nguyên tử."
        ],
        "answer": 0,
        "whyRight": "Số thứ tự chu kì bằng số lớp electron.",
        "whyWrong": "Số electron lớp ngoài cùng tương ứng với số thứ tự nhóm A."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tố X ở chu kì 3, nhóm IIIA. Số hiệu nguyên tử của X là:",
        "options": [
          "Z = 13.",
          "Z = 10.",
          "Z = 12.",
          "Z = 11."
        ],
        "answer": 0,
        "whyRight": "Chu kì 3 (3 lớp e), nhóm IIIA (3e lớp ngoài) → 2, 8, 3 → Z = 13 (Al).",
        "whyWrong": "Z=11 là nhóm IA, Z=12 là nhóm IIA."
      },
      {
        "tag": "Hóa học",
        "q": "Trong nguyên tử, hạt KHÔNG mang điện là:",
        "options": [
          "Electron.",
          "Proton.",
          "Neutron.",
          "Cả proton và neutron."
        ],
        "answer": 2,
        "whyRight": "Neutron không mang điện.",
        "whyWrong": "Proton mang điện (+), electron mang điện (-)."
      },
      {
        "tag": "Hóa học",
        "q": "Khối lượng của các hạt dưới nguyên tử (proton, neutron) được đo bằng đơn vị:",
        "options": [
          "gam.",
          "amu.",
          "mL.",
          "kg."
        ],
        "answer": 1,
        "whyRight": "Đơn vị amu dùng để đo khối lượng nguyên tử và hạt dưới nguyên tử.",
        "whyWrong": "gam và kg quá lớn; mL đo thể tích."
      },
      {
        "tag": "Vật lí",
        "q": "Từ đồ thị quãng đường – thời gian, ta KHÔNG thể xác định được thông tin nào?",
        "options": [
          "Thời gian chuyển động.",
          "Quãng đường đi được.",
          "Tốc độ chuyển động.",
          "Hướng chuyển động."
        ],
        "answer": 3,
        "whyRight": "Đồ thị s–t không biểu diễn hướng chuyển động (Đông, Tây, Nam, Bắc).",
        "whyWrong": "Có thể đọc s, t và tính v = s/t."
      },
      {
        "tag": "Vật lí",
        "q": "Thiết bị cảnh sát giao thông dùng để đo tốc độ của xe ô tô là:",
        "options": [
          "Đồng hồ bấm giây.",
          "Thước dây.",
          "Súng bắn tốc độ.",
          "Đồng hồ đo quãng đường."
        ],
        "answer": 2,
        "whyRight": "Súng bắn tốc độ đo tốc độ phương tiện nhanh và chính xác.",
        "whyWrong": "Thước dây và đồng hồ bấm giây không dùng trên đường cao tốc."
      },
      {
        "tag": "Vật lí",
        "q": "Theo quy tắc '3 giây' khi đi xe trên đường cao tốc, công thức tính khoảng cách an toàn là:",
        "options": [
          "Tốc độ (m/s) + 3 (s).",
          "Tốc độ (m/s) – 3 (s).",
          "Tốc độ (m/s) × 3 (s).",
          "Tốc độ (m/s) : 3 (s)."
        ],
        "answer": 2,
        "whyRight": "Khoảng cách an toàn (m) = tốc độ (m/s) × 3 (s).",
        "whyWrong": "Đừng nhầm phép nhân với cộng/trừ/chia."
      },
      {
        "tag": "Vật lí",
        "q": "Phát biểu nào sau đây KHÔNG đúng về khoảng cách an toàn?",
        "options": [
          "Tốc độ càng cao thì khoảng cách an toàn phải giữ càng lớn.",
          "Khi trời mưa hoặc đường trơn, lái xe nên giảm khoảng cách an toàn.",
          "Khoảng cách an toàn đủ để người lái phản ứng kịp thời.",
          "Khoảng cách an toàn tối thiểu được quy định bởi Luật Giao thông đường bộ."
        ],
        "answer": 1,
        "whyRight": "Khi trời mưa đường trơn, phải TĂNG khoảng cách an toàn, không được giảm.",
        "whyWrong": "Các phát biểu còn lại đều đúng."
      },
      {
        "tag": "Vật lí",
        "q": "Dao động là:",
        "options": [
          "Chuyển động thẳng đều của vật theo một hướng xác định.",
          "Sự chuyển động qua lại quanh một vị trí cân bằng.",
          "Chuyển động tròn đều quanh một trục cố định.",
          "Sự thay đổi khoảng cách liên tục giữa hai vật bất kì."
        ],
        "answer": 1,
        "whyRight": "Dao động là chuyển động qua lại quanh vị trí cân bằng.",
        "whyWrong": "Không phải chuyển động thẳng đều hay tròn đều."
      },
      {
        "tag": "Vật lí",
        "q": "Môi trường nào sau đây KHÔNG truyền được sóng âm?",
        "options": [
          "Nước biển.",
          "Chân không.",
          "Thanh kim loại.",
          "Không khí."
        ],
        "answer": 1,
        "whyRight": "Sóng âm cần môi trường vật chất để truyền, không truyền được trong chân không.",
        "whyWrong": "Âm truyền được trong rắn, lỏng, khí."
      },
      {
        "tag": "Vật lí",
        "q": "Khi gảy một sợi dây đàn ghi-ta, bộ phận trực tiếp dao động phát ra âm thanh là:",
        "options": [
          "Thùng đàn ghi-ta.",
          "Cần đàn ghi-ta.",
          "Sợi dây đàn ghi-ta.",
          "Không khí xung quanh."
        ],
        "answer": 2,
        "whyRight": "Sợi dây đàn dao động trực tiếp phát ra âm.",
        "whyWrong": "Thùng đàn có tác dụng khuếch đại âm."
      },
      {
        "tag": "Vật lí",
        "q": "Sóng âm truyền nhanh nhất trong môi trường nào sau đây?",
        "options": [
          "Chất rắn.",
          "Chất lỏng.",
          "Chất khí.",
          "Chân không."
        ],
        "answer": 0,
        "whyRight": "Tốc độ truyền âm: Rắn > Lỏng > Khí.",
        "whyWrong": "Chân không không truyền âm."
      },
      {
        "tag": "Vật lí",
        "q": "Đồ thị quãng đường – thời gian của vật chuyển động thẳng với tốc độ không đổi có dạng là:",
        "options": [
          "Đường thẳng song song với trục thời gian.",
          "Đường thẳng nằm nghiêng so với trục thời gian.",
          "Đường cong.",
          "Đường gấp khúc."
        ],
        "answer": 1,
        "whyRight": "Đồ thị s–t của chuyển động thẳng đều là đường thẳng nghiêng.",
        "whyWrong": "Song song trục thời gian là đứng yên."
      },
      {
        "tag": "Vật lí",
        "q": "Một ca nô xuất phát lúc 6 h 00, chạy đều và đến 8 h 00 đi được quãng đường 60 km. Tốc độ của ca nô là:",
        "options": [
          "20 km/h.",
          "30 km/h.",
          "40 km/h.",
          "60 km/h."
        ],
        "answer": 1,
        "whyRight": "t = 8 - 6 = 2 h; s = 60 km → v = 60/2 = 30 km/h.",
        "whyWrong": "Áp dụng công thức v = s/t."
      },
      {
        "tag": "Sinh học",
        "q": "Loại liên kết giữa nguyên tử oxygen và nguyên tử hydrogen trong phân tử nước là:",
        "options": [
          "Liên kết cộng hóa trị.",
          "Liên kết tĩnh điện.",
          "Liên kết trái dấu.",
          "Liên kết kim loại."
        ],
        "answer": 0,
        "whyRight": "Trong phân tử H₂O, H và O liên kết cộng hóa trị phân cực.",
        "whyWrong": "Không phải liên kết ion/tĩnh điện hay kim loại."
      },
      {
        "tag": "Sinh học",
        "q": "Ở người, trình tự đường đi của không khí từ môi trường ngoài vào phổi là:",
        "options": [
          "Khoang mũi → phế quản → khí quản → phế nang.",
          "Khoang mũi → khí quản → phế nang → phế quản.",
          "Khoang mũi → khí quản → phế quản → phế nang.",
          "Khoang mũi → phế quản → phế nang → khí quản."
        ],
        "answer": 2,
        "whyRight": "Đường đi chuẩn: Khoang mũi → khí quản → phế quản → phế nang.",
        "whyWrong": "Khí quản luôn đứng trước phế quản."
      },
      {
        "tag": "Sinh học",
        "q": "Quá trình hô hấp ở cây xanh lấy từ môi trường khí nào?",
        "options": [
          "Oxygen.",
          "Carbon dioxide.",
          "Nitrogen.",
          "Hơi nước."
        ],
        "answer": 0,
        "whyRight": "Hô hấp lấy vào khí oxygen (O₂).",
        "whyWrong": "Quang hợp mới lấy CO₂."
      },
      {
        "tag": "Sinh học",
        "q": "Khí khổng có vai trò chính gì đối với lá cây?",
        "options": [
          "Giúp cây quang hợp tạo tinh bột.",
          "Giúp trao đổi các loại khí và thoát hơi nước.",
          "Giúp lá có màu xanh.",
          "Giúp lá hấp thụ ánh sáng mặt trời."
        ],
        "answer": 1,
        "whyRight": "Khí khổng mở đóng giúp trao đổi khí và thoát hơi nước.",
        "whyWrong": "Lục lạp giúp quang hợp tạo màu xanh."
      },
      {
        "tag": "Sinh học",
        "q": "Tập thể dục và hít thở sâu thường xuyên có tác dụng gì đối với cơ thể người?",
        "options": [
          "Giúp cơ thể lấy được nhiều khí oxygen hơn, các hoạt động sống diễn ra thuận lợi.",
          "Giúp cơ thể tránh bị ngộ độc khí oxygen.",
          "Làm phổi ngừng trao đổi khí tạm thời.",
          "Làm giảm lượng khí carbon dioxide cần cho tế bào."
        ],
        "answer": 0,
        "whyRight": "Hít thở sâu tăng hiệu quả trao đổi khí O₂ cho tế bào.",
        "whyWrong": "Các đáp án khác vô lí."
      },
      {
        "tag": "Sinh học",
        "q": "Nhóm chất nào sau đây KHÔNG cung cấp năng lượng nhưng rất cần thiết cho cơ thể động vật?",
        "options": [
          "Vitamin và muối khoáng.",
          "Carbohydrate và vitamin.",
          "Protein và muối khoáng.",
          "Lipid và protein."
        ],
        "answer": 0,
        "whyRight": "Vitamin và muối khoáng không sinh năng lượng.",
        "whyWrong": "Carbohydrate, protein, lipid có sinh năng lượng."
      },
      {
        "tag": "Sinh học",
        "q": "Khi trời nóng, cơ thể người toát mồ hôi. Hiện tượng này thể hiện vai trò nào của nước?",
        "options": [
          "Vận chuyển các chất.",
          "Điều hòa thân nhiệt.",
          "Dung môi hòa tan các chất.",
          "Cung cấp năng lượng."
        ],
        "answer": 1,
        "whyRight": "Bay hơi mồ hôi giúp hạ nhiệt cơ thể.",
        "whyWrong": "Nước không cung cấp năng lượng."
      },
      {
        "tag": "Sinh học",
        "q": "Ở thực vật, muối khoáng hấp thụ từ đất được chia thành hai nhóm nào?",
        "options": [
          "Nhóm dễ hấp thụ và nhóm khó hấp thụ.",
          "Nhóm hòa tan và nhóm không hòa tan.",
          "Nhóm nguyên tố đa lượng và nhóm nguyên tố vi lượng.",
          "Nhóm nhiều năng lượng và nhóm ít năng lượng."
        ],
        "answer": 2,
        "whyRight": "Gồm nguyên tố đa lượng (N, P, K...) và vi lượng (Fe, Zn, Cu...).",
        "whyWrong": "Nhớ phân loại sinh học 7."
      }
    ],
    "essays": [
      {
        "tag": "Sinh học — Bài 29 (1,0đ)",
        "points": 1.0,
        "q": "Tại sao nói 'không có nước sẽ không có sự sống trên Trái Đất'? Nêu ví dụ vai trò nước ở thực vật.",
        "concepts": [
          {
            "label": "Nước là thành phần chính tế bào, dung môi, môi trường sống",
            "points": 0.4,
            "synonyms": [
              "thanh phan chinh",
              "dung moi",
              "moi truong",
              "phan ung",
              "hoa tan",
              "chuyen hoa"
            ]
          },
          {
            "label": "Ví dụ ở thực vật (quang hợp, vận chuyển, thoát hơi nước)",
            "points": 0.6,
            "synonyms": [
              "quang hop",
              "van chuyen",
              "tuoi tot",
              "hoa tan muoi khoang",
              "mach go",
              "thoat hoi nuoc",
              "dieu hoa nhiet"
            ]
          }
        ],
        "reference": "Nước tham gia mọi phản ứng sống; ở thực vật: quang hợp, vận chuyển muối khoáng, điều hòa nhiệt độ."
      },
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "Vì sao vào ban đêm, chúng ta không nên để quá nhiều hoa hoặc cây xanh trong phòng ngủ đóng kín cửa?",
        "concepts": [
          {
            "label": "Ban đêm cây ngừng quang hợp",
            "points": 0.3,
            "synonyms": [
              "ngung quang hop",
              "khong quang hop",
              "khong co anh sang",
              "ban dem"
            ]
          },
          {
            "label": "Cây chỉ hô hấp: hấp thụ oxygen (O2)",
            "points": 0.35,
            "synonyms": [
              "ho hap",
              "hut oxygen",
              "lay oxi",
              "lay oxygen",
              "hut o2",
              "tieu thu o2",
              "tieu thu oxi"
            ]
          },
          {
            "label": "Thải khí carbon dioxide (CO2) làm thiếu khí thở/ngạt thở",
            "points": 0.35,
            "synonyms": [
              "thai co2",
              "carbon dioxide",
              "cacbonic",
              "thieu oxi",
              "ngat tho",
              "kho tho",
              "met moi"
            ]
          }
        ],
        "reference": "Ban đêm cây ngừng quang hợp, chỉ hô hấp hấp thụ O2 và thải CO2 gây thiếu khí thở trong phòng kín."
      },
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "Phân tích cấu trúc hóa học của phân tử nước và giải thích vì sao nước có tính phân cực.",
        "concepts": [
          {
            "label": "Gồm 1 nguyên tử oxygen (O) và 2 nguyên tử hydrogen (H)",
            "points": 0.35,
            "synonyms": [
              "1 o",
              "2 h",
              "mot oxygen",
              "hai hydrogen",
              "h2o",
              "1 oxi",
              "2 hidro"
            ]
          },
          {
            "label": "Liên kết cộng hóa trị",
            "points": 0.3,
            "synonyms": [
              "cong hoa tri",
              "dung chung electron"
            ]
          },
          {
            "label": "Oxygen hút electron mạnh hơn → O mang điện âm, H mang điện dương",
            "points": 0.35,
            "synonyms": [
              "hut electron",
              "lech ve phia oxygen",
              "mang dien am",
              "mang dien duong",
              "phan cuc"
            ]
          }
        ],
        "reference": "Phân tử H2O gồm 1 O liên kết cộng hóa trị với 2 H; O hút electron mạnh hơn nên mang điện âm một phần, H mang điện dương một phần."
      }
    ]
  },
  {
    "id": 13,
    "name": "Đề số 13",
    "mcq": [
      {
        "tag": "Hóa học",
        "q": "Kí hiệu hóa học của nguyên tố chlorine là:",
        "options": [
          "CL.",
          "cl.",
          "Cl.",
          "cL."
        ],
        "answer": 2,
        "whyRight": "Quy tắc viết kí hiệu hóa học: chữ cái đầu viết hoa, chữ sau viết thường → Cl.",
        "whyWrong": "Các cách viết khác sai quy tắc hoa/thường."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tố hóa học là tập hợp những nguyên tử cùng loại có cùng:",
        "options": [
          "Số neutron trong hạt nhân.",
          "Số proton trong hạt nhân.",
          "Số electron ở lớp ngoài cùng.",
          "Khối lượng nguyên tử."
        ],
        "answer": 1,
        "whyRight": "Số proton là số đặc trưng cho mỗi nguyên tố hóa học.",
        "whyWrong": "Cùng nguyên tố có thể khác số neutron."
      },
      {
        "tag": "Hóa học",
        "q": "Bốn nguyên tố thiết yếu nhất đối với cơ thể sinh vật là:",
        "options": [
          "C, H, Na, Ca.",
          "C, H, O, Na.",
          "C, H, S, O.",
          "C, H, O, N."
        ],
        "answer": 3,
        "whyRight": "Carbon (C), Hydrogen (H), Oxygen (O) và Nitrogen (N) chiếm phần lớn khối lượng cơ thể sinh vật.",
        "whyWrong": "Thiếu N hoặc thừa Na/Ca."
      },
      {
        "tag": "Hóa học",
        "q": "Bảng tuần hoàn các nguyên tố hóa học hiện nay có bao nhiêu chu kì?",
        "options": [
          "5.",
          "7.",
          "8.",
          "9."
        ],
        "answer": 1,
        "whyRight": "Bảng tuần hoàn gồm 7 chu kì (3 chu kì nhỏ và 4 chu kì lớn).",
        "whyWrong": "Không nhầm với 8 nhóm A."
      },
      {
        "tag": "Hóa học",
        "q": "Số thứ tự của chu kì trong bảng tuần hoàn cho biết:",
        "options": [
          "Số lớp electron của nguyên tử.",
          "Số electron lớp ngoài cùng.",
          "Số proton trong hạt nhân.",
          "Khối lượng nguyên tử."
        ],
        "answer": 0,
        "whyRight": "Số thứ tự chu kì bằng số lớp electron.",
        "whyWrong": "Số electron lớp ngoài cùng tương ứng với số thứ tự nhóm A."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tố X ở chu kì 3, nhóm IIIA. Số hiệu nguyên tử của X là:",
        "options": [
          "Z = 13.",
          "Z = 10.",
          "Z = 12.",
          "Z = 11."
        ],
        "answer": 0,
        "whyRight": "Chu kì 3 (3 lớp e), nhóm IIIA (3e lớp ngoài) → 2, 8, 3 → Z = 13 (Al).",
        "whyWrong": "Z=11 là nhóm IA, Z=12 là nhóm IIA."
      },
      {
        "tag": "Hóa học",
        "q": "Trong nguyên tử, hạt KHÔNG mang điện là:",
        "options": [
          "Electron.",
          "Proton.",
          "Neutron.",
          "Cả proton và neutron."
        ],
        "answer": 2,
        "whyRight": "Neutron không mang điện.",
        "whyWrong": "Proton mang điện (+), electron mang điện (-)."
      },
      {
        "tag": "Hóa học",
        "q": "Khối lượng của các hạt dưới nguyên tử (proton, neutron) được đo bằng đơn vị:",
        "options": [
          "gam.",
          "amu.",
          "mL.",
          "kg."
        ],
        "answer": 1,
        "whyRight": "Đơn vị amu dùng để đo khối lượng nguyên tử và hạt dưới nguyên tử.",
        "whyWrong": "gam và kg quá lớn; mL đo thể tích."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tử X có 11 proton và 12 neutron. Tổng số hạt trong nguyên tử X là:",
        "options": [
          "23.",
          "34.",
          "35.",
          "46."
        ],
        "answer": 1,
        "whyRight": "p = e = 11, n = 12 → tổng số hạt = 11 + 11 + 12 = 34.",
        "whyWrong": "Quên cộng số electron."
      },
      {
        "tag": "Hóa học",
        "q": "Trong hạt nhân nguyên tử nitrogen có 7 proton. Số electron ở các lớp của vỏ nguyên tử nitrogen từ trong ra ngoài lần lượt là:",
        "options": [
          "1, 6.",
          "2, 5.",
          "2, 2, 3.",
          "2, 4, 1."
        ],
        "answer": 1,
        "whyRight": "Lớp 1 tối đa 2 electron, lớp 2 chứa 7 - 2 = 5 electron.",
        "whyWrong": "Phải lấp đầy lớp 1 (2e) trước."
      },
      {
        "tag": "Vật lí",
        "q": "Theo quy tắc '3 giây' khi đi xe trên đường cao tốc, công thức tính khoảng cách an toàn là:",
        "options": [
          "Tốc độ (m/s) + 3 (s).",
          "Tốc độ (m/s) – 3 (s).",
          "Tốc độ (m/s) × 3 (s).",
          "Tốc độ (m/s) : 3 (s)."
        ],
        "answer": 2,
        "whyRight": "Khoảng cách an toàn (m) = tốc độ (m/s) × 3 (s).",
        "whyWrong": "Đừng nhầm phép nhân với cộng/trừ/chia."
      },
      {
        "tag": "Vật lí",
        "q": "Phát biểu nào sau đây KHÔNG đúng về khoảng cách an toàn?",
        "options": [
          "Tốc độ càng cao thì khoảng cách an toàn phải giữ càng lớn.",
          "Khi trời mưa hoặc đường trơn, lái xe nên giảm khoảng cách an toàn.",
          "Khoảng cách an toàn đủ để người lái phản ứng kịp thời.",
          "Khoảng cách an toàn tối thiểu được quy định bởi Luật Giao thông đường bộ."
        ],
        "answer": 1,
        "whyRight": "Khi trời mưa đường trơn, phải TĂNG khoảng cách an toàn, không được giảm.",
        "whyWrong": "Các phát biểu còn lại đều đúng."
      },
      {
        "tag": "Vật lí",
        "q": "Dao động là:",
        "options": [
          "Chuyển động thẳng đều của vật theo một hướng xác định.",
          "Sự chuyển động qua lại quanh một vị trí cân bằng.",
          "Chuyển động tròn đều quanh một trục cố định.",
          "Sự thay đổi khoảng cách liên tục giữa hai vật bất kì."
        ],
        "answer": 1,
        "whyRight": "Dao động là chuyển động qua lại quanh vị trí cân bằng.",
        "whyWrong": "Không phải chuyển động thẳng đều hay tròn đều."
      },
      {
        "tag": "Vật lí",
        "q": "Môi trường nào sau đây KHÔNG truyền được sóng âm?",
        "options": [
          "Nước biển.",
          "Chân không.",
          "Thanh kim loại.",
          "Không khí."
        ],
        "answer": 1,
        "whyRight": "Sóng âm cần môi trường vật chất để truyền, không truyền được trong chân không.",
        "whyWrong": "Âm truyền được trong rắn, lỏng, khí."
      },
      {
        "tag": "Vật lí",
        "q": "Khi gảy một sợi dây đàn ghi-ta, bộ phận trực tiếp dao động phát ra âm thanh là:",
        "options": [
          "Thùng đàn ghi-ta.",
          "Cần đàn ghi-ta.",
          "Sợi dây đàn ghi-ta.",
          "Không khí xung quanh."
        ],
        "answer": 2,
        "whyRight": "Sợi dây đàn dao động trực tiếp phát ra âm.",
        "whyWrong": "Thùng đàn có tác dụng khuếch đại âm."
      },
      {
        "tag": "Vật lí",
        "q": "Sóng âm truyền nhanh nhất trong môi trường nào sau đây?",
        "options": [
          "Chất rắn.",
          "Chất lỏng.",
          "Chất khí.",
          "Chân không."
        ],
        "answer": 0,
        "whyRight": "Tốc độ truyền âm: Rắn > Lỏng > Khí.",
        "whyWrong": "Chân không không truyền âm."
      },
      {
        "tag": "Vật lí",
        "q": "Đồ thị quãng đường – thời gian của vật chuyển động thẳng với tốc độ không đổi có dạng là:",
        "options": [
          "Đường thẳng song song với trục thời gian.",
          "Đường thẳng nằm nghiêng so với trục thời gian.",
          "Đường cong.",
          "Đường gấp khúc."
        ],
        "answer": 1,
        "whyRight": "Đồ thị s–t của chuyển động thẳng đều là đường thẳng nghiêng.",
        "whyWrong": "Song song trục thời gian là đứng yên."
      },
      {
        "tag": "Vật lí",
        "q": "Một ca nô xuất phát lúc 6 h 00, chạy đều và đến 8 h 00 đi được quãng đường 60 km. Tốc độ của ca nô là:",
        "options": [
          "20 km/h.",
          "30 km/h.",
          "40 km/h.",
          "60 km/h."
        ],
        "answer": 1,
        "whyRight": "t = 8 - 6 = 2 h; s = 60 km → v = 60/2 = 30 km/h.",
        "whyWrong": "Áp dụng công thức v = s/t."
      },
      {
        "tag": "Vật lí",
        "q": "Trên đồ thị s–t của hai xe xuất phát cùng lúc, đường biểu diễn của xe A dốc hơn xe B. Điều này cho thấy:",
        "options": [
          "Xe A chạy chậm hơn xe B.",
          "Xe A chạy nhanh hơn xe B.",
          "Hai xe chạy cùng tốc độ.",
          "Xe A dừng lại nhiều lần hơn xe B."
        ],
        "answer": 1,
        "whyRight": "Độ dốc lớn hơn nghĩa là trong cùng thời gian xe A đi được xa hơn → nhanh hơn.",
        "whyWrong": "Càng dốc thì tốc độ càng lớn."
      },
      {
        "tag": "Vật lí",
        "q": "Biển báo khoảng cách an toàn trên đường ghi '8m' có ý nghĩa là:",
        "options": [
          "Giữ khoảng cách tối đa giữa các xe là 8 m.",
          "Giữ khoảng cách an toàn tối thiểu giữa các xe là 8 m.",
          "Tốc độ tối thiểu là 8 m/s.",
          "Chiều dài tối đa của xe là 8 m."
        ],
        "answer": 1,
        "whyRight": "Biển báo quy định khoảng cách tối thiểu là 8 m.",
        "whyWrong": "Không phải tối đa hay tốc độ."
      },
      {
        "tag": "Sinh học",
        "q": "Quá trình hô hấp ở cây xanh lấy từ môi trường khí nào?",
        "options": [
          "Oxygen.",
          "Carbon dioxide.",
          "Nitrogen.",
          "Hơi nước."
        ],
        "answer": 0,
        "whyRight": "Hô hấp lấy vào khí oxygen (O₂).",
        "whyWrong": "Quang hợp mới lấy CO₂."
      },
      {
        "tag": "Sinh học",
        "q": "Khí khổng có vai trò chính gì đối với lá cây?",
        "options": [
          "Giúp cây quang hợp tạo tinh bột.",
          "Giúp trao đổi các loại khí và thoát hơi nước.",
          "Giúp lá có màu xanh.",
          "Giúp lá hấp thụ ánh sáng mặt trời."
        ],
        "answer": 1,
        "whyRight": "Khí khổng mở đóng giúp trao đổi khí và thoát hơi nước.",
        "whyWrong": "Lục lạp giúp quang hợp tạo màu xanh."
      },
      {
        "tag": "Sinh học",
        "q": "Tập thể dục và hít thở sâu thường xuyên có tác dụng gì đối với cơ thể người?",
        "options": [
          "Giúp cơ thể lấy được nhiều khí oxygen hơn, các hoạt động sống diễn ra thuận lợi.",
          "Giúp cơ thể tránh bị ngộ độc khí oxygen.",
          "Làm phổi ngừng trao đổi khí tạm thời.",
          "Làm giảm lượng khí carbon dioxide cần cho tế bào."
        ],
        "answer": 0,
        "whyRight": "Hít thở sâu tăng hiệu quả trao đổi khí O₂ cho tế bào.",
        "whyWrong": "Các đáp án khác vô lí."
      },
      {
        "tag": "Sinh học",
        "q": "Nhóm chất nào sau đây KHÔNG cung cấp năng lượng nhưng rất cần thiết cho cơ thể động vật?",
        "options": [
          "Vitamin và muối khoáng.",
          "Carbohydrate và vitamin.",
          "Protein và muối khoáng.",
          "Lipid và protein."
        ],
        "answer": 0,
        "whyRight": "Vitamin và muối khoáng không sinh năng lượng.",
        "whyWrong": "Carbohydrate, protein, lipid có sinh năng lượng."
      },
      {
        "tag": "Sinh học",
        "q": "Khi trời nóng, cơ thể người toát mồ hôi. Hiện tượng này thể hiện vai trò nào của nước?",
        "options": [
          "Vận chuyển các chất.",
          "Điều hòa thân nhiệt.",
          "Dung môi hòa tan các chất.",
          "Cung cấp năng lượng."
        ],
        "answer": 1,
        "whyRight": "Bay hơi mồ hôi giúp hạ nhiệt cơ thể.",
        "whyWrong": "Nước không cung cấp năng lượng."
      },
      {
        "tag": "Sinh học",
        "q": "Ở thực vật, muối khoáng hấp thụ từ đất được chia thành hai nhóm nào?",
        "options": [
          "Nhóm dễ hấp thụ và nhóm khó hấp thụ.",
          "Nhóm hòa tan và nhóm không hòa tan.",
          "Nhóm nguyên tố đa lượng và nhóm nguyên tố vi lượng.",
          "Nhóm nhiều năng lượng và nhóm ít năng lượng."
        ],
        "answer": 2,
        "whyRight": "Gồm nguyên tố đa lượng (N, P, K...) và vi lượng (Fe, Zn, Cu...).",
        "whyWrong": "Nhớ phân loại sinh học 7."
      },
      {
        "tag": "Sinh học",
        "q": "Ở động vật có mấy nhóm chất dinh dưỡng chính?",
        "options": [
          "4.",
          "3.",
          "2.",
          "1."
        ],
        "answer": 0,
        "whyRight": "Có 4 nhóm chất: Carbohydrate, Lipid, Protein, Vitamin & muối khoáng.",
        "whyWrong": "Đừng quên vitamin và muối khoáng."
      },
      {
        "tag": "Sinh học",
        "q": "Đặc điểm nào của lá cây giúp tăng hiệu quả trao đổi khí?",
        "options": [
          "Lá dày và bề mặt nhỏ.",
          "Lá hình phiến mỏng, diện tích bề mặt lớn.",
          "Lá có lớp sáp cực dày bịt kín mọi khí khổng.",
          "Lá không có gân lá."
        ],
        "answer": 1,
        "whyRight": "Phiến mỏng, diện tích lớn giúp tăng khả năng khuếch tán khí.",
        "whyWrong": "Bịt kín khí khổng sẽ làm cây ngừng trao đổi khí."
      }
    ],
    "essays": [
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "Vì sao vào ban đêm, chúng ta không nên để quá nhiều hoa hoặc cây xanh trong phòng ngủ đóng kín cửa?",
        "concepts": [
          {
            "label": "Ban đêm cây ngừng quang hợp",
            "points": 0.3,
            "synonyms": [
              "ngung quang hop",
              "khong quang hop",
              "khong co anh sang",
              "ban dem"
            ]
          },
          {
            "label": "Cây chỉ hô hấp: hấp thụ oxygen (O2)",
            "points": 0.35,
            "synonyms": [
              "ho hap",
              "hut oxygen",
              "lay oxi",
              "lay oxygen",
              "hut o2",
              "tieu thu o2",
              "tieu thu oxi"
            ]
          },
          {
            "label": "Thải khí carbon dioxide (CO2) làm thiếu khí thở/ngạt thở",
            "points": 0.35,
            "synonyms": [
              "thai co2",
              "carbon dioxide",
              "cacbonic",
              "thieu oxi",
              "ngat tho",
              "kho tho",
              "met moi"
            ]
          }
        ],
        "reference": "Ban đêm cây ngừng quang hợp, chỉ hô hấp hấp thụ O2 và thải CO2 gây thiếu khí thở trong phòng kín."
      },
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "Phân tích cấu trúc hóa học của phân tử nước và giải thích vì sao nước có tính phân cực.",
        "concepts": [
          {
            "label": "Gồm 1 nguyên tử oxygen (O) và 2 nguyên tử hydrogen (H)",
            "points": 0.35,
            "synonyms": [
              "1 o",
              "2 h",
              "mot oxygen",
              "hai hydrogen",
              "h2o",
              "1 oxi",
              "2 hidro"
            ]
          },
          {
            "label": "Liên kết cộng hóa trị",
            "points": 0.3,
            "synonyms": [
              "cong hoa tri",
              "dung chung electron"
            ]
          },
          {
            "label": "Oxygen hút electron mạnh hơn → O mang điện âm, H mang điện dương",
            "points": 0.35,
            "synonyms": [
              "hut electron",
              "lech ve phia oxygen",
              "mang dien am",
              "mang dien duong",
              "phan cuc"
            ]
          }
        ],
        "reference": "Phân tử H2O gồm 1 O liên kết cộng hóa trị với 2 H; O hút electron mạnh hơn nên mang điện âm một phần, H mang điện dương một phần."
      },
      {
        "tag": "Sinh học — Bài 29 (1,0đ)",
        "points": 1.0,
        "q": "Kể tên 4 nhóm chất dinh dưỡng chính cung cấp cho cơ thể động vật và nêu ngắn gọn vai trò của từng nhóm.",
        "concepts": [
          {
            "label": "Carbohydrate: năng lượng chính",
            "points": 0.25,
            "synonyms": [
              "carbohydrate",
              "duong bot",
              "tinh bot",
              "nang luong chinh",
              "cung cap nang luong"
            ]
          },
          {
            "label": "Lipid: dự trữ năng lượng, giữ ấm",
            "points": 0.25,
            "synonyms": [
              "lipid",
              "chat beo",
              "du tru",
              "cach nhiet",
              "giu am"
            ]
          },
          {
            "label": "Protein: cấu tạo, phát triển",
            "points": 0.25,
            "synonyms": [
              "protein",
              "chat dam",
              "xay dung",
              "cau tao te bao",
              "co bap",
              "phat trien"
            ]
          },
          {
            "label": "Vitamin & muối khoáng: điều hòa, bảo vệ",
            "points": 0.25,
            "synonyms": [
              "vitamin",
              "muoi khoang",
              "chat khoang",
              "dieu hoa",
              "bao ve co the",
              "khong sinh nang luong"
            ]
          }
        ],
        "reference": "4 nhóm: Carbohydrate (năng lượng chính), Lipid (dự trữ, giữ ấm), Protein (cấu tạo), Vitamin & muối khoáng (điều hòa, bảo vệ)."
      }
    ]
  },
  {
    "id": 14,
    "name": "Đề số 14",
    "mcq": [
      {
        "tag": "Hóa học",
        "q": "Bốn nguyên tố thiết yếu nhất đối với cơ thể sinh vật là:",
        "options": [
          "C, H, Na, Ca.",
          "C, H, O, Na.",
          "C, H, S, O.",
          "C, H, O, N."
        ],
        "answer": 3,
        "whyRight": "Carbon (C), Hydrogen (H), Oxygen (O) và Nitrogen (N) chiếm phần lớn khối lượng cơ thể sinh vật.",
        "whyWrong": "Thiếu N hoặc thừa Na/Ca."
      },
      {
        "tag": "Hóa học",
        "q": "Bảng tuần hoàn các nguyên tố hóa học hiện nay có bao nhiêu chu kì?",
        "options": [
          "5.",
          "7.",
          "8.",
          "9."
        ],
        "answer": 1,
        "whyRight": "Bảng tuần hoàn gồm 7 chu kì (3 chu kì nhỏ và 4 chu kì lớn).",
        "whyWrong": "Không nhầm với 8 nhóm A."
      },
      {
        "tag": "Hóa học",
        "q": "Số thứ tự của chu kì trong bảng tuần hoàn cho biết:",
        "options": [
          "Số lớp electron của nguyên tử.",
          "Số electron lớp ngoài cùng.",
          "Số proton trong hạt nhân.",
          "Khối lượng nguyên tử."
        ],
        "answer": 0,
        "whyRight": "Số thứ tự chu kì bằng số lớp electron.",
        "whyWrong": "Số electron lớp ngoài cùng tương ứng với số thứ tự nhóm A."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tố X ở chu kì 3, nhóm IIIA. Số hiệu nguyên tử của X là:",
        "options": [
          "Z = 13.",
          "Z = 10.",
          "Z = 12.",
          "Z = 11."
        ],
        "answer": 0,
        "whyRight": "Chu kì 3 (3 lớp e), nhóm IIIA (3e lớp ngoài) → 2, 8, 3 → Z = 13 (Al).",
        "whyWrong": "Z=11 là nhóm IA, Z=12 là nhóm IIA."
      },
      {
        "tag": "Hóa học",
        "q": "Trong nguyên tử, hạt KHÔNG mang điện là:",
        "options": [
          "Electron.",
          "Proton.",
          "Neutron.",
          "Cả proton và neutron."
        ],
        "answer": 2,
        "whyRight": "Neutron không mang điện.",
        "whyWrong": "Proton mang điện (+), electron mang điện (-)."
      },
      {
        "tag": "Hóa học",
        "q": "Khối lượng của các hạt dưới nguyên tử (proton, neutron) được đo bằng đơn vị:",
        "options": [
          "gam.",
          "amu.",
          "mL.",
          "kg."
        ],
        "answer": 1,
        "whyRight": "Đơn vị amu dùng để đo khối lượng nguyên tử và hạt dưới nguyên tử.",
        "whyWrong": "gam và kg quá lớn; mL đo thể tích."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tử X có 11 proton và 12 neutron. Tổng số hạt trong nguyên tử X là:",
        "options": [
          "23.",
          "34.",
          "35.",
          "46."
        ],
        "answer": 1,
        "whyRight": "p = e = 11, n = 12 → tổng số hạt = 11 + 11 + 12 = 34.",
        "whyWrong": "Quên cộng số electron."
      },
      {
        "tag": "Hóa học",
        "q": "Trong hạt nhân nguyên tử nitrogen có 7 proton. Số electron ở các lớp của vỏ nguyên tử nitrogen từ trong ra ngoài lần lượt là:",
        "options": [
          "1, 6.",
          "2, 5.",
          "2, 2, 3.",
          "2, 4, 1."
        ],
        "answer": 1,
        "whyRight": "Lớp 1 tối đa 2 electron, lớp 2 chứa 7 - 2 = 5 electron.",
        "whyWrong": "Phải lấp đầy lớp 1 (2e) trước."
      },
      {
        "tag": "Hóa học",
        "q": "Kí hiệu hóa học của kim loại calcium là:",
        "options": [
          "Ca.",
          "Ba.",
          "Al.",
          "C."
        ],
        "answer": 0,
        "whyRight": "Calcium có kí hiệu Ca.",
        "whyWrong": "Ba là Barium, Al là Aluminium, C là Carbon."
      },
      {
        "tag": "Hóa học",
        "q": "Cách biểu diễn '4H' có nghĩa là:",
        "options": [
          "4 nguyên tố hydrogen.",
          "4 phân tử hydrogen.",
          "4 nguyên tử hydrogen.",
          "4 nguyên tử helium."
        ],
        "answer": 2,
        "whyRight": "Hệ số 4 đứng trước kí hiệu H chỉ 4 nguyên tử hydrogen.",
        "whyWrong": "Helium là He."
      },
      {
        "tag": "Vật lí",
        "q": "Dao động là:",
        "options": [
          "Chuyển động thẳng đều của vật theo một hướng xác định.",
          "Sự chuyển động qua lại quanh một vị trí cân bằng.",
          "Chuyển động tròn đều quanh một trục cố định.",
          "Sự thay đổi khoảng cách liên tục giữa hai vật bất kì."
        ],
        "answer": 1,
        "whyRight": "Dao động là chuyển động qua lại quanh vị trí cân bằng.",
        "whyWrong": "Không phải chuyển động thẳng đều hay tròn đều."
      },
      {
        "tag": "Vật lí",
        "q": "Môi trường nào sau đây KHÔNG truyền được sóng âm?",
        "options": [
          "Nước biển.",
          "Chân không.",
          "Thanh kim loại.",
          "Không khí."
        ],
        "answer": 1,
        "whyRight": "Sóng âm cần môi trường vật chất để truyền, không truyền được trong chân không.",
        "whyWrong": "Âm truyền được trong rắn, lỏng, khí."
      },
      {
        "tag": "Vật lí",
        "q": "Khi gảy một sợi dây đàn ghi-ta, bộ phận trực tiếp dao động phát ra âm thanh là:",
        "options": [
          "Thùng đàn ghi-ta.",
          "Cần đàn ghi-ta.",
          "Sợi dây đàn ghi-ta.",
          "Không khí xung quanh."
        ],
        "answer": 2,
        "whyRight": "Sợi dây đàn dao động trực tiếp phát ra âm.",
        "whyWrong": "Thùng đàn có tác dụng khuếch đại âm."
      },
      {
        "tag": "Vật lí",
        "q": "Sóng âm truyền nhanh nhất trong môi trường nào sau đây?",
        "options": [
          "Chất rắn.",
          "Chất lỏng.",
          "Chất khí.",
          "Chân không."
        ],
        "answer": 0,
        "whyRight": "Tốc độ truyền âm: Rắn > Lỏng > Khí.",
        "whyWrong": "Chân không không truyền âm."
      },
      {
        "tag": "Vật lí",
        "q": "Đồ thị quãng đường – thời gian của vật chuyển động thẳng với tốc độ không đổi có dạng là:",
        "options": [
          "Đường thẳng song song với trục thời gian.",
          "Đường thẳng nằm nghiêng so với trục thời gian.",
          "Đường cong.",
          "Đường gấp khúc."
        ],
        "answer": 1,
        "whyRight": "Đồ thị s–t của chuyển động thẳng đều là đường thẳng nghiêng.",
        "whyWrong": "Song song trục thời gian là đứng yên."
      },
      {
        "tag": "Vật lí",
        "q": "Một ca nô xuất phát lúc 6 h 00, chạy đều và đến 8 h 00 đi được quãng đường 60 km. Tốc độ của ca nô là:",
        "options": [
          "20 km/h.",
          "30 km/h.",
          "40 km/h.",
          "60 km/h."
        ],
        "answer": 1,
        "whyRight": "t = 8 - 6 = 2 h; s = 60 km → v = 60/2 = 30 km/h.",
        "whyWrong": "Áp dụng công thức v = s/t."
      },
      {
        "tag": "Vật lí",
        "q": "Trên đồ thị s–t của hai xe xuất phát cùng lúc, đường biểu diễn của xe A dốc hơn xe B. Điều này cho thấy:",
        "options": [
          "Xe A chạy chậm hơn xe B.",
          "Xe A chạy nhanh hơn xe B.",
          "Hai xe chạy cùng tốc độ.",
          "Xe A dừng lại nhiều lần hơn xe B."
        ],
        "answer": 1,
        "whyRight": "Độ dốc lớn hơn nghĩa là trong cùng thời gian xe A đi được xa hơn → nhanh hơn.",
        "whyWrong": "Càng dốc thì tốc độ càng lớn."
      },
      {
        "tag": "Vật lí",
        "q": "Biển báo khoảng cách an toàn trên đường ghi '8m' có ý nghĩa là:",
        "options": [
          "Giữ khoảng cách tối đa giữa các xe là 8 m.",
          "Giữ khoảng cách an toàn tối thiểu giữa các xe là 8 m.",
          "Tốc độ tối thiểu là 8 m/s.",
          "Chiều dài tối đa của xe là 8 m."
        ],
        "answer": 1,
        "whyRight": "Biển báo quy định khoảng cách tối thiểu là 8 m.",
        "whyWrong": "Không phải tối đa hay tốc độ."
      },
      {
        "tag": "Vật lí",
        "q": "Camera bắn tốc độ ghi nhận một ô tô đi qua hai vạch mốc cách nhau 10 m trong 0,5 s. Tốc độ của ô tô là:",
        "options": [
          "5 m/s.",
          "10 m/s.",
          "20 m/s.",
          "25 m/s."
        ],
        "answer": 2,
        "whyRight": "v = s / t = 10 / 0,5 = 20 m/s.",
        "whyWrong": "Lấy s chia t, không nhân."
      },
      {
        "tag": "Vật lí",
        "q": "Khi hai ô tô giống hệt nhau chạy trên cùng một đoạn đường nhưng xe 1 chạy nhanh hơn xe 2, thì khi phanh gấp:",
        "options": [
          "Xe 1 có quãng đường phanh ngắn hơn xe 2.",
          "Xe 1 có quãng đường phanh dài hơn xe 2.",
          "Hai xe có quãng đường phanh bằng nhau.",
          "Xe 1 dừng lại ngay lập tức."
        ],
        "answer": 1,
        "whyRight": "Tốc độ càng lớn thì quãng đường phanh càng dài, khó tránh va chạm hơn.",
        "whyWrong": "Xe nhanh không thể dừng ngắn hơn."
      },
      {
        "tag": "Sinh học",
        "q": "Tập thể dục và hít thở sâu thường xuyên có tác dụng gì đối với cơ thể người?",
        "options": [
          "Giúp cơ thể lấy được nhiều khí oxygen hơn, các hoạt động sống diễn ra thuận lợi.",
          "Giúp cơ thể tránh bị ngộ độc khí oxygen.",
          "Làm phổi ngừng trao đổi khí tạm thời.",
          "Làm giảm lượng khí carbon dioxide cần cho tế bào."
        ],
        "answer": 0,
        "whyRight": "Hít thở sâu tăng hiệu quả trao đổi khí O₂ cho tế bào.",
        "whyWrong": "Các đáp án khác vô lí."
      },
      {
        "tag": "Sinh học",
        "q": "Nhóm chất nào sau đây KHÔNG cung cấp năng lượng nhưng rất cần thiết cho cơ thể động vật?",
        "options": [
          "Vitamin và muối khoáng.",
          "Carbohydrate và vitamin.",
          "Protein và muối khoáng.",
          "Lipid và protein."
        ],
        "answer": 0,
        "whyRight": "Vitamin và muối khoáng không sinh năng lượng.",
        "whyWrong": "Carbohydrate, protein, lipid có sinh năng lượng."
      },
      {
        "tag": "Sinh học",
        "q": "Khi trời nóng, cơ thể người toát mồ hôi. Hiện tượng này thể hiện vai trò nào của nước?",
        "options": [
          "Vận chuyển các chất.",
          "Điều hòa thân nhiệt.",
          "Dung môi hòa tan các chất.",
          "Cung cấp năng lượng."
        ],
        "answer": 1,
        "whyRight": "Bay hơi mồ hôi giúp hạ nhiệt cơ thể.",
        "whyWrong": "Nước không cung cấp năng lượng."
      },
      {
        "tag": "Sinh học",
        "q": "Ở thực vật, muối khoáng hấp thụ từ đất được chia thành hai nhóm nào?",
        "options": [
          "Nhóm dễ hấp thụ và nhóm khó hấp thụ.",
          "Nhóm hòa tan và nhóm không hòa tan.",
          "Nhóm nguyên tố đa lượng và nhóm nguyên tố vi lượng.",
          "Nhóm nhiều năng lượng và nhóm ít năng lượng."
        ],
        "answer": 2,
        "whyRight": "Gồm nguyên tố đa lượng (N, P, K...) và vi lượng (Fe, Zn, Cu...).",
        "whyWrong": "Nhớ phân loại sinh học 7."
      },
      {
        "tag": "Sinh học",
        "q": "Ở động vật có mấy nhóm chất dinh dưỡng chính?",
        "options": [
          "4.",
          "3.",
          "2.",
          "1."
        ],
        "answer": 0,
        "whyRight": "Có 4 nhóm chất: Carbohydrate, Lipid, Protein, Vitamin & muối khoáng.",
        "whyWrong": "Đừng quên vitamin và muối khoáng."
      },
      {
        "tag": "Sinh học",
        "q": "Đặc điểm nào của lá cây giúp tăng hiệu quả trao đổi khí?",
        "options": [
          "Lá dày và bề mặt nhỏ.",
          "Lá hình phiến mỏng, diện tích bề mặt lớn.",
          "Lá có lớp sáp cực dày bịt kín mọi khí khổng.",
          "Lá không có gân lá."
        ],
        "answer": 1,
        "whyRight": "Phiến mỏng, diện tích lớn giúp tăng khả năng khuếch tán khí.",
        "whyWrong": "Bịt kín khí khổng sẽ làm cây ngừng trao đổi khí."
      },
      {
        "tag": "Sinh học",
        "q": "Quá trình quang hợp ở cây xanh thải ra môi trường khí nào?",
        "options": [
          "Oxygen.",
          "Carbon dioxide.",
          "Nitrogen.",
          "Hydrogen."
        ],
        "answer": 0,
        "whyRight": "Quang hợp hấp thụ CO₂ và thải ra O₂.",
        "whyWrong": "Hô hấp mới thải ra CO₂."
      },
      {
        "tag": "Sinh học",
        "q": "Động vật hô hấp bằng hệ thống ống khí là:",
        "options": [
          "Chim bồ câu.",
          "Kiến.",
          "Cá chép.",
          "Chó."
        ],
        "answer": 1,
        "whyRight": "Kiến (côn trùng) hô hấp qua hệ thống ống khí.",
        "whyWrong": "Chim/chó dùng phổi, cá dùng mang."
      }
    ],
    "essays": [
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "Phân tích cấu trúc hóa học của phân tử nước và giải thích vì sao nước có tính phân cực.",
        "concepts": [
          {
            "label": "Gồm 1 nguyên tử oxygen (O) và 2 nguyên tử hydrogen (H)",
            "points": 0.35,
            "synonyms": [
              "1 o",
              "2 h",
              "mot oxygen",
              "hai hydrogen",
              "h2o",
              "1 oxi",
              "2 hidro"
            ]
          },
          {
            "label": "Liên kết cộng hóa trị",
            "points": 0.3,
            "synonyms": [
              "cong hoa tri",
              "dung chung electron"
            ]
          },
          {
            "label": "Oxygen hút electron mạnh hơn → O mang điện âm, H mang điện dương",
            "points": 0.35,
            "synonyms": [
              "hut electron",
              "lech ve phia oxygen",
              "mang dien am",
              "mang dien duong",
              "phan cuc"
            ]
          }
        ],
        "reference": "Phân tử H2O gồm 1 O liên kết cộng hóa trị với 2 H; O hút electron mạnh hơn nên mang điện âm một phần, H mang điện dương một phần."
      },
      {
        "tag": "Sinh học — Bài 29 (1,0đ)",
        "points": 1.0,
        "q": "Kể tên 4 nhóm chất dinh dưỡng chính cung cấp cho cơ thể động vật và nêu ngắn gọn vai trò của từng nhóm.",
        "concepts": [
          {
            "label": "Carbohydrate: năng lượng chính",
            "points": 0.25,
            "synonyms": [
              "carbohydrate",
              "duong bot",
              "tinh bot",
              "nang luong chinh",
              "cung cap nang luong"
            ]
          },
          {
            "label": "Lipid: dự trữ năng lượng, giữ ấm",
            "points": 0.25,
            "synonyms": [
              "lipid",
              "chat beo",
              "du tru",
              "cach nhiet",
              "giu am"
            ]
          },
          {
            "label": "Protein: cấu tạo, phát triển",
            "points": 0.25,
            "synonyms": [
              "protein",
              "chat dam",
              "xay dung",
              "cau tao te bao",
              "co bap",
              "phat trien"
            ]
          },
          {
            "label": "Vitamin & muối khoáng: điều hòa, bảo vệ",
            "points": 0.25,
            "synonyms": [
              "vitamin",
              "muoi khoang",
              "chat khoang",
              "dieu hoa",
              "bao ve co the",
              "khong sinh nang luong"
            ]
          }
        ],
        "reference": "4 nhóm: Carbohydrate (năng lượng chính), Lipid (dự trữ, giữ ấm), Protein (cấu tạo), Vitamin & muối khoáng (điều hòa, bảo vệ)."
      },
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "Giải thích vì sao khi bị sốt cao hoặc tiêu chảy kéo dài, người bệnh cần được bù nước và chất điện giải kịp thời?",
        "concepts": [
          {
            "label": "Mất nhiều nước và muối khoáng/điện giải",
            "points": 0.35,
            "synonyms": [
              "mat nuoc",
              "muoi khoang",
              "dien giai",
              "mo hoi"
            ]
          },
          {
            "label": "Nước là môi trường trao đổi chất và điều hòa thân nhiệt",
            "points": 0.35,
            "synonyms": [
              "trao doi chat",
              "dieu hoa than nhiet",
              "than nhiet",
              "van chuyen"
            ]
          },
          {
            "label": "Tránh kiệt sức, rối loạn cơ thể",
            "points": 0.3,
            "synonyms": [
              "kiet suc",
              "roi loan",
              "nguy hiem",
              "tinh tao",
              "phuc hoi",
              "oresol"
            ]
          }
        ],
        "reference": "Sốt cao/tiêu chảy làm mất nước và điện giải; bù kịp thời giúp ổn định thân nhiệt, trao đổi chất và tránh kiệt sức."
      }
    ]
  },
  {
    "id": 15,
    "name": "Đề số 15",
    "mcq": [
      {
        "tag": "Hóa học",
        "q": "Số thứ tự của chu kì trong bảng tuần hoàn cho biết:",
        "options": [
          "Số lớp electron của nguyên tử.",
          "Số electron lớp ngoài cùng.",
          "Số proton trong hạt nhân.",
          "Khối lượng nguyên tử."
        ],
        "answer": 0,
        "whyRight": "Số thứ tự chu kì bằng số lớp electron.",
        "whyWrong": "Số electron lớp ngoài cùng tương ứng với số thứ tự nhóm A."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tố X ở chu kì 3, nhóm IIIA. Số hiệu nguyên tử của X là:",
        "options": [
          "Z = 13.",
          "Z = 10.",
          "Z = 12.",
          "Z = 11."
        ],
        "answer": 0,
        "whyRight": "Chu kì 3 (3 lớp e), nhóm IIIA (3e lớp ngoài) → 2, 8, 3 → Z = 13 (Al).",
        "whyWrong": "Z=11 là nhóm IA, Z=12 là nhóm IIA."
      },
      {
        "tag": "Hóa học",
        "q": "Trong nguyên tử, hạt KHÔNG mang điện là:",
        "options": [
          "Electron.",
          "Proton.",
          "Neutron.",
          "Cả proton và neutron."
        ],
        "answer": 2,
        "whyRight": "Neutron không mang điện.",
        "whyWrong": "Proton mang điện (+), electron mang điện (-)."
      },
      {
        "tag": "Hóa học",
        "q": "Khối lượng của các hạt dưới nguyên tử (proton, neutron) được đo bằng đơn vị:",
        "options": [
          "gam.",
          "amu.",
          "mL.",
          "kg."
        ],
        "answer": 1,
        "whyRight": "Đơn vị amu dùng để đo khối lượng nguyên tử và hạt dưới nguyên tử.",
        "whyWrong": "gam và kg quá lớn; mL đo thể tích."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tử X có 11 proton và 12 neutron. Tổng số hạt trong nguyên tử X là:",
        "options": [
          "23.",
          "34.",
          "35.",
          "46."
        ],
        "answer": 1,
        "whyRight": "p = e = 11, n = 12 → tổng số hạt = 11 + 11 + 12 = 34.",
        "whyWrong": "Quên cộng số electron."
      },
      {
        "tag": "Hóa học",
        "q": "Trong hạt nhân nguyên tử nitrogen có 7 proton. Số electron ở các lớp của vỏ nguyên tử nitrogen từ trong ra ngoài lần lượt là:",
        "options": [
          "1, 6.",
          "2, 5.",
          "2, 2, 3.",
          "2, 4, 1."
        ],
        "answer": 1,
        "whyRight": "Lớp 1 tối đa 2 electron, lớp 2 chứa 7 - 2 = 5 electron.",
        "whyWrong": "Phải lấp đầy lớp 1 (2e) trước."
      },
      {
        "tag": "Hóa học",
        "q": "Kí hiệu hóa học của kim loại calcium là:",
        "options": [
          "Ca.",
          "Ba.",
          "Al.",
          "C."
        ],
        "answer": 0,
        "whyRight": "Calcium có kí hiệu Ca.",
        "whyWrong": "Ba là Barium, Al là Aluminium, C là Carbon."
      },
      {
        "tag": "Hóa học",
        "q": "Cách biểu diễn '4H' có nghĩa là:",
        "options": [
          "4 nguyên tố hydrogen.",
          "4 phân tử hydrogen.",
          "4 nguyên tử hydrogen.",
          "4 nguyên tử helium."
        ],
        "answer": 2,
        "whyRight": "Hệ số 4 đứng trước kí hiệu H chỉ 4 nguyên tử hydrogen.",
        "whyWrong": "Helium là He."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tử nhẹ nhất trong tự nhiên là:",
        "options": [
          "Hydrogen.",
          "Oxygen.",
          "Carbon.",
          "Iron."
        ],
        "answer": 0,
        "whyRight": "Hydrogen có khối lượng nguyên tử ≈ 1 amu, nhẹ nhất.",
        "whyWrong": "C=12, O=16, Fe=56."
      },
      {
        "tag": "Hóa học",
        "q": "Nhà khoa học người Nga có công lớn trong việc xây dựng bảng tuần hoàn các nguyên tố hóa học là:",
        "options": [
          "Dmitri I. Mendeleev.",
          "Ernest Rutherford.",
          "Niels Bohr.",
          "John Dalton."
        ],
        "answer": 0,
        "whyRight": "Mendeleev là nhà hóa học người Nga sáng lập bảng tuần hoàn.",
        "whyWrong": "Rutherford và Bohr nghiên cứu mô hình nguyên tử."
      },
      {
        "tag": "Vật lí",
        "q": "Khi gảy một sợi dây đàn ghi-ta, bộ phận trực tiếp dao động phát ra âm thanh là:",
        "options": [
          "Thùng đàn ghi-ta.",
          "Cần đàn ghi-ta.",
          "Sợi dây đàn ghi-ta.",
          "Không khí xung quanh."
        ],
        "answer": 2,
        "whyRight": "Sợi dây đàn dao động trực tiếp phát ra âm.",
        "whyWrong": "Thùng đàn có tác dụng khuếch đại âm."
      },
      {
        "tag": "Vật lí",
        "q": "Sóng âm truyền nhanh nhất trong môi trường nào sau đây?",
        "options": [
          "Chất rắn.",
          "Chất lỏng.",
          "Chất khí.",
          "Chân không."
        ],
        "answer": 0,
        "whyRight": "Tốc độ truyền âm: Rắn > Lỏng > Khí.",
        "whyWrong": "Chân không không truyền âm."
      },
      {
        "tag": "Vật lí",
        "q": "Đồ thị quãng đường – thời gian của vật chuyển động thẳng với tốc độ không đổi có dạng là:",
        "options": [
          "Đường thẳng song song với trục thời gian.",
          "Đường thẳng nằm nghiêng so với trục thời gian.",
          "Đường cong.",
          "Đường gấp khúc."
        ],
        "answer": 1,
        "whyRight": "Đồ thị s–t của chuyển động thẳng đều là đường thẳng nghiêng.",
        "whyWrong": "Song song trục thời gian là đứng yên."
      },
      {
        "tag": "Vật lí",
        "q": "Một ca nô xuất phát lúc 6 h 00, chạy đều và đến 8 h 00 đi được quãng đường 60 km. Tốc độ của ca nô là:",
        "options": [
          "20 km/h.",
          "30 km/h.",
          "40 km/h.",
          "60 km/h."
        ],
        "answer": 1,
        "whyRight": "t = 8 - 6 = 2 h; s = 60 km → v = 60/2 = 30 km/h.",
        "whyWrong": "Áp dụng công thức v = s/t."
      },
      {
        "tag": "Vật lí",
        "q": "Trên đồ thị s–t của hai xe xuất phát cùng lúc, đường biểu diễn của xe A dốc hơn xe B. Điều này cho thấy:",
        "options": [
          "Xe A chạy chậm hơn xe B.",
          "Xe A chạy nhanh hơn xe B.",
          "Hai xe chạy cùng tốc độ.",
          "Xe A dừng lại nhiều lần hơn xe B."
        ],
        "answer": 1,
        "whyRight": "Độ dốc lớn hơn nghĩa là trong cùng thời gian xe A đi được xa hơn → nhanh hơn.",
        "whyWrong": "Càng dốc thì tốc độ càng lớn."
      },
      {
        "tag": "Vật lí",
        "q": "Biển báo khoảng cách an toàn trên đường ghi '8m' có ý nghĩa là:",
        "options": [
          "Giữ khoảng cách tối đa giữa các xe là 8 m.",
          "Giữ khoảng cách an toàn tối thiểu giữa các xe là 8 m.",
          "Tốc độ tối thiểu là 8 m/s.",
          "Chiều dài tối đa của xe là 8 m."
        ],
        "answer": 1,
        "whyRight": "Biển báo quy định khoảng cách tối thiểu là 8 m.",
        "whyWrong": "Không phải tối đa hay tốc độ."
      },
      {
        "tag": "Vật lí",
        "q": "Camera bắn tốc độ ghi nhận một ô tô đi qua hai vạch mốc cách nhau 10 m trong 0,5 s. Tốc độ của ô tô là:",
        "options": [
          "5 m/s.",
          "10 m/s.",
          "20 m/s.",
          "25 m/s."
        ],
        "answer": 2,
        "whyRight": "v = s / t = 10 / 0,5 = 20 m/s.",
        "whyWrong": "Lấy s chia t, không nhân."
      },
      {
        "tag": "Vật lí",
        "q": "Khi hai ô tô giống hệt nhau chạy trên cùng một đoạn đường nhưng xe 1 chạy nhanh hơn xe 2, thì khi phanh gấp:",
        "options": [
          "Xe 1 có quãng đường phanh ngắn hơn xe 2.",
          "Xe 1 có quãng đường phanh dài hơn xe 2.",
          "Hai xe có quãng đường phanh bằng nhau.",
          "Xe 1 dừng lại ngay lập tức."
        ],
        "answer": 1,
        "whyRight": "Tốc độ càng lớn thì quãng đường phanh càng dài, khó tránh va chạm hơn.",
        "whyWrong": "Xe nhanh không thể dừng ngắn hơn."
      },
      {
        "tag": "Vật lí",
        "q": "Đặc điểm chung của mọi nguồn âm khi đang phát ra âm thanh là:",
        "options": [
          "Đều đứng yên.",
          "Đều bị biến dạng vĩnh viễn.",
          "Đều dao động.",
          "Đều phát sáng."
        ],
        "answer": 2,
        "whyRight": "Mọi nguồn âm đều dao động.",
        "whyWrong": "Đứng yên không phát âm."
      },
      {
        "tag": "Vật lí",
        "q": "Sóng âm truyền đi trong môi trường xung quanh theo hướng nào?",
        "options": [
          "Chỉ theo phương thẳng đứng.",
          "Chỉ theo phương nằm ngang.",
          "Theo mọi phương.",
          "Chỉ truyền thẳng từ trên xuống dưới."
        ],
        "answer": 2,
        "whyRight": "Sóng âm lan truyền theo mọi phương ra môi trường xung quanh.",
        "whyWrong": "Không giới hạn một phương."
      },
      {
        "tag": "Sinh học",
        "q": "Khi trời nóng, cơ thể người toát mồ hôi. Hiện tượng này thể hiện vai trò nào của nước?",
        "options": [
          "Vận chuyển các chất.",
          "Điều hòa thân nhiệt.",
          "Dung môi hòa tan các chất.",
          "Cung cấp năng lượng."
        ],
        "answer": 1,
        "whyRight": "Bay hơi mồ hôi giúp hạ nhiệt cơ thể.",
        "whyWrong": "Nước không cung cấp năng lượng."
      },
      {
        "tag": "Sinh học",
        "q": "Ở thực vật, muối khoáng hấp thụ từ đất được chia thành hai nhóm nào?",
        "options": [
          "Nhóm dễ hấp thụ và nhóm khó hấp thụ.",
          "Nhóm hòa tan và nhóm không hòa tan.",
          "Nhóm nguyên tố đa lượng và nhóm nguyên tố vi lượng.",
          "Nhóm nhiều năng lượng và nhóm ít năng lượng."
        ],
        "answer": 2,
        "whyRight": "Gồm nguyên tố đa lượng (N, P, K...) và vi lượng (Fe, Zn, Cu...).",
        "whyWrong": "Nhớ phân loại sinh học 7."
      },
      {
        "tag": "Sinh học",
        "q": "Ở động vật có mấy nhóm chất dinh dưỡng chính?",
        "options": [
          "4.",
          "3.",
          "2.",
          "1."
        ],
        "answer": 0,
        "whyRight": "Có 4 nhóm chất: Carbohydrate, Lipid, Protein, Vitamin & muối khoáng.",
        "whyWrong": "Đừng quên vitamin và muối khoáng."
      },
      {
        "tag": "Sinh học",
        "q": "Đặc điểm nào của lá cây giúp tăng hiệu quả trao đổi khí?",
        "options": [
          "Lá dày và bề mặt nhỏ.",
          "Lá hình phiến mỏng, diện tích bề mặt lớn.",
          "Lá có lớp sáp cực dày bịt kín mọi khí khổng.",
          "Lá không có gân lá."
        ],
        "answer": 1,
        "whyRight": "Phiến mỏng, diện tích lớn giúp tăng khả năng khuếch tán khí.",
        "whyWrong": "Bịt kín khí khổng sẽ làm cây ngừng trao đổi khí."
      },
      {
        "tag": "Sinh học",
        "q": "Quá trình quang hợp ở cây xanh thải ra môi trường khí nào?",
        "options": [
          "Oxygen.",
          "Carbon dioxide.",
          "Nitrogen.",
          "Hydrogen."
        ],
        "answer": 0,
        "whyRight": "Quang hợp hấp thụ CO₂ và thải ra O₂.",
        "whyWrong": "Hô hấp mới thải ra CO₂."
      },
      {
        "tag": "Sinh học",
        "q": "Động vật hô hấp bằng hệ thống ống khí là:",
        "options": [
          "Chim bồ câu.",
          "Kiến.",
          "Cá chép.",
          "Chó."
        ],
        "answer": 1,
        "whyRight": "Kiến (côn trùng) hô hấp qua hệ thống ống khí.",
        "whyWrong": "Chim/chó dùng phổi, cá dùng mang."
      },
      {
        "tag": "Sinh học",
        "q": "Hai tế bào tạo thành khí khổng ở lá cây có hình dạng gì?",
        "options": [
          "Hình hạt đậu.",
          "Hình yên ngựa.",
          "Hình lõm hai mặt.",
          "Hình thoi."
        ],
        "answer": 0,
        "whyRight": "Tế bào khí khổng có hình hạt đậu.",
        "whyWrong": "Không nhầm với hình đĩa lõm 2 mặt (hồng cầu)."
      },
      {
        "tag": "Sinh học",
        "q": "Khí khổng phân bố nhiều nhất ở bộ phận nào của thực vật?",
        "options": [
          "Rễ cây.",
          "Thân cây.",
          "Lá cây.",
          "Quả chín."
        ],
        "answer": 2,
        "whyRight": "Khí khổng tập trung chủ yếu ở lá cây (nhiều ở mặt dưới).",
        "whyWrong": "Rễ không có khí khổng."
      }
    ],
    "essays": [
      {
        "tag": "Sinh học — Bài 29 (1,0đ)",
        "points": 1.0,
        "q": "Kể tên 4 nhóm chất dinh dưỡng chính cung cấp cho cơ thể động vật và nêu ngắn gọn vai trò của từng nhóm.",
        "concepts": [
          {
            "label": "Carbohydrate: năng lượng chính",
            "points": 0.25,
            "synonyms": [
              "carbohydrate",
              "duong bot",
              "tinh bot",
              "nang luong chinh",
              "cung cap nang luong"
            ]
          },
          {
            "label": "Lipid: dự trữ năng lượng, giữ ấm",
            "points": 0.25,
            "synonyms": [
              "lipid",
              "chat beo",
              "du tru",
              "cach nhiet",
              "giu am"
            ]
          },
          {
            "label": "Protein: cấu tạo, phát triển",
            "points": 0.25,
            "synonyms": [
              "protein",
              "chat dam",
              "xay dung",
              "cau tao te bao",
              "co bap",
              "phat trien"
            ]
          },
          {
            "label": "Vitamin & muối khoáng: điều hòa, bảo vệ",
            "points": 0.25,
            "synonyms": [
              "vitamin",
              "muoi khoang",
              "chat khoang",
              "dieu hoa",
              "bao ve co the",
              "khong sinh nang luong"
            ]
          }
        ],
        "reference": "4 nhóm: Carbohydrate (năng lượng chính), Lipid (dự trữ, giữ ấm), Protein (cấu tạo), Vitamin & muối khoáng (điều hòa, bảo vệ)."
      },
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "Giải thích vì sao khi bị sốt cao hoặc tiêu chảy kéo dài, người bệnh cần được bù nước và chất điện giải kịp thời?",
        "concepts": [
          {
            "label": "Mất nhiều nước và muối khoáng/điện giải",
            "points": 0.35,
            "synonyms": [
              "mat nuoc",
              "muoi khoang",
              "dien giai",
              "mo hoi"
            ]
          },
          {
            "label": "Nước là môi trường trao đổi chất và điều hòa thân nhiệt",
            "points": 0.35,
            "synonyms": [
              "trao doi chat",
              "dieu hoa than nhiet",
              "than nhiet",
              "van chuyen"
            ]
          },
          {
            "label": "Tránh kiệt sức, rối loạn cơ thể",
            "points": 0.3,
            "synonyms": [
              "kiet suc",
              "roi loan",
              "nguy hiem",
              "tinh tao",
              "phuc hoi",
              "oresol"
            ]
          }
        ],
        "reference": "Sốt cao/tiêu chảy làm mất nước và điện giải; bù kịp thời giúp ổn định thân nhiệt, trao đổi chất và tránh kiệt sức."
      },
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "So sánh cơ chế đóng, mở của khí khổng ở lá cây khi tế bào khí khổng no nước và khi thiếu nước.",
        "concepts": [
          {
            "label": "Khi no nước: khí khổng mở",
            "points": 0.5,
            "synonyms": [
              "no nuoc",
              "khong mo",
              "khi khong mo",
              "thanh mong",
              "mo rong"
            ]
          },
          {
            "label": "Khi thiếu nước: khí khổng đóng hạn chế mất nước",
            "points": 0.5,
            "synonyms": [
              "thieu nuoc",
              "xep xuong",
              "khong dong",
              "khi khong dong",
              "han che mat nuoc",
              "dong lai"
            ]
          }
        ],
        "reference": "No nước → khí khổng mở; thiếu nước → khí khổng đóng để hạn chế thoát hơi nước."
      }
    ]
  },
  {
    "id": 16,
    "name": "Đề số 16",
    "mcq": [
      {
        "tag": "Hóa học",
        "q": "Trong nguyên tử, hạt KHÔNG mang điện là:",
        "options": [
          "Electron.",
          "Proton.",
          "Neutron.",
          "Cả proton và neutron."
        ],
        "answer": 2,
        "whyRight": "Neutron không mang điện.",
        "whyWrong": "Proton mang điện (+), electron mang điện (-)."
      },
      {
        "tag": "Hóa học",
        "q": "Khối lượng của các hạt dưới nguyên tử (proton, neutron) được đo bằng đơn vị:",
        "options": [
          "gam.",
          "amu.",
          "mL.",
          "kg."
        ],
        "answer": 1,
        "whyRight": "Đơn vị amu dùng để đo khối lượng nguyên tử và hạt dưới nguyên tử.",
        "whyWrong": "gam và kg quá lớn; mL đo thể tích."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tử X có 11 proton và 12 neutron. Tổng số hạt trong nguyên tử X là:",
        "options": [
          "23.",
          "34.",
          "35.",
          "46."
        ],
        "answer": 1,
        "whyRight": "p = e = 11, n = 12 → tổng số hạt = 11 + 11 + 12 = 34.",
        "whyWrong": "Quên cộng số electron."
      },
      {
        "tag": "Hóa học",
        "q": "Trong hạt nhân nguyên tử nitrogen có 7 proton. Số electron ở các lớp của vỏ nguyên tử nitrogen từ trong ra ngoài lần lượt là:",
        "options": [
          "1, 6.",
          "2, 5.",
          "2, 2, 3.",
          "2, 4, 1."
        ],
        "answer": 1,
        "whyRight": "Lớp 1 tối đa 2 electron, lớp 2 chứa 7 - 2 = 5 electron.",
        "whyWrong": "Phải lấp đầy lớp 1 (2e) trước."
      },
      {
        "tag": "Hóa học",
        "q": "Kí hiệu hóa học của kim loại calcium là:",
        "options": [
          "Ca.",
          "Ba.",
          "Al.",
          "C."
        ],
        "answer": 0,
        "whyRight": "Calcium có kí hiệu Ca.",
        "whyWrong": "Ba là Barium, Al là Aluminium, C là Carbon."
      },
      {
        "tag": "Hóa học",
        "q": "Cách biểu diễn '4H' có nghĩa là:",
        "options": [
          "4 nguyên tố hydrogen.",
          "4 phân tử hydrogen.",
          "4 nguyên tử hydrogen.",
          "4 nguyên tử helium."
        ],
        "answer": 2,
        "whyRight": "Hệ số 4 đứng trước kí hiệu H chỉ 4 nguyên tử hydrogen.",
        "whyWrong": "Helium là He."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tử nhẹ nhất trong tự nhiên là:",
        "options": [
          "Hydrogen.",
          "Oxygen.",
          "Carbon.",
          "Iron."
        ],
        "answer": 0,
        "whyRight": "Hydrogen có khối lượng nguyên tử ≈ 1 amu, nhẹ nhất.",
        "whyWrong": "C=12, O=16, Fe=56."
      },
      {
        "tag": "Hóa học",
        "q": "Nhà khoa học người Nga có công lớn trong việc xây dựng bảng tuần hoàn các nguyên tố hóa học là:",
        "options": [
          "Dmitri I. Mendeleev.",
          "Ernest Rutherford.",
          "Niels Bohr.",
          "John Dalton."
        ],
        "answer": 0,
        "whyRight": "Mendeleev là nhà hóa học người Nga sáng lập bảng tuần hoàn.",
        "whyWrong": "Rutherford và Bohr nghiên cứu mô hình nguyên tử."
      },
      {
        "tag": "Hóa học",
        "q": "Trong bảng tuần hoàn, các nguyên tố hóa học được sắp xếp theo thứ tự tăng dần của:",
        "options": [
          "Khối lượng nguyên tử.",
          "Điện tích hạt nhân (số proton).",
          "Số hạt neutron.",
          "Tỉ khối."
        ],
        "answer": 1,
        "whyRight": "Nguyên tắc hiện đại sắp xếp theo chiều tăng dần điện tích hạt nhân.",
        "whyWrong": "Không phải khối lượng hay số neutron."
      },
      {
        "tag": "Hóa học",
        "q": "Các kim loại kiềm trong nhóm IA đều có số electron lớp ngoài cùng là:",
        "options": [
          "1.",
          "2.",
          "3.",
          "7."
        ],
        "answer": 0,
        "whyRight": "Số thứ tự nhóm A bằng số electron lớp ngoài cùng → 1.",
        "whyWrong": "Nhóm VIIA mới có 7e lớp ngoài."
      },
      {
        "tag": "Vật lí",
        "q": "Đồ thị quãng đường – thời gian của vật chuyển động thẳng với tốc độ không đổi có dạng là:",
        "options": [
          "Đường thẳng song song với trục thời gian.",
          "Đường thẳng nằm nghiêng so với trục thời gian.",
          "Đường cong.",
          "Đường gấp khúc."
        ],
        "answer": 1,
        "whyRight": "Đồ thị s–t của chuyển động thẳng đều là đường thẳng nghiêng.",
        "whyWrong": "Song song trục thời gian là đứng yên."
      },
      {
        "tag": "Vật lí",
        "q": "Một ca nô xuất phát lúc 6 h 00, chạy đều và đến 8 h 00 đi được quãng đường 60 km. Tốc độ của ca nô là:",
        "options": [
          "20 km/h.",
          "30 km/h.",
          "40 km/h.",
          "60 km/h."
        ],
        "answer": 1,
        "whyRight": "t = 8 - 6 = 2 h; s = 60 km → v = 60/2 = 30 km/h.",
        "whyWrong": "Áp dụng công thức v = s/t."
      },
      {
        "tag": "Vật lí",
        "q": "Trên đồ thị s–t của hai xe xuất phát cùng lúc, đường biểu diễn của xe A dốc hơn xe B. Điều này cho thấy:",
        "options": [
          "Xe A chạy chậm hơn xe B.",
          "Xe A chạy nhanh hơn xe B.",
          "Hai xe chạy cùng tốc độ.",
          "Xe A dừng lại nhiều lần hơn xe B."
        ],
        "answer": 1,
        "whyRight": "Độ dốc lớn hơn nghĩa là trong cùng thời gian xe A đi được xa hơn → nhanh hơn.",
        "whyWrong": "Càng dốc thì tốc độ càng lớn."
      },
      {
        "tag": "Vật lí",
        "q": "Biển báo khoảng cách an toàn trên đường ghi '8m' có ý nghĩa là:",
        "options": [
          "Giữ khoảng cách tối đa giữa các xe là 8 m.",
          "Giữ khoảng cách an toàn tối thiểu giữa các xe là 8 m.",
          "Tốc độ tối thiểu là 8 m/s.",
          "Chiều dài tối đa của xe là 8 m."
        ],
        "answer": 1,
        "whyRight": "Biển báo quy định khoảng cách tối thiểu là 8 m.",
        "whyWrong": "Không phải tối đa hay tốc độ."
      },
      {
        "tag": "Vật lí",
        "q": "Camera bắn tốc độ ghi nhận một ô tô đi qua hai vạch mốc cách nhau 10 m trong 0,5 s. Tốc độ của ô tô là:",
        "options": [
          "5 m/s.",
          "10 m/s.",
          "20 m/s.",
          "25 m/s."
        ],
        "answer": 2,
        "whyRight": "v = s / t = 10 / 0,5 = 20 m/s.",
        "whyWrong": "Lấy s chia t, không nhân."
      },
      {
        "tag": "Vật lí",
        "q": "Khi hai ô tô giống hệt nhau chạy trên cùng một đoạn đường nhưng xe 1 chạy nhanh hơn xe 2, thì khi phanh gấp:",
        "options": [
          "Xe 1 có quãng đường phanh ngắn hơn xe 2.",
          "Xe 1 có quãng đường phanh dài hơn xe 2.",
          "Hai xe có quãng đường phanh bằng nhau.",
          "Xe 1 dừng lại ngay lập tức."
        ],
        "answer": 1,
        "whyRight": "Tốc độ càng lớn thì quãng đường phanh càng dài, khó tránh va chạm hơn.",
        "whyWrong": "Xe nhanh không thể dừng ngắn hơn."
      },
      {
        "tag": "Vật lí",
        "q": "Đặc điểm chung của mọi nguồn âm khi đang phát ra âm thanh là:",
        "options": [
          "Đều đứng yên.",
          "Đều bị biến dạng vĩnh viễn.",
          "Đều dao động.",
          "Đều phát sáng."
        ],
        "answer": 2,
        "whyRight": "Mọi nguồn âm đều dao động.",
        "whyWrong": "Đứng yên không phát âm."
      },
      {
        "tag": "Vật lí",
        "q": "Sóng âm truyền đi trong môi trường xung quanh theo hướng nào?",
        "options": [
          "Chỉ theo phương thẳng đứng.",
          "Chỉ theo phương nằm ngang.",
          "Theo mọi phương.",
          "Chỉ truyền thẳng từ trên xuống dưới."
        ],
        "answer": 2,
        "whyRight": "Sóng âm lan truyền theo mọi phương ra môi trường xung quanh.",
        "whyWrong": "Không giới hạn một phương."
      },
      {
        "tag": "Vật lí",
        "q": "Khi một người thổi sáo, âm thanh phát ra chủ yếu là do sự dao động của:",
        "options": [
          "Cột không khí bên trong ống sáo.",
          "Thân sáo bằng trúc.",
          "Lỗ thổi của cây sáo.",
          "Các ngón tay bấm lỗ sáo."
        ],
        "answer": 0,
        "whyRight": "Cột không khí trong ống sáo dao động tạo ra âm thanh.",
        "whyWrong": "Thân sáo không dao động chính."
      },
      {
        "tag": "Vật lí",
        "q": "Hai bạn học sinh chơi 'điện thoại cốc giấy' nối bằng dây chỉ căng. Hiện tượng này chứng minh sóng âm truyền được trong môi trường:",
        "options": [
          "Chân không.",
          "Chất rắn.",
          "Chỉ trong chất khí.",
          "Chỉ trong chất lỏng."
        ],
        "answer": 1,
        "whyRight": "Đáy cốc và sợi dây là chất rắn truyền âm.",
        "whyWrong": "Không phải chân không."
      },
      {
        "tag": "Sinh học",
        "q": "Ở động vật có mấy nhóm chất dinh dưỡng chính?",
        "options": [
          "4.",
          "3.",
          "2.",
          "1."
        ],
        "answer": 0,
        "whyRight": "Có 4 nhóm chất: Carbohydrate, Lipid, Protein, Vitamin & muối khoáng.",
        "whyWrong": "Đừng quên vitamin và muối khoáng."
      },
      {
        "tag": "Sinh học",
        "q": "Đặc điểm nào của lá cây giúp tăng hiệu quả trao đổi khí?",
        "options": [
          "Lá dày và bề mặt nhỏ.",
          "Lá hình phiến mỏng, diện tích bề mặt lớn.",
          "Lá có lớp sáp cực dày bịt kín mọi khí khổng.",
          "Lá không có gân lá."
        ],
        "answer": 1,
        "whyRight": "Phiến mỏng, diện tích lớn giúp tăng khả năng khuếch tán khí.",
        "whyWrong": "Bịt kín khí khổng sẽ làm cây ngừng trao đổi khí."
      },
      {
        "tag": "Sinh học",
        "q": "Quá trình quang hợp ở cây xanh thải ra môi trường khí nào?",
        "options": [
          "Oxygen.",
          "Carbon dioxide.",
          "Nitrogen.",
          "Hydrogen."
        ],
        "answer": 0,
        "whyRight": "Quang hợp hấp thụ CO₂ và thải ra O₂.",
        "whyWrong": "Hô hấp mới thải ra CO₂."
      },
      {
        "tag": "Sinh học",
        "q": "Động vật hô hấp bằng hệ thống ống khí là:",
        "options": [
          "Chim bồ câu.",
          "Kiến.",
          "Cá chép.",
          "Chó."
        ],
        "answer": 1,
        "whyRight": "Kiến (côn trùng) hô hấp qua hệ thống ống khí.",
        "whyWrong": "Chim/chó dùng phổi, cá dùng mang."
      },
      {
        "tag": "Sinh học",
        "q": "Hai tế bào tạo thành khí khổng ở lá cây có hình dạng gì?",
        "options": [
          "Hình hạt đậu.",
          "Hình yên ngựa.",
          "Hình lõm hai mặt.",
          "Hình thoi."
        ],
        "answer": 0,
        "whyRight": "Tế bào khí khổng có hình hạt đậu.",
        "whyWrong": "Không nhầm với hình đĩa lõm 2 mặt (hồng cầu)."
      },
      {
        "tag": "Sinh học",
        "q": "Khí khổng phân bố nhiều nhất ở bộ phận nào của thực vật?",
        "options": [
          "Rễ cây.",
          "Thân cây.",
          "Lá cây.",
          "Quả chín."
        ],
        "answer": 2,
        "whyRight": "Khí khổng tập trung chủ yếu ở lá cây (nhiều ở mặt dưới).",
        "whyWrong": "Rễ không có khí khổng."
      },
      {
        "tag": "Sinh học",
        "q": "Vai trò nào dưới đây KHÔNG phải là vai trò của vitamin?",
        "options": [
          "Là thành phần thiết yếu cấu tạo tế bào.",
          "Tham gia vào quá trình trao đổi chất.",
          "Bảo vệ tế bào và cơ thể.",
          "Cung cấp và dự trữ năng lượng."
        ],
        "answer": 3,
        "whyRight": "Vitamin không cung cấp hay dự trữ năng lượng.",
        "whyWrong": "Carbohydrate, lipid, protein mới cung cấp năng lượng."
      },
      {
        "tag": "Sinh học",
        "q": "Trẻ em bị bệnh còi xương là do cơ thể thiếu vitamin nào?",
        "options": [
          "Vitamin A.",
          "Vitamin C.",
          "Vitamin B.",
          "Vitamin D."
        ],
        "answer": 3,
        "whyRight": "Thiếu vitamin D làm giảm hấp thụ canxi, gây còi xương.",
        "whyWrong": "Thiếu A gây quáng gà, thiếu C gây chảy máu chân răng."
      }
    ],
    "essays": [
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "Giải thích vì sao khi bị sốt cao hoặc tiêu chảy kéo dài, người bệnh cần được bù nước và chất điện giải kịp thời?",
        "concepts": [
          {
            "label": "Mất nhiều nước và muối khoáng/điện giải",
            "points": 0.35,
            "synonyms": [
              "mat nuoc",
              "muoi khoang",
              "dien giai",
              "mo hoi"
            ]
          },
          {
            "label": "Nước là môi trường trao đổi chất và điều hòa thân nhiệt",
            "points": 0.35,
            "synonyms": [
              "trao doi chat",
              "dieu hoa than nhiet",
              "than nhiet",
              "van chuyen"
            ]
          },
          {
            "label": "Tránh kiệt sức, rối loạn cơ thể",
            "points": 0.3,
            "synonyms": [
              "kiet suc",
              "roi loan",
              "nguy hiem",
              "tinh tao",
              "phuc hoi",
              "oresol"
            ]
          }
        ],
        "reference": "Sốt cao/tiêu chảy làm mất nước và điện giải; bù kịp thời giúp ổn định thân nhiệt, trao đổi chất và tránh kiệt sức."
      },
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "So sánh cơ chế đóng, mở của khí khổng ở lá cây khi tế bào khí khổng no nước và khi thiếu nước.",
        "concepts": [
          {
            "label": "Khi no nước: khí khổng mở",
            "points": 0.5,
            "synonyms": [
              "no nuoc",
              "khong mo",
              "khi khong mo",
              "thanh mong",
              "mo rong"
            ]
          },
          {
            "label": "Khi thiếu nước: khí khổng đóng hạn chế mất nước",
            "points": 0.5,
            "synonyms": [
              "thieu nuoc",
              "xep xuong",
              "khong dong",
              "khi khong dong",
              "han che mat nuoc",
              "dong lai"
            ]
          }
        ],
        "reference": "No nước → khí khổng mở; thiếu nước → khí khổng đóng để hạn chế thoát hơi nước."
      },
      {
        "tag": "Sinh học — Bài 29 (1,0đ)",
        "points": 1.0,
        "q": "Tại sao nói 'không có nước sẽ không có sự sống trên Trái Đất'? Nêu ví dụ vai trò nước ở thực vật.",
        "concepts": [
          {
            "label": "Nước là thành phần chính tế bào, dung môi, môi trường sống",
            "points": 0.4,
            "synonyms": [
              "thanh phan chinh",
              "dung moi",
              "moi truong",
              "phan ung",
              "hoa tan",
              "chuyen hoa"
            ]
          },
          {
            "label": "Ví dụ ở thực vật (quang hợp, vận chuyển, thoát hơi nước)",
            "points": 0.6,
            "synonyms": [
              "quang hop",
              "van chuyen",
              "tuoi tot",
              "hoa tan muoi khoang",
              "mach go",
              "thoat hoi nuoc",
              "dieu hoa nhiet"
            ]
          }
        ],
        "reference": "Nước tham gia mọi phản ứng sống; ở thực vật: quang hợp, vận chuyển muối khoáng, điều hòa nhiệt độ."
      }
    ]
  },
  {
    "id": 17,
    "name": "Đề số 17",
    "mcq": [
      {
        "tag": "Hóa học",
        "q": "Nguyên tử X có 11 proton và 12 neutron. Tổng số hạt trong nguyên tử X là:",
        "options": [
          "23.",
          "34.",
          "35.",
          "46."
        ],
        "answer": 1,
        "whyRight": "p = e = 11, n = 12 → tổng số hạt = 11 + 11 + 12 = 34.",
        "whyWrong": "Quên cộng số electron."
      },
      {
        "tag": "Hóa học",
        "q": "Trong hạt nhân nguyên tử nitrogen có 7 proton. Số electron ở các lớp của vỏ nguyên tử nitrogen từ trong ra ngoài lần lượt là:",
        "options": [
          "1, 6.",
          "2, 5.",
          "2, 2, 3.",
          "2, 4, 1."
        ],
        "answer": 1,
        "whyRight": "Lớp 1 tối đa 2 electron, lớp 2 chứa 7 - 2 = 5 electron.",
        "whyWrong": "Phải lấp đầy lớp 1 (2e) trước."
      },
      {
        "tag": "Hóa học",
        "q": "Kí hiệu hóa học của kim loại calcium là:",
        "options": [
          "Ca.",
          "Ba.",
          "Al.",
          "C."
        ],
        "answer": 0,
        "whyRight": "Calcium có kí hiệu Ca.",
        "whyWrong": "Ba là Barium, Al là Aluminium, C là Carbon."
      },
      {
        "tag": "Hóa học",
        "q": "Cách biểu diễn '4H' có nghĩa là:",
        "options": [
          "4 nguyên tố hydrogen.",
          "4 phân tử hydrogen.",
          "4 nguyên tử hydrogen.",
          "4 nguyên tử helium."
        ],
        "answer": 2,
        "whyRight": "Hệ số 4 đứng trước kí hiệu H chỉ 4 nguyên tử hydrogen.",
        "whyWrong": "Helium là He."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tử nhẹ nhất trong tự nhiên là:",
        "options": [
          "Hydrogen.",
          "Oxygen.",
          "Carbon.",
          "Iron."
        ],
        "answer": 0,
        "whyRight": "Hydrogen có khối lượng nguyên tử ≈ 1 amu, nhẹ nhất.",
        "whyWrong": "C=12, O=16, Fe=56."
      },
      {
        "tag": "Hóa học",
        "q": "Nhà khoa học người Nga có công lớn trong việc xây dựng bảng tuần hoàn các nguyên tố hóa học là:",
        "options": [
          "Dmitri I. Mendeleev.",
          "Ernest Rutherford.",
          "Niels Bohr.",
          "John Dalton."
        ],
        "answer": 0,
        "whyRight": "Mendeleev là nhà hóa học người Nga sáng lập bảng tuần hoàn.",
        "whyWrong": "Rutherford và Bohr nghiên cứu mô hình nguyên tử."
      },
      {
        "tag": "Hóa học",
        "q": "Trong bảng tuần hoàn, các nguyên tố hóa học được sắp xếp theo thứ tự tăng dần của:",
        "options": [
          "Khối lượng nguyên tử.",
          "Điện tích hạt nhân (số proton).",
          "Số hạt neutron.",
          "Tỉ khối."
        ],
        "answer": 1,
        "whyRight": "Nguyên tắc hiện đại sắp xếp theo chiều tăng dần điện tích hạt nhân.",
        "whyWrong": "Không phải khối lượng hay số neutron."
      },
      {
        "tag": "Hóa học",
        "q": "Các kim loại kiềm trong nhóm IA đều có số electron lớp ngoài cùng là:",
        "options": [
          "1.",
          "2.",
          "3.",
          "7."
        ],
        "answer": 0,
        "whyRight": "Số thứ tự nhóm A bằng số electron lớp ngoài cùng → 1.",
        "whyWrong": "Nhóm VIIA mới có 7e lớp ngoài."
      },
      {
        "tag": "Hóa học",
        "q": "Hạt mang điện tích dương trong nguyên tử là:",
        "options": [
          "Electron.",
          "Neutron.",
          "Proton.",
          "Hạt nhân và vỏ nguyên tử."
        ],
        "answer": 2,
        "whyRight": "Proton mang điện tích dương (+).",
        "whyWrong": "Electron mang điện âm (-), neutron không mang điện."
      },
      {
        "tag": "Hóa học",
        "q": "Một đơn vị khối lượng nguyên tử (1 amu) có giá trị bằng:",
        "options": [
          "1/12 khối lượng của một nguyên tử carbon.",
          "1/16 khối lượng của một nguyên tử oxygen.",
          "1/32 khối lượng của một nguyên tử sulfur.",
          "1/10 khối lượng của một nguyên tử boron."
        ],
        "answer": 0,
        "whyRight": "Theo quy ước quốc tế, 1 amu = 1/12 khối lượng nguyên tử carbon-12.",
        "whyWrong": "Không dùng oxygen, sulfur hay boron làm chuẩn."
      },
      {
        "tag": "Vật lí",
        "q": "Trên đồ thị s–t của hai xe xuất phát cùng lúc, đường biểu diễn của xe A dốc hơn xe B. Điều này cho thấy:",
        "options": [
          "Xe A chạy chậm hơn xe B.",
          "Xe A chạy nhanh hơn xe B.",
          "Hai xe chạy cùng tốc độ.",
          "Xe A dừng lại nhiều lần hơn xe B."
        ],
        "answer": 1,
        "whyRight": "Độ dốc lớn hơn nghĩa là trong cùng thời gian xe A đi được xa hơn → nhanh hơn.",
        "whyWrong": "Càng dốc thì tốc độ càng lớn."
      },
      {
        "tag": "Vật lí",
        "q": "Biển báo khoảng cách an toàn trên đường ghi '8m' có ý nghĩa là:",
        "options": [
          "Giữ khoảng cách tối đa giữa các xe là 8 m.",
          "Giữ khoảng cách an toàn tối thiểu giữa các xe là 8 m.",
          "Tốc độ tối thiểu là 8 m/s.",
          "Chiều dài tối đa của xe là 8 m."
        ],
        "answer": 1,
        "whyRight": "Biển báo quy định khoảng cách tối thiểu là 8 m.",
        "whyWrong": "Không phải tối đa hay tốc độ."
      },
      {
        "tag": "Vật lí",
        "q": "Camera bắn tốc độ ghi nhận một ô tô đi qua hai vạch mốc cách nhau 10 m trong 0,5 s. Tốc độ của ô tô là:",
        "options": [
          "5 m/s.",
          "10 m/s.",
          "20 m/s.",
          "25 m/s."
        ],
        "answer": 2,
        "whyRight": "v = s / t = 10 / 0,5 = 20 m/s.",
        "whyWrong": "Lấy s chia t, không nhân."
      },
      {
        "tag": "Vật lí",
        "q": "Khi hai ô tô giống hệt nhau chạy trên cùng một đoạn đường nhưng xe 1 chạy nhanh hơn xe 2, thì khi phanh gấp:",
        "options": [
          "Xe 1 có quãng đường phanh ngắn hơn xe 2.",
          "Xe 1 có quãng đường phanh dài hơn xe 2.",
          "Hai xe có quãng đường phanh bằng nhau.",
          "Xe 1 dừng lại ngay lập tức."
        ],
        "answer": 1,
        "whyRight": "Tốc độ càng lớn thì quãng đường phanh càng dài, khó tránh va chạm hơn.",
        "whyWrong": "Xe nhanh không thể dừng ngắn hơn."
      },
      {
        "tag": "Vật lí",
        "q": "Đặc điểm chung của mọi nguồn âm khi đang phát ra âm thanh là:",
        "options": [
          "Đều đứng yên.",
          "Đều bị biến dạng vĩnh viễn.",
          "Đều dao động.",
          "Đều phát sáng."
        ],
        "answer": 2,
        "whyRight": "Mọi nguồn âm đều dao động.",
        "whyWrong": "Đứng yên không phát âm."
      },
      {
        "tag": "Vật lí",
        "q": "Sóng âm truyền đi trong môi trường xung quanh theo hướng nào?",
        "options": [
          "Chỉ theo phương thẳng đứng.",
          "Chỉ theo phương nằm ngang.",
          "Theo mọi phương.",
          "Chỉ truyền thẳng từ trên xuống dưới."
        ],
        "answer": 2,
        "whyRight": "Sóng âm lan truyền theo mọi phương ra môi trường xung quanh.",
        "whyWrong": "Không giới hạn một phương."
      },
      {
        "tag": "Vật lí",
        "q": "Khi một người thổi sáo, âm thanh phát ra chủ yếu là do sự dao động của:",
        "options": [
          "Cột không khí bên trong ống sáo.",
          "Thân sáo bằng trúc.",
          "Lỗ thổi của cây sáo.",
          "Các ngón tay bấm lỗ sáo."
        ],
        "answer": 0,
        "whyRight": "Cột không khí trong ống sáo dao động tạo ra âm thanh.",
        "whyWrong": "Thân sáo không dao động chính."
      },
      {
        "tag": "Vật lí",
        "q": "Hai bạn học sinh chơi 'điện thoại cốc giấy' nối bằng dây chỉ căng. Hiện tượng này chứng minh sóng âm truyền được trong môi trường:",
        "options": [
          "Chân không.",
          "Chất rắn.",
          "Chỉ trong chất khí.",
          "Chỉ trong chất lỏng."
        ],
        "answer": 1,
        "whyRight": "Đáy cốc và sợi dây là chất rắn truyền âm.",
        "whyWrong": "Không phải chân không."
      },
      {
        "tag": "Vật lí",
        "q": "Đồ thị quãng đường – thời gian mô tả:",
        "options": [
          "Liên hệ giữa quãng đường đi được của vật và thời gian.",
          "Liên hệ giữa vận tốc của vật và thời gian.",
          "Liên hệ giữa hướng chuyển động và thời gian.",
          "Liên hệ giữa vận tốc và hướng chuyển động."
        ],
        "answer": 0,
        "whyRight": "Đồ thị s–t mô tả quãng đường đi được theo thời gian.",
        "whyWrong": "Không trực tiếp biểu diễn vận tốc hay hướng đi."
      },
      {
        "tag": "Vật lí",
        "q": "Đồ thị quãng đường – thời gian của một vật đứng yên có dạng là:",
        "options": [
          "Đường thẳng song song với trục thời gian.",
          "Đường thẳng nằm nghiêng so với trục thời gian.",
          "Đường cong đi lên.",
          "Đường gấp khúc."
        ],
        "answer": 0,
        "whyRight": "Khi vật đứng yên, quãng đường không đổi theo thời gian nên đường đồ thị nằm ngang.",
        "whyWrong": "Đường nằm nghiêng là chuyển động đều."
      },
      {
        "tag": "Sinh học",
        "q": "Quá trình quang hợp ở cây xanh thải ra môi trường khí nào?",
        "options": [
          "Oxygen.",
          "Carbon dioxide.",
          "Nitrogen.",
          "Hydrogen."
        ],
        "answer": 0,
        "whyRight": "Quang hợp hấp thụ CO₂ và thải ra O₂.",
        "whyWrong": "Hô hấp mới thải ra CO₂."
      },
      {
        "tag": "Sinh học",
        "q": "Động vật hô hấp bằng hệ thống ống khí là:",
        "options": [
          "Chim bồ câu.",
          "Kiến.",
          "Cá chép.",
          "Chó."
        ],
        "answer": 1,
        "whyRight": "Kiến (côn trùng) hô hấp qua hệ thống ống khí.",
        "whyWrong": "Chim/chó dùng phổi, cá dùng mang."
      },
      {
        "tag": "Sinh học",
        "q": "Hai tế bào tạo thành khí khổng ở lá cây có hình dạng gì?",
        "options": [
          "Hình hạt đậu.",
          "Hình yên ngựa.",
          "Hình lõm hai mặt.",
          "Hình thoi."
        ],
        "answer": 0,
        "whyRight": "Tế bào khí khổng có hình hạt đậu.",
        "whyWrong": "Không nhầm với hình đĩa lõm 2 mặt (hồng cầu)."
      },
      {
        "tag": "Sinh học",
        "q": "Khí khổng phân bố nhiều nhất ở bộ phận nào của thực vật?",
        "options": [
          "Rễ cây.",
          "Thân cây.",
          "Lá cây.",
          "Quả chín."
        ],
        "answer": 2,
        "whyRight": "Khí khổng tập trung chủ yếu ở lá cây (nhiều ở mặt dưới).",
        "whyWrong": "Rễ không có khí khổng."
      },
      {
        "tag": "Sinh học",
        "q": "Vai trò nào dưới đây KHÔNG phải là vai trò của vitamin?",
        "options": [
          "Là thành phần thiết yếu cấu tạo tế bào.",
          "Tham gia vào quá trình trao đổi chất.",
          "Bảo vệ tế bào và cơ thể.",
          "Cung cấp và dự trữ năng lượng."
        ],
        "answer": 3,
        "whyRight": "Vitamin không cung cấp hay dự trữ năng lượng.",
        "whyWrong": "Carbohydrate, lipid, protein mới cung cấp năng lượng."
      },
      {
        "tag": "Sinh học",
        "q": "Trẻ em bị bệnh còi xương là do cơ thể thiếu vitamin nào?",
        "options": [
          "Vitamin A.",
          "Vitamin C.",
          "Vitamin B.",
          "Vitamin D."
        ],
        "answer": 3,
        "whyRight": "Thiếu vitamin D làm giảm hấp thụ canxi, gây còi xương.",
        "whyWrong": "Thiếu A gây quáng gà, thiếu C gây chảy máu chân răng."
      },
      {
        "tag": "Sinh học",
        "q": "Loại liên kết giữa nguyên tử oxygen và nguyên tử hydrogen trong phân tử nước là:",
        "options": [
          "Liên kết cộng hóa trị.",
          "Liên kết tĩnh điện.",
          "Liên kết trái dấu.",
          "Liên kết kim loại."
        ],
        "answer": 0,
        "whyRight": "Trong phân tử H₂O, H và O liên kết cộng hóa trị phân cực.",
        "whyWrong": "Không phải liên kết ion/tĩnh điện hay kim loại."
      },
      {
        "tag": "Sinh học",
        "q": "Ở người, trình tự đường đi của không khí từ môi trường ngoài vào phổi là:",
        "options": [
          "Khoang mũi → phế quản → khí quản → phế nang.",
          "Khoang mũi → khí quản → phế nang → phế quản.",
          "Khoang mũi → khí quản → phế quản → phế nang.",
          "Khoang mũi → phế quản → phế nang → khí quản."
        ],
        "answer": 2,
        "whyRight": "Đường đi chuẩn: Khoang mũi → khí quản → phế quản → phế nang.",
        "whyWrong": "Khí quản luôn đứng trước phế quản."
      }
    ],
    "essays": [
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "So sánh cơ chế đóng, mở của khí khổng ở lá cây khi tế bào khí khổng no nước và khi thiếu nước.",
        "concepts": [
          {
            "label": "Khi no nước: khí khổng mở",
            "points": 0.5,
            "synonyms": [
              "no nuoc",
              "khong mo",
              "khi khong mo",
              "thanh mong",
              "mo rong"
            ]
          },
          {
            "label": "Khi thiếu nước: khí khổng đóng hạn chế mất nước",
            "points": 0.5,
            "synonyms": [
              "thieu nuoc",
              "xep xuong",
              "khong dong",
              "khi khong dong",
              "han che mat nuoc",
              "dong lai"
            ]
          }
        ],
        "reference": "No nước → khí khổng mở; thiếu nước → khí khổng đóng để hạn chế thoát hơi nước."
      },
      {
        "tag": "Sinh học — Bài 29 (1,0đ)",
        "points": 1.0,
        "q": "Tại sao nói 'không có nước sẽ không có sự sống trên Trái Đất'? Nêu ví dụ vai trò nước ở thực vật.",
        "concepts": [
          {
            "label": "Nước là thành phần chính tế bào, dung môi, môi trường sống",
            "points": 0.4,
            "synonyms": [
              "thanh phan chinh",
              "dung moi",
              "moi truong",
              "phan ung",
              "hoa tan",
              "chuyen hoa"
            ]
          },
          {
            "label": "Ví dụ ở thực vật (quang hợp, vận chuyển, thoát hơi nước)",
            "points": 0.6,
            "synonyms": [
              "quang hop",
              "van chuyen",
              "tuoi tot",
              "hoa tan muoi khoang",
              "mach go",
              "thoat hoi nuoc",
              "dieu hoa nhiet"
            ]
          }
        ],
        "reference": "Nước tham gia mọi phản ứng sống; ở thực vật: quang hợp, vận chuyển muối khoáng, điều hòa nhiệt độ."
      },
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "Vì sao vào ban đêm, chúng ta không nên để quá nhiều hoa hoặc cây xanh trong phòng ngủ đóng kín cửa?",
        "concepts": [
          {
            "label": "Ban đêm cây ngừng quang hợp",
            "points": 0.3,
            "synonyms": [
              "ngung quang hop",
              "khong quang hop",
              "khong co anh sang",
              "ban dem"
            ]
          },
          {
            "label": "Cây chỉ hô hấp: hấp thụ oxygen (O2)",
            "points": 0.35,
            "synonyms": [
              "ho hap",
              "hut oxygen",
              "lay oxi",
              "lay oxygen",
              "hut o2",
              "tieu thu o2",
              "tieu thu oxi"
            ]
          },
          {
            "label": "Thải khí carbon dioxide (CO2) làm thiếu khí thở/ngạt thở",
            "points": 0.35,
            "synonyms": [
              "thai co2",
              "carbon dioxide",
              "cacbonic",
              "thieu oxi",
              "ngat tho",
              "kho tho",
              "met moi"
            ]
          }
        ],
        "reference": "Ban đêm cây ngừng quang hợp, chỉ hô hấp hấp thụ O2 và thải CO2 gây thiếu khí thở trong phòng kín."
      }
    ]
  },
  {
    "id": 18,
    "name": "Đề số 18",
    "mcq": [
      {
        "tag": "Hóa học",
        "q": "Kí hiệu hóa học của kim loại calcium là:",
        "options": [
          "Ca.",
          "Ba.",
          "Al.",
          "C."
        ],
        "answer": 0,
        "whyRight": "Calcium có kí hiệu Ca.",
        "whyWrong": "Ba là Barium, Al là Aluminium, C là Carbon."
      },
      {
        "tag": "Hóa học",
        "q": "Cách biểu diễn '4H' có nghĩa là:",
        "options": [
          "4 nguyên tố hydrogen.",
          "4 phân tử hydrogen.",
          "4 nguyên tử hydrogen.",
          "4 nguyên tử helium."
        ],
        "answer": 2,
        "whyRight": "Hệ số 4 đứng trước kí hiệu H chỉ 4 nguyên tử hydrogen.",
        "whyWrong": "Helium là He."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tử nhẹ nhất trong tự nhiên là:",
        "options": [
          "Hydrogen.",
          "Oxygen.",
          "Carbon.",
          "Iron."
        ],
        "answer": 0,
        "whyRight": "Hydrogen có khối lượng nguyên tử ≈ 1 amu, nhẹ nhất.",
        "whyWrong": "C=12, O=16, Fe=56."
      },
      {
        "tag": "Hóa học",
        "q": "Nhà khoa học người Nga có công lớn trong việc xây dựng bảng tuần hoàn các nguyên tố hóa học là:",
        "options": [
          "Dmitri I. Mendeleev.",
          "Ernest Rutherford.",
          "Niels Bohr.",
          "John Dalton."
        ],
        "answer": 0,
        "whyRight": "Mendeleev là nhà hóa học người Nga sáng lập bảng tuần hoàn.",
        "whyWrong": "Rutherford và Bohr nghiên cứu mô hình nguyên tử."
      },
      {
        "tag": "Hóa học",
        "q": "Trong bảng tuần hoàn, các nguyên tố hóa học được sắp xếp theo thứ tự tăng dần của:",
        "options": [
          "Khối lượng nguyên tử.",
          "Điện tích hạt nhân (số proton).",
          "Số hạt neutron.",
          "Tỉ khối."
        ],
        "answer": 1,
        "whyRight": "Nguyên tắc hiện đại sắp xếp theo chiều tăng dần điện tích hạt nhân.",
        "whyWrong": "Không phải khối lượng hay số neutron."
      },
      {
        "tag": "Hóa học",
        "q": "Các kim loại kiềm trong nhóm IA đều có số electron lớp ngoài cùng là:",
        "options": [
          "1.",
          "2.",
          "3.",
          "7."
        ],
        "answer": 0,
        "whyRight": "Số thứ tự nhóm A bằng số electron lớp ngoài cùng → 1.",
        "whyWrong": "Nhóm VIIA mới có 7e lớp ngoài."
      },
      {
        "tag": "Hóa học",
        "q": "Hạt mang điện tích dương trong nguyên tử là:",
        "options": [
          "Electron.",
          "Neutron.",
          "Proton.",
          "Hạt nhân và vỏ nguyên tử."
        ],
        "answer": 2,
        "whyRight": "Proton mang điện tích dương (+).",
        "whyWrong": "Electron mang điện âm (-), neutron không mang điện."
      },
      {
        "tag": "Hóa học",
        "q": "Một đơn vị khối lượng nguyên tử (1 amu) có giá trị bằng:",
        "options": [
          "1/12 khối lượng của một nguyên tử carbon.",
          "1/16 khối lượng của một nguyên tử oxygen.",
          "1/32 khối lượng của một nguyên tử sulfur.",
          "1/10 khối lượng của một nguyên tử boron."
        ],
        "answer": 0,
        "whyRight": "Theo quy ước quốc tế, 1 amu = 1/12 khối lượng nguyên tử carbon-12.",
        "whyWrong": "Không dùng oxygen, sulfur hay boron làm chuẩn."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tử X có 19 proton. Số hạt electron trong nguyên tử X là:",
        "options": [
          "17.",
          "18.",
          "19.",
          "20."
        ],
        "answer": 2,
        "whyRight": "Nguyên tử trung hòa về điện nên số electron = số proton = 19.",
        "whyWrong": "Số e luôn bằng số p trong nguyên tử."
      },
      {
        "tag": "Hóa học",
        "q": "Trong hạt nhân nguyên tử fluorine có 9 proton. Số electron ở lớp ngoài cùng của vỏ nguyên tử fluorine là:",
        "options": [
          "2.",
          "5.",
          "7.",
          "8."
        ],
        "answer": 2,
        "whyRight": "Cấu hình electron theo lớp của F (Z=9) là 2, 7 → lớp ngoài cùng có 7 electron.",
        "whyWrong": "Lớp 1 có 2 electron, lớp 2 còn lại 9 - 2 = 7."
      },
      {
        "tag": "Vật lí",
        "q": "Camera bắn tốc độ ghi nhận một ô tô đi qua hai vạch mốc cách nhau 10 m trong 0,5 s. Tốc độ của ô tô là:",
        "options": [
          "5 m/s.",
          "10 m/s.",
          "20 m/s.",
          "25 m/s."
        ],
        "answer": 2,
        "whyRight": "v = s / t = 10 / 0,5 = 20 m/s.",
        "whyWrong": "Lấy s chia t, không nhân."
      },
      {
        "tag": "Vật lí",
        "q": "Khi hai ô tô giống hệt nhau chạy trên cùng một đoạn đường nhưng xe 1 chạy nhanh hơn xe 2, thì khi phanh gấp:",
        "options": [
          "Xe 1 có quãng đường phanh ngắn hơn xe 2.",
          "Xe 1 có quãng đường phanh dài hơn xe 2.",
          "Hai xe có quãng đường phanh bằng nhau.",
          "Xe 1 dừng lại ngay lập tức."
        ],
        "answer": 1,
        "whyRight": "Tốc độ càng lớn thì quãng đường phanh càng dài, khó tránh va chạm hơn.",
        "whyWrong": "Xe nhanh không thể dừng ngắn hơn."
      },
      {
        "tag": "Vật lí",
        "q": "Đặc điểm chung của mọi nguồn âm khi đang phát ra âm thanh là:",
        "options": [
          "Đều đứng yên.",
          "Đều bị biến dạng vĩnh viễn.",
          "Đều dao động.",
          "Đều phát sáng."
        ],
        "answer": 2,
        "whyRight": "Mọi nguồn âm đều dao động.",
        "whyWrong": "Đứng yên không phát âm."
      },
      {
        "tag": "Vật lí",
        "q": "Sóng âm truyền đi trong môi trường xung quanh theo hướng nào?",
        "options": [
          "Chỉ theo phương thẳng đứng.",
          "Chỉ theo phương nằm ngang.",
          "Theo mọi phương.",
          "Chỉ truyền thẳng từ trên xuống dưới."
        ],
        "answer": 2,
        "whyRight": "Sóng âm lan truyền theo mọi phương ra môi trường xung quanh.",
        "whyWrong": "Không giới hạn một phương."
      },
      {
        "tag": "Vật lí",
        "q": "Khi một người thổi sáo, âm thanh phát ra chủ yếu là do sự dao động của:",
        "options": [
          "Cột không khí bên trong ống sáo.",
          "Thân sáo bằng trúc.",
          "Lỗ thổi của cây sáo.",
          "Các ngón tay bấm lỗ sáo."
        ],
        "answer": 0,
        "whyRight": "Cột không khí trong ống sáo dao động tạo ra âm thanh.",
        "whyWrong": "Thân sáo không dao động chính."
      },
      {
        "tag": "Vật lí",
        "q": "Hai bạn học sinh chơi 'điện thoại cốc giấy' nối bằng dây chỉ căng. Hiện tượng này chứng minh sóng âm truyền được trong môi trường:",
        "options": [
          "Chân không.",
          "Chất rắn.",
          "Chỉ trong chất khí.",
          "Chỉ trong chất lỏng."
        ],
        "answer": 1,
        "whyRight": "Đáy cốc và sợi dây là chất rắn truyền âm.",
        "whyWrong": "Không phải chân không."
      },
      {
        "tag": "Vật lí",
        "q": "Đồ thị quãng đường – thời gian mô tả:",
        "options": [
          "Liên hệ giữa quãng đường đi được của vật và thời gian.",
          "Liên hệ giữa vận tốc của vật và thời gian.",
          "Liên hệ giữa hướng chuyển động và thời gian.",
          "Liên hệ giữa vận tốc và hướng chuyển động."
        ],
        "answer": 0,
        "whyRight": "Đồ thị s–t mô tả quãng đường đi được theo thời gian.",
        "whyWrong": "Không trực tiếp biểu diễn vận tốc hay hướng đi."
      },
      {
        "tag": "Vật lí",
        "q": "Đồ thị quãng đường – thời gian của một vật đứng yên có dạng là:",
        "options": [
          "Đường thẳng song song với trục thời gian.",
          "Đường thẳng nằm nghiêng so với trục thời gian.",
          "Đường cong đi lên.",
          "Đường gấp khúc."
        ],
        "answer": 0,
        "whyRight": "Khi vật đứng yên, quãng đường không đổi theo thời gian nên đường đồ thị nằm ngang.",
        "whyWrong": "Đường nằm nghiêng là chuyển động đều."
      },
      {
        "tag": "Vật lí",
        "q": "Từ đồ thị quãng đường – thời gian, ta KHÔNG thể xác định được thông tin nào?",
        "options": [
          "Thời gian chuyển động.",
          "Quãng đường đi được.",
          "Tốc độ chuyển động.",
          "Hướng chuyển động."
        ],
        "answer": 3,
        "whyRight": "Đồ thị s–t không biểu diễn hướng chuyển động (Đông, Tây, Nam, Bắc).",
        "whyWrong": "Có thể đọc s, t và tính v = s/t."
      },
      {
        "tag": "Vật lí",
        "q": "Thiết bị cảnh sát giao thông dùng để đo tốc độ của xe ô tô là:",
        "options": [
          "Đồng hồ bấm giây.",
          "Thước dây.",
          "Súng bắn tốc độ.",
          "Đồng hồ đo quãng đường."
        ],
        "answer": 2,
        "whyRight": "Súng bắn tốc độ đo tốc độ phương tiện nhanh và chính xác.",
        "whyWrong": "Thước dây và đồng hồ bấm giây không dùng trên đường cao tốc."
      },
      {
        "tag": "Sinh học",
        "q": "Hai tế bào tạo thành khí khổng ở lá cây có hình dạng gì?",
        "options": [
          "Hình hạt đậu.",
          "Hình yên ngựa.",
          "Hình lõm hai mặt.",
          "Hình thoi."
        ],
        "answer": 0,
        "whyRight": "Tế bào khí khổng có hình hạt đậu.",
        "whyWrong": "Không nhầm với hình đĩa lõm 2 mặt (hồng cầu)."
      },
      {
        "tag": "Sinh học",
        "q": "Khí khổng phân bố nhiều nhất ở bộ phận nào của thực vật?",
        "options": [
          "Rễ cây.",
          "Thân cây.",
          "Lá cây.",
          "Quả chín."
        ],
        "answer": 2,
        "whyRight": "Khí khổng tập trung chủ yếu ở lá cây (nhiều ở mặt dưới).",
        "whyWrong": "Rễ không có khí khổng."
      },
      {
        "tag": "Sinh học",
        "q": "Vai trò nào dưới đây KHÔNG phải là vai trò của vitamin?",
        "options": [
          "Là thành phần thiết yếu cấu tạo tế bào.",
          "Tham gia vào quá trình trao đổi chất.",
          "Bảo vệ tế bào và cơ thể.",
          "Cung cấp và dự trữ năng lượng."
        ],
        "answer": 3,
        "whyRight": "Vitamin không cung cấp hay dự trữ năng lượng.",
        "whyWrong": "Carbohydrate, lipid, protein mới cung cấp năng lượng."
      },
      {
        "tag": "Sinh học",
        "q": "Trẻ em bị bệnh còi xương là do cơ thể thiếu vitamin nào?",
        "options": [
          "Vitamin A.",
          "Vitamin C.",
          "Vitamin B.",
          "Vitamin D."
        ],
        "answer": 3,
        "whyRight": "Thiếu vitamin D làm giảm hấp thụ canxi, gây còi xương.",
        "whyWrong": "Thiếu A gây quáng gà, thiếu C gây chảy máu chân răng."
      },
      {
        "tag": "Sinh học",
        "q": "Loại liên kết giữa nguyên tử oxygen và nguyên tử hydrogen trong phân tử nước là:",
        "options": [
          "Liên kết cộng hóa trị.",
          "Liên kết tĩnh điện.",
          "Liên kết trái dấu.",
          "Liên kết kim loại."
        ],
        "answer": 0,
        "whyRight": "Trong phân tử H₂O, H và O liên kết cộng hóa trị phân cực.",
        "whyWrong": "Không phải liên kết ion/tĩnh điện hay kim loại."
      },
      {
        "tag": "Sinh học",
        "q": "Ở người, trình tự đường đi của không khí từ môi trường ngoài vào phổi là:",
        "options": [
          "Khoang mũi → phế quản → khí quản → phế nang.",
          "Khoang mũi → khí quản → phế nang → phế quản.",
          "Khoang mũi → khí quản → phế quản → phế nang.",
          "Khoang mũi → phế quản → phế nang → khí quản."
        ],
        "answer": 2,
        "whyRight": "Đường đi chuẩn: Khoang mũi → khí quản → phế quản → phế nang.",
        "whyWrong": "Khí quản luôn đứng trước phế quản."
      },
      {
        "tag": "Sinh học",
        "q": "Quá trình hô hấp ở cây xanh lấy từ môi trường khí nào?",
        "options": [
          "Oxygen.",
          "Carbon dioxide.",
          "Nitrogen.",
          "Hơi nước."
        ],
        "answer": 0,
        "whyRight": "Hô hấp lấy vào khí oxygen (O₂).",
        "whyWrong": "Quang hợp mới lấy CO₂."
      },
      {
        "tag": "Sinh học",
        "q": "Khí khổng có vai trò chính gì đối với lá cây?",
        "options": [
          "Giúp cây quang hợp tạo tinh bột.",
          "Giúp trao đổi các loại khí và thoát hơi nước.",
          "Giúp lá có màu xanh.",
          "Giúp lá hấp thụ ánh sáng mặt trời."
        ],
        "answer": 1,
        "whyRight": "Khí khổng mở đóng giúp trao đổi khí và thoát hơi nước.",
        "whyWrong": "Lục lạp giúp quang hợp tạo màu xanh."
      }
    ],
    "essays": [
      {
        "tag": "Sinh học — Bài 29 (1,0đ)",
        "points": 1.0,
        "q": "Tại sao nói 'không có nước sẽ không có sự sống trên Trái Đất'? Nêu ví dụ vai trò nước ở thực vật.",
        "concepts": [
          {
            "label": "Nước là thành phần chính tế bào, dung môi, môi trường sống",
            "points": 0.4,
            "synonyms": [
              "thanh phan chinh",
              "dung moi",
              "moi truong",
              "phan ung",
              "hoa tan",
              "chuyen hoa"
            ]
          },
          {
            "label": "Ví dụ ở thực vật (quang hợp, vận chuyển, thoát hơi nước)",
            "points": 0.6,
            "synonyms": [
              "quang hop",
              "van chuyen",
              "tuoi tot",
              "hoa tan muoi khoang",
              "mach go",
              "thoat hoi nuoc",
              "dieu hoa nhiet"
            ]
          }
        ],
        "reference": "Nước tham gia mọi phản ứng sống; ở thực vật: quang hợp, vận chuyển muối khoáng, điều hòa nhiệt độ."
      },
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "Vì sao vào ban đêm, chúng ta không nên để quá nhiều hoa hoặc cây xanh trong phòng ngủ đóng kín cửa?",
        "concepts": [
          {
            "label": "Ban đêm cây ngừng quang hợp",
            "points": 0.3,
            "synonyms": [
              "ngung quang hop",
              "khong quang hop",
              "khong co anh sang",
              "ban dem"
            ]
          },
          {
            "label": "Cây chỉ hô hấp: hấp thụ oxygen (O2)",
            "points": 0.35,
            "synonyms": [
              "ho hap",
              "hut oxygen",
              "lay oxi",
              "lay oxygen",
              "hut o2",
              "tieu thu o2",
              "tieu thu oxi"
            ]
          },
          {
            "label": "Thải khí carbon dioxide (CO2) làm thiếu khí thở/ngạt thở",
            "points": 0.35,
            "synonyms": [
              "thai co2",
              "carbon dioxide",
              "cacbonic",
              "thieu oxi",
              "ngat tho",
              "kho tho",
              "met moi"
            ]
          }
        ],
        "reference": "Ban đêm cây ngừng quang hợp, chỉ hô hấp hấp thụ O2 và thải CO2 gây thiếu khí thở trong phòng kín."
      },
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "Phân tích cấu trúc hóa học của phân tử nước và giải thích vì sao nước có tính phân cực.",
        "concepts": [
          {
            "label": "Gồm 1 nguyên tử oxygen (O) và 2 nguyên tử hydrogen (H)",
            "points": 0.35,
            "synonyms": [
              "1 o",
              "2 h",
              "mot oxygen",
              "hai hydrogen",
              "h2o",
              "1 oxi",
              "2 hidro"
            ]
          },
          {
            "label": "Liên kết cộng hóa trị",
            "points": 0.3,
            "synonyms": [
              "cong hoa tri",
              "dung chung electron"
            ]
          },
          {
            "label": "Oxygen hút electron mạnh hơn → O mang điện âm, H mang điện dương",
            "points": 0.35,
            "synonyms": [
              "hut electron",
              "lech ve phia oxygen",
              "mang dien am",
              "mang dien duong",
              "phan cuc"
            ]
          }
        ],
        "reference": "Phân tử H2O gồm 1 O liên kết cộng hóa trị với 2 H; O hút electron mạnh hơn nên mang điện âm một phần, H mang điện dương một phần."
      }
    ]
  },
  {
    "id": 19,
    "name": "Đề số 19",
    "mcq": [
      {
        "tag": "Hóa học",
        "q": "Nguyên tử nhẹ nhất trong tự nhiên là:",
        "options": [
          "Hydrogen.",
          "Oxygen.",
          "Carbon.",
          "Iron."
        ],
        "answer": 0,
        "whyRight": "Hydrogen có khối lượng nguyên tử ≈ 1 amu, nhẹ nhất.",
        "whyWrong": "C=12, O=16, Fe=56."
      },
      {
        "tag": "Hóa học",
        "q": "Nhà khoa học người Nga có công lớn trong việc xây dựng bảng tuần hoàn các nguyên tố hóa học là:",
        "options": [
          "Dmitri I. Mendeleev.",
          "Ernest Rutherford.",
          "Niels Bohr.",
          "John Dalton."
        ],
        "answer": 0,
        "whyRight": "Mendeleev là nhà hóa học người Nga sáng lập bảng tuần hoàn.",
        "whyWrong": "Rutherford và Bohr nghiên cứu mô hình nguyên tử."
      },
      {
        "tag": "Hóa học",
        "q": "Trong bảng tuần hoàn, các nguyên tố hóa học được sắp xếp theo thứ tự tăng dần của:",
        "options": [
          "Khối lượng nguyên tử.",
          "Điện tích hạt nhân (số proton).",
          "Số hạt neutron.",
          "Tỉ khối."
        ],
        "answer": 1,
        "whyRight": "Nguyên tắc hiện đại sắp xếp theo chiều tăng dần điện tích hạt nhân.",
        "whyWrong": "Không phải khối lượng hay số neutron."
      },
      {
        "tag": "Hóa học",
        "q": "Các kim loại kiềm trong nhóm IA đều có số electron lớp ngoài cùng là:",
        "options": [
          "1.",
          "2.",
          "3.",
          "7."
        ],
        "answer": 0,
        "whyRight": "Số thứ tự nhóm A bằng số electron lớp ngoài cùng → 1.",
        "whyWrong": "Nhóm VIIA mới có 7e lớp ngoài."
      },
      {
        "tag": "Hóa học",
        "q": "Hạt mang điện tích dương trong nguyên tử là:",
        "options": [
          "Electron.",
          "Neutron.",
          "Proton.",
          "Hạt nhân và vỏ nguyên tử."
        ],
        "answer": 2,
        "whyRight": "Proton mang điện tích dương (+).",
        "whyWrong": "Electron mang điện âm (-), neutron không mang điện."
      },
      {
        "tag": "Hóa học",
        "q": "Một đơn vị khối lượng nguyên tử (1 amu) có giá trị bằng:",
        "options": [
          "1/12 khối lượng của một nguyên tử carbon.",
          "1/16 khối lượng của một nguyên tử oxygen.",
          "1/32 khối lượng của một nguyên tử sulfur.",
          "1/10 khối lượng của một nguyên tử boron."
        ],
        "answer": 0,
        "whyRight": "Theo quy ước quốc tế, 1 amu = 1/12 khối lượng nguyên tử carbon-12.",
        "whyWrong": "Không dùng oxygen, sulfur hay boron làm chuẩn."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tử X có 19 proton. Số hạt electron trong nguyên tử X là:",
        "options": [
          "17.",
          "18.",
          "19.",
          "20."
        ],
        "answer": 2,
        "whyRight": "Nguyên tử trung hòa về điện nên số electron = số proton = 19.",
        "whyWrong": "Số e luôn bằng số p trong nguyên tử."
      },
      {
        "tag": "Hóa học",
        "q": "Trong hạt nhân nguyên tử fluorine có 9 proton. Số electron ở lớp ngoài cùng của vỏ nguyên tử fluorine là:",
        "options": [
          "2.",
          "5.",
          "7.",
          "8."
        ],
        "answer": 2,
        "whyRight": "Cấu hình electron theo lớp của F (Z=9) là 2, 7 → lớp ngoài cùng có 7 electron.",
        "whyWrong": "Lớp 1 có 2 electron, lớp 2 còn lại 9 - 2 = 7."
      },
      {
        "tag": "Hóa học",
        "q": "Kí hiệu hóa học của nguyên tố chlorine là:",
        "options": [
          "CL.",
          "cl.",
          "Cl.",
          "cL."
        ],
        "answer": 2,
        "whyRight": "Quy tắc viết kí hiệu hóa học: chữ cái đầu viết hoa, chữ sau viết thường → Cl.",
        "whyWrong": "Các cách viết khác sai quy tắc hoa/thường."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tố hóa học là tập hợp những nguyên tử cùng loại có cùng:",
        "options": [
          "Số neutron trong hạt nhân.",
          "Số proton trong hạt nhân.",
          "Số electron ở lớp ngoài cùng.",
          "Khối lượng nguyên tử."
        ],
        "answer": 1,
        "whyRight": "Số proton là số đặc trưng cho mỗi nguyên tố hóa học.",
        "whyWrong": "Cùng nguyên tố có thể khác số neutron."
      },
      {
        "tag": "Vật lí",
        "q": "Đặc điểm chung của mọi nguồn âm khi đang phát ra âm thanh là:",
        "options": [
          "Đều đứng yên.",
          "Đều bị biến dạng vĩnh viễn.",
          "Đều dao động.",
          "Đều phát sáng."
        ],
        "answer": 2,
        "whyRight": "Mọi nguồn âm đều dao động.",
        "whyWrong": "Đứng yên không phát âm."
      },
      {
        "tag": "Vật lí",
        "q": "Sóng âm truyền đi trong môi trường xung quanh theo hướng nào?",
        "options": [
          "Chỉ theo phương thẳng đứng.",
          "Chỉ theo phương nằm ngang.",
          "Theo mọi phương.",
          "Chỉ truyền thẳng từ trên xuống dưới."
        ],
        "answer": 2,
        "whyRight": "Sóng âm lan truyền theo mọi phương ra môi trường xung quanh.",
        "whyWrong": "Không giới hạn một phương."
      },
      {
        "tag": "Vật lí",
        "q": "Khi một người thổi sáo, âm thanh phát ra chủ yếu là do sự dao động của:",
        "options": [
          "Cột không khí bên trong ống sáo.",
          "Thân sáo bằng trúc.",
          "Lỗ thổi của cây sáo.",
          "Các ngón tay bấm lỗ sáo."
        ],
        "answer": 0,
        "whyRight": "Cột không khí trong ống sáo dao động tạo ra âm thanh.",
        "whyWrong": "Thân sáo không dao động chính."
      },
      {
        "tag": "Vật lí",
        "q": "Hai bạn học sinh chơi 'điện thoại cốc giấy' nối bằng dây chỉ căng. Hiện tượng này chứng minh sóng âm truyền được trong môi trường:",
        "options": [
          "Chân không.",
          "Chất rắn.",
          "Chỉ trong chất khí.",
          "Chỉ trong chất lỏng."
        ],
        "answer": 1,
        "whyRight": "Đáy cốc và sợi dây là chất rắn truyền âm.",
        "whyWrong": "Không phải chân không."
      },
      {
        "tag": "Vật lí",
        "q": "Đồ thị quãng đường – thời gian mô tả:",
        "options": [
          "Liên hệ giữa quãng đường đi được của vật và thời gian.",
          "Liên hệ giữa vận tốc của vật và thời gian.",
          "Liên hệ giữa hướng chuyển động và thời gian.",
          "Liên hệ giữa vận tốc và hướng chuyển động."
        ],
        "answer": 0,
        "whyRight": "Đồ thị s–t mô tả quãng đường đi được theo thời gian.",
        "whyWrong": "Không trực tiếp biểu diễn vận tốc hay hướng đi."
      },
      {
        "tag": "Vật lí",
        "q": "Đồ thị quãng đường – thời gian của một vật đứng yên có dạng là:",
        "options": [
          "Đường thẳng song song với trục thời gian.",
          "Đường thẳng nằm nghiêng so với trục thời gian.",
          "Đường cong đi lên.",
          "Đường gấp khúc."
        ],
        "answer": 0,
        "whyRight": "Khi vật đứng yên, quãng đường không đổi theo thời gian nên đường đồ thị nằm ngang.",
        "whyWrong": "Đường nằm nghiêng là chuyển động đều."
      },
      {
        "tag": "Vật lí",
        "q": "Từ đồ thị quãng đường – thời gian, ta KHÔNG thể xác định được thông tin nào?",
        "options": [
          "Thời gian chuyển động.",
          "Quãng đường đi được.",
          "Tốc độ chuyển động.",
          "Hướng chuyển động."
        ],
        "answer": 3,
        "whyRight": "Đồ thị s–t không biểu diễn hướng chuyển động (Đông, Tây, Nam, Bắc).",
        "whyWrong": "Có thể đọc s, t và tính v = s/t."
      },
      {
        "tag": "Vật lí",
        "q": "Thiết bị cảnh sát giao thông dùng để đo tốc độ của xe ô tô là:",
        "options": [
          "Đồng hồ bấm giây.",
          "Thước dây.",
          "Súng bắn tốc độ.",
          "Đồng hồ đo quãng đường."
        ],
        "answer": 2,
        "whyRight": "Súng bắn tốc độ đo tốc độ phương tiện nhanh và chính xác.",
        "whyWrong": "Thước dây và đồng hồ bấm giây không dùng trên đường cao tốc."
      },
      {
        "tag": "Vật lí",
        "q": "Theo quy tắc '3 giây' khi đi xe trên đường cao tốc, công thức tính khoảng cách an toàn là:",
        "options": [
          "Tốc độ (m/s) + 3 (s).",
          "Tốc độ (m/s) – 3 (s).",
          "Tốc độ (m/s) × 3 (s).",
          "Tốc độ (m/s) : 3 (s)."
        ],
        "answer": 2,
        "whyRight": "Khoảng cách an toàn (m) = tốc độ (m/s) × 3 (s).",
        "whyWrong": "Đừng nhầm phép nhân với cộng/trừ/chia."
      },
      {
        "tag": "Vật lí",
        "q": "Phát biểu nào sau đây KHÔNG đúng về khoảng cách an toàn?",
        "options": [
          "Tốc độ càng cao thì khoảng cách an toàn phải giữ càng lớn.",
          "Khi trời mưa hoặc đường trơn, lái xe nên giảm khoảng cách an toàn.",
          "Khoảng cách an toàn đủ để người lái phản ứng kịp thời.",
          "Khoảng cách an toàn tối thiểu được quy định bởi Luật Giao thông đường bộ."
        ],
        "answer": 1,
        "whyRight": "Khi trời mưa đường trơn, phải TĂNG khoảng cách an toàn, không được giảm.",
        "whyWrong": "Các phát biểu còn lại đều đúng."
      },
      {
        "tag": "Sinh học",
        "q": "Vai trò nào dưới đây KHÔNG phải là vai trò của vitamin?",
        "options": [
          "Là thành phần thiết yếu cấu tạo tế bào.",
          "Tham gia vào quá trình trao đổi chất.",
          "Bảo vệ tế bào và cơ thể.",
          "Cung cấp và dự trữ năng lượng."
        ],
        "answer": 3,
        "whyRight": "Vitamin không cung cấp hay dự trữ năng lượng.",
        "whyWrong": "Carbohydrate, lipid, protein mới cung cấp năng lượng."
      },
      {
        "tag": "Sinh học",
        "q": "Trẻ em bị bệnh còi xương là do cơ thể thiếu vitamin nào?",
        "options": [
          "Vitamin A.",
          "Vitamin C.",
          "Vitamin B.",
          "Vitamin D."
        ],
        "answer": 3,
        "whyRight": "Thiếu vitamin D làm giảm hấp thụ canxi, gây còi xương.",
        "whyWrong": "Thiếu A gây quáng gà, thiếu C gây chảy máu chân răng."
      },
      {
        "tag": "Sinh học",
        "q": "Loại liên kết giữa nguyên tử oxygen và nguyên tử hydrogen trong phân tử nước là:",
        "options": [
          "Liên kết cộng hóa trị.",
          "Liên kết tĩnh điện.",
          "Liên kết trái dấu.",
          "Liên kết kim loại."
        ],
        "answer": 0,
        "whyRight": "Trong phân tử H₂O, H và O liên kết cộng hóa trị phân cực.",
        "whyWrong": "Không phải liên kết ion/tĩnh điện hay kim loại."
      },
      {
        "tag": "Sinh học",
        "q": "Ở người, trình tự đường đi của không khí từ môi trường ngoài vào phổi là:",
        "options": [
          "Khoang mũi → phế quản → khí quản → phế nang.",
          "Khoang mũi → khí quản → phế nang → phế quản.",
          "Khoang mũi → khí quản → phế quản → phế nang.",
          "Khoang mũi → phế quản → phế nang → khí quản."
        ],
        "answer": 2,
        "whyRight": "Đường đi chuẩn: Khoang mũi → khí quản → phế quản → phế nang.",
        "whyWrong": "Khí quản luôn đứng trước phế quản."
      },
      {
        "tag": "Sinh học",
        "q": "Quá trình hô hấp ở cây xanh lấy từ môi trường khí nào?",
        "options": [
          "Oxygen.",
          "Carbon dioxide.",
          "Nitrogen.",
          "Hơi nước."
        ],
        "answer": 0,
        "whyRight": "Hô hấp lấy vào khí oxygen (O₂).",
        "whyWrong": "Quang hợp mới lấy CO₂."
      },
      {
        "tag": "Sinh học",
        "q": "Khí khổng có vai trò chính gì đối với lá cây?",
        "options": [
          "Giúp cây quang hợp tạo tinh bột.",
          "Giúp trao đổi các loại khí và thoát hơi nước.",
          "Giúp lá có màu xanh.",
          "Giúp lá hấp thụ ánh sáng mặt trời."
        ],
        "answer": 1,
        "whyRight": "Khí khổng mở đóng giúp trao đổi khí và thoát hơi nước.",
        "whyWrong": "Lục lạp giúp quang hợp tạo màu xanh."
      },
      {
        "tag": "Sinh học",
        "q": "Tập thể dục và hít thở sâu thường xuyên có tác dụng gì đối với cơ thể người?",
        "options": [
          "Giúp cơ thể lấy được nhiều khí oxygen hơn, các hoạt động sống diễn ra thuận lợi.",
          "Giúp cơ thể tránh bị ngộ độc khí oxygen.",
          "Làm phổi ngừng trao đổi khí tạm thời.",
          "Làm giảm lượng khí carbon dioxide cần cho tế bào."
        ],
        "answer": 0,
        "whyRight": "Hít thở sâu tăng hiệu quả trao đổi khí O₂ cho tế bào.",
        "whyWrong": "Các đáp án khác vô lí."
      },
      {
        "tag": "Sinh học",
        "q": "Nhóm chất nào sau đây KHÔNG cung cấp năng lượng nhưng rất cần thiết cho cơ thể động vật?",
        "options": [
          "Vitamin và muối khoáng.",
          "Carbohydrate và vitamin.",
          "Protein và muối khoáng.",
          "Lipid và protein."
        ],
        "answer": 0,
        "whyRight": "Vitamin và muối khoáng không sinh năng lượng.",
        "whyWrong": "Carbohydrate, protein, lipid có sinh năng lượng."
      }
    ],
    "essays": [
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "Vì sao vào ban đêm, chúng ta không nên để quá nhiều hoa hoặc cây xanh trong phòng ngủ đóng kín cửa?",
        "concepts": [
          {
            "label": "Ban đêm cây ngừng quang hợp",
            "points": 0.3,
            "synonyms": [
              "ngung quang hop",
              "khong quang hop",
              "khong co anh sang",
              "ban dem"
            ]
          },
          {
            "label": "Cây chỉ hô hấp: hấp thụ oxygen (O2)",
            "points": 0.35,
            "synonyms": [
              "ho hap",
              "hut oxygen",
              "lay oxi",
              "lay oxygen",
              "hut o2",
              "tieu thu o2",
              "tieu thu oxi"
            ]
          },
          {
            "label": "Thải khí carbon dioxide (CO2) làm thiếu khí thở/ngạt thở",
            "points": 0.35,
            "synonyms": [
              "thai co2",
              "carbon dioxide",
              "cacbonic",
              "thieu oxi",
              "ngat tho",
              "kho tho",
              "met moi"
            ]
          }
        ],
        "reference": "Ban đêm cây ngừng quang hợp, chỉ hô hấp hấp thụ O2 và thải CO2 gây thiếu khí thở trong phòng kín."
      },
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "Phân tích cấu trúc hóa học của phân tử nước và giải thích vì sao nước có tính phân cực.",
        "concepts": [
          {
            "label": "Gồm 1 nguyên tử oxygen (O) và 2 nguyên tử hydrogen (H)",
            "points": 0.35,
            "synonyms": [
              "1 o",
              "2 h",
              "mot oxygen",
              "hai hydrogen",
              "h2o",
              "1 oxi",
              "2 hidro"
            ]
          },
          {
            "label": "Liên kết cộng hóa trị",
            "points": 0.3,
            "synonyms": [
              "cong hoa tri",
              "dung chung electron"
            ]
          },
          {
            "label": "Oxygen hút electron mạnh hơn → O mang điện âm, H mang điện dương",
            "points": 0.35,
            "synonyms": [
              "hut electron",
              "lech ve phia oxygen",
              "mang dien am",
              "mang dien duong",
              "phan cuc"
            ]
          }
        ],
        "reference": "Phân tử H2O gồm 1 O liên kết cộng hóa trị với 2 H; O hút electron mạnh hơn nên mang điện âm một phần, H mang điện dương một phần."
      },
      {
        "tag": "Sinh học — Bài 29 (1,0đ)",
        "points": 1.0,
        "q": "Kể tên 4 nhóm chất dinh dưỡng chính cung cấp cho cơ thể động vật và nêu ngắn gọn vai trò của từng nhóm.",
        "concepts": [
          {
            "label": "Carbohydrate: năng lượng chính",
            "points": 0.25,
            "synonyms": [
              "carbohydrate",
              "duong bot",
              "tinh bot",
              "nang luong chinh",
              "cung cap nang luong"
            ]
          },
          {
            "label": "Lipid: dự trữ năng lượng, giữ ấm",
            "points": 0.25,
            "synonyms": [
              "lipid",
              "chat beo",
              "du tru",
              "cach nhiet",
              "giu am"
            ]
          },
          {
            "label": "Protein: cấu tạo, phát triển",
            "points": 0.25,
            "synonyms": [
              "protein",
              "chat dam",
              "xay dung",
              "cau tao te bao",
              "co bap",
              "phat trien"
            ]
          },
          {
            "label": "Vitamin & muối khoáng: điều hòa, bảo vệ",
            "points": 0.25,
            "synonyms": [
              "vitamin",
              "muoi khoang",
              "chat khoang",
              "dieu hoa",
              "bao ve co the",
              "khong sinh nang luong"
            ]
          }
        ],
        "reference": "4 nhóm: Carbohydrate (năng lượng chính), Lipid (dự trữ, giữ ấm), Protein (cấu tạo), Vitamin & muối khoáng (điều hòa, bảo vệ)."
      }
    ]
  },
  {
    "id": 20,
    "name": "Đề số 20",
    "mcq": [
      {
        "tag": "Hóa học",
        "q": "Trong bảng tuần hoàn, các nguyên tố hóa học được sắp xếp theo thứ tự tăng dần của:",
        "options": [
          "Khối lượng nguyên tử.",
          "Điện tích hạt nhân (số proton).",
          "Số hạt neutron.",
          "Tỉ khối."
        ],
        "answer": 1,
        "whyRight": "Nguyên tắc hiện đại sắp xếp theo chiều tăng dần điện tích hạt nhân.",
        "whyWrong": "Không phải khối lượng hay số neutron."
      },
      {
        "tag": "Hóa học",
        "q": "Các kim loại kiềm trong nhóm IA đều có số electron lớp ngoài cùng là:",
        "options": [
          "1.",
          "2.",
          "3.",
          "7."
        ],
        "answer": 0,
        "whyRight": "Số thứ tự nhóm A bằng số electron lớp ngoài cùng → 1.",
        "whyWrong": "Nhóm VIIA mới có 7e lớp ngoài."
      },
      {
        "tag": "Hóa học",
        "q": "Hạt mang điện tích dương trong nguyên tử là:",
        "options": [
          "Electron.",
          "Neutron.",
          "Proton.",
          "Hạt nhân và vỏ nguyên tử."
        ],
        "answer": 2,
        "whyRight": "Proton mang điện tích dương (+).",
        "whyWrong": "Electron mang điện âm (-), neutron không mang điện."
      },
      {
        "tag": "Hóa học",
        "q": "Một đơn vị khối lượng nguyên tử (1 amu) có giá trị bằng:",
        "options": [
          "1/12 khối lượng của một nguyên tử carbon.",
          "1/16 khối lượng của một nguyên tử oxygen.",
          "1/32 khối lượng của một nguyên tử sulfur.",
          "1/10 khối lượng của một nguyên tử boron."
        ],
        "answer": 0,
        "whyRight": "Theo quy ước quốc tế, 1 amu = 1/12 khối lượng nguyên tử carbon-12.",
        "whyWrong": "Không dùng oxygen, sulfur hay boron làm chuẩn."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tử X có 19 proton. Số hạt electron trong nguyên tử X là:",
        "options": [
          "17.",
          "18.",
          "19.",
          "20."
        ],
        "answer": 2,
        "whyRight": "Nguyên tử trung hòa về điện nên số electron = số proton = 19.",
        "whyWrong": "Số e luôn bằng số p trong nguyên tử."
      },
      {
        "tag": "Hóa học",
        "q": "Trong hạt nhân nguyên tử fluorine có 9 proton. Số electron ở lớp ngoài cùng của vỏ nguyên tử fluorine là:",
        "options": [
          "2.",
          "5.",
          "7.",
          "8."
        ],
        "answer": 2,
        "whyRight": "Cấu hình electron theo lớp của F (Z=9) là 2, 7 → lớp ngoài cùng có 7 electron.",
        "whyWrong": "Lớp 1 có 2 electron, lớp 2 còn lại 9 - 2 = 7."
      },
      {
        "tag": "Hóa học",
        "q": "Kí hiệu hóa học của nguyên tố chlorine là:",
        "options": [
          "CL.",
          "cl.",
          "Cl.",
          "cL."
        ],
        "answer": 2,
        "whyRight": "Quy tắc viết kí hiệu hóa học: chữ cái đầu viết hoa, chữ sau viết thường → Cl.",
        "whyWrong": "Các cách viết khác sai quy tắc hoa/thường."
      },
      {
        "tag": "Hóa học",
        "q": "Nguyên tố hóa học là tập hợp những nguyên tử cùng loại có cùng:",
        "options": [
          "Số neutron trong hạt nhân.",
          "Số proton trong hạt nhân.",
          "Số electron ở lớp ngoài cùng.",
          "Khối lượng nguyên tử."
        ],
        "answer": 1,
        "whyRight": "Số proton là số đặc trưng cho mỗi nguyên tố hóa học.",
        "whyWrong": "Cùng nguyên tố có thể khác số neutron."
      },
      {
        "tag": "Hóa học",
        "q": "Bốn nguyên tố thiết yếu nhất đối với cơ thể sinh vật là:",
        "options": [
          "C, H, Na, Ca.",
          "C, H, O, Na.",
          "C, H, S, O.",
          "C, H, O, N."
        ],
        "answer": 3,
        "whyRight": "Carbon (C), Hydrogen (H), Oxygen (O) và Nitrogen (N) chiếm phần lớn khối lượng cơ thể sinh vật.",
        "whyWrong": "Thiếu N hoặc thừa Na/Ca."
      },
      {
        "tag": "Hóa học",
        "q": "Bảng tuần hoàn các nguyên tố hóa học hiện nay có bao nhiêu chu kì?",
        "options": [
          "5.",
          "7.",
          "8.",
          "9."
        ],
        "answer": 1,
        "whyRight": "Bảng tuần hoàn gồm 7 chu kì (3 chu kì nhỏ và 4 chu kì lớn).",
        "whyWrong": "Không nhầm với 8 nhóm A."
      },
      {
        "tag": "Vật lí",
        "q": "Khi một người thổi sáo, âm thanh phát ra chủ yếu là do sự dao động của:",
        "options": [
          "Cột không khí bên trong ống sáo.",
          "Thân sáo bằng trúc.",
          "Lỗ thổi của cây sáo.",
          "Các ngón tay bấm lỗ sáo."
        ],
        "answer": 0,
        "whyRight": "Cột không khí trong ống sáo dao động tạo ra âm thanh.",
        "whyWrong": "Thân sáo không dao động chính."
      },
      {
        "tag": "Vật lí",
        "q": "Hai bạn học sinh chơi 'điện thoại cốc giấy' nối bằng dây chỉ căng. Hiện tượng này chứng minh sóng âm truyền được trong môi trường:",
        "options": [
          "Chân không.",
          "Chất rắn.",
          "Chỉ trong chất khí.",
          "Chỉ trong chất lỏng."
        ],
        "answer": 1,
        "whyRight": "Đáy cốc và sợi dây là chất rắn truyền âm.",
        "whyWrong": "Không phải chân không."
      },
      {
        "tag": "Vật lí",
        "q": "Đồ thị quãng đường – thời gian mô tả:",
        "options": [
          "Liên hệ giữa quãng đường đi được của vật và thời gian.",
          "Liên hệ giữa vận tốc của vật và thời gian.",
          "Liên hệ giữa hướng chuyển động và thời gian.",
          "Liên hệ giữa vận tốc và hướng chuyển động."
        ],
        "answer": 0,
        "whyRight": "Đồ thị s–t mô tả quãng đường đi được theo thời gian.",
        "whyWrong": "Không trực tiếp biểu diễn vận tốc hay hướng đi."
      },
      {
        "tag": "Vật lí",
        "q": "Đồ thị quãng đường – thời gian của một vật đứng yên có dạng là:",
        "options": [
          "Đường thẳng song song với trục thời gian.",
          "Đường thẳng nằm nghiêng so với trục thời gian.",
          "Đường cong đi lên.",
          "Đường gấp khúc."
        ],
        "answer": 0,
        "whyRight": "Khi vật đứng yên, quãng đường không đổi theo thời gian nên đường đồ thị nằm ngang.",
        "whyWrong": "Đường nằm nghiêng là chuyển động đều."
      },
      {
        "tag": "Vật lí",
        "q": "Từ đồ thị quãng đường – thời gian, ta KHÔNG thể xác định được thông tin nào?",
        "options": [
          "Thời gian chuyển động.",
          "Quãng đường đi được.",
          "Tốc độ chuyển động.",
          "Hướng chuyển động."
        ],
        "answer": 3,
        "whyRight": "Đồ thị s–t không biểu diễn hướng chuyển động (Đông, Tây, Nam, Bắc).",
        "whyWrong": "Có thể đọc s, t và tính v = s/t."
      },
      {
        "tag": "Vật lí",
        "q": "Thiết bị cảnh sát giao thông dùng để đo tốc độ của xe ô tô là:",
        "options": [
          "Đồng hồ bấm giây.",
          "Thước dây.",
          "Súng bắn tốc độ.",
          "Đồng hồ đo quãng đường."
        ],
        "answer": 2,
        "whyRight": "Súng bắn tốc độ đo tốc độ phương tiện nhanh và chính xác.",
        "whyWrong": "Thước dây và đồng hồ bấm giây không dùng trên đường cao tốc."
      },
      {
        "tag": "Vật lí",
        "q": "Theo quy tắc '3 giây' khi đi xe trên đường cao tốc, công thức tính khoảng cách an toàn là:",
        "options": [
          "Tốc độ (m/s) + 3 (s).",
          "Tốc độ (m/s) – 3 (s).",
          "Tốc độ (m/s) × 3 (s).",
          "Tốc độ (m/s) : 3 (s)."
        ],
        "answer": 2,
        "whyRight": "Khoảng cách an toàn (m) = tốc độ (m/s) × 3 (s).",
        "whyWrong": "Đừng nhầm phép nhân với cộng/trừ/chia."
      },
      {
        "tag": "Vật lí",
        "q": "Phát biểu nào sau đây KHÔNG đúng về khoảng cách an toàn?",
        "options": [
          "Tốc độ càng cao thì khoảng cách an toàn phải giữ càng lớn.",
          "Khi trời mưa hoặc đường trơn, lái xe nên giảm khoảng cách an toàn.",
          "Khoảng cách an toàn đủ để người lái phản ứng kịp thời.",
          "Khoảng cách an toàn tối thiểu được quy định bởi Luật Giao thông đường bộ."
        ],
        "answer": 1,
        "whyRight": "Khi trời mưa đường trơn, phải TĂNG khoảng cách an toàn, không được giảm.",
        "whyWrong": "Các phát biểu còn lại đều đúng."
      },
      {
        "tag": "Vật lí",
        "q": "Dao động là:",
        "options": [
          "Chuyển động thẳng đều của vật theo một hướng xác định.",
          "Sự chuyển động qua lại quanh một vị trí cân bằng.",
          "Chuyển động tròn đều quanh một trục cố định.",
          "Sự thay đổi khoảng cách liên tục giữa hai vật bất kì."
        ],
        "answer": 1,
        "whyRight": "Dao động là chuyển động qua lại quanh vị trí cân bằng.",
        "whyWrong": "Không phải chuyển động thẳng đều hay tròn đều."
      },
      {
        "tag": "Vật lí",
        "q": "Môi trường nào sau đây KHÔNG truyền được sóng âm?",
        "options": [
          "Nước biển.",
          "Chân không.",
          "Thanh kim loại.",
          "Không khí."
        ],
        "answer": 1,
        "whyRight": "Sóng âm cần môi trường vật chất để truyền, không truyền được trong chân không.",
        "whyWrong": "Âm truyền được trong rắn, lỏng, khí."
      },
      {
        "tag": "Sinh học",
        "q": "Loại liên kết giữa nguyên tử oxygen và nguyên tử hydrogen trong phân tử nước là:",
        "options": [
          "Liên kết cộng hóa trị.",
          "Liên kết tĩnh điện.",
          "Liên kết trái dấu.",
          "Liên kết kim loại."
        ],
        "answer": 0,
        "whyRight": "Trong phân tử H₂O, H và O liên kết cộng hóa trị phân cực.",
        "whyWrong": "Không phải liên kết ion/tĩnh điện hay kim loại."
      },
      {
        "tag": "Sinh học",
        "q": "Ở người, trình tự đường đi của không khí từ môi trường ngoài vào phổi là:",
        "options": [
          "Khoang mũi → phế quản → khí quản → phế nang.",
          "Khoang mũi → khí quản → phế nang → phế quản.",
          "Khoang mũi → khí quản → phế quản → phế nang.",
          "Khoang mũi → phế quản → phế nang → khí quản."
        ],
        "answer": 2,
        "whyRight": "Đường đi chuẩn: Khoang mũi → khí quản → phế quản → phế nang.",
        "whyWrong": "Khí quản luôn đứng trước phế quản."
      },
      {
        "tag": "Sinh học",
        "q": "Quá trình hô hấp ở cây xanh lấy từ môi trường khí nào?",
        "options": [
          "Oxygen.",
          "Carbon dioxide.",
          "Nitrogen.",
          "Hơi nước."
        ],
        "answer": 0,
        "whyRight": "Hô hấp lấy vào khí oxygen (O₂).",
        "whyWrong": "Quang hợp mới lấy CO₂."
      },
      {
        "tag": "Sinh học",
        "q": "Khí khổng có vai trò chính gì đối với lá cây?",
        "options": [
          "Giúp cây quang hợp tạo tinh bột.",
          "Giúp trao đổi các loại khí và thoát hơi nước.",
          "Giúp lá có màu xanh.",
          "Giúp lá hấp thụ ánh sáng mặt trời."
        ],
        "answer": 1,
        "whyRight": "Khí khổng mở đóng giúp trao đổi khí và thoát hơi nước.",
        "whyWrong": "Lục lạp giúp quang hợp tạo màu xanh."
      },
      {
        "tag": "Sinh học",
        "q": "Tập thể dục và hít thở sâu thường xuyên có tác dụng gì đối với cơ thể người?",
        "options": [
          "Giúp cơ thể lấy được nhiều khí oxygen hơn, các hoạt động sống diễn ra thuận lợi.",
          "Giúp cơ thể tránh bị ngộ độc khí oxygen.",
          "Làm phổi ngừng trao đổi khí tạm thời.",
          "Làm giảm lượng khí carbon dioxide cần cho tế bào."
        ],
        "answer": 0,
        "whyRight": "Hít thở sâu tăng hiệu quả trao đổi khí O₂ cho tế bào.",
        "whyWrong": "Các đáp án khác vô lí."
      },
      {
        "tag": "Sinh học",
        "q": "Nhóm chất nào sau đây KHÔNG cung cấp năng lượng nhưng rất cần thiết cho cơ thể động vật?",
        "options": [
          "Vitamin và muối khoáng.",
          "Carbohydrate và vitamin.",
          "Protein và muối khoáng.",
          "Lipid và protein."
        ],
        "answer": 0,
        "whyRight": "Vitamin và muối khoáng không sinh năng lượng.",
        "whyWrong": "Carbohydrate, protein, lipid có sinh năng lượng."
      },
      {
        "tag": "Sinh học",
        "q": "Khi trời nóng, cơ thể người toát mồ hôi. Hiện tượng này thể hiện vai trò nào của nước?",
        "options": [
          "Vận chuyển các chất.",
          "Điều hòa thân nhiệt.",
          "Dung môi hòa tan các chất.",
          "Cung cấp năng lượng."
        ],
        "answer": 1,
        "whyRight": "Bay hơi mồ hôi giúp hạ nhiệt cơ thể.",
        "whyWrong": "Nước không cung cấp năng lượng."
      },
      {
        "tag": "Sinh học",
        "q": "Ở thực vật, muối khoáng hấp thụ từ đất được chia thành hai nhóm nào?",
        "options": [
          "Nhóm dễ hấp thụ và nhóm khó hấp thụ.",
          "Nhóm hòa tan và nhóm không hòa tan.",
          "Nhóm nguyên tố đa lượng và nhóm nguyên tố vi lượng.",
          "Nhóm nhiều năng lượng và nhóm ít năng lượng."
        ],
        "answer": 2,
        "whyRight": "Gồm nguyên tố đa lượng (N, P, K...) và vi lượng (Fe, Zn, Cu...).",
        "whyWrong": "Nhớ phân loại sinh học 7."
      }
    ],
    "essays": [
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "Phân tích cấu trúc hóa học của phân tử nước và giải thích vì sao nước có tính phân cực.",
        "concepts": [
          {
            "label": "Gồm 1 nguyên tử oxygen (O) và 2 nguyên tử hydrogen (H)",
            "points": 0.35,
            "synonyms": [
              "1 o",
              "2 h",
              "mot oxygen",
              "hai hydrogen",
              "h2o",
              "1 oxi",
              "2 hidro"
            ]
          },
          {
            "label": "Liên kết cộng hóa trị",
            "points": 0.3,
            "synonyms": [
              "cong hoa tri",
              "dung chung electron"
            ]
          },
          {
            "label": "Oxygen hút electron mạnh hơn → O mang điện âm, H mang điện dương",
            "points": 0.35,
            "synonyms": [
              "hut electron",
              "lech ve phia oxygen",
              "mang dien am",
              "mang dien duong",
              "phan cuc"
            ]
          }
        ],
        "reference": "Phân tử H2O gồm 1 O liên kết cộng hóa trị với 2 H; O hút electron mạnh hơn nên mang điện âm một phần, H mang điện dương một phần."
      },
      {
        "tag": "Sinh học — Bài 29 (1,0đ)",
        "points": 1.0,
        "q": "Kể tên 4 nhóm chất dinh dưỡng chính cung cấp cho cơ thể động vật và nêu ngắn gọn vai trò của từng nhóm.",
        "concepts": [
          {
            "label": "Carbohydrate: năng lượng chính",
            "points": 0.25,
            "synonyms": [
              "carbohydrate",
              "duong bot",
              "tinh bot",
              "nang luong chinh",
              "cung cap nang luong"
            ]
          },
          {
            "label": "Lipid: dự trữ năng lượng, giữ ấm",
            "points": 0.25,
            "synonyms": [
              "lipid",
              "chat beo",
              "du tru",
              "cach nhiet",
              "giu am"
            ]
          },
          {
            "label": "Protein: cấu tạo, phát triển",
            "points": 0.25,
            "synonyms": [
              "protein",
              "chat dam",
              "xay dung",
              "cau tao te bao",
              "co bap",
              "phat trien"
            ]
          },
          {
            "label": "Vitamin & muối khoáng: điều hòa, bảo vệ",
            "points": 0.25,
            "synonyms": [
              "vitamin",
              "muoi khoang",
              "chat khoang",
              "dieu hoa",
              "bao ve co the",
              "khong sinh nang luong"
            ]
          }
        ],
        "reference": "4 nhóm: Carbohydrate (năng lượng chính), Lipid (dự trữ, giữ ấm), Protein (cấu tạo), Vitamin & muối khoáng (điều hòa, bảo vệ)."
      },
      {
        "tag": "Sinh học — Bài 28 (1,0đ)",
        "points": 1.0,
        "q": "Giải thích vì sao khi bị sốt cao hoặc tiêu chảy kéo dài, người bệnh cần được bù nước và chất điện giải kịp thời?",
        "concepts": [
          {
            "label": "Mất nhiều nước và muối khoáng/điện giải",
            "points": 0.35,
            "synonyms": [
              "mat nuoc",
              "muoi khoang",
              "dien giai",
              "mo hoi"
            ]
          },
          {
            "label": "Nước là môi trường trao đổi chất và điều hòa thân nhiệt",
            "points": 0.35,
            "synonyms": [
              "trao doi chat",
              "dieu hoa than nhiet",
              "than nhiet",
              "van chuyen"
            ]
          },
          {
            "label": "Tránh kiệt sức, rối loạn cơ thể",
            "points": 0.3,
            "synonyms": [
              "kiet suc",
              "roi loan",
              "nguy hiem",
              "tinh tao",
              "phuc hoi",
              "oresol"
            ]
          }
        ],
        "reference": "Sốt cao/tiêu chảy làm mất nước và điện giải; bù kịp thời giúp ổn định thân nhiệt, trao đổi chất và tránh kiệt sức."
      }
    ]
  }
];

(function attachKHTN20Full() {
  if (typeof window === "undefined") return;

  function shuffleLocal(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function patchApp() {
    const nav = document.querySelector("header nav");
    if (!nav) return;

    // 1. Đảm bảo có nút tab KHTN 7 (20 đề) trên thanh điều hướng
    if (!document.getElementById("tab-khtn20")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "tab-khtn20";
      btn.onclick = () => window.selectSubject("khtn20");
      btn.className = "subject-tab shrink-0 px-4 py-2 rounded-xl text-sm font-semibold transition flex items-center gap-2 border bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200";
      btn.innerHTML = `<span>🧪</span><span>KHTN 7 (20 đề)</span><span class="text-[11px] px-1.5 py-0.5 rounded-md bg-white/70 font-bold">60'</span>`;
      nav.appendChild(btn);
    }

    // 2. Bọc selectSubject để xử lý riêng tab khtn20 (sửa lỗi chọn tab nhưng không hiển thị gì)
    const origSelectSubject = window.selectSubject;
    if (typeof origSelectSubject === "function" && !origSelectSubject._khtn20Patched) {
      const wrappedSelectSubject = function(subjectId) {
        if (subjectId === "khtn20") {
          if (typeof window.stopTimer === "function") window.stopTimer();
          window.activeExamData = null;
          window.isSubmitted = false;
          window.currentSubjectId = "khtn20";
          window.renderIntro();
          return;
        }
        return origSelectSubject.apply(this, arguments);
      };
      wrappedSelectSubject._khtn20Patched = true;
      window.selectSubject = wrappedSelectSubject;
    }

    // 3. Bọc renderIntro để hiển thị màn hình chọn 1 trong 20 đề
    const origRenderIntro = window.renderIntro;
    if (typeof origRenderIntro === "function" && !origRenderIntro._khtn20Patched) {
      const wrappedRenderIntro = function() {
        if (window.currentSubjectId !== "khtn20") {
          return origRenderIntro.apply(this, arguments);
        }
        if (typeof window.updateTabStyles === "function") window.updateTabStyles();

        const timerBox = document.getElementById("header-timer-container");
        if (timerBox) {
          timerBox.classList.add("hidden");
          timerBox.classList.remove("flex");
        }
        document.getElementById("exam-view")?.classList.add("hidden");
        document.getElementById("result-view")?.classList.add("hidden");

        const intro = document.getElementById("intro-view");
        if (!intro) return;
        intro.classList.remove("hidden");
        intro.innerHTML = `
          <div class="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
            <div class="bg-gradient-to-r from-cyan-600 to-blue-600 p-6 sm:p-8 text-white">
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-xs font-bold mb-3 backdrop-blur-sm">
                <span>⏱️ 60 phút / đề</span>
                <span>•</span>
                <span>20 đề đầy đủ</span>
                <span>•</span>
                <span>Thang điểm 10</span>
              </div>
              <h2 class="text-2xl sm:text-3xl font-extrabold flex items-center gap-3">
                <span>🧪</span>
                <span>Khoa học tự nhiên 7 — 20 Đề Thi</span>
              </h2>
              <p class="text-white/90 mt-2 text-sm sm:text-base font-medium">
                Mỗi lần làm sẽ chọn nguyên 1 trong 20 đề, tự động xáo trộn vị trí câu hỏi &amp; đáp án, chấm điểm + phân tích + tự luận theo ý chính.
              </p>
            </div>
            <div class="p-6 sm:p-8 space-y-6">
              <div class="flex flex-wrap items-center gap-3">
                <button type="button" onclick="startRandomKhtn20Exam()" class="px-7 py-3.5 rounded-2xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-base shadow-md transition flex items-center gap-2">
                  <span>🎲</span>
                  <span>Chọn ngẫu nhiên 1 trong 20 đề (60')</span>
                </button>
              </div>
              <div class="border-t border-slate-200 pt-5">
                <p class="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Hoặc chọn trực tiếp 1 đề:</p>
                <div class="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-10 gap-2">
                  ${window.KHTN_20_EXAMS.map((ex, idx) => `
                    <button type="button" onclick="startSpecificKhtn20Exam(${idx})" class="py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-cyan-50 hover:border-cyan-300 text-slate-800 text-xs font-bold transition">
                      Đề ${ex.id}
                    </button>
                  `).join("")}
                </div>
              </div>
            </div>
          </div>
        `;
      };
      wrappedRenderIntro._khtn20Patched = true;
      window.renderIntro = wrappedRenderIntro;
    }

    // 4. Hàm bắt đầu đề: giữ nguyên bộ 20 đề, xáo trộn vị trí câu hỏi & đáp án mỗi lần làm
    window.startRandomKhtn20Exam = function() {
      const idx = Math.floor(Math.random() * window.KHTN_20_EXAMS.length);
      window.startSpecificKhtn20Exam(idx);
    };

    window.startSpecificKhtn20Exam = function(idx) {
      const exam = window.KHTN_20_EXAMS[idx] || window.KHTN_20_EXAMS[0];
      if (!window.SUBJECTS) return;

      const shuffledMcq = shuffleLocal(exam.mcq).map(q => {
        const indexed = q.options.map((text, origIdx) => ({ text, origIdx }));
        const shuffledOpts = shuffleLocal(indexed);
        const newAnswer = shuffledOpts.findIndex(item => item.origIdx === q.answer);
        return {
          ...q,
          options: shuffledOpts.map(item => item.text),
          answer: newAnswer
        };
      });
      const shuffledEssays = shuffleLocal(exam.essays);

      window.SUBJECTS["khtn20"] = {
        id: "khtn20",
        name: `KHTN 7 — ${exam.name}`,
        durationMinutes: 60,
        emoji: "🧪",
        color: "sky",
        subtitle: "28 câu trắc nghiệm (7,0đ) + 3 câu tự luận Sinh học (3,0đ)",
        structureSummary: [],
        mcqPointsTotal: 7.0,
        mcq: shuffledMcq,
        essays: shuffledEssays
      };

      window.currentSubjectId = "khtn20";
      window.isSubmitted = false;
      window.isPaused = false;
      window.activeExamData = {
        mcq: shuffledMcq,
        trueFalse: [],
        shortAnswers: [],
        fillInBlanks: null,
        essays: shuffledEssays
      };
      window.remainingSeconds = 60 * 60;
      if (typeof window.startTimer === "function") window.startTimer();
      if (typeof window.renderExam === "function") window.renderExam();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", patchApp);
  } else {
    patchApp();
  }
})();
