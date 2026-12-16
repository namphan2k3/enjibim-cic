# Kiểm kê thiết kế thuần & Ánh xạ Component — enjiBIM

Tài liệu này kiểm kê toàn bộ giao diện, hành vi tương tác, CSS design tokens, tài nguyên bị thiếu và rủi ro nội dung trong hai file thiết kế thuần hiện có ([`index.html`](../index.html) và [`reader.html`](../reader.html)), đồng thời ánh xạ sang cấu trúc React + TypeScript và CMS Schema (`enjibim-v1`).

---

## 1. Kiểm kê cấu trúc `index.html` & Ánh xạ React Component

File `index.html` (151.464 bytes, 126 dòng) gồm **1 Header, 10 Section, 1 Footer và 3 Dialog**. Dưới đây là bảng ánh xạ chi tiết sang thư mục `src/components/`:

| # | Phần tử gốc trong `index.html` | Component React đề xuất | Dữ liệu & Hành vi tương tác cần bảo toàn |
|---|---|---|---|
| 1 | `<header class="top">` | `Navbar.tsx` | Sticky top bar (`77px`), logo enjiBIM, 6 liên kết neo (`#exchange`, `#overview`, `#features`, `#trialdialog`, `#products`, `#support`), CTA desktop `"Đăng ký tư vấn"` (`#contact`), nút hamburger `☰` cho mobile (`<= 720px`). *(Mở rộng thêm bộ chuyển ngôn ngữ nếu kích hoạt `vi/en/cn`.)* |
| 2 | `<section class="hero hero-overlay">` | `HeroSection.tsx` | Full-bleed ảnh nền + lớp phủ gradient tối (`hero-shade`), kicker `"GIẢI PHÁP THIẾT KẾ BIM"`, H1 2 dòng (`"Thiết kế thông minh."` / `"Kiến tạo chính xác."`), mô tả ngắn, 2 nút CTA (`"Dùng thử miễn phí 30 ngày"` mở TrialModal & `"Khám phá tính năng →"`), 3 topic pills (`Thiết kế kiến trúc`, `Mô hình hóa`, `Hồ sơ công trình`), credit ảnh Pexels. Animation zoom-out ảnh nền `2.3s` + stagger text entrance. |
| 3 | `<section id="exchange">` | `ExchangeSection.tsx` + `DataFlowDiagram.tsx` | Layout 2 cột: Trái là sơ đồ SVG `viewBox="0 0 660 660"` gồm **16 node định dạng** quanh tâm là logo enjiBIM; Phải là tiêu đề, mô tả *"hơn 50 định dạng tệp"*, 3 khối có dấu `✓` (**Nhập dữ liệu**, **Xuất dữ liệu**, **Định dạng liên kết**) và `spec-note`. Có `IntersectionObserver` kích hoạt animation từng đường nối + hạt dữ liệu `.flow-packet` chạy qua lại, hover node/line nổi bật màu cam, và nút `"↻ Xem lại hiệu ứng"`. |
| 4 | `<div class="strip">` | `WorkflowStrip.tsx` | Thanh 4 cột (`01 Thiết kế kiến trúc`, `02 Mô hình 3D`, `03 Triển khai hồ sơ`, `04 Trao đổi dữ liệu`), chuyển 2×2 trên mobile `<= 720px`. |
| 5 | `<section id="overview">` | `OverviewSection.tsx` | Split 2 cột: giới thiệu *"Một quy trình thiết kế, nhiều khả năng ứng dụng"* + `<figure class="enji-overview-shot">` hiển thị `/enjibim/4.png` với con trỏ `zoom-in`, hỗ trợ click và `Enter`/`Space` mở `ImageLightbox`. |
| 6 | `<section id="features">` | `FeaturesGallerySection.tsx` + `ImageLightbox.tsx` | Lưới 2×2 gồm **4 card gallery tương tác** (xem bảng chi tiết mục 1.1). Mỗi card có: ảnh chính bấm để mở Lightbox, nút `‹`/`›`, dãy thumbnail `aria-pressed`, bộ đếm `1 / N`, caption động, hiệu ứng lật `.enji-flip`, vuốt ngang `touchstart`/`touchend` (ngưỡng `45px`), link `"Yêu cầu demo →"` (`#contact`). |
| 7 | `<section id="products">` | `EcosystemSection.tsx` | Lưới 2 card hệ sinh thái `enji`: **enjiCAD** (logo, mô tả, link `https://enjicad.vn/`) và **enjiADC** (icon `/enjiadc.ico` + wordmark `enjiADC`, badge `enjiCAD + enjiBIM`, trạng thái `"Trang giới thiệu đang cập nhật"`). |
| 8 | `<section id="support">` | `SupportSection.tsx` | 2 card lớn: (1) **Hướng dẫn sử dụng enjiBIM** với minh họa bìa sách nghiêng `-7deg`, orbit SVG, tag `PDF · Đọc thử 16 trang`, nút mở `SupportDocModal` (hoặc điều hướng thẳng `/reader.html` nếu đã xác thực trong session); (2) **Video tổng quan enjiBIM** với khung 16:9 nhúng YouTube công khai (hiện là placeholder chờ URL thật). Phía dưới có 2 shortcut (`#versions`, `#faq`) và banner `"Cần hỗ trợ trực tiếp?"` tự đặt `need = "Hỗ trợ kỹ thuật"` ở form `#contact`. |
| 9 | `<section id="versions">` | `VersionsSection.tsx` | Card phiên bản `VERSION 2027`, ngày `18/09/2026 · Website CIC`, mô tả và liên kết bài viết trên `cic.com.vn`. |
| 10 | `<section id="contact">` | `ContactSection.tsx` | Banner ảnh nền full-width + lớp phủ tối + form `lead_type=consultation`: Họ và tên\*, Điện thoại\*, Email\*, Đơn vị, Nhu cầu (`Tư vấn bản quyền`, `Demo sản phẩm`, `Hỗ trợ kỹ thuật`), checkbox consent, các trường ẩn UTM (`utm_source/medium/campaign/content/term`, `landing_url`, `referrer`, `submitted_at`). |
| 11 | `<section id="faq">` | `FaqSection.tsx` | 6 câu hỏi accordion `<details>/<summary>` (định nghĩa enjiBIM, khác biệt CAD 2D, dùng lại DWG, trao đổi IFC/DWG, dùng thử, chi phí & hỗ trợ). Câu 5 mở `TrialModal`, câu 6 cuộn `#contact`. |
| 12 | `<footer class="footer">` | `Footer.tsx` | Logo enjiBIM, tên đầy đủ `CIC – Công ty Cổ phần Công nghệ và Tư vấn CIC`, link `www.cic.com.vn`. *(Cần gỡ nhãn prototype và bổ sung thông tin văn phòng/hotline chuẩn CIC giống `cic-ldp-enjicad`.)* |
| 13 | `<dialog id="trialdialog">` | `TrialModal.tsx` | Modal đăng ký dùng thử 30 ngày: Họ tên\*, SĐT\*, Email\*, Công ty/Đơn vị\*, Chức danh (6 lựa chọn), Nhu cầu sử dụng (5 lựa chọn), consent. Khi gửi `POST /api/trial` thành công → lưu phiên `sessionStorage` → chuyển sang trang cảm ơn `/cam-on/` (`thank-you.html`). |
| 14 | `<dialog id="docdialog">` | `SupportDocModal.tsx` | Modal đăng ký đọc tài liệu online: Họ tên\*, SĐT\*, Email\*, Công ty/Đơn vị\*, Nội dung quan tâm\* (`enjibim-manual`), Tình trạng sử dụng (4 lựa chọn), consent. |
| 15 | `<dialog id="enjiLightbox">` | `ImageLightbox.tsx` | Lightbox xem ảnh lớn (`max-width: 1250px`), hỗ trợ nút `‹`/`›`, phím `ArrowLeft`/`ArrowRight`/`Escape`, đóng khi click backdrop. |

