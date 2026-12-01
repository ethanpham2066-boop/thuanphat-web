import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!url || !anonKey) {
  console.warn('Thiếu VITE_SUPABASE_URL hoặc VITE_SUPABASE_ANON_KEY trong file .env');
}

// Chỉ dùng anon key ở phía trình duyệt. KHÔNG bao giờ đưa service_role key vào đây.
const supabase = createClient(url, anonKey);

export default supabase;
