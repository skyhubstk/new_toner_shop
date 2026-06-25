import TonerVisual from './TonerVisual.jsx';
import { formatPrice } from '../utils.js';

function DetailModal({ product, addToCart, closeDetail }) {
  function handleBackdropClick(e) {
    if (e.target === e.currentTarget) {
      closeDetail();
    }
  }

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="detail-title">
        <button className="modal-close" onClick={closeDetail} aria-label="닫기">
          x
        </button>
        <div className="modal-grid">
          <TonerVisual product={product} />
          <div>
            <span className="badge">{product.badge}</span>
            <h2 id="detail-title">{product.name}</h2>
            <p>{product.desc}</p>
            <dl className="spec-list">
              <div>
                <dt>호환 프린터</dt>
                <dd>{product.printer}</dd>
              </div>
              <div>
                <dt>예상 출력량</dt>
                <dd>{product.yield}</dd>
              </div>
              <div>
                <dt>배송</dt>
                <dd>평일 15시 이전 주문 시 당일 발송</dd>
              </div>
            </dl>
            <strong className="modal-price">{formatPrice(product.price)}</strong>
            <button
              className="primary-button wide"
              onClick={() => addToCart(product.id)}
            >
              장바구니 담기
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default DetailModal;
