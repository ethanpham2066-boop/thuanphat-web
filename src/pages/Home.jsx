import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../hooks/useProducts';
import './Home.css';

const FEATURES = [
  { icon: '🚚', title: 'Giao hàng 24h', desc: 'Nội thành TP.HCM & Hà Nội' },
  { icon: '↩️', title: 'Đổi trả 7 ngày', desc: 'Chính sách đổi trả dễ dàng' },
  { icon: '📏', title: 'Size chuẩn', desc: 'Tư vấn theo chiều dài chân' },
  { icon: '💰', title: 'Giá thật', desc: 'Không phát sinh' },
];

export default function Home() {
  const { products, loading, error } = useProducts();

  return (
    <>
      <Hero />

      <section id="products" className="home__section home__section--light">
        <div className="container">
          <h2 className="section-title">Sản phẩm nổi bật</h2>

          {loading ? (
            <p className="loading">Đang tải sản phẩm...</p>
          ) : error ? (
            <p className="home__msg home__msg--error">
              Không tải được sản phẩm. Vui lòng thử lại sau.
              {import.meta.env.DEV && <small> ({error})</small>}
            </p>
          ) : products.length === 0 ? (
            <p className="home__msg">Chưa có sản phẩm nào.</p>
          ) : (
            <div className="home__grid">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section id="features" className="home__section">
        <div className="container">
          <h2 className="section-title">Vì sao chọn Thuận Phát?</h2>
          <div className="home__features">
            {FEATURES.map(({ icon, title, desc }) => (
              <div className="feature" key={title}>
                <div className="feature__icon">{icon}</div>
                <div className="feature__title">{title}</div>
                <div className="feature__desc">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
