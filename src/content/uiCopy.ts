export type Locale = 'vi';

export const ENABLED_LOCALES: readonly Locale[] = ['vi'];

export interface UiCopy {
  common: {
    openMenuLabel: string;
    closeMenuLabel: string;
    mainNavAriaLabel: string;
    backToTopLabel: string;
    mobileConsultLabel: string;
    mobileDocsLabel: string;
    mobileTrialLabel: string;
    mobileBarAriaLabel: string;
    floatingTrialLabel: string;
    closeLabel: string;
    submittingLabel: string;
    requiredHintError: string;
    consentRequiredError: string;
    submitErrorFallback: string;
    previewSubmittedNote: string;
  };
  formLabels: {
    fullName: string;
    fullNamePlaceholder: string;
    phone: string;
    phonePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    company: string;
    companyPlaceholder: string;
    companyOrPersonalPlaceholder: string;
    need: string;
    jobTitle: string;
    jobTitlePlaceholder: string;
    useCase: string;
    useCasePlaceholder: string;
    resource: string;
    resourcePlaceholder: string;
    userStatus: string;
    userStatusPlaceholder: string;
  };
  gallery: {
    prevImageLabel: string;
    nextImageLabel: string;
    zoomImagePrefix: string;
    lightboxAriaLabel: string;
    closeLightboxLabel: string;
    overviewZoomHint: string;
  };
  thankYou: {
    downloadButtonLabel: string;
    referenceCodeLabel: string;
    osLabel: string;
    versionLabel: string;
    fileSizeLabel: string;
    requirementsLabel: string;
    previewBannerNote: string;
  };
  reader: {
    sidebarBtnLabel: string;
    findBtnLabel: string;
    tocTabLabel: string;
    searchTabLabel: string;
    tocHeading: string;
    tocSub: string;
    chaptersHeading: string;
    chaptersSub: string;
    searchHeading: string;
    searchSub: string;
    searchPlaceholder: string;
    searchButtonLabel: string;
    pagesUnit: string;
    searchInitialPrefix: string;
    searchInitialSuffix: string;
    tocEmptyNote: string;
    searchNoResults: string;
    loadingStatus: string;
    renderErrorStatus: string;
    loadErrorStatus: string;
    zoomFitLabel: string;
    zoomPageLabel: string;
    fullscreenEnterLabel: string;
    fullscreenExitLabel: string;
    footerRightLabel: string;
    outsideSamplePrefix: string;
    outsideSampleSuffix: string;
    toolbarAriaLabel: string;
    pageInputAriaLabel: string;
    prevPageLabel: string;
    nextPageLabel: string;
    zoomSelectAriaLabel: string;
    zoomInLabel: string;
    zoomOutLabel: string;
    stageAriaLabel: string;
    closeDrawerLabel: string;
    pageLabel: string;
    originalPageLabel: string;
    resultCountLabel: string;
    searchingPageLabel: string;
    loadingDataLabel: string;
    showingPageLabel: string;
    searchDonePrefix: string;
    searchDoneMid: string;
    searchDoneSuffix: string;
    searchPartialError: string;
    initErrorFooter: string;
  };
}

