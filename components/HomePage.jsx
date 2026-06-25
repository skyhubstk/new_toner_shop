import { useState } from 'react';
import { Link } from 'react-router-dom';
import TonerVisual from './TonerVisual.jsx';
import ProductCard from './ProductCard.jsx';
import { products } from '../utils.js';

const categories = [
  ['all', '전체'],
  ['samsung', '삼성'],
  ['canon', '캐논'],
  ['hp', 'HP'],
  ['brother', '브라더'],
  ['xerox', '제록스'],
];

function HomePage({ addToCart, openDetail }) {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = products.filter((product) => {
    const byCategory = filter === 'all' || product.category === filter;
    const keyword = search.trim().toLowerCase();
    const bySearch =
      !keyword || `${product.name} ${product.printer}`.toLowerCase().includes(keyword);
    return byCategory && bySearch;
  });

  function handleFilterClick(key) {
    setFilter(key);
    setTimeout(() => {
      document.querySelector('#products')?.scrollIntoView({ block: 'start' });
    }, 0);
  }

  function handleSearch(e) {
    setSearch(e.target.value);
    setTimeout(() => {
      document.querySelector('#products')?.scrollIntoView({ block: 'start' });
    }, 0);
  }

  function scrollToProducts(e) {
    e.preventDefault();
    document.querySelector('#products')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">프린터 토너 전문몰</span>
          <h1>내 프린터에 맞는 토너를 빠르게 찾고 주문하세요.</h1>
          <p>
            브랜드별 호환 토너, 재생 토너, 컬러 세트를 한 곳에서 비교하고 필요한 상품만
            장바구니에 담을 수 있습니다.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#products" onClick={scrollToProducts}>
              추천 토너 보기
            </a>
            <Link className="ghost-button" to="/delivery">
              배송조회
            </Link>
          </div>
        </div>
        <div className="hero-stage" aria-hidden="true">
          <div className="printer">
            <span className="paper"></span>
            <span className="printer-top"></span>
            <span className="printer-body"></span>
            <span className="printer-panel"></span>
          </div>
          <div className="floating-toner one">
            <TonerVisual product={products[4]} />
          </div>
          <div className="floating-toner two">
            <TonerVisual product={products[1]} />
          </div>
        </div>
      </section>

      <section className="section band" id="products">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Product</span>
            <h2>추천 토너</h2>
          </div>
          <label className="search-box">
            <span>검색</span>
            <input
              type="search"
              value={search}
              onChange={handleSearch}
              placeholder="모델명 또는 상품명"
            />
          </label>
        </div>

        <div className="category-tabs" role="tablist" aria-label="브랜드 필터">
          {categories.map(([key, label]) => (
            <button
              key={key}
              className={filter === key ? 'active' : ''}
              onClick={() => handleFilterClick(key)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {filtered.length > 0 ? (
            filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                addToCart={addToCart}
                openDetail={openDetail}
              />
            ))
          ) : (
            <p className="empty">검색된 상품이 없습니다.</p>
          )}
        </div>
      </section>
    </>
  );
}

export default HomePage;
