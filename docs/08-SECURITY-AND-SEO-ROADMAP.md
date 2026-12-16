# 08. Lộ Trình Bảo Mật Zero-Trust & Chuẩn Hóa SEO Toàn Diện

---

## 1. Bảo Mật Zero-Trust (Ứng Dụng, Proxy ERP & Runtime Viettel)

1. **HTTP Security Headers (`deploy/viettel/server.mjs` & Apache):**
   - `X-Content-Type-Options: nosniff`
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `Content-Security-Policy: frame-ancestors https://erp2.cic.com.vn https://erp.cic.com.vn`
   - `X-Robots-Tag: noindex, nofollow, noarchive` cho toàn bộ môi trường staging (`staging.enjibim.vn`) và các tài nguyên phụ trên production (`/reader.html`, `/cam-on/`, `/docs/*.pdf`).
   - Apache gỡ bỏ các header client giả mạo (`RequestHeader unset X-CIC-Client-IP`, `X-Forwarded-*`) và tự đặt lại `X-CIC-Client-IP "expr=%{CONN_REMOTE_ADDR}"` trước khi proxy loopback.
2. **Bảo vệ Lớp API Proxy (`api/_proxy.js` & `shared/server-request.js`):**
   - **Kiểm tra Host/Origin**: Từ chối sai `Host` với mã `421`; kiểm tra `Origin` khớp `SITE_PUBLIC_ORIGIN`.
   - **Khóa cổng tiếp nhận (`LEAD_ACCEPTING`)**: Staging luôn trả `503`; Production chỉ mở khi `LEAD_ACCEPTING=1` (mặc định `0` cho đến khi qua smoke test).
   - **Ký HMAC-SHA256 & Băm IP**: Dùng `ENJIBIM_LEAD_SECRET` (>= 32 ký tự) để tạo `ipHash` và header `X-CIC-Timestamp`, `X-CIC-Signature`.
   - **Giới hạn & Chống spam**: Giới hạn body `<= 16 KB` (`413`), honeypot field chống bot, và `submissionId` (UUID v4) chống gửi trùng.
3. **Bảo vệ Trang Cảm ơn (`/cam-on/**`) & Tài liệu (`/reader.html`):**
   - **Lớp 1 (Client Guard — đã kích hoạt):** Mọi trang cảm ơn (`/cam-on/tu-van/`, `/cam-on/dung-thu/`, `/cam-on/`, `/cam-on/tai-lieu/`) xác thực đồng bộ `sessionStorage` theo đúng `formType` + `submissionId` + hạn sử dụng **30 phút (`THANK_YOU_SESSION_TTL_MS`)**, chặn giả mạo `?cms-preview=1` trên tab độc lập (`window.self === window.top`) và loại bỏ `?form=` override. Truy cập thẳng bằng URL sẽ lập tức điều hướng `window.location.replace(...)` về biểu mẫu tương ứng trên `/` và **tuyệt đối không render `downloadUrl` hay nội dung cảm ơn vào DOM**.
   - **Lớp 2 (Server HTTP `302` Guard — Phase 5 & 6):** Khi có backend `api/*.js` và `deploy/viettel/server.mjs`, mỗi lần gửi form thành công `200 OK` sẽ cấp thêm cookie `HttpOnly; SameSite=Lax; Secure` ký HMAC (`enjibim_thanks_token`, TTL 15 phút, gắn `formType` + `submissionId`). `server.mjs` kiểm tra cookie này trước khi trả HTML `/cam-on/**`; nếu truy cập trực tiếp không qua form sẽ trả ngay `302 Found` về biểu mẫu trên `/`, chặn tuyệt đối việc nạp pixel/GTM đếm nhầm chuyển đổi.
   - `pdfjs-dist` tự host local trong `/pdfjs/` (không gọi `cdn.jsdelivr.net`), tránh rủi ro supply-chain CDN ngoài.
   - URL trong CMS (`shared/content-contract.js`) chỉ chấp nhận `/...`, `https://...`, `#...`, `mailto:`, `tel:` — chặn hoàn toàn `javascript:` hay `http://` ở `downloadUrl`.
4. **Kiểm toàn vẹn & Hardening trên VM (`deploy/viettel/`):**
   - `/readyz` kiểm tra SHA-256 của `dist/index.html` khớp `release.json` (`indexSha256`).
   - `server.mjs` chặn path traversal (`..`, file bắt đầu bằng `.`, null byte) và chạy dưới user `landingweb` với systemd `ProtectSystem=strict`, `NoNewPrivileges=true`, `InaccessiblePaths=/opt/cic-erp-viettel /root`.
   - **Quét bí mật (`scripts/secret-scan.mjs`)**: Chạy tự động trong `npm run ci:gate` trước mọi lần commit.

---

## 2. Kiến Trúc SEO Phân Tầng & Dữ Liệu Có Cấu Trúc (`JSON-LD`)

1. **Phân tầng Index / Noindex rõ ràng (tránh loãng ngân sách crawl & lộ trang chuyển đổi):**
   - **Tầng Index (`/` — `https://enjibim.vn/`)**: Prerender đầy đủ DOM từ React (`renderToString`), inline Critical CSS (`<style data-inline-main-css>`) để tối ưu LCP và tránh FOUC, xuất `<link rel="canonical">`, thẻ `og:*`, `twitter:*`.
   - **Tầng sẵn sàng đa ngôn ngữ**: Khi kích hoạt thêm `en`/`cn`, `prerender.mjs` tự sinh `/en/`, `/cn/` và bộ thẻ `<link rel="alternate" hreflang="vi|en|zh|x-default" />`.
   - **Tầng `noindex, nofollow`**: `/reader.html`, `/cam-on/`, `/docs/*.pdf` và toàn bộ `staging.enjibim.vn` không đưa vào `sitemap.xml` và có `noindex` ở cả `<meta>` lẫn HTTP header.
2. **Tự động sinh `robots.txt`, `sitemap.xml` & 3 Schema `JSON-LD` trên `/`:**
   - **`SoftwareApplication`**: Tên `enjiBIM`, `applicationCategory: "DesignApplication"`, `operatingSystem`, mô tả SEO, URL canonical và `publisher` CIC.
   - **`Organization`**: Công ty Cổ phần Công nghệ và Tư vấn CIC (`https://www.cic.com.vn/`).
   - **`FAQPage`**: Sinh tự động từ 6 câu hỏi trong khối `FAQ` (đồng bộ cùng một nguồn JSON với UI hiển thị để bảo đảm Google Rich Results hợp lệ).
3. **Sẵn sàng Conversion Tracking chuẩn xác cho Marketing:**
   - 3 đích cảm ơn tách biệt (`/cam-on/tu-van/`, `/cam-on/dung-thu/`, `/cam-on/tai-lieu/`) chỉ kích hoạt sự kiện `enjibim_lead_conversion` & `enjibim_thankyou_view` (đẩy vào `window.dataLayer`) **duy nhất 1 lần cho mỗi `submissionId`** thông qua `claimLeadConversionTracking` (chống trùng lead khi user F5/tải lại trang, không đếm ở chế độ preview).
   - Kết hợp Lớp 1 (Client redirect ngay khi vào thẳng URL) và Lớp 2 (Server `HttpOnly` signed cookie + HTTP `302` ở Phase 5/6) bảo đảm số liệu GA4 / Google Ads / Meta Pixel phản ánh 100% lead hợp lệ đã submit form.
