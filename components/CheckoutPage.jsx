function CheckoutPage() {
  return (
    <section className="section page-section checkout">
      <div>
        <span className="eyebrow">Checkout</span>
        <h2>주문/결제</h2>
      </div>
      <form className="order-form">
        <label>
          주문자명
          <input type="text" defaultValue="윤석진" />
        </label>
        <label>
          연락처
          <input type="tel" defaultValue="010-1234-5678" />
        </label>
        <label>
          배송지
          <input type="text" defaultValue="서울시 강남구 테헤란로 123" />
        </label>
        <label>
          결제수단
          <select defaultValue="신용카드">
            <option>신용카드</option>
            <option>무통장입금</option>
            <option>간편결제</option>
          </select>
        </label>
        <label className="full">
          배송 요청사항
          <input type="text" placeholder="부재 시 문 앞에 놓아주세요" />
        </label>
        <button type="button" className="primary-button">
          결제하기
        </button>
      </form>
    </section>
  );
}

export default CheckoutPage;
