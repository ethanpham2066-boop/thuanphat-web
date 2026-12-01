import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../CartContext';
import { createOrder } from '../lib/createOrder';
import { formatPrice } from '../lib/format';
import './Checkout.css';

const EMPTY = { name: '', phone: '', email: '', address: '', note: '' };

export default function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const [form, setForm] = useState(EMPTY);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [orderId, setOrderId] = useState(null);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const id = await createOrder(form, cartItems);
      clearCart();
      setOrderId(id);
    } catch (err) {
      setError(err.message || 'Không thể đặt hàng, vui lòng thử lại.');
    } finally {
      setSubmitting(false);
    }
  };

  if (orderId) {
    return (
      <div className="container co co--center">
        <h1>Đặt hàng thành công 🎉</h1>
        <p>
          Mã đơn của bạn: <strong>#{orderId}</strong>
        </p>
        <p>Thuận Phát sẽ gọi xác nhận qua số điện thoại bạn đã cung cấp.</p>
        <Link to="/" className="btn">
          Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="container co co--center">
        <h1>Giỏ hàng trống</h1>
        <Link to="/" className="btn">
          Xem sản phẩm
        </Link>
      </div>
    );
  }

  return (
    <div className="container co">
      <h1>Thanh toán</h1>

      <div className="co__grid">
        <form className="co__form" onSubmit={submit}>
          <label>
            Họ và tên *
            <input required maxLength={100} value={form.name} onChange={set('name')} autoComplete="name" />
          </label>
          <label>
            Số điện thoại *
            <input
              required
              type="tel"
              inputMode="numeric"
              pattern="0[0-9]{9}"
              title="10 số, bắt đầu bằng 0"
              value={form.phone}
              onChange={set('phone')}
              autoComplete="tel"
            />
          </label>
          <label>
            Email (không bắt buộc)
            <input type="email" maxLength={100} value={form.email} onChange={set('email')} autoComplete="email" />
          </label>
          <label>
            Địa chỉ giao hàng *
            <textarea
              required
              rows={3}
              maxLength={300}
              value={form.address}
              onChange={set('address')}
              autoComplete="street-address"
            />
          </label>
          <label>
            Ghi chú
            <textarea rows={2} maxLength={500} value={form.note} onChange={set('note')} />
          </label>

          <p className="co__pay">💵 Thanh toán khi nhận hàng (COD)</p>
          {error && <p className="co__error">{error}</p>}

          <button className="btn" disabled={submitting}>
            {submitting ? 'Đang gửi đơn...' : `Đặt hàng · ${formatPrice(cartTotal)}`}
          </button>
        </form>

        <aside className="co__summary">
          <h2>Đơn hàng của bạn</h2>
          {cartItems.map((i) => (
            <div className="co__line" key={`${i.id}-${i.size}-${i.color}`}>
              <span>
                {i.name} ({i.size} – {i.color}) × {i.quantity}
              </span>
              <strong>{formatPrice(i.price * i.quantity)}</strong>
            </div>
          ))}
          <div className="co__line co__line--total">
            <span>Tạm tính</span>
            <strong>{formatPrice(cartTotal)}</strong>
          </div>
          <small>Giá cuối cùng được xác nhận lại từ hệ thống khi đặt hàng.</small>
        </aside>
      </div>
    </div>
  );
}
