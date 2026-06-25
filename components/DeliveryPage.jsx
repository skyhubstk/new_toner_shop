function DeliveryPage() {
  return (
    <section className="section page-section split">
      <div className="lookup-panel">
        <span className="eyebrow">Delivery</span>
        <h2>주문/배송 조회</h2>
        <form>
          <label>
            주문번호
            <input type="text" defaultValue="TM20260621-0388" />
          </label>
          <label>
            휴대폰 번호
            <input type="tel" defaultValue="010-1234-5678" />
          </label>
          <button type="button" className="ghost-button">
            조회하기
          </button>
        </form>
      </div>
      <div className="timeline">
        <div className="done">
          <span></span>
          <strong>주문 접수</strong>
          <p>결제 확인이 완료되었습니다.</p>
        </div>
        <div className="done">
          <span></span>
          <strong>상품 준비</strong>
          <p>토너 포장 및 송장 출력 중입니다.</p>
        </div>
        <div>
          <span></span>
          <strong>배송 출발</strong>
          <p>오늘 18시 이후 배송 추적이 가능합니다.</p>
        </div>
      </div>
    </section>
  );
}

export default DeliveryPage;
