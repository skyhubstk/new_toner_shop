import TonerVisual from './TonerVisual.jsx';
import { formatPrice } from '../utils.js';

function ProductCard({ product, addToCart, openDetail }) {
  return (
    <article className="product-card">
      <button
        className="image-button"
        onClick={() => openDetail(product)}
        aria-label={`${product.name} 상세보기`}
      >
        <TonerVisual product={product} />
      </button>
      <div className="product-info">
        <div className="row-between">
          <span className="badge">{product.badge}</span>
          <span className="yield">{product.yield}</span>
        </div>
        <h3>{product.name}</h3>
        <p>{product.printer}</p>
        <div className="price-line">
          <strong>{formatPrice(product.price)}</strong>
          <span>{formatPrice(product.original)}</span>
        </div>
        <div className="card-actions">
          <button className="ghost-button" onClick={() => openDetail(product)}>
            상세
          </button>
          <button className="primary-button" onClick={() => addToCart(product.id)}>
            담기
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
