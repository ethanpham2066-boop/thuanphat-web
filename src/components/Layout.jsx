import { useState, useCallback, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import CartSidebar from './CartSidebar';

export default function Layout() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  // Đổi trang thì cuộn lên đầu; có #hash (ví dụ /#products) thì cuộn tới mục đó
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      <Header openCart={openCart} />
      <main>
        <Outlet context={{ openCart }} />
      </main>
      <Footer />
      <CartSidebar isOpen={isCartOpen} onClose={closeCart} />
    </>
  );
}
