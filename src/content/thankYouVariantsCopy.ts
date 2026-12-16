import type { ThankYouVariantCopy } from './thankYouCopy';

export const CONSULTATION_VARIANT_VI: ThankYouVariantCopy = {
  documentTitle: 'Cảm ơn đã đăng ký tư vấn | enjiBIM',
  eyebrow: 'ĐĂNG KÝ TƯ VẤN THÀNH CÔNG',
  headline: 'YÊU CẦU TƯ VẤN ENJIBIM ĐÃ ĐƯỢC GHI NHẬN',
  subtitlePrefix: 'Cảm ơn ',
  subtitleSuffix: ' đã kết nối với enjiBIM! Chuyên viên CIC đã tiếp nhận thông tin của bạn.',
  subtitleNoName: 'Cảm ơn bạn đã kết nối với enjiBIM! Yêu cầu của bạn đã được hệ thống CIC ghi nhận.',
  optionLabel: 'Nhu cầu đã chọn',
  secondaryOptionLabel: 'Hạng mục',
  stepsHeading: 'Thực hiện theo các bước dưới đây để tiếp tục:',
  steps: [
    {
      lead: 'Kiểm tra email xác nhận',
      text: ' – Thông tin tóm tắt và mã tham chiếu yêu cầu đã được lưu cho lượt đăng ký của bạn.',
    },
    {
      lead: 'Chuyên viên CIC liên hệ trực tiếp',
      text: ' – Đội ngũ tư vấn sẽ trao đổi qua điện thoại hoặc email theo đúng nhu cầu bạn đã lựa chọn.',
    },
    {
      lead: 'Đề xuất phương án phù hợp',
      text: ' – Nhận tư vấn lộ trình triển khai BIM, khả năng tương thích DWG/IFC và giải đáp kỹ thuật chi tiết.',
    },
    {
      lead: 'Khám phá tài liệu trực tuyến',
      text: ' – Trong lúc chờ liên hệ, bạn có thể xem thêm ',
      linkLabel: 'tính năng & quy trình làm việc của enjiBIM',
      linkHref: '/#features',
    },
  ],
  optionOverrides: {
    'Tư vấn bản quyền': {
      subtitleNote: 'Bộ phận kinh doanh giải pháp BIM sẽ chuẩn bị phương án bản quyền phù hợp quy mô đơn vị.',
      steps: [
        {
          lead: 'Kiểm tra email xác nhận',
          text: ' – Lưu mã tham chiếu để thuận tiện đối chiếu khi chuyên viên CIC liên hệ.',
        },
        {
          lead: 'Trao đổi quy mô và hình thức cấp phép',
          text: ' – Chuyên viên sẽ rà soát số lượng người dùng và hạ tầng phần cứng:',
          subItems: [
            'Tư vấn lựa chọn bản quyền cho cá nhân, studio hoặc doanh nghiệp tư vấn.',
            'Định hướng gói kết hợp enjiBIM và enjiCAD (enjiADC) nếu đơn vị dùng song song 2D/3D.',
          ],
        },
        {
          lead: 'Nhận báo giá và chính sách hỗ trợ',
          text: ' – CIC gửi đề xuất chi tiết kèm chính sách đào tạo và đồng hành kỹ thuật.',
        },
        {
          lead: 'Trải nghiệm thực tế trước khi quyết định',
          text: ' – Bạn có thể ',
          linkLabel: 'đăng ký dùng thử miễn phí 30 ngày',
          linkHref: '/#trialdialog',
        },
      ],
    },
    'Demo sản phẩm': {
      subtitleNote: 'Kỹ sư ứng dụng BIM sẽ chuẩn bị nội dung demo bám sát dự án của bạn.',
      steps: [
        {
          lead: 'Kiểm tra email xác nhận lịch hẹn',
          text: ' – Yêu cầu demo sản phẩm đã được chuyển tới bộ phận kỹ thuật enjiBIM.',
        },
        {
          lead: 'Thống nhất nội dung buổi demo 1:1',
          text: ' – Kỹ sư CIC sẽ liên hệ xác nhận khung giờ và kịch bản trình bày:',
          subItems: [
            'Quy trình dựng mô hình kiến trúc, thiết kế nội thất và trực quan hóa 3D.',
            'Đồng bộ hồ sơ kỹ thuật 2D/3D và trao đổi dữ liệu DWG/IFC đa nền tảng.',
          ],
        },
        {
          lead: 'Tham gia buổi demo trực tuyến hoặc trực tiếp',
          text: ' – Giải đáp câu hỏi thực tế ngay trên tệp mẫu và quy trình của đơn vị.',
        },
        {
          lead: 'Nhận bộ dùng thử sau buổi demo',
          text: ' – Hoặc đăng ký trước tại ',
          linkLabel: 'trang đăng ký dùng thử 30 ngày',
          linkHref: '/#trialdialog',
        },
      ],
    },
    'Đăng ký dùng thử': {
      subtitleNote: 'Bộ phận kỹ thuật CIC sẽ gửi liên kết tải bộ cài dùng thử miễn phí 30 ngày kèm hướng dẫn kích hoạt.',
      steps: [
        {
          lead: 'Kiểm tra email xác nhận dùng thử',
          text: ' – Thông tin yêu cầu bản dùng thử enjiBIM 30 ngày đã được hệ thống CIC ghi nhận.',
        },
        {
          lead: 'Cấp bộ cài đặt & hướng dẫn kích hoạt',
          text: ' – Chuyên viên CIC sẽ liên hệ xác nhận nhu cầu và hỗ trợ cài đặt:',
          subItems: [
            'Gửi đường dẫn bộ cài enjiBIM Windows 64-bit chính thức kèm hướng dẫn từng bước.',
            'Hỗ trợ kiểm tra cấu hình máy (RAM, card đồ họa OpenGL/DirectX) để chạy mượt mô hình 3D.',
          ],
        },
        {
          lead: 'Điền thêm hồ sơ dùng thử nhanh (nếu cần)',
          text: ' – Bạn có thể bổ sung chức danh và lĩnh vực qua ',
          linkLabel: 'biểu mẫu dùng thử 30 ngày',
          linkHref: '/#trialdialog',
        },
        {
          lead: 'Đọc trước tài liệu thao tác cơ bản',
          text: ' – Khám phá sẵn quy trình dự án, Layers và Styles tại ',
          linkLabel: 'trình đọc tài liệu online',
          linkHref: '/reader.html',
        },
      ],
    },
    'Hỗ trợ kỹ thuật': {
      subtitleNote: 'Yêu cầu hỗ trợ đã được gán mã ưu tiên cho đội ngũ kỹ thuật CIC.',
      steps: [
        {
          lead: 'Ghi nhận mã tham chiếu hỗ trợ',
          text: ' – Thông tin liên hệ và nội dung cần hỗ trợ đã sẵn sàng để kỹ thuật viên tra cứu.',
        },
        {
          lead: 'Kỹ thuật viên CIC liên hệ xử lý',
          text: ' – Hỗ trợ các đầu việc kỹ thuật chuyên sâu:',
          subItems: [
            'Hướng dẫn cài đặt, cấu hình phần cứng và kích hoạt bản quyền enjiBIM.',
            'Tư vấn nhập/xuất dữ liệu DWG, IFC, tổ chức lớp (Layers) và cấu kiện tham số.',
          ],
        },
        {
          lead: 'Kiểm tra tài liệu tra cứu nhanh',
          text: ' – Bạn có thể xem lại ',
          linkLabel: 'câu hỏi thường gặp (FAQ)',
          linkHref: '/#faq',
        },
      ],
    },
  },
  fallbackTitle: 'Chưa nhận được phản hồi từ CIC?',
  fallbackBodyBeforeLink: 'Vui lòng kiểm tra thêm thư mục Spam/Quảng cáo hoặc truy cập website ',
  fallbackBodyAfterLink: ' để kết nối trực tiếp với bộ phận chăm sóc khách hàng.',
  fallbackSignOff: 'Trân trọng đồng hành cùng dự án của bạn — Đội ngũ enjiBIM & CIC!',
  gateEyebrow: 'KẾT NỐI VỚI ENJIBIM',
  gateTitle: 'Đăng ký tư vấn giải pháp enjiBIM',
  gateMessage: 'Vui lòng điền biểu mẫu tư vấn trên trang chủ để nhận phản hồi cá nhân hóa từ đội ngũ CIC.',
  gateCtaLabel: 'Đến biểu mẫu tư vấn',
  gateCtaHref: '/#contact',
  resourcesHeading: 'Trong lúc chờ đợi, khám phá thêm về enjiBIM:',
  resources: [
    {
      id: 'res-manual',
      icon: 'manual',
      title: 'Tài liệu hướng dẫn',
      description: 'Mở nhanh trình đọc tài liệu tổng quan enjiBIM với mục lục theo từng chủ đề BIM.',
      ctaLabel: 'Xem tài liệu →',
      href: '/#support',
    },
    {
      id: 'res-features',
      icon: 'features',
      title: 'Tính năng thiết kế',
      description: 'Tìm hiểu công cụ kiến trúc, nội thất, đồng bộ hồ sơ và trực quan hóa không gian.',
      ctaLabel: 'Xem tính năng →',
      href: '/#features',
    },
    {
      id: 'res-trial',
      icon: 'trial',
      title: 'Dùng thử miễn phí 30 ngày',
      description: 'Đăng ký trải nghiệm đầy đủ quy trình BIM thực tế trên hạ tầng phần mềm chính thức.',
      ctaLabel: 'Đăng ký dùng thử →',
      href: '/#trialdialog',
    },
  ],
};

