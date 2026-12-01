import { Link } from 'react-router-dom';
import { useCart } from '../CartContext';
import './Header.css';

export default function Header({ openCart }) {
  const { cartCount } = useCart();

  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="header__logo">
          THUAN PHAT <span>.</span>
        </Link>

        <nav className="header__nav">
          <Link to="/#products">Sản phẩm</Link>
        </nav>

        <button
          className="header__cart"
          onClick={openCart}
          aria-label={`Giỏ hàng, ${cartCount} sản phẩm`}
        >
          🛒
          {cartCount > 0 && <span className="header__badge">{cartCount}</span>}
        </button>
      </div>
    </header>
  );
}
