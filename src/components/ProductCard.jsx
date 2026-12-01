import { Link } from 'react-router-dom';
import { useCart } from '../CartContext';
import { formatPrice } from '../lib/format';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { id, name, image, price, old_price, tag, sizes, colors } = product;

  // Lưu ý: đang tự chọn size/màu đầu tiên. Cân nhắc đổi thành "Chọn size" dẫn tới trang chi tiết.
  const handleAdd = () => addToCart(product, sizes?.[0] ?? 42, colors?.[0] ?? 'Mặc định', 1);

  return (
    <article className="card">
      <Link to={`/product/${id}`} className="card__link">
        <div className="card__media">
          {tag === 'Bán chạy' && <span className="card__tag">BÁN CHẠY</span>}
          {image ? <img src={image} alt={name} loading="lazy" /> : <div className="card__placeholder" />}
        </div>
        <h3 className="card__name">{name}</h3>
        <div className="card__prices">
          <span className="card__price">{formatPrice(price)}</span>
          {old_price && <span className="card__old-price">{formatPrice(old_price)}</span>}
        </div>
      </Link>

      <button className="card__add" onClick={handleAdd}>
        Thêm vào giỏ
      </button>
    </article>
  );
}
