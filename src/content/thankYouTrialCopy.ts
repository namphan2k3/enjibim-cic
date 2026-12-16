import type { ThankYouVariantCopy } from './thankYouCopy';

export const TRIAL_VARIANT_VI: ThankYouVariantCopy = {
  documentTitle: 'Cảm ơn đã đăng ký dùng thử | enjiBIM',
  eyebrow: 'DÙNG THỬ MIỄN PHÍ 30 NGÀY',
  headline: 'ĐĂNG KÝ DÙNG THỬ ENJIBIM THÀNH CÔNG',
  subtitlePrefix: 'Cảm ơn ',
  subtitleSuffix: ' đã quan tâm và đăng ký trải nghiệm phần mềm enjiBIM!',
  subtitleNoName: 'Cảm ơn bạn đã đăng ký dùng thử miễn phí 30 ngày phần mềm enjiBIM!',
  optionLabel: 'Nhu cầu sử dụng',
  secondaryOptionLabel: 'Chức danh',
  stepsHeading: 'Thực hiện theo 5 bước sau để bắt đầu dùng thử:',
  steps: [
    {
      lead: 'Kiểm tra email đăng ký',
      text: ' – CIC sẽ gửi thông tin xác nhận và hướng dẫn kích hoạt bản dùng thử 30 ngày.',
    },
    {
      lead: 'Xác nhận thông tin & cấp phép dùng thử',
      text: ' – Chuyên viên kỹ thuật đối chiếu nhu cầu để mở quyền sử dụng phù hợp:',
      subItems: [
        'Nhận thông tin tài khoản hoặc mã kích hoạt bản dùng thử đầy đủ tính năng.',
        'Hỗ trợ kiểm tra cấu hình Windows 64-bit và card đồ họa trước khi cài đặt.',
      ],
    },
    {
      lead: 'Tải và cài đặt enjiBIM',
      text: ' – Sử dụng tệp bộ cài bên dưới (hoặc đường dẫn được kỹ thuật viên CIC bàn giao qua email).',
    },
    {
      lead: 'Đăng nhập và làm quen giao diện',
      text: ' – Xem nhanh mục ',
      linkLabel: 'tài liệu hướng dẫn sử dụng online',
      linkHref: '/reader.html',
    },
    {
      lead: 'Nhận đồng hành kỹ thuật 1:1',
      text: ' – Đội ngũ CIC sẵn sàng giải đáp trong suốt 30 ngày bạn đánh giá phần mềm.',
    },
  ],
  optionOverrides: {
    'Thiết kế kiến trúc': {
      subtitleNote:
        'Gợi ý trải nghiệm: dựng mô hình tường, sàn, mái và tự động trích xuất mặt bằng, mặt cắt.',
      steps: [
        {
          lead: 'Kiểm tra email đăng ký',
          text: ' – CIC sẽ gửi thông tin xác nhận và hướng dẫn kích hoạt bản dùng thử 30 ngày.',
        },
        {
          lead: 'Kích hoạt môi trường dùng thử Kiến trúc',
          text: ' – Tập trung kiểm thử nhóm công cụ thiết kế kiến trúc tổng thể:',
          subItems: [
            'Tạo lưới trục, tầng cao, tường/cửa tham số và không gian phòng.',
            'Đồng bộ thay đổi giữa mô hình 3D với bản vẽ 2D mặt bằng, mặt đứng, mặt cắt.',
          ],
        },
        {
          lead: 'Tải và cài đặt enjiBIM',
          text: ' – Kiểm tra thông số bộ cài Windows 64-bit ở khung thông tin ngay bên dưới.',
        },
        {
          lead: 'Khởi động nhanh với tài liệu mẫu',
          text: ' – Đọc trước chương giới thiệu quy trình tại ',
          linkLabel: 'trình đọc tài liệu online',
          linkHref: '/reader.html',
        },
        {
          lead: 'Đồng hành kỹ thuật trong 30 ngày',
          text: ' – Liên hệ CIC bất cứ khi nào bạn cần thử nghiệm trên file công trình thực tế.',
        },
      ],
    },
    'Thiết kế nội thất': {
      subtitleNote:
        'Gợi ý trải nghiệm: bố trí thư viện nội thất, vật liệu, ánh sáng và phối cảnh không gian.',
      steps: [
        {
          lead: 'Kiểm tra email đăng ký',
          text: ' – CIC sẽ gửi thông tin xác nhận và hướng dẫn kích hoạt bản dùng thử 30 ngày.',
        },
        {
          lead: 'Thử nghiệm bộ công cụ Thiết kế nội thất',
          text: ' – Kiểm tra khả năng diễn họa và triển khai chi tiết nội thất:',
          subItems: [
            'Sắp xếp đồ nội thất, vật liệu bề mặt và tùy biến Styles đối tượng.',
            'Xuất góc nhìn Axonometric, Perspective và bản vẽ khai triển thi công.',
          ],
        },
        {
          lead: 'Tải và cài đặt enjiBIM',
          text: ' – Kiểm tra yêu cầu đồ họa OpenGL/DirectX ở khung bộ cài ngay bên dưới.',
        },
        {
          lead: 'Xem hướng dẫn trực quan hóa 3D',
          text: ' – Truy cập trực tiếp ',
          linkLabel: 'trình đọc tài liệu enjiBIM',
          linkHref: '/reader.html',
        },
        {
          lead: 'Hỗ trợ từ kỹ sư CIC',
          text: ' – Nhận tư vấn chuyển đổi mô hình SKP/3DS/OBJ sang quy trình BIM chuẩn hóa.',
        },
      ],
    },
    'Triển khai BIM / hồ sơ kỹ thuật': {
      subtitleNote:
        'Gợi ý trải nghiệm: liên thông DWG/IFC, quản lý Layers và đồng bộ hồ sơ bản vẽ.',
      steps: [
        {
          lead: 'Kiểm tra email đăng ký',
          text: ' – CIC sẽ gửi thông tin xác nhận và hướng dẫn kích hoạt bản dùng thử 30 ngày.',
        },
        {
          lead: 'Đánh giá khả năng triển khai BIM & hồ sơ',
          text: ' – Kiểm thử các tính năng trọng tâm cho đội ngũ quản lý dự án BIM:',
          subItems: [
            'Nhập bản vẽ DWG sẵn có để nâng cấp lên mô hình BIM và xuất trao đổi IFC.',
            'Quản lý Layers, cấu kiện tham số và liên kết bản vẽ hồ sơ kỹ thuật.',
          ],
        },
        {
          lead: 'Tải và cài đặt enjiBIM',
          text: ' – Kiểm tra thông số bộ cài Windows 64-bit ở khung bên dưới.',
        },
        {
          lead: 'Tham khảo phần Khái niệm BIM & Styles',
          text: ' – Mở ngay ',
          linkLabel: 'trình đọc tài liệu hướng dẫn',
          linkHref: '/reader.html',
        },
        {
          lead: 'Tư vấn tiêu chuẩn triển khai doanh nghiệp',
          text: ' – Kỹ sư BIM CIC hỗ trợ đánh giá sự tương thích với quy trình hiện hành.',
        },
      ],
    },
    'Học tập / Đào tạo': {
      subtitleNote:
        'Gợi ý trải nghiệm: làm quen khái niệm đối tượng BIM, dựng mô hình mẫu và thực hành trình bày.',
      steps: [
        {
          lead: 'Kiểm tra email đăng ký',
          text: ' – CIC tiếp nhận thông tin học tập/giảng dạy để hỗ trợ cấu hình bản dùng thử.',
        },
        {
          lead: 'Bắt đầu với các khái niệm BIM nền tảng',
          text: ' – Làm quen từng bước qua mô hình thực hành nhẹ và dễ tiếp cận:',
          subItems: [
            'Tìm hiểu cấu kiện tham số, quản lý Layers và Styles chuẩn hóa.',
            'Xuất hình chiếu trục đo (Axonometric) và phối cảnh phục vụ đồ án.',
          ],
        },
        {
          lead: 'Tải và cài đặt enjiBIM',
          text: ' – Kiểm tra yêu cầu cấu hình máy tính trong khung thông tin bên dưới.',
        },
        {
          lead: 'Đọc bản trích hướng dẫn thao tác',
          text: ' – Truy cập trực tiếp ',
          linkLabel: 'trình đọc tài liệu online 16 trang',
          linkHref: '/reader.html',
        },
        {
          lead: 'Kết nối hỗ trợ đào tạo từ CIC',
          text: ' – Liên hệ nếu bạn cần tài liệu bài giảng hoặc chương trình hợp tác đào tạo.',
        },
      ],
    },
  },
  fallbackTitle: 'Chưa nhận được bộ cài qua email?',
  fallbackBodyBeforeLink:
    'Hãy kiểm tra thư mục Spam/Quảng cáo. Nếu vẫn chưa thấy phản hồi, liên hệ CIC qua ',
  fallbackBodyAfterLink: ' để được cấp liên kết cài đặt trực tiếp.',
  fallbackSignOff: 'Chúc bạn trải nghiệm hiệu quả quy trình BIM trên enjiBIM!',
  gateEyebrow: 'TRẢI NGHIỆM enjiBIM',
  gateTitle: 'Đăng ký dùng thử để tải bộ cài enjiBIM',
  gateMessage:
    'Vui lòng hoàn tất biểu mẫu dùng thử 30 ngày để nhận liên kết bộ cài và hỗ trợ kích hoạt.',
  gateCtaLabel: 'Đến trang đăng ký dùng thử',
  gateCtaHref: '/#trialdialog',
  resourcesHeading: 'Trong lúc chờ cài đặt, khám phá thêm tài nguyên enjiBIM:',
  resources: [
    {
      id: 'res-reader',
      icon: 'manual',
      title: 'Tài liệu hướng dẫn online',
      description: 'Mở ngay 16 trang tài liệu trích hướng dẫn enjiBIM với tìm kiếm từ khóa và mục lục.',
      ctaLabel: 'Mở trình đọc PDF →',
      href: '/reader.html',
    },
    {
      id: 'res-features',
      icon: 'features',
      title: 'Quy trình & Tính năng',
      description: 'Xem thư viện hình ảnh kiến trúc, nội thất và ma trận trao đổi dữ liệu 2D/3D.',
      ctaLabel: 'Khám phá tính năng →',
      href: '/#features',
    },
    {
      id: 'res-versions',
      icon: 'versions',
      title: 'Nền tảng enjiBIM 2027',
      description: 'Cập nhật những điểm mới về hiệu năng mô hình và đồng bộ hồ sơ phiên bản mới nhất.',
      ctaLabel: 'Xem phiên bản mới →',
      href: '/#versions',
    },
  ],
};
