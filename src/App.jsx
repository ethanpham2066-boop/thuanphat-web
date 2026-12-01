import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { CartProvider } from './CartContext';
import Layout from './components/Layout';
import RequireAdmin from './components/RequireAdmin';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import AdminLogin from './pages/AdminLogin';
import AdminOrders from './pages/AdminOrders';

const NotFound = () => (
  <div style={{ padding: '60px 20px', textAlign: 'center' }}>
    <h1>Không tìm thấy trang</h1>
    <Link to="/">Về trang chủ</Link>
  </div>
);

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <CartProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route
              path="/admin"
              element={
                <RequireAdmin>
                  <AdminOrders />
                </RequireAdmin>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}
