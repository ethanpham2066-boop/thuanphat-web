import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <h1>Giày thể thao chuẩn size – Giao nhanh 24h</h1>
        <p>Thuận Phát – Bước đến thuận lợi, giá hợp lý, đổi trả dễ dàng.</p>
        <div className="hero__actions">
          <a href="#products" className="btn">
            Xem bộ sưu tập
          </a>
          {/* Thay SO-DIEN-THOAI bằng số Zalo của shop */}
          <a href="https://zalo.me/SO-DIEN-THOAI" className="btn btn-secondary">
            Tư vấn size miễn phí
          </a>
        </div>
      </div>
    </section>
  );
}
