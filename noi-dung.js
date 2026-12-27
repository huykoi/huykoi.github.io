// TOÀN BỘ NỘI DUNG CỦA WEB NẰM Ở ĐÂY. Sửa chữ trong dấu nháy rồi lưu lại.
const KENH = "https://www.tiktok.com/@emhuymexe2banh";

const HEAD = "https://www.tiktok.com/@headdungtiensaigon";
const VINFAST = "https://www.tiktok.com/@vinfastsaigonsouth";

const NOI_DUNG = {
  ten: "Gia Huy",
  nghe: "Video Editor & Motion Graphic",
  anh: "anh/gia-huy.jpg",
  kenh: KENH,

  // Hàng ô vuông ở đầu trang: [chữ ngắn, tên đầy đủ]
  congCu: [["Pr", "Premiere Pro"], ["Ae", "After Effects"], ["CapCut", "CapCut"], ["Claude", "Claude Edit"]],

  // link: link TikTok (dạng .../video/123...), YouTube, Facebook, Google Drive,
  //       hoặc tên file, ví dụ "video/review.mp4"
  // anh:  ảnh bìa, để trong thư mục anh
  // Lượt xem lấy từ kênh ngày 23/12/2026.
  noiBat: [
    { ten: "Sắp có Vision 2027, mua bây giờ có hớ?", xem: "138,6K", link: KENH + "/video/7714936944421080327", anh: "anh/7714936944421080327.jpg" },
    { ten: "Lead 2026: mua luôn hay chờ Lead 2027?", xem: "80,4K", link: KENH + "/video/7715861160305741077", anh: "anh/7715861160305741077.jpg" },
    { ten: "Sắp có Air Blade 2027, mua bây giờ có hớ?", xem: "58,5K", link: KENH + "/video/7715300421614456082", anh: "anh/7715300421614456082.jpg" },
  ],
  video: [
    { ten: "Vision hay Janus, nên chọn xe nào?", link: KENH + "/video/7715643822344129799", anh: "anh/7715643822344129799.jpg" },
    { ten: "Sinh viên năm nhất: xe số hay xe ga?", link: KENH + "/video/7716780615705562376", anh: "anh/7716780615705562376.jpg" },
    { ten: "Stylo, Giorno nhập về đắt ngang SH", link: KENH + "/video/7715851256127966465", anh: "anh/7715851256127966465.jpg" },
    { ten: "Xe ga phản công, xe số còn thắng?", link: KENH + "/video/7718327611448904978", anh: "anh/7718327611448904978.jpg" },
    { ten: "SH 2027 về rồi, có nên mua?", link: KENH + "/video/7716789864691289362", anh: "anh/7716789864691289362.jpg" },
    { ten: "Sạc kiểu này giết pin mỗi đêm", link: KENH + "/video/7714557061144792328", anh: "anh/7714557061144792328.jpg" },
    { ten: "Làm biển số không cần ra công an", link: KENH + "/video/7714245028469689618", anh: "anh/7714245028469689618.jpg" },
    { ten: "Về quê ăn Tết, check 6 thứ này", link: KENH + "/video/7718327850071362824", anh: "anh/7718327850071362824.jpg" },
    { ten: "Honda hay Yamaha?", link: KENH + "/video/7718328215189720372", anh: "anh/7718328215189720372.jpg" },
    { ten: "Dây curoa bao lâu thay?", link: KENH + "/video/7718328514998570258", anh: "anh/7718328514998570258.jpg" },
  ],

  // moNgoai: true là bấm vào sẽ mở thẳng TikTok, dùng cho video không phát được trong trang.
  // Video làm cho từng nơi. Nhóm nào để trống thì web tự ẩn mục đó.
  nhom: [
    {
      ten: "HEAD Dũng Tiến Sài Gòn",
      phu: "Video mình dựng cho đại lý Honda, xếp theo lượt xem.",
      kenh: HEAD,
      video: [
        { ten: "Review nhanh xe điện mới Honda UC3", xem: "212,8K", link: HEAD + "/video/7617038019224145160", anh: "anh/7617038019224145160.jpg" },
        { ten: "Tận mắt màu mới của Honda LEAD 2026", xem: "192,3K", link: HEAD + "/video/7568813755736476935", anh: "anh/7568813755736476935.jpg" },
        { ten: "Hôm nay mua xe gì đây, tập 7: LEAD 2026", xem: "175,5K", link: HEAD + "/video/7581057938412883208", anh: "anh/7581057938412883208.jpg" },
        { ten: "Air Blade 2026 giá chỉ từ 46 triệu", xem: "156,8K", link: HEAD + "/video/7590707325216836884", anh: "anh/7590707325216836884.jpg" },
        { ten: "ASMR cùng ADV350", xem: "67K", link: HEAD + "/video/7559095319988882706", anh: "anh/7559095319988882706.jpg" },
        { ten: "SH Mode và SH 125i khác gì nhau?", xem: "33,5K", link: HEAD + "/video/7685644718214057237", anh: "anh/7685644718214057237.jpg" },
        { ten: "Vision bánh lớn hay bánh nhỏ?", xem: "31,3K", link: HEAD + "/video/7657174932522093845", anh: "anh/7657174932522093845.jpg" },
        { ten: "Âm thanh xe mới về HEAD Dũng Tiến", xem: "27,7K", link: HEAD + "/video/7570199177829862674", anh: "anh/7570199177829862674.jpg" },
        { ten: "Phân biệt các phiên bản AB 125 2026", xem: "27,2K", link: HEAD + "/video/7719454663300484404", anh: "anh/7719454663300484404.jpg" },
        { ten: "Màu mới của Honda Vision 2026", xem: "25,1K", link: HEAD + "/video/7583165759140990216", anh: "anh/7583165759140990216.jpg" },
      ],
    },
    {
      ten: "VinFast Saigon South",
      phu: "Video mình dựng cho hệ thống đại lý xe máy điện VinFast.",
      kenh: VINFAST,
      video: [
        { ten: "So sánh Feliz II và Feliz 2025", xem: "125,8K", link: VINFAST + "/video/7673406669006671124", anh: "anh/7673406669006671124.jpg" },
        { ten: "Sale sinh nhật TikTok Shop 6/6", xem: "117,9K", link: VINFAST + "/video/7647914081378258197", anh: "anh/7647914081378258197.jpg", moNgoai: true },
        { ten: "Khách hỏi, KTV trả lời: tập 3", xem: "116,5K", link: VINFAST + "/video/7655577214632660232", anh: "anh/7655577214632660232.jpg" },
        { ten: "Khách hỏi, KTV trả lời: tập 2", xem: "114,8K", link: VINFAST + "/video/7651568854883110151", anh: "anh/7651568854883110151.jpg" },
        { ten: "Người “hay hỏi” gặp người “chưa nói hết”", xem: "113,5K", link: VINFAST + "/video/7671224734222175509", anh: "anh/7671224734222175509.jpg" },
        { ten: "Mua Klara Neo tặng Amio S", xem: "89,7K", link: VINFAST + "/video/7682399355055115538", anh: "anh/7682399355055115538.jpg" },
      ],
    },
    {
      ten: "Cinematic",
      phu: "Cận chi tiết xe, dựng theo nhịp nhạc cho Honda và VinFast.",
      kenh: "",
      video: [
        { ten: "Super Cub 125 phong cách GTA 6", link: "video/sieu-cub-gta.mp4", anh: "anh/cine-sieu-cub-gta.jpg" },
        { ten: "SH Mode xanh oliu", link: "video/sh-mode-xanh.mp4", anh: "anh/cine-sh-mode-xanh.jpg" },
        { ten: "SH125 trắng", link: "video/sh125-trang.mp4", anh: "anh/cine-sh125-trang.jpg" },
        { ten: "Vario đỏ", link: "video/vario-do.mp4", anh: "anh/cine-vario-do.jpg" },
        { ten: "SH Mode 2027", link: "video/sh-mode-2027.mp4", anh: "anh/cine-sh-mode-2027.jpg" },
        { ten: "VinFast Kinet", link: "video/kinet.mp4", anh: "anh/cine-kinet.jpg" },
        { ten: "VinFast Feliz 2027 xám", link: "video/feliz-2027-xam.mp4", anh: "anh/cine-feliz-2027-xam.jpg" },
        { ten: "VinFast Flazz Max đen", link: "video/flazz-max-den.mp4", anh: "anh/cine-flazz-max-den.jpg" },
        { ten: "VinFast ZGoo đen", link: "video/zgoo-den.mp4", anh: "anh/cine-zgoo-den.jpg" },
        { ten: "VinFast Amio S2", link: "video/amio-s2.mp4", anh: "anh/cine-amio-s2.jpg" },
      ],
    },
  ],

  gioiThieu: "Video Editor với hơn 1,5 năm kinh nghiệm làm video ngắn dọc 9:16 cho TikTok trong ngành xe máy, xe máy điện. Mạnh về motion graphic, viết hook thu hút và dựng video bán hàng theo nhịp nhạc.",

  so: [
    { so: "212,8K", chu: "lượt xem ở video cao nhất" },
    { so: "30", chu: "video mỗi tháng" },
    { so: "1,5+ năm", chu: "làm video ngành xe 2 bánh" },
  ],

  kinhNghiem: [
    {
      ten: "Video Editor, VinFast Saigon South (full-time)",
      phu: "5/2025 đến hiện tại. Hệ thống 7 đại lý xe máy điện tại TP. HCM và Đắk Lắk",
      y: [
        "Dựng video TikTok 9:16 hằng ngày: clip sale tư vấn tại showroom, giao xe, B-roll chi tiết xe, khuyến mãi.",
        "Lên ý tưởng, viết kịch bản và dựng series motion graphic “Mê xe 2 bánh” (15+ tập): so sánh xe, thủ tục biển số, mẹo sạc pin, tin xe mới.",
        "Viết hook gây tò mò cho từng tập, kết hợp B-roll để video bớt nặng chữ và giữ chân người xem.",
        "Xây bộ nhận diện motion riêng cho kênh: nền đen lưới cam, chữ kinetic, icon, sơ đồ, end card logo.",
        "Làm clip địa chỉ cuối video cho cả 7 cửa hàng để kéo khách đến showroom.",
        "Dựng video chương trình khuyến mãi “Vì Tương Lai Xanh 2” theo deadline chiến dịch.",
        "Hỗ trợ livestream bán hàng trên TikTok và Shopee; tổng hợp, đối soát số liệu từng phiên mỗi tháng.",
        "Phối hợp với team Content và Design, giao file đúng hạn kèm title và thumbnail.",
      ],
    },
    {
      ten: "Video Editor, HEAD Honda Dũng Tiến (full-time)",
      phu: "5/2025 đến hiện tại. Đại lý Honda, 3 cửa hàng tại TP. HCM",
      y: [
        "Dựng video B-roll xe Honda: cận chi tiết, hiệu ứng sáng theo beat, chuyển cảnh slice, glitch, whip.",
        "Thiết kế end card danh sách cửa hàng và hotline cho mỗi video.",
      ],
    },
  ],
  hocVan: [{ ten: "Cao Đẳng Lý Tự Trọng", phu: "Đồ hoạ đa phương tiện, 2025", y: [] }],

  kyNang: [
    ["Dựng video", "Premiere Pro, CapCut, Claude Edit"],
    ["Motion graphic", "After Effects, kinetic typography, infographic, sơ đồ so sánh"],
    ["Âm thanh", "Cắt nhạc theo beat, sound design, xử lý voice-over"],
    ["Nội dung", "Viết kịch bản và hook TikTok, nắm trend, thiết kế thumbnail"],
    ["Công cụ AI", "Viết kịch bản, tạo giọng đọc, tăng tốc sản xuất"],
    ["Kiến thức ngành", "Xe máy và xe máy điện (VinFast, Honda)"],
  ],

  // Có file CV riêng thì điền tên file, ví dụ "cv.pdf".
  // Để trống thì nút Tải CV mở hộp in, chọn "Lưu thành PDF".
  fileCV: "",

  // Ai vào web cũng thấy các thông tin này. Không muốn công khai dòng nào thì xoá dòng đó.
  lienHe: [
    { chu: "0708 544 610", link: "tel:+84708544610" },
    { chu: "huygaming1908@gmail.com", link: "mailto:huygaming1908@gmail.com" },
    { chu: "TikTok @emhuymexe2banh", link: KENH },
    { chu: "TP. Hồ Chí Minh", link: "" },
  ],
};
