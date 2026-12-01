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