export const SUPPORT_DOC_VARIANT_VI: ThankYouVariantCopy = {
  documentTitle: 'Tài liệu hướng dẫn đã sẵn sàng | enjiBIM',
  eyebrow: 'TRUNG TÂM HỖ TRỢ TÀI LIỆU',
  headline: 'TÀI LIỆU HƯỚNG DẪN ENJIBIM ĐÃ SẴN SÀNG',
  subtitlePrefix: 'Cảm ơn ',
  subtitleSuffix: ' đã đăng ký! Quyền truy cập trình đọc tài liệu online đã được mở cho phiên của bạn.',
  subtitleNoName: 'Quyền truy cập trình đọc tài liệu hướng dẫn enjiBIM online đã được kích hoạt.',
  optionLabel: 'Tài liệu đã chọn',
  secondaryOptionLabel: 'Tình trạng sử dụng',
  primaryCta: {
    label: 'Mở trình đọc tài liệu online →',
    href: '/reader.html',
  },
  stepsHeading: 'Hướng dẫn khai thác nhanh tài liệu enjiBIM:',
  steps: [
    {
      lead: 'Mở trình đọc PDF trực tuyến',
      text: ' – Nhấn nút cam ở trên để truy cập ngay ',
      linkLabel: 'trình đọc tài liệu enjiBIM 16 trang',
      linkHref: '/reader.html',
    },
    {
      lead: 'Tra cứu nhanh theo Mục lục & Từ khóa',
      text: ' – Tận dụng thanh công cụ bên trái trong trình đọc:',
      subItems: [
        'Nhảy thẳng tới từng chuyên mục: Khái niệm BIM, Layers, Cấu kiện tham số, Styles.',
        'Dùng ô Tìm kiếm tiếng Anh (BIM, wall, layout, render) để lọc đúng trang cần xem.',
      ],
    },
    {
      lead: 'Kết hợp thực hành trên phần mềm',
      text: ' – Nếu chưa có bộ cài, bạn có thể ',
      linkLabel: 'đăng ký dùng thử miễn phí 30 ngày',
      linkHref: '/#trialdialog',
    },
    {
      lead: 'Nhận tài liệu đầy đủ từ kỹ thuật viên',
      text: ' – Đội ngũ CIC sẽ gửi bổ sung tài liệu chuyên sâu khi bạn cần triển khai dự án thực tế.',
    },
  ],
  optionOverrides: {
    'Đang dùng thử': {
      subtitleNote: 'Bạn đang trong giai đoạn dùng thử — kết hợp đọc mục Layers, Styles và thực hành trực tiếp.',
      steps: [
        {
          lead: 'Mở ngay trình đọc tài liệu online',
          text: ' – Truy cập trực tiếp tại ',
          linkLabel: 'trình đọc hướng dẫn enjiBIM',
          linkHref: '/reader.html',
        },
        {
          lead: 'Ưu tiên xem các chủ đề thực hành nhanh',
          text: ' – Tập trung những mục quan trọng cho bản dùng thử 30 ngày:',
          subItems: [
            'Tổ chức dữ liệu dự án, quản lý Layers và Styles đối tượng.',
            'Quy trình đồng bộ mặt bằng, mặt cắt và trích xuất góc nhìn Perspective.',
          ],
        },
        {
          lead: 'Gặp vướng mắc khi thao tác dùng thử?',
          text: ' – Gửi yêu cầu cho kỹ thuật viên tại ',
          linkLabel: 'biểu mẫu hỗ trợ trên trang chủ',
          linkHref: '/#contact',
        },
      ],
    },
    'Đã sử dụng bản quyền': {
      subtitleNote: 'Tài liệu tham khảo nhanh dành cho người dùng bản quyền chính thức của CIC.',
      steps: [
        {
          lead: 'Mở trình đọc tài liệu tra cứu nhanh',
          text: ' – Xem các chương tổng quan và khái niệm chuẩn hóa tại ',
          linkLabel: 'trình đọc online',
          linkHref: '/reader.html',
        },
        {
          lead: 'Đề xuất tài liệu đào tạo đội ngũ',
          text: ' – Nếu doanh nghiệp cần bộ tài liệu chi tiết hoặc đào tạo theo phòng ban:',
          subItems: [
            'Chuyên viên kỹ thuật CIC hỗ trợ bàn giao trọn bộ hướng dẫn theo phiên bản đang sử dụng.',
            'Hỗ trợ chuẩn hóa template hồ sơ và cấu kiện cho đơn vị.',
          ],
        },
        {
          lead: 'Liên hệ kênh hỗ trợ khách hàng bản quyền',
          text: ' – Kết nối trực tiếp qua ',
          linkLabel: 'mục liên hệ kỹ thuật CIC',
          linkHref: '/#contact',
        },
      ],
    },
  },
  fallbackTitle: 'Cần thêm bộ tài liệu đầy đủ hoặc hướng dẫn theo chuyên đề?',
  fallbackBodyBeforeLink: 'Liên hệ đội ngũ CIC qua ',
  fallbackBodyAfterLink: ' để nhận hỗ trợ trực tiếp hoặc lịch hướng dẫn chuyên sâu cho nhóm thiết kế.',
  fallbackSignOff: 'Chúc bạn đọc tài liệu thuận tiện và làm chủ nhanh quy trình enjiBIM!',
  gateEyebrow: 'TRUNG TÂM HỖ TRỢ',
  gateTitle: 'Đăng ký đọc tài liệu hướng dẫn enjiBIM',
  gateMessage: 'Vui lòng điền thông tin tại Trung tâm hỗ trợ để mở quyền truy cập trình đọc tài liệu online.',
  gateCtaLabel: 'Đến Trung tâm hỗ trợ',
  gateCtaHref: '/#support',
  resourcesHeading: 'Tiếp tục khám phá hệ sinh thái tài nguyên enjiBIM:',
  resources: [
    {
      id: 'res-open-reader',
      icon: 'manual',
      title: 'Trình đọc hướng dẫn PDF',
      description: 'Đọc liên tục 16 trang bản trích chuẩn với phóng to/thu nhỏ và tìm kiếm từ khóa.',
      ctaLabel: 'Mở trình đọc ngay →',
      href: '/reader.html',
    },
    {
      id: 'res-trial',
      icon: 'trial',
      title: 'Dùng thử enjiBIM 30 ngày',
      description: 'Thực hành song song các lệnh mô hình hóa và trình bày bản vẽ ngay trên máy cá nhân.',
      ctaLabel: 'Đăng ký dùng thử →',
      href: '/#trialdialog',
    },
    {
      id: 'res-versions',
      icon: 'versions',
      title: 'Cập nhật phiên bản mới',
      description: 'Theo dõi các cải tiến công nghệ BIM mới nhất do CIC phân phối tại Việt Nam.',
      ctaLabel: 'Xem phiên bản →',
      href: '/#versions',
    },
  ],
};