### 1.1. Chi tiết bộ dữ liệu 16 Node Data Flow & 4 Card Gallery

- **16 node trong `#exchange`**:
  1. `Revit (RVT / RFA)` · 2. `SketchUp (SKP)` · 3. `AutoCAD (DWG / DXF)` · 4. `buildingSMART (IFC)` · 5. `3ds Max (3DS / FBX)` · 6. `Wavefront (OBJ)` · 7. `Cinema 4D (C4D / FBX)` · 8. `Dữ liệu đám mây điểm (PLY / E57 / RCP)` · 9. `Hình ảnh (PNG / JPG)` · 10. `PDF (PDF / PDF3D)` · 11. `Google Earth (KMZ)` · 12. `Excel (XLSX / XLS)` · 13. `VRML (WRL)` · 14. `Stereolithography (STL)` · 15. `Artlantis (ATL)` · 16. `Green Building (gbXML)`
- **4 card trong `#features` (dùng `/enjibim/1.png` – `10.png`)**:
  - **Thiết kế kiến trúc**: `3` (Mô hình kiến trúc 3D), `1` (Công cụ thiết kế cửa), `2` (Thiết kế cầu thang), `6` (Thông số cấu kiện).
  - **Thiết kế nội thất**: `7` (Thiết kế không gian nội thất), `10` (Bố trí mặt bằng và nội thất 3D), `8` (Giao diện thiết kế và trực quan hóa).
  - **Triển khai hồ sơ kỹ thuật**: `9` (Hồ sơ bản vẽ và quản lý lớp), `6` (Thiết lập thông số kỹ thuật).
  - **Trực quan hóa thiết kế**: `4` (Mô hình công trình và giao diện phần mềm), `5` (Hiển thị và kiểm tra mô hình), `8` (Trực quan hóa không gian nội thất), `10` (Mặt bằng và phối cảnh nội thất).

