const footer = (slide, total) => `<div class="slide-footer-line"></div><span class="slide-number">${String(slide.id).padStart(2, "0")} / ${String(total).padStart(2, "0")}</span>`;
const header = (slide) => `<div class="slide-kicker">${slide.kicker}</div><h2 class="slide-title">${slide.title}</h2><p class="slide-subtitle">${slide.subtitle}</p>`;

function bodyFor(type) {
  const bodies = {
    lenses: `<div class="content-grid"><div class="lens-cards">
      <div class="lens-card card"><span class="pill">01 · 내재가치</span><b>DCF</b><p>미래 잉여현금흐름을 현재 가치로 할인합니다.</p><strong>D</strong></div>
      <div class="lens-card card"><span class="pill">02 · 상대가치</span><b>Multiples</b><p>동종 기업과 시장의 지불 배수를 비교합니다.</p><strong>M</strong></div>
      <div class="lens-card card"><span class="pill">03 · 기대가치</span><b>Scenario</b><p>가정별 가격 범위와 기대수익률을 계산합니다.</p><strong>S</strong></div>
    </div></div>`,
    dcf: `<div class="content-grid"><div class="formula-card"><div class="formula">EV = Σ FCFₜ / (1+WACC)ᵗ + TV<span>ENTERPRISE VALUE FORMULA</span></div></div>
      <div class="assumption-list"><div class="assumption"><label>5Y REVENUE CAGR</label><b>14.2%</b></div><div class="assumption"><label>TERMINAL GROWTH</label><b>2.5%</b></div><div class="assumption"><label>WACC</label><b>8.7%</b></div><div class="assumption"><label>FCF MARGIN · Y5</label><b>19.0%</b></div></div></div>`,
    multiples: `<div class="content-grid"><div class="multiples-table">
      <div class="table-row head"><span>구분</span><span>현재</span><span>5Y 중앙값</span><span>피어 중앙값</span></div>
      <div class="table-row"><b>P/E</b><span>24.8×</span><span>27.1×</span><span>23.4×</span></div>
      <div class="table-row active"><b>EV / EBITDA</b><span>16.2×</span><span>18.6×</span><span>15.1×</span></div>
      <div class="table-row"><b>EV / Sales</b><span>5.8×</span><span>6.4×</span><span>5.2×</span></div>
      <div class="table-row"><b>P / FCF</b><span>29.1×</span><span>31.0×</span><span>27.8×</span></div></div>
      <div class="multiple-callout card"><span class="pill">FORWARD 12M</span><div class="metric">16.2<small>×</small></div><p>성장률 우위를 반영하면 피어 대비 약 7% 프리미엄은 정당화 가능.</p></div></div>`,
    peers: `<div class="content-grid"><div class="bar-chart">
      <div class="bar" style="--height:58%"><b>13.8×</b><span>Alpha</span></div><div class="bar active" style="--height:76%"><b>16.2×</b><span>Target</span></div><div class="bar" style="--height:68%"><b>15.1×</b><span>Beta</span></div><div class="bar" style="--height:89%"><b>18.4×</b><span>Gamma</span></div><div class="bar" style="--height:51%"><b>12.9×</b><span>Delta</span></div></div>
      <div class="peer-notes"><div class="peer-note"><i></i><div><b>성장 프리미엄</b><small>피어 대비 매출 CAGR +3.1%p</small></div></div><div class="peer-note"><i></i><div><b>마진 디스카운트</b><small>EBITDA 마진 −1.8%p</small></div></div><div class="peer-note"><i></i><div><b>밸런스</b><small>순현금 구조로 재무 리스크 제한</small></div></div></div></div>`,
    growth: `<div class="content-grid"><div class="scatter"><span class="scatter-label y">영업마진 ↑</span><span class="scatter-label x">매출 성장률 →</span>
      <i class="dot" style="--x:22%;--y:36%"><span>Alpha</span></i><i class="dot" style="--x:44%;--y:62%"><span>Beta</span></i><i class="dot active" style="--x:69%;--y:71%"><span>Target</span></i><i class="dot" style="--x:81%;--y:48%"><span>Gamma</span></i></div>
      <div class="growth-summary"><span class="pill">RULE OF 40</span><div class="metric">42<small>점</small></div><p class="slide-subtitle">성장률 23% + FCF 마진 19%. 성장의 속도와 현금 창출을 동시에 확보.</p></div></div>`,
    scenario: `<div class="content-grid"><div class="scenario-grid"><div class="scenario bull"><h3><span>BULL</span><small>25%</small></h3><ul><li>매출 CAGR 18%</li><li>영업마진 22%</li><li>Exit 18.0×</li></ul><div class="metric">₩92,000</div></div><div class="scenario base"><h3><span>BASE</span><small>50%</small></h3><ul><li>매출 CAGR 14%</li><li>영업마진 19%</li><li>Exit 16.0×</li></ul><div class="metric">₩76,000</div></div><div class="scenario bear"><h3><span>BEAR</span><small>25%</small></h3><ul><li>매출 CAGR 8%</li><li>영업마진 14%</li><li>Exit 12.5×</li></ul><div class="metric">₩51,000</div></div></div></div>`,
    risk: `<div class="content-grid"><div class="risk-map"><span class="risk-axis-y">가치 훼손 정도</span><div class="risk-quadrants"><span class="risk-item hot" style="--x:78%;--y:24%">경쟁 심화</span><span class="risk-item" style="--x:58%;--y:40%">마진 지연</span><span class="risk-item" style="--x:35%;--y:68%">규제</span><span class="risk-item" style="--x:78%;--y:77%">환율</span></div><span class="risk-axis-x">발생 가능성 →</span></div>
      <div class="watchlist"><div class="watch"><b>선행 지표 01</b><p>분기 신규 고객 순증</p></div><div class="watch"><b>선행 지표 02</b><p>매출총이익률과 CAC 회수기간</p></div><div class="watch"><b>선행 지표 03</b><p>상위 5개 고객 매출 집중도</p></div></div></div>`,
    verdict: `<div class="content-grid"><div class="verdict-panel"><span class="slide-kicker">BASE CASE</span><h3>기준가치 범위</h3><div class="price-row"><div class="metric">₩72–80K</div><span class="upside">+18% UPSIDE</span></div><p class="slide-subtitle">현재가 ₩64,500 기준 · 예시 데이터</p></div>
      <div class="decision-list"><div class="decision"><span>1</span><div><b>가정의 변화 추적</b><p>성장률·마진·자본비용을 분기마다 갱신</p></div></div><div class="decision"><span>2</span><div><b>안전마진 확보</b><p>기준가치보다 충분히 낮은 가격에서 진입</p></div></div><div class="decision"><span>3</span><div><b>틀렸을 때 빠르게 수정</b><p>투자 논리가 깨지면 목표가가 아니라 판단을 변경</p></div></div></div></div>`
  };
  return bodies[type] || "";
}

export function renderSlide(slide, allSlides) {
  if (slide.type === "framework") return `<div class="slide-inner"><span class="framework-index">${slide.kicker}</span><div class="framework-rule"></div><div class="framework-copy"><h1>${slide.title}</h1><p>${slide.subtitle}</p></div><div class="framework-visual"></div><span class="framework-tag">${slide.tag}</span><div class="accent-block"></div></div>`;
  if (slide.type === "overview") {
    const thumbnails = allSlides.map((item, index) => `<button class="thumbnail" data-go-slide="${index}" aria-label="${item.id}번 ${item.navTitle} 슬라이드로 이동"><span class="thumbnail-index">${String(item.id).padStart(2, "0")}</span><span class="thumbnail-title">${item.navTitle}</span><span class="thumbnail-mini"><i style="height:35%"></i><i></i><i></i><i></i></span></button>`).join("");
    return `<div class="slide-inner">${header(slide)}<div class="thumbnail-grid">${thumbnails}</div></div>`;
  }
  return `<div class="slide-inner">${header(slide)}${bodyFor(slide.type)}${footer(slide, allSlides.length)}<div class="accent-block"></div></div>`;
}
