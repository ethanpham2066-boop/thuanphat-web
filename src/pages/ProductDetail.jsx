import { useState } from 'react';
import { Link, useParams, useOutletContext } from 'react-router-dom';
import { useCart } from '../CartContext';
import { useProduct } from '../hooks/useProducts';
import { formatPrice } from '../lib/format';
import './ProductDetail.css';

function OptionPicker({ label, options, value, onChange }) {
  if (!options?.length) return null;
  return (
    <div className="pd__group">
      <h3>
        {label}: <span>{value}</span>
      </h3>
      <div className="pd__options">
        {options.map((opt) => (
          <button key={opt} className={opt === value ? 'is-active' : ''} onClick={() => onChange(opt)}>
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function ProductDetail() {
  const { id } = useParams();
  const { openCart } = useOutletContext();
  const { addToCart } = useCart();
  const { product, loading, error } = useProduct(id);

  const [picked, setPicked] = useState({ size: null, color: null });
  const [quantity, setQuantity] = useState(1);

  if (loading) return <p className="loading pd__state">Đang tải sản phẩm...</p>;

  if (error || !product) {
    return (
      <div className="pd__state">
        <h1>Không tìm thấy sản phẩm</h1>
        <Link to="/">Quay lại trang chủ</Link>
      </div>
    );
  }

  const { name, image, price, old_price, description, sizes, colors } = product;
  const size = picked.size ?? sizes?.[0] ?? null;
  const color = picked.color ?? colors?.[0] ?? null;

  const handleAdd = () => {
    addToCart(product, size, color, quantity);
    openCart();
  };

  return (
    <div className="container pd">
      <Link to="/" className="pd__back">
        &larr; Quay lại danh sách
      </Link>

      <div className="pd__grid">
        {image ? <img className="pd__image" src={image} alt={name} /> : <div className="pd__image" />}

        <div>
          <h1 className="pd__name">{name}</h1>

          <div className="pd__prices">
            <span className="pd__price">{formatPrice(price)}</span>
            {old_price && <span className="pd__old">{formatPrice(old_price)}</span>}
          </div>

          {description && <p className="pd__desc">{description}</p>}

          <OptionPicker
            label="Màu sắc"
            options={colors}
            value={color}
            onChange={(c) => setPicked((p) => ({ ...p, color: c }))}
          />
          <OptionPicker
            label="Size"
            options={sizes}
            value={size}
            onChange={(s) => setPicked((p) => ({ ...p, size: s }))}
          />

          <div className="pd__buy">
            <div className="pd__qty">
              <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} aria-label="Giảm">
                -
              </button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity((q) => q + 1)} aria-label="Tăng">
                +
              </button>
            </div>
            <button className="btn" onClick={handleAdd}>
              Thêm vào giỏ
            </button>
          </div>

          <div className="pd__perks">
            <p>✅ Giao hàng 24h nội thành</p>
            <p>✅ Đổi trả miễn phí 7 ngày</p>
            <p>✅ Bảo hành 6 tháng</p>
          </div>
        </div>
      </div>
    </div>
  );
}
