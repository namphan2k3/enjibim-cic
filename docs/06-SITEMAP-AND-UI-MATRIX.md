# 06. Sitemap, Quy Hoạch URL & Ma Trận Giao Diện 1:1 (`M01`–`M03`)

Tài liệu này khóa cứng toàn bộ cây URL của `https://enjibim.vn` và thông số bố cục, breakpoint, hành vi tương tác chuẩn 1:1 theo bản thiết kế thuần ([`index.html`](../index.html), [`reader.html`](../reader.html)) và thiết kế trang cảm ơn (`/cam-on/`).

---

## 1. Sitemap, Quy Hoạch Route & Redirect/Rewrite

### 1.1. Bảng Route Chính Thức

| Đường dẫn (URL) | Entry / File nguồn | SEO Robots | Sitemap | Mục đích & Điều kiện truy cập |
| :--- | :--- | :---: | :---: | :--- |
| `/` | `index.html` (Prerendered) | `index, follow` | Có | Landing page chính tiếng Việt (`lang="vi"`). *(Sẵn sàng mở `/en/`, `/cn/` khi bật đa ngôn ngữ.)* |
| `/reader.html` | `reader.html` (`src/reader/`) | `noindex, nofollow` | Không | Trình đọc tài liệu PDF hướng dẫn online. Yêu cầu cờ session từ `#docdialog` hoặc `#trialdialog`. |
| `/cam-on/` | `thank-you.html` (`src/thank-you/`) | `noindex, nofollow` | Không | Trang cảm ơn & tải bộ cài sau khi gửi `POST /api/trial` thành công (`sessionStorage.enjibim_trial_thanks`). |
| `/api/consultation` | `api/consultation.js` | `no-store` | Không | `POST`: Tiếp nhận form `#contact` (`enjibim-consultation`), ký HMAC sang ERP. |
| `/api/trial` | `api/trial.js` | `no-store` | Không | `POST`: Tiếp nhận form `#trialdialog` (`enjibim-trial`), ký HMAC sang ERP. |
| `/api/support-doc` | `api/support-doc.js` | `no-store` | Không | `POST`: Tiếp nhận form `#docdialog` (`enjibim-support`), ký HMAC sang ERP. |
| `/healthz` | `deploy/viettel/server.mjs` | `no-store` | Không | Kiểm tra tiến trình sống & trạng thái cổng `leadsEnabled`. |
| `/readyz` | `deploy/viettel/server.mjs` | `no-store` | Không | Kiểm tra artifact `dist/index.html` khớp `indexSha256` trong `release.json`. |
| `/robots.txt`, `/sitemap.xml` | `scripts/prerender.mjs` | — | — | Staging trả `Disallow: /`; Production cho phép `/` và trỏ `Sitemap: https://enjibim.vn/sitemap.xml`. |

### 1.2. Bảng Redirect & Rewrite Chuẩn

| Nguồn | Đích | Mã / Cơ chế | Ghi chú |
| :--- | :--- | :---: | :--- |
| `http://enjibim.vn/*` | `https://enjibim.vn/*` | `301` (Apache) | Giữ nguyên path và query `utm_*` (ngoại trừ `/.well-known/acme-challenge/`). |
| `https://www.enjibim.vn/*` | `https://enjibim.vn/*` | `301` (Apache) | Chuẩn hóa 1 domain canonical duy nhất. |
| `/cam-on` (không `/` cuối) | `/cam-on/` → phục vụ `thank-you.html` | Rewrite nội bộ | Giữ URL sạch trên thanh địa chỉ, không index. |
| `/thank-you.html` | `/cam-on/` | `301` hoặc alias | Tránh trùng lặp URL đo lường chuyển đổi. |
| `/en`, `/cn` *(tương lai)* | `/en/index.html`, `/cn/index.html` | Rewrite nội bộ | Chưa kích hoạt lúc ra mắt `vi`; sẵn sàng trong `server.mjs` & `prerender.mjs`. |

---

## 2. Ma Trận Giao Diện Chuẩn 1:1 (`M01`–`M03` + 3 Dialog)

### 2.1. Bảng Khóa Cứng 3 Trang Chính