---

## 2. Kiểm kê trang trình đọc tài liệu `reader.html`

File `reader.html` (21.752 bytes, 40 dòng) là một **Online PDF Reader chuyên biệt**, tách riêng hoàn toàn khỏi landing page chính, với các tính năng cần chuyển sang module `src/reader/`:

1. **Gate truy cập (`#gate` vs `#workspace`)**:
   - Hiện tại kiểm tra `sessionStorage.getItem('enjibim_manual_demo') === '1'`. Nếu chưa có cờ, hiển thị card yêu cầu quay về `/#support`.
   - Khi nâng cấp lên production: sau khi `SupportDocModal` gửi lead thành công về ERP (`/api/support-doc`), backend trả token/xác nhận để client mở `/reader.html` (hoặc cấp signed URL tải PDF từ server).
2. **Engine PDF (`pdfjs-dist`)**:
   - Bản thuần đang import `https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs`, worker, `standard_fonts/`, và `cmaps/` từ `cdn.jsdelivr.net`, tải `/manual-demo.pdf` với `disableAutoFetch: true`, `disableStream: true`, `rangeChunkSize: 65536`, `isEvalSupported: false`.
   - **Kế hoạch chuẩn hóa**: cài `pdfjs-dist` qua npm và serve local từ `/pdfjs/` để không phụ thuộc CDN bên thứ ba, giảm lỗi mạng tại doanh nghiệp và tuân thủ CSP.
3. **Toolbar & Điều khiển Stage**:
   - Ẩn/hiện Sidebar (`#side`), chuyển nhanh tab Tìm kiếm (`#find`), điều hướng trang (`#prev`, `#next`, input số trang `#page`), chọn zoom (`fit` vừa chiều rộng, `page` vừa trang, `50%`–`300%`, nút `−`/`+` theo bậc), nút Toàn màn hình (`requestFullscreen()` kèm fallback CSS `.immersive`).
   - Render canvas sắc nét theo `dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(16_000_000 / (vp.width * vp.height)))`, có hủy render task cũ (`activeTask.cancel()`) khi user lật trang nhanh.
   - Phím tắt `ArrowLeft`/`ArrowRight` (khi không focus input), `Escape` thoát chế độ `immersive`, tự động render lại khi resize (debounce `160ms`).
4. **Sidebar 2 Tab (Drawer overlay trên mobile `<= 720px`)**:
   - **Tab Mục lục**: 12 mục tiếng Việt ánh xạ tới trang (1..16), offset `topicY` (tọa độ Y để cuộn đúng đoạn văn trong trang!) và số trang gốc (`1`, `328`–`342`). Kèm danh sách tham khảo **8 chương tài liệu gốc** (`29`, `323`, `1495`, `1598`, `1624`, `1682`, `1912`, `2085`).
   - **Tab Tìm kiếm**: quét `page.getTextContent()` (có `Map` cache theo số trang), hiển thị số kết quả mỗi trang kèm đoạn trích `<mark>` tô vàng từ khóa; bấm vào kết quả để nhảy tới trang.
5. **Hotspots tương tác trên Trang 1 (`addChapterLinks`)**:
   - Phủ 8 button trong suốt theo tỷ lệ tọa độ trên khổ 595×842pt của trang mục lục gốc: bấm chương 2 (`323`) nhảy tới trích đoạn trang 328; bấm 7 chương còn lại hiển thị `.toc-notice` giải thích phạm vi bản đọc thử.
6. **Chống hack lấy logo**:
   - Bản thuần có đoạn `<script>fetch('/index.html')...</script>` để trích logo base64 từ `index.html`. Khi đóng gói thành dự án chuẩn, thay bằng `<img src="/images/brand/logo-enjibim.svg">` trực tiếp.

