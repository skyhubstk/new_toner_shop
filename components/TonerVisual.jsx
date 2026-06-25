function TonerVisual({ product }) {
  return (
    <div className={`toner-visual toner-${product.color}`} aria-hidden="true">
      <span className="toner-cap"></span>
      <span className="toner-body"></span>
      <span className="toner-label">{product.category.toUpperCase()}</span>
      <span className="toner-drum"></span>
    </div>
  );
}

export default TonerVisual;
