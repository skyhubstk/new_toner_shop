import { Link } from 'react-router-dom';
import TonerVisual from './TonerVisual.jsx';
import { findProduct, formatPrice } from '../utils.js';

function CartPage({ cart, changeQty, removeItem }) {
  const items = cart.map((item) => ({ ...item, product: findProduct(item.productId) }));
  const total = items.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  const delivery = total >= 50000 || total === 0 ? 0 : 3000;
  const payable = total + delivery;

  return (
    <section className="section page-section two-column">
      <div>
        <span className="eyebrow">Cart</span>
        <h2>장바구니</h2>
        <div className="cart-list">
          {items.length > 0 ? (
            items.map((item) => (
              <div className="cart-row" key={item.productId}>
                <div className="mini-visual">
                  <TonerVisual product={item.product} />
                </div>
                <div>
                  <strong>{item.product.name}</strong>
                  <span>
                    {formatPrice(item.product.price)} / {item.product.yield}
                  </span>
                </div>
                <div className="qty-control">
                  <button
                    onClick={() => changeQty(item.productId, -1)}
                    aria-label="수량 감소"
                  >
                    -
                  </button>
                  <span>{item.qty}</span>
                  <button
                    onClick={() => changeQty(item.productId, 1)}
                    aria-label="수량 증가"
                  >
                    +
                  </button>
                </div>
                <strong>{formatPrice(item.product.price * item.qty)}</strong>
                <button
                  className="icon-button"
                  onClick={() => removeItem(item.productId)}
                  aria-label="삭제"
                >
                  x
                </button>
              </div>
            ))
          ) : (
            <p className="empty">장바구니가 비어 있습니다.</p>
          )}
        </div>
      </div>
      <aside className="summary">
        <h3>주문 금액</h3>
        <div>
          <span>상품 금액</span>
          <strong>{formatPrice(total)}</strong>
        </div>
        <div>
          <span>배송비</span>
          <strong>{delivery ? formatPrice(delivery) : '무료'}</strong>
        </div>
        <div className="total">
          <span>결제 예정</span>
          <strong>{formatPrice(payable)}</strong>
        </div>
        <Link to="/checkout" className="primary-button wide">
          주문서 작성
        </Link>
      </aside>
    </section>
  );
}

export default CartPage;