---

## 2.1. Thiết kế trang Cảm ơn & Tải bộ cài (`thank-you.html` → `/cam-on/`)

Trang mới được bổ sung để phục vụ luồng **Dùng thử 30 ngày → Gửi lead → Trang cảm ơn tải file**:

1. **Chế độ Gate (chưa qua form `#trialdialog`)**:
   - Kiểm tra `sessionStorage.getItem('enjibim_trial_thanks')` (hoặc `?cms-preview=1` để CMS preview trực quan).
   - Nếu vào thẳng URL `/cam-on/` mà chưa đăng ký, hiển thị card thông báo mời quay lại `/#trialdialog` — **tuyệt đối không render `downloadUrl` trong DOM**.
2. **Chế độ Đã đăng ký thành công**:
   - Hiển thị lời cảm ơn theo tên người đăng ký, tóm tắt thông tin gói dùng thử 30 ngày & mã tham chiếu `submissionId`.
   - **Khu vực tải bộ cài (`TRIAL_THANKS.installers`)**:
     - Khi đã có bộ cài (`downloadUrl` là `https://...`): hiển thị thẻ thông số (phiên bản, hệ điều hành, dung lượng, SHA-256/cấu hình tối thiểu) và nút chính `"Tải bộ cài enjiBIM"` + hướng dẫn cài đặt nhanh.
     - Khi chưa cấu hình `downloadUrl` (`""`): hiển thị thông báo rõ ràng rằng CIC đã ghi nhận đăng ký và bộ phận kỹ thuật/CSKH sẽ gửi liên kết tải + hướng dẫn kích hoạt qua email/điện thoại.
   - **CTA bổ trợ**: Nút mở ngay tài liệu hướng dẫn online `/reader.html` (cấp sẵn phiên đọc tài liệu cho người vừa đăng ký dùng thử), hotline hỗ trợ cài đặt và nút quay về `/`.
3. **SEO & Tracking**:
   - Đặt `<meta name="robots" content="noindex,nofollow">`, server gửi kèm `X-Robots-Tag: noindex, nofollow`, loại trừ khỏi `sitemap.xml`.
   - Gắn data-attribute / custom event chuẩn (`enjibim_trial_thankyou_view`, `enjibim_installer_download_click`) để team Marketing gắn GA4 / Google Ads / Meta Pixel theo URL `/cam-on/`.

---

## 3. Design Tokens & Hệ thống chuyển động (Motion System)

### 3.1. Bảng màu & Typography

| Token trong thiết kế thuần | Giá trị | Ánh xạ Tailwind / CSS đích |
|---|---|---|
| `--orange` | `#f75e1c` | `brand-500` / `--enji-orange` (màu chủ đạo nút, badge, icon check, đường nối flow) |
| `--amber` | `#fd9511` | `brand-400` / gradient nhấn |
| `--red` | `#dd2a2c` | Cảnh báo lỗi form |
| `--ink` | `#32373b` | `ink` (màu chữ tiêu đề & thân bài chính) |
| `--muted` | `#637078` | Màu chữ mô tả phụ |
| `--line` | `#e4e7e9` | Đường viền card, header, footer |
| `--light` | `#f7f8fa` | `surface` (nền section xen kẽ) |
| Font stack | `'Segoe UI', Arial, sans-serif` (`reader.html` dùng `Arial, Helvetica, sans-serif`) | Đồng nhất font hệ thống hoặc bổ sung `Open Sans` / `Roboto` theo bộ nhận diện CIC (`cic-ldp-enjicad`) — cần giữ line-height & letter-spacing hợp lý để H1 2 dòng không bị xuống hàng sai trên 1280px–1440px |

### 3.2. Motion System (kết hợp ưu điểm của cả hai bên)

- Thiết kế thuần `index.html` dùng `.motion-ready` + `[data-motion="left|right|up|zoom|zoom-out"]` + `IntersectionObserver`.
- **Cải tiến theo `cic-ldp-enjicad`**: sử dụng cơ chế inline `<script>` ở `<head>` thêm class `fx-on` vào `<html>` **trước first paint** và tự gỡ sau `3500ms` nếu JS chính không chạy (`window.__enjiFx`), đồng thời dùng `MutationObserver` (trong `src/lib/motion.ts`) để các phần tử mới được đẩy từ CMS Live Preview vẫn kích hoạt animation mà không bị kẹt ở `opacity: 0`.
- Bảo toàn đầy đủ `@media (prefers-reduced-motion: reduce)` cho cả scroll reveal, hero zoom, data flow SVG và gallery flip.

