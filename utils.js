export const products = [
  {
    id: 1,
    name: '삼성 MLT-D111S 호환 토너',
    printer: 'SL-M2027, M2077, M2079',
    category: 'samsung',
    price: 18900,
    original: 24500,
    yield: '1,000매',
    badge: '베스트',
    color: 'black',
    desc: '가정용 흑백 레이저 프린터에 맞춘 표준형 토너입니다.',
  },
  {
    id: 2,
    name: '캐논 CRG-337 재생 토너',
    printer: 'MF211, MF215, MF249dw',
    category: 'canon',
    price: 21700,
    original: 28000,
    yield: '2,400매',
    badge: '오늘출발',
    color: 'ink',
    desc: '문서 출력량이 많은 사무실에 알맞은 고용량 재생 토너입니다.',
  },
  {
    id: 3,
    name: 'HP 85A CE285A 호환 토너',
    printer: 'P1102, M1132, M1212',
    category: 'hp',
    price: 19900,
    original: 25900,
    yield: '1,600매',
    badge: '특가',
    color: 'black',
    desc: '진한 검정 농도와 안정적인 정착력을 갖춘 실속형 제품입니다.',
  },
  {
    id: 4,
    name: '브라더 TN-2480 대용량 토너',
    printer: 'HL-L2335D, DCP-L2550DW',
    category: 'brother',
    price: 34200,
    original: 41000,
    yield: '3,000매',
    badge: '대용량',
    color: 'graphite',
    desc: '잦은 교체가 번거로운 사용자에게 적합한 대용량 토너입니다.',
  },
  {
    id: 5,
    name: '삼성 CLT-K404S 컬러 세트',
    printer: 'SL-C430, C433, C483',
    category: 'samsung',
    price: 76900,
    original: 92000,
    yield: '검정 1,500매 / 컬러 1,000매',
    badge: '세트할인',
    color: 'color',
    desc: '검정, 청록, 자홍, 노랑을 한 번에 준비하는 컬러 토너 세트입니다.',
  },
  {
    id: 6,
    name: '후지제록스 CT202330 토너',
    printer: 'DocuPrint M225, M265',
    category: 'xerox',
    price: 28600,
    original: 35000,
    yield: '2,600매',
    badge: '빠른배송',
    color: 'graphite',
    desc: '업무용 흑백 문서 출력에 적합한 안정적인 호환 토너입니다.',
  },
];

export function formatPrice(value) {
  return `${value.toLocaleString('ko-KR')}원`;
}

export function findProduct(id) {
  return products.find((product) => product.id === id);
}
