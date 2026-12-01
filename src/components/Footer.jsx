import { Link } from 'react-router-dom';
import './Footer.css';

// Tạm dùng <span> thay cho Link cho đến khi bạn tạo các trang này, để khách không vào trang 404.
const LINKS = [
  { to: '/chinh-sach', label: 'Chính sách' },
  { to: '/van-chuyen', label: 'Vận chuyển' },
  { to: '/doi-tra', label: 'Đổi trả' },
  { to: '/bao-mat', label: 'Bảo mật' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <h2>THUAN PHAT</h2>
        <p className="footer__slogan">Bước đến thuận lợi</p>

        <nav className="footer__links">
          {LINKS.map(({ to, label }) => (
            <Link key={to} to={to}>
              {label}
            </Link>
          ))}
        </nav>

        <p className="footer__copy">© {new Date().getFullYear()} Thuận Phát. All rights reserved.</p>
      </div>
    </footer>
  );
}
