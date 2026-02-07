# Astro Wheel (Dodecatemoria)

점성술 차트(네이탈/도데카테모리아) 시각화 및 아스펙트 분석용 단일 프론트엔드 프로젝트입니다.

## 주요 기능

- 네이탈(Natal) / 도데(Dode) 레이어 토글
- 아스펙트 모드 전환
  - `Nat`, `Anti`, `Para`, `D-D`, `N-D`, `Off`
- 하우스 필터(Angle/Trine/Square/Sextile)
- 오브(Orb) 값 전환 (`2°`, `4°`, `6°`, `8°`)
- 도시 검색(Open-Meteo API)으로 위도/경도/고도/시간대 자동 입력
- 표/휠 동기화 하이라이트 및 연결선 표시

## 파일 구조

- `index.html`: 페이지 마크업, 레이아웃, UI 컨트롤
- `styles.css`: 전체 스타일(CSS)
- `app.js`: 계산 로직, 렌더링, 상호작용 로직

## 실행 방법

빌드 과정 없이 정적 파일로 동작합니다.

1. 프로젝트 폴더에서 `index.html`을 브라우저로 열기
2. 또는 간단한 로컬 서버로 실행

예시(PowerShell):

```powershell
python -m http.server 8000
```

브라우저에서 `http://localhost:8000` 접속

## 외부 의존성

- Tailwind CDN: `https://cdn.tailwindcss.com`
- Google Fonts: `Noto Sans Symbols 2`, `Inter`
- Open-Meteo APIs
  - Geocoding: `https://geocoding-api.open-meteo.com`
  - Elevation/Forecast: `https://api.open-meteo.com`

## 최근 UI/접근성 개선 사항

- CSS/JS 분리: 인라인 코드 제거
- 토글 UI를 `button` 기반으로 변경
- `aria-pressed`, `aria-live`, 라벨 `for` 연결 적용
- 입력 검증 및 인라인 메시지(`form-message`) 추가
- 좁은 화면에서 중앙 표 영역이 깨지지 않도록 가로 스크롤 처리

## 참고

- 계산 엔진/표시 로직은 `app.js` 내 단일 스크립트에 밀집되어 있습니다.
- 기능 확장 시, 계산 로직과 렌더링 로직을 모듈 단위로 분리하는 것을 권장합니다.