---

## 4. Kiểm kê tài nguyên & Rủi ro nội dung

Toàn bộ tài nguyên ảnh, icon, PDF tham chiếu trong hai file thiết kế thuần đã được tải về từ `https://enjibim-demo.vercel.app/` (cùng ảnh nền Pexels và logo tách từ `index.html`) vào thư mục `public/` và kiểm tra hợp lệ định dạng tệp.

### 4.1. Bảng kiểm kê tài nguyên

| Tài nguyên tham chiếu trong HTML | Trạng thái hiện tại | Đường dẫn local đích | Ghi chú xử lý khi code React |
|---|---|---|---|
| `/enjibim/1.png` … `/enjibim/10.png` (10 ảnh) | **Đã tải về `public/`** *(nguồn `enjibim-demo.vercel.app`)* | `public/images/enjibim/1.png`..`10.png` | Dùng trong `OverviewSection`, `FeaturesGallerySection` & `ImageLightbox`; có thể nén thêm `.webp` nếu cần. |
| `/manual-demo.pdf` (16 trang, 1,73 MB) | **Đã tải về `public/`** *(nguồn `enjibim-demo.vercel.app`)* | `public/docs/manual-demo.pdf` | Nếu giữ path cũ `/manual-demo.pdf` hoặc chuyển sang `/docs/manual-demo.pdf`, đồng bộ lại trong `READER_CONFIG.pdfUrl`. |
| `/enjiadc.ico` (172 KB) | **Đã tải về `public/`** *(nguồn `enjibim-demo.vercel.app`)* | `public/enjiadc.ico` | Dùng cho favicon, header `reader.html` và card `enjiADC`. |
| Logo `enjiBIM` SVG & WebP mark (trích từ base64 trong `index.html`) | **Đã giải mã ra `public/`** | `public/images/brand/logo-enjibim.svg` (`13,4 KB`), `logo-enjibim-mark.webp` (`1,88 KB`) | Thay thế hoàn toàn 4 chuỗi base64 (~56 KB) và hack `fetch('/index.html')` ở `reader.html`. |
| 2 ảnh Pexels (`5845506`, `28286847`) | **Đã tải về `public/`** | `public/images/hero-architecture.jpg`, `public/images/contact-architecture.jpg` | Không còn hotlink Pexels trực tiếp khi build production. |
| Logo `enjiCAD` (`cic.com.vn` + fallback `static.ladipage.net`) | **Đã sao chép từ `cic-ldp-enjicad`** | `public/images/brand/logo-enjicad.png` | Xóa bỏ hoàn toàn fallback `ladipage.net`. |
| Ảnh chia sẻ OG/Twitter (`1200×630`) | **Chưa có** | `public/enjibim-share.png` | Tạo/thiết kế trước khi chạy `prerender.mjs` (Phase 0/2). |
| Video YouTube tổng quan enjiBIM | Đang hiển thị placeholder *"đang được cập nhật"* | Cấu hình qua `SUPPORT.videoCard` | Điền link YouTube vào CMS nếu có trước go-live, hoặc ẩn card video qua flag CMS. |

### 4.2. Rà soát thương hiệu & văn bản Prototype cần làm sạch trước Production

Trong 2 file thiết kế thuần còn tồn tại một số chuỗi mẫu cần chuẩn hóa và đưa vào `preflight-release.mjs` để chặn tự động:

1. **Chữ `GstarBIM` trong `reader.html` (dòng 22) và `index.html` (`#versions`)**:
   - `reader.html` mảng `chapters`: `"What's new in GstarBIM?"`, `"Learn GstarBIM"`, `"GstarBIM API"`, `"GstarBIM Javascript API (Developer)"`. Cần xác nhận với chủ sản phẩm: thay bằng `enjiBIM` hay giữ nguyên nếu tài liệu PDF mẫu tiếng Anh giữ nguyên tên gốc.
   - `index.html` phần `#versions`: nhắc *"Bài viết tham khảo về GstarBIM 2027 trên website CIC"* — nên có nội dung giới thiệu chính thức của `enjiBIM 2027` nếu đã phát hành bài viết riêng.
