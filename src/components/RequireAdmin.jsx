import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import supabase from '../lib/supabase';

// Chỉ cho người đã đăng nhập VÀ nằm trong bảng admins đi tiếp.
// Quyền thật sự vẫn do RLS trên Supabase quyết định; đây chỉ là lớp chuyển hướng giao diện.
export default function RequireAdmin({ children }) {
  const [state, setState] = useState('checking'); // checking | yes | no

  useEffect(() => {
    let ignore = false;
    (async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session) return !ignore && setState('no');
      const { data } = await supabase.rpc('is_admin');
      if (!ignore) setState(data ? 'yes' : 'no');
    })();
    return () => {
      ignore = true;
    };
  }, []);

  if (state === 'checking') return <p className="loading">Đang kiểm tra...</p>;
  if (state === 'no') return <Navigate to="/admin/login" replace />;
  return children;
}