| Mã | Trang | Thứ tự khối từ trên xuống dưới | Quy tắc Lưới, Token & Responsive Bắt Buộc |
| :---: | :--- | :--- | :--- |
| **`M01`** | **Trang chủ (`/`)** | 1. `<header class="top">` (`77px` sticky)<br>2. `.hero.hero-overlay` (Full-width ảnh nền + shade + H1 2 dòng + 2 CTA + 3 topics)<br>3. `#exchange` (Grid `1fr 1fr`: SVG 16 node + 3 nhóm Nhập/Xuất/Liên kết)<br>4. `.strip` (4 bước `01`–`04`)<br>5. `#overview` (Split `1fr 1fr`: mô tả + `/images/enjibim/4.png` zoom-in)<br>6. `#features` (Lưới 2×2: 4 gallery cards tương tác)<br>7. `#products` (Lưới 2 cards: `enjiCAD` + `enjiADC`)<br>8. `#support` (2 cards: Tài liệu PDF + Video YouTube + shortcut + thanh hỗ trợ)<br>9. `#versions` (Version `2027` + bài viết CIC)<br>10. `#contact` (Full-width ảnh nền + form tư vấn 5 trường)<br>11. `#faq` (6 câu hỏi `<details>` accordion)<br>12. `<footer class="footer">` | - Container `.wrap`: `width: min(1240px, 92%)` (Hero dùng `min(1360px, 90%)`).<br>- Màu chủ đạo: `#f75e1c` (`--orange`), `#32373b` (`--ink`), `#637078` (`--muted`), `#f7f8fa` (`--light`).<br>- Bo góc chuẩn gốc: button `6px`–`7px`, card `9px`–`14px`, symbol `24px`.<br>- Breakpoints: `1050px` (gallery/exchange gap), `950px` (navlinks thu gọn), `720px` (menu drawer, 1 cột, `.strip` 2×2), `680px` (version card xếp dọc), `640px` (ecosystem 1 cột), `440px` (thu nhỏ minh họa sách), `350px` (H1 `22px`, nút full-width).<br>- Tương tác bắt buộc: `flow-playing` + `flow-packet` + hover node/line + nút Replay ở `#exchange`; `.enji-flip` + touch swipe (`>45px`) + mở Lightbox ở `#features`. |
| **`M02`** | **Trình đọc tài liệu (`/reader.html`)** | 1. `#gate` (nếu chưa có cờ session)<br>2. `<header>` (Logo `enjiBIM`, tiêu đề, nút quay về `/#support`)<br>3. `.note` (Ghi chú phạm vi bản đọc)<br>4. `.toolbar` (Toggle sidebar, tìm kiếm, prev/next/input trang, zoom `fit`/`page`/`50%..300%`, `-`/`+`, fullscreen)<br>5. `.workbody`: `.sidebar` `282px` (Tab Mục lục 12 mục + 8 chương gốc; Tab Tìm kiếm `<mark>`) + `#stage` (Canvas DPR + `.toc-hotspots` trang 1 + `.pageinfo` sticky)<br>6. `.footerbar` (Trạng thái trang & zoom) | - Chiều cao viewport khóa `height: 100dvh`, vùng stage cuộn độc lập `overscroll-behavior: contain`.<br>- DPR cap: `Math.min(devicePixelRatio || 1, 2, Math.sqrt(16_000_000 / (vp.width * vp.height)))`.<br>- Mobile `<= 720px`: `.sidebar` thành drawer `min(310px, 86%)` kèm `.overlay-shade`.<br>- Phím tắt: `ArrowLeft` / `ArrowRight` chuyển trang, `Escape` thoát chế độ `immersive`. |
| **`M03`** | **Trang cảm ơn (`/cam-on/`)** | 1. `<header class="top">` (Logo `enjiBIM` + nút quay về `/`)<br>2. **Nếu chưa gửi form**: Gate card mời quay về `/#trialdialog` (không render link tải)<br>3. **Nếu đã gửi form**: Card xác nhận đăng ký thành công (`name`, `submissionId`) + Thẻ tải bộ cài (`TRIAL_THANKS.installers[]` hoặc thông báo chờ CSKH nếu chưa có link) + Card mở nhanh `/reader.html` + Hotline hỗ trợ<br>4. `<footer class="footer">` | - Dùng chung Design System (`#f75e1c`, `#32373b`, `#f7f8fa`, `.wrap`).<br>- Mobile `<= 720px`: nút tải full-width `min-height: 48px`, card xếp 1 cột, 0 cuộn ngang. |

### 2.2. Ma Trận 3 Dialog Tương Tác

| ID gốc | Component | Kích thước & Responsive | Hành vi bắt buộc |
| :--- | :--- | :--- | :--- |
| **`#trialdialog`** | `TrialModal.tsx` | `width: min(600px, 92vw)`, `max-height: 90dvh`, `border-radius: 14px`, backdrop mờ `blur(3px)` | Submit `POST /api/trial` → lưu `sessionStorage.enjibim_trial_thanks` → điều hướng `/cam-on/`. |
| **`#docdialog`** | `SupportDocModal.tsx` | `max-width: 580px`, `max-height: 90vh`, `border-radius: 12px` | Tự đồng bộ `resource_id`, tiêu đề & nhãn nút theo tài liệu đang chọn; submit `POST /api/support-doc` → đặt session mở `/reader.html`. |
| **`#enjiLightbox`** | `ImageLightbox.tsx` | `width: min(95vw, 1250px)`, `max-height: 94vh`, ảnh `max-height: 77vh; object-fit: contain` | Nút `‹`/`›`, phím `ArrowLeft`/`ArrowRight`/`Escape`, click ra ngoài backdrop để đóng. |
