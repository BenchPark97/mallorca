# 마요르카 신혼여행 플래너 (React + Vite + Tailwind)

구글지도 경로/장소 링크가 자동으로 열리는 신혼여행 플래너입니다.

## 로컬 실행
```bash
npm install
npm run dev
```
브라우저에서 표시되는 로컬 주소(예: http://localhost:5173)에 접속하세요.

## GitHub 업로드
1) Git 초기화 및 첫 업로드
```bash
git init
git add .
git commit -m "Initial commit: Mallorca honeymoon planner"
git branch -M main
git remote add origin https://github.com/<YOUR_ID>/mallorca-honeymoon.git
git push -u origin main
```

## Vercel 배포
1) https://vercel.com 에서 GitHub 연결
2) New Project → 이 저장소 선택 → Deploy
3) 배포된 URL 공유

## 커스터마이즈
- 출발지(숙소) 변경: `src/App.jsx`의 `originDefault` 값을 원하는 주소로 수정
- 일정/장소: `itinerary` 배열에서 원하는 Day 항목을 추가/수정
