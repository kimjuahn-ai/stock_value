# Stock Valuation PPT Site

GitHub Pages에서 바로 작동하는 순수 HTML/CSS/JavaScript 주식 밸류에이션 프레젠테이션입니다. 별도의 설치나 빌드가 필요 없습니다.

## GitHub Pages 배포

1. 이 폴더의 내용만 GitHub 저장소 최상위에 업로드합니다.
2. GitHub 저장소의 **Settings → Pages**로 이동합니다.
3. **Deploy from a branch**를 선택하고, `main` 브랜치와 `/(root)` 폴더를 지정합니다.
4. Save를 누르면 몇 분 뒤 사이트 주소가 생성됩니다.

## 슬라이드 추가

`js/slides-data.js`에 슬라이드 메타데이터를 추가하고, 필요하면 `js/render.js` 및 `css/slides.css`에 새 레이아웃을 넣습니다. 전체 슬라이드 수, 진행률, 모아보기 썸네일은 자동으로 갱신됩니다.

```text
stock-valuation-ppt-site/
├─ index.html
├─ css/
│  ├─ reset.css
│  ├─ theme.css
│  └─ slides.css
├─ js/
│  ├─ slides-data.js
│  ├─ render.js
│  └─ navigation.js
├─ assets/
│  ├─ images/
│  ├─ charts/
│  └─ icons/
└─ README.md
```