const UI_COPY_BY_LOCALE: Record<Locale, UiCopy> = {
  vi: {
    common: {
      openMenuLabel: 'Mở menu',
      closeMenuLabel: 'Đóng menu',
      mainNavAriaLabel: 'Điều hướng chính',
      backToTopLabel: 'Lên đầu trang',
      mobileConsultLabel: 'Tư vấn',
      mobileDocsLabel: 'Tài liệu',
      mobileTrialLabel: 'Dùng thử',
      mobileBarAriaLabel: 'Thao tác nhanh',
      floatingTrialLabel: 'Dùng thử 30 ngày',
      closeLabel: 'Đóng',
      submittingLabel: 'Đang gửi thông tin…',
      requiredHintError: 'Vui lòng điền đầy đủ các trường bắt buộc.',
      consentRequiredError: 'Vui lòng xác nhận đồng ý cung cấp thông tin.',
      submitErrorFallback: 'Không thể gửi đăng ký lúc này. Vui lòng thử lại sau.',
      previewSubmittedNote: 'Chế độ xem trước CMS: đã kiểm tra luồng thành công (không gửi lead thật về ERP).',
    },
    formLabels: {
      fullName: 'Họ và tên *',
      fullNamePlaceholder: 'Nguyễn Văn A',
      phone: 'Điện thoại *',
      phonePlaceholder: 'Số điện thoại',
      email: 'Email *',
      emailPlaceholder: 'name@company.vn',
      company: 'Đơn vị',
      companyPlaceholder: 'Tên công ty',
      companyOrPersonalPlaceholder: 'Tên công ty / Cá nhân',
      need: 'Nhu cầu',
      jobTitle: 'Chức danh',
      jobTitlePlaceholder: 'Chọn chức danh',
      useCase: 'Nhu cầu sử dụng',
      useCasePlaceholder: 'Chọn nhu cầu sử dụng',
      resource: 'Nội dung quan tâm *',
      resourcePlaceholder: 'Chọn tài liệu',
      userStatus: 'Tình trạng sử dụng',
      userStatusPlaceholder: 'Chọn tình trạng',
    },
    gallery: {
      prevImageLabel: 'Ảnh trước',
      nextImageLabel: 'Ảnh tiếp theo',
      zoomImagePrefix: 'Xem ảnh kích thước lớn:',
      lightboxAriaLabel: 'Xem ảnh enjiBIM',
      closeLightboxLabel: 'Đóng ảnh',
      overviewZoomHint: 'Xem ảnh giao diện enjiBIM kích thước lớn',
    },
    thankYou: {
      downloadButtonLabel: 'Tải bộ cài enjiBIM',
      referenceCodeLabel: 'Mã tham chiếu',
      osLabel: 'Hệ điều hành',
      versionLabel: 'Phiên bản',
      fileSizeLabel: 'Dung lượng',
      requirementsLabel: 'Cấu hình đề nghị',
      previewBannerNote: 'Đang hiển thị ở chế độ xem trước CMS.',
    },
    reader: {
      sidebarBtnLabel: '☰ Mục lục',
      findBtnLabel: '⌕ Tìm kiếm',
      tocTabLabel: 'Mục lục',
      searchTabLabel: 'Tìm kiếm',
      tocHeading: 'Nội dung bản đọc thử',
      tocSub: 'Chọn một mục để mở trang tương ứng.',
      chaptersHeading: 'Các chương tài liệu gốc',
      chaptersSub: 'Bản trích chỉ có một đoạn của chương 2. Các chương khác chưa có trong bản đọc thử.',
      searchHeading: 'Tìm kiếm trong PDF',
      searchSub: 'Tìm bằng từ khóa tiếng Anh, ví dụ: wall, BIM, layout, render.',
      searchPlaceholder: 'Nhập từ khóa...',
      searchButtonLabel: 'Tìm',
      pagesUnit: 'trang',
      searchInitialPrefix: 'Tìm trong',
      searchInitialSuffix: 'trang của tài liệu.',
      tocEmptyNote: 'Tài liệu chưa có mục lục nhúng. Bạn có thể cuộn trực tiếp hoặc dùng ô Tìm kiếm.',
      searchNoResults: 'Không tìm thấy từ khóa trong tài liệu.',
      loadingStatus: 'Đang mở tài liệu…',
      renderErrorStatus: 'Không thể hiển thị trang. Hãy thử lại.',
      loadErrorStatus: 'Trình đọc chưa tải được. Hãy thử tải lại trang.',
      zoomFitLabel: 'Vừa chiều rộng',
      zoomPageLabel: 'Vừa trang',
      fullscreenEnterLabel: '⛶ Toàn màn hình',
      fullscreenExitLabel: '⛶ Thoát toàn màn hình',
      footerRightLabel: 'Chế độ đọc online',
      outsideSamplePrefix: 'Trang ',
      outsideSampleSuffix: ' chưa có trong bản đọc thử. Bản hiện tại gồm trang mục lục và trang gốc 328–342.',
      toolbarAriaLabel: 'Công cụ đọc PDF',
      pageInputAriaLabel: 'Số trang trong bản đọc thử',
      prevPageLabel: 'Trang trước',
      nextPageLabel: 'Trang tiếp theo',
      zoomSelectAriaLabel: 'Mức thu phóng',
      zoomInLabel: 'Phóng to',
      zoomOutLabel: 'Thu nhỏ',
      stageAriaLabel: 'Nội dung PDF',
      closeDrawerLabel: 'Đóng bảng điều hướng',
      pageLabel: 'Trang',
      originalPageLabel: 'Trang gốc',
      resultCountLabel: 'kết quả',
      searchingPageLabel: 'Đang tìm trang',
      loadingDataLabel: 'Đang tải dữ liệu tài liệu',
      showingPageLabel: 'Đang hiển thị trang',
      searchDonePrefix: 'kết quả trên',
      searchDoneMid: 'trang',
      searchDoneSuffix: 'Chọn kết quả để mở trang.',
      searchPartialError: 'Một số trang không đọc được văn bản.',
      initErrorFooter: 'Không thể khởi tạo PDF',
    },
  },
};

export function getUiCopy(locale: Locale = 'vi'): UiCopy {
  return UI_COPY_BY_LOCALE[locale] || UI_COPY_BY_LOCALE.vi;
}
