import { Link, useLocation } from 'react-router-dom';

function SiteHeader({ cart }) {
  const { pathname } = useLocation();
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const isAccountPage = ['/login', '/join', '/find-id', '/find-password'].includes(pathname);

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="토크몰 홈">
        <span className="brand-mark">TM</span>
        <span>토크몰</span>
      </Link>
      <nav>
        <Link to="/" className={pathname === '/' ? 'active' : ''}>
          상품
        </Link>
        <Link to="/delivery" className={pathname === '/delivery' ? 'active' : ''}>
          주문/배송
        </Link>
      </nav>
      <div className="header-actions">
        <Link
          className={`cart-pill ${['/cart', '/checkout'].includes(pathname) ? 'active' : ''}`}
          to="/cart"
        >
          장바구니 {count}
        </Link>
        <Link
          className={`login-pill ${isAccountPage ? 'active' : ''}`}
          to="/login"
        >
          로그인
        </Link>
      </div>
    </header>
  );
}

export default SiteHeader;
