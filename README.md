# Thuận Phát Shop

## Chạy dự án
1. Cài Node.js bản LTS (nodejs.org), mở lại VS Code.
2. Mở terminal TRONG thư mục này (nơi có package.json) rồi chạy:
   npm install
   npm run dev
3. Mở địa chỉ hiện ra (thường là http://localhost:5173).

File `.env` (cùng thư mục với package.json) cần 2 dòng:
   VITE_SUPABASE_URL=...
   VITE_SUPABASE_ANON_KEY=...
Sửa `.env` xong phải tắt và chạy lại `npm run dev`.

## Admin
Đăng nhập tại /admin/login bằng tài khoản đã được thêm vào bảng `admins` trên Supabase.

## Đưa lên GitHub và chạy trên GitHub Pages
1. Tạo repo trên github.com, upload toàn bộ file (KHÔNG upload file .env).
2. Settings → Secrets and variables → Actions → New repository secret, tạo 2 secret:
   VITE_SUPABASE_URL và VITE_SUPABASE_ANON_KEY (giá trị như trong .env).
3. Settings → Pages → Source chọn "GitHub Actions".
4. Mỗi lần push lên nhánh main, tab Actions sẽ tự build và deploy.
   Địa chỉ: https://TEN-GITHUB.github.io/TEN-REPO/

## Chạy bằng GitHub Codespaces (không cần cài Node)
Trên repo bấm Code → Codespaces → Create codespace. Tạo file .env, rồi chạy:
   npm install
   npm run dev