2. **Nhãn Prototype / Demo trên UI**:
   - Form `#lead`: `"Form minh họa, chưa kết nối hệ thống nhận lead."`
   - Form `#trialform`: `"Form minh họa · Chưa kết nối hệ thống nhận lead."`
   - Form `#supportform`: `"Điền thông tin để đọc tài liệu online. Bản demo chưa lưu thông tin khách hàng."` và `"Form demo · Chưa lưu thông tin khách hàng..."`
   - Footer: `"Prototype thiết kế · nội dung kỹ thuật chờ xác nhận"`
   - `reader.html`: `"Bản demo trích từ tài liệu mẫu..."` — Cần kiểm tra lại thông điệp hiển thị cho khách hàng thật khi go-live.

---

## 5. Đề xuất CMS Content Contract (`enjibim-v1`)

Kế thừa mô hình validate trong `cic-ldp-enjicad/shared/content-contract.js`, schema của `enjiBIM` (`schemaVersion: 1`, `template: 'enjibim-v1'`) sẽ quản lý các khối sau trong `defaults.vi.json` (và `en`/`cn` nếu bật):

```text
content
├── SEO                { title, description, image }
├── BRAND              { product, company, websiteLabel, websiteHref, logo, logoMark, adcIcon, footerNote }
├── NAV                { items: [{ id, label, href }], ctaLabel, ctaHref }
├── HERO               { eyebrow, line1, line2, description, primaryCta, secondaryCta, topics[], bgImage, creditLabel, creditHref }
├── EXCHANGE           { eyebrow, title, intro, groups: [{ id, title, formats }], specNote, nodes: [{ id, label, sublabel }] }
├── WORKFLOW_STRIP     { items: [{ id, code, title }] }
├── OVERVIEW           { eyebrow, title, paragraphs[], imageId, imageSrc, imageAlt, caption }
├── FEATURES           { eyebrow, title, subtitle, ctaLabel, cards: [{ id, title, desc, shots: [{ imageId, src, label }] }] }
├── ECOSYSTEM          { eyebrow, title, subtitle, items: [{ id, name, logo, desc, href, linkLabel, components[], unavailableText }] }
├── SUPPORT            { eyebrow, title, subtitle, manualCard, videoCard, shortcuts[], helpBanner }
├── VERSIONS           { eyebrow, title, subtitle, items: [{ id, year, badgeLabel, date, dateLabel, title, summary, href, linkLabel }] }
├── CONTACT            { eyebrow, title, subtitle, bgImage, creditLabel, creditHref, formTitle, formHint, needs[], consentText, submitLabel }
├── FAQ                { eyebrow, title, subtitle, items: [{ id, question, answerHtml/parts }] }
├── FOOTER             { companyText, websiteLabel, websiteHref, legalNote }
├── TRIAL_MODAL        { eyebrow, title, formTitle, formHint, jobTitles[], useCases[], consentText, submitLabel }
├── TRIAL_THANKS       { eyebrow, title, subtitle, pendingMessage, manualCtaLabel, supportNote, gateTitle, gateMessage, gateCtaLabel, installers: [{ id, label, os, version, fileName, fileSize, downloadUrl, requirements }] }
├── SUPPORT_MODAL      { eyebrow, title, description, resources[], userStatuses[], consentText, submitLabel }
└── READER_CONFIG      { title, subtitle, note, pdfUrl, pageCount, originalPageOffset, tocItems[], chapters[], hotspots[] }
```

### Quy tắc kiểm tra tự động trong `shared/content-contract.js` & `scripts/preflight-release.mjs`

1. **Chống lộ bảng giá nội bộ**: Giữ nguyên `assertNoConfidentialPricing(content)` từ `cic-ldp-enjicad`.
2. **An toàn đường dẫn & bộ cài**:
   - Chỉ cho phép `/...`, `https://...`, `#...`, `mailto:`, `tel:` cho mọi key ảnh/link (`src`, `image`, `logo`, `href`, `pdfUrl`, `youtubeEmbedUrl`).
   - `TRIAL_THANKS.installers[].downloadUrl`: chỉ chấp nhận `""` (chờ cập nhật) hoặc bắt đầu bằng `https://`; `fileName` khớp `^[A-Za-z0-9._-]{1,200}$`.
3. **Chặn rác Prototype trước khi phát hành production**:
   - Từ chối chuỗi chứa `forms.gle`, `docs.google.com/forms`, `ladipage.net`, `chưa kết nối hệ thống`, `Prototype thiết kế`, `Form minh họa`.
   - Kiểm tra tất cả ảnh `FEATURES.cards[].shots[].src` và `READER_CONFIG.pdfUrl` thực sự tồn tại trong `public/` khi chạy preflight.
