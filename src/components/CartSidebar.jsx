import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../CartContext';
import { formatPrice } from '../lib/format';
import './CartSidebar.css';

export default function CartSidebar({ isOpen, onClose }) {
  const { cartItems, cartCount, cartTotal, removeFromCart, updateQuantity } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      <div className="cart__overlay" onClick={onClose} />
      <aside className="cart" role="dialog" aria-label="Giỏ hàng">
        <header className="cart__head">
          <h2>Giỏ hàng ({cartCount})</h2>
          <button onClick={onClose} aria-label="Đóng giỏ hàng">
            ×
          </button>
        </header>

        <div className="cart__body">
          {cartItems.length === 0 ? (
            <p className="cart__empty">Giỏ hàng của bạn trống.</p>
          ) : (
            cartItems.map((item) => {
              const { id, size, color, name, image, price, quantity } = item;
              return (
                <div className="cart__item" key={`${id}-${size}-${color}`}>
                  {image ? <img src={image} alt={name} /> : <div className="cart__noimg" />}

                  <div className="cart__info">
                    <h4>{name}</h4>
                    <p>
                      Size: {size} – {color}
                    </p>
                    <div className="cart__row">
                      <div className="cart__qty">
                        <button
                          onClick={() => updateQuantity(id, size, color, quantity - 1)}
                          aria-label="Giảm số lượng"
                        >
                          -
                        </button>
                        <span>{quantity}</span>
                        <button
                          onClick={() => updateQuantity(id, size, color, quantity + 1)}
                          aria-label="Tăng số lượng"
                        >
                          +
                        </button>
                      </div>
                      <strong>{formatPrice(price * quantity)}</strong>
                    </div>
                  </div>

                  <button
                    className="cart__remove"
                    onClick={() => removeFromCart(id, size, color)}
                    aria-label={`Xóa ${name}`}
                  >
                    🗑️
                  </button>
                </div>
              );
            })
          )}
        </div>

        <footer className="cart__foot">
          <div className="cart__total">
            <span>Tổng cộng:</span>
            <strong>{formatPrice(cartTotal)}</strong>
          </div>
          {cartItems.length > 0 ? (
            <Link to="/checkout" className="btn" onClick={onClose}>
              Thanh toán
            </Link>
          ) : (
            <button className="btn" disabled>
              Thanh toán
            </button>
          )}
        </footer>
      </aside>
    </>
  );
}
