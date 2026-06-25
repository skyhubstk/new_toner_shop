import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import SiteHeader from './components/SiteHeader.jsx';
import HomePage from './components/HomePage.jsx';
import CartPage from './components/CartPage.jsx';
import CheckoutPage from './components/CheckoutPage.jsx';
import DeliveryPage from './components/DeliveryPage.jsx';
import LoginPage from './components/LoginPage.jsx';
import JoinPage from './components/JoinPage.jsx';
import FindIdPage from './components/FindIdPage.jsx';
import FindPasswordPage from './components/FindPasswordPage.jsx';
import DetailModal from './components/DetailModal.jsx';
import './styles.css';

function App() {
  const [cart, setCart] = useState([
    { productId: 1, qty: 1 },
    { productId: 3, qty: 2 },
  ]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  function addToCart(productId) {
    setCart((prev) => {
      const item = prev.find((i) => i.productId === productId);
      if (item) {
        return prev.map((i) => (i.productId === productId ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { productId, qty: 1 }];
    });
  }

  function changeQty(productId, amount) {
    setCart((prev) =>
      prev
        .map((i) => (i.productId === productId ? { ...i, qty: i.qty + amount } : i))
        .filter((i) => i.qty > 0),
    );
  }

  function removeItem(productId) {
    setCart((prev) => prev.filter((i) => i.productId !== productId));
  }

  function openDetail(product) {
    setSelectedProduct(product);
  }

  function closeDetail() {
    setSelectedProduct(null);
  }

  return (
    <BrowserRouter>
      <SiteHeader cart={cart} />
      <main>
        <Routes>
          <Route
            path="/"
            element={<HomePage addToCart={addToCart} openDetail={openDetail} />}
          />
          <Route
            path="/cart"
            element={<CartPage cart={cart} changeQty={changeQty} removeItem={removeItem} />}
          />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/delivery" element={<DeliveryPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/join" element={<JoinPage />} />
          <Route path="/find-id" element={<FindIdPage />} />
          <Route path="/find-password" element={<FindPasswordPage />} />
        </Routes>
      </main>
      <footer>
        <strong>토크몰</strong>
        <span>고객센터 1588-0388</span>
      </footer>
      {selectedProduct && (
        <DetailModal
          product={selectedProduct}
          addToCart={addToCart}
          closeDetail={closeDetail}
        />
      )}
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(<App />);
