# Bộ tài liệu kế hoạch kỹ thuật — Landing Page enjiBIM (`cic-ldp-enjibim`)

Thư mục này tổng hợp kiến trúc công nghệ kế thừa từ [`cic-ldp-enjicad`](https://github.com/appdev-cmd/cic-ldp-enjicad), kết quả kiểm kê hai file thiết kế thuần hiện có ([`index.html`](../index.html), [`reader.html`](../reader.html)) và lộ trình triển khai đầy đủ cho **enjiBIM**.

---

## Bản đồ tài liệu toàn dự án

> [!IMPORTANT]
> Trước khi bắt đầu mọi phiên làm việc hoặc viết code, AI và Developer **bắt buộc** đọc [`AGENTS.md`](../AGENTS.md), [`04-TASK-BOARD.md`](./04-TASK-BOARD.md), [`05-ADRS.md`](./05-ADRS.md) và mục mới nhất trong [`07-WORKLOG.md`](./07-WORKLOG.md).

| Tài liệu | Nội dung chính |
|---|---|
| [AGENTS.md (Hiến pháp dự án)](../AGENTS.md) | Quy tắc bắt buộc ở mọi phiên làm việc: kỷ luật log 2 tầng, giới hạn `<= 450` dòng/file, anti-cramming, biên giới CMS, Zero-Trust, Visual Audit 5 khung nhìn và `npm run ci:gate`. |
| [01. Công nghệ & Kiến trúc hệ thống](./01-TECH-STACK-AND-ARCHITECTURE.md) | Phân tích tech stack từ `cic-ldp-enjicad` (React 19, TypeScript 5.7, Vite 6, Tailwind 3, Node HTTP ESM, HMAC proxy, CMS contract, prerender, release worker) và kiến trúc MPA 3 entries (`index.html`, `reader.html`, `thank-you.html` tại `/cam-on/`). |
| [02. Kiểm kê thiết kế thuần & Ánh xạ Component](./02-DESIGN-AUDIT-AND-COMPONENT-MAPPING.md) | Kiểm kê chi tiết 10 section + 3 dialog trong `index.html`, toàn bộ tính năng PDF Reader trong `reader.html`, trang cảm ơn `/cam-on/`, design tokens, motion system, tài nguyên và cấu trúc JSON `enjibim-v1`. |
| [03. Kế hoạch triển khai chi tiết](./03-IMPLEMENTATION-PLAN.md) | Lộ trình 7 giai đoạn (Phase 0 → Phase 6), cấu trúc thư mục đích, cổng `ci:gate`, tích hợp CIC ERP & Go-Live `https://enjibim.vn` trên Viettel Cloud. |
| [04. Task Board & Milestones](./04-TASK-BOARD.md) | Bảng tiến độ từng Phase, checklist nghiệm thu và **Mandatory Visual Audit Rule** trên 5 khung nhìn (`1440`, `1024`, `768`, `375`, `360px`). |
| [05. Hồ sơ Quyết định Kiến trúc (ADRs)](./05-ADRS.md) | 10 quyết định bất biến (`ADR-01` → `ADR-10`) về chuẩn thiết kế, stack, domain `enjibim.vn`, i18n mở rộng, luồng `/cam-on/`, giới hạn file, bảo mật & port động. |
| [06. Sitemap & Ma trận Giao diện 1:1](./06-SITEMAP-AND-UI-MATRIX.md) | Quy hoạch toàn bộ URL, redirect/rewrite, cấu trúc Robots/Sitemap và ma trận thông số kỹ thuật 1:1 cho `M01` (`/`), `M02` (`/reader.html`), `M03` (`/cam-on/`) và 3 Dialog. |
| [07. Nhật ký Phiên làm việc (Worklog)](./07-WORKLOG.md) | Nhật ký bắt buộc cập nhật sau mọi lượt làm việc (từ Phase 0 đến Production). |
| [08. Lộ trình Bảo mật Zero-Trust & SEO](./08-SECURITY-AND-SEO-ROADMAP.md) | Security headers, khóa cổng `LEAD_ACCEPTING`, HMAC proxy, chống lộ link `/cam-on/`, `secret-scan`, phân tầng SEO Index/Noindex và JSON-LD (`SoftwareApplication`, `Organization`, `FAQPage`). |
| [09. Nhật ký Update Production](./09-PRODUCTION-UPDATE-LOG.md) | 5 nguyên tắc an toàn production và nhật ký bắt buộc khi chạm SQL ERP, API proxy, `.env`, script build/deploy. |

---

## Tóm tắt trạng thái tài nguyên & Các điểm cần chốt trước khi code

1. **Tài nguyên hình ảnh & tài liệu (ĐÃ TẢI & CHUẨN HÓA vào `public/`)**:
   - Đã tải đủ 10 ảnh screenshot phần mềm từ `https://enjibim-demo.vercel.app/` → [`public/images/enjibim/1.png`–`10.png`](../public/images/enjibim/).
   - Đã tải file PDF tài liệu hướng dẫn (16 trang, 1,73 MB) → [`public/docs/manual-demo.pdf`](../public/docs/manual-demo.pdf).
   - Đã tải icon [`public/enjiadc.ico`](../public/enjiadc.ico), 2 ảnh nền Pexels (`hero-architecture.jpg`, `contact-architecture.jpg`), sao chép `logo-enjicad.png`, và giải mã logo SVG/WebP từ `index.html` ra `public/images/brand/`.
   - **Còn cần bổ sung khi triển khai**: tạo ảnh chia sẻ mạng xã hội `public/enjibim-share.png` (1200×630) và đóng gói local `pdfjs-dist` thay cho CDN `cdn.jsdelivr.net` ở `reader.html`.
2. **Cần làm sạch nội dung Demo / Prototype trước Production**:
   - Xác nhận xử lý tên `GstarBIM` trong mục lục `reader.html` và mục `#versions`.
   - Gỡ bỏ toàn bộ thông báo *"Form minh họa"*, *"chưa kết nối hệ thống nhận lead"*, *"Prototype thiết kế"* và bổ sung quy tắc chặn tự động trong `preflight-release.mjs`.
3. **Các quyết định đã chốt & Điểm cần bổ sung trước Go-Live**:
   - **Đã chốt**: Tên miền chính thức `https://enjibim.vn` (staging `https://staging.enjibim.vn`); ra mắt tiếng Việt `vi` với kiến trúc i18n sẵn sàng mở rộng `en`/`cn`; luồng Dùng thử 30 ngày gửi lead qua `POST /api/trial` rồi chuyển sang trang cảm ơn `/cam-on/` để tải bộ cài (ẩn link khi vào trực tiếp, fallback chờ CSKH nếu chưa có file); port Viettel cấu hình sau qua biến môi trường `PORT`.
   - **Còn cần xác nhận/bổ sung**: Link/file bộ cài enjiBIM thật để điền vào `TRIAL_THANKS.installers[]`, xử lý tên `GstarBIM` trong `reader.html` & `#versions`, và tạo ảnh `public/enjibim-share.png`.
