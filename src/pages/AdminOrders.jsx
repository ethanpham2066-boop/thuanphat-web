import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import supabase from '../lib/supabase';
import { useOrders } from '../hooks/useOrders';
import { formatPrice, formatDate } from '../lib/format';
import './AdminOrders.css';

const STATUSES = [
  { value: 'pending', label: 'Chờ xử lý' },
  { value: 'confirmed', label: 'Đã xác nhận' },
  { value: 'shipped', label: 'Đang giao' },
  { value: 'delivered', label: 'Đã giao' },
  { value: 'cancelled', label: 'Đã huỷ' },
];
const statusLabel = (v) => STATUSES.find((s) => s.value === v)?.label ?? v;

function StatusSelect({ value, onChange }) {
  return (
    <select className="ao__select" value={value} onChange={(e) => onChange(e.target.value)}>
      {STATUSES.map((s) => (
        <option key={s.value} value={s.value}>
          {s.label}
        </option>
      ))}
    </select>
  );
}

function Field({ label, children, wide, accent }) {
  return (
    <div className={`ao__field ${wide ? 'ao__field--wide' : ''}`}>
      <div className="ao__label">{label}</div>
      <div className={`ao__value ${accent ? 'ao__value--accent' : ''}`}>{children}</div>
    </div>
  );
}

function OrderModal({ order, onClose, onStatusChange }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const fields = [
    { label: 'Mã đơn', value: `#${order.id}` },
    { label: 'Trạng thái', value: statusLabel(order.status) },
    { label: 'Khách hàng', value: order.customer_name },
    { label: 'SĐT', value: order.customer_phone },
    { label: 'Địa chỉ', value: order.customer_address, wide: true },
    { label: 'Email', value: order.customer_email },
    { label: 'Ghi chú', value: order.note, wide: true },
    { label: 'Thanh toán', value: order.payment_method },
    { label: 'Tổng tiền', value: formatPrice(order.total_amount), accent: true },
  ];

  return (
    <div className="ao__overlay" onClick={onClose}>
      <div
        className="ao__modal"
        role="dialog"
        aria-label={`Chi tiết đơn ${order.id}`}
        onClick={(e) => e.stopPropagation()}
      >
        <header className="ao__modal-head">
          <h2>Chi tiết đơn #{order.id}</h2>
          <button onClick={onClose} aria-label="Đóng">
            ×
          </button>
        </header>

        <div className="ao__modal-body">
          <div className="ao__fields">
            {fields
              .filter((f) => f.value)
              .map((f) => (
                <Field key={f.label} label={f.label} wide={f.wide} accent={f.accent}>
                  {f.value}
                </Field>
              ))}
          </div>

          <div className="ao__items">
            {(order.order_items ?? []).map((item) => (
              <div className="ao__item" key={item.id}>
                <div>
                  <div className="ao__item-name">{item.product_name}</div>
                  <div className="ao__item-meta">
                    Size: {item.size} – {item.color}
                  </div>
                </div>
                <div>
                  {item.quantity} × {formatPrice(item.price)}
                </div>
              </div>
            ))}
          </div>

          <div className="ao__modal-actions">
            <StatusSelect value={order.status} onChange={(s) => onStatusChange(order.id, s)} />
            <button className="ao__close" onClick={onClose}>
              Đóng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminOrders() {
  const navigate = useNavigate();
  const { orders, loading, error, fetchOrders, updateOrderStatus } = useOrders();
  const [selectedId, setSelectedId] = useState(null);
  const [statusError, setStatusError] = useState(null);

  const selected = orders.find((o) => o.id === selectedId);

  const handleStatusChange = async (id, status) => {
    try {
      await updateOrderStatus(id, status);
      setStatusError(null);
    } catch (err) {
      setStatusError('Không thể cập nhật: ' + err.message);
    }
  };

  const logout = async () => {
    await supabase.auth.signOut();
    navigate('/admin/login');
  };

  return (
    <div className="ao">
      <div className="container">
        <div className="ao__top">
          <h2>Quản lý đơn hàng</h2>
          <div className="ao__top-actions">
            <button className="ao__refresh" onClick={fetchOrders}>
              Làm mới đơn hàng
            </button>
            <button className="ao__refresh" onClick={logout}>
              Đăng xuất
            </button>
          </div>
        </div>

        {statusError && <div className="ao__alert">{statusError}</div>}

        {loading && orders.length === 0 ? (
          <p className="loading">Đang tải đơn hàng...</p>
        ) : error ? (
          <p className="ao__msg ao__msg--error">Lỗi: {error}</p>
        ) : orders.length === 0 ? (
          <p className="ao__msg">Chưa có đơn hàng nào.</p>
        ) : (
          <div className="ao__list">
            {orders.map((order) => {
              const items = order.order_items ?? [];
              const preview =
                items
                  .slice(0, 3)
                  .map((i) => `${i.product_name} (${i.quantity}x)`)
                  .join(', ') + (items.length > 3 ? ` +${items.length - 3} nữa` : '');

              return (
                <div className="ao__order" key={order.id}>
                  <div className="ao__order-head">
                    <div>
                      <strong>Đơn #{order.id}</strong>
                      <span className="ao__date">{formatDate(order.created_at)}</span>
                    </div>
                    <span className={`order-status status-${order.status}`}>{statusLabel(order.status)}</span>
                  </div>

                  <div className="ao__customer">
                    <strong>{order.customer_name}</strong> – {order.customer_phone}
                    <br />
                    {order.customer_address}
                    <br />
                    Thanh toán: {order.payment_method}
                  </div>

                  <div className="ao__preview">{preview}</div>

                  <div className="ao__order-foot">
                    <StatusSelect value={order.status} onChange={(s) => handleStatusChange(order.id, s)} />
                    <button className="ao__detail" onClick={() => setSelectedId(order.id)}>
                      Xem chi tiết
                    </button>
                    <span className="ao__total">{formatPrice(order.total_amount)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {selected && (
        <OrderModal order={selected} onClose={() => setSelectedId(null)} onStatusChange={handleStatusChange} />
      )}
    </div>
  );
}
