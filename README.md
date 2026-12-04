# 전원대 — 개발·기획 포트폴리오 원페이지

사업·운영·투자 기획을 이해하는 개발자 **전원대**의 포트폴리오 + 외주 상담 신청 페이지.
정적 HTML/CSS/JS 한 장이라 GitHub Pages에서 바로 뜨고, 문의 폼은 서버 없이 구글 폼으로 접수된다.

- **라이브**: https://wjsdnjseo37-coder.github.io/wondae-portfolio/
- **저장소**: https://github.com/wjsdnjseo37-coder/wondae-portfolio (main / root, GitHub Pages)
- **문의 접수**: 구글 폼 `전원대 포트폴리오 상담 신청 (사이트 문의 접수)`
  - 응답 보기: https://docs.google.com/forms/d/1i4P59yRaxbkieFF01XiQvKdJ4ZR8S3xuFKhRy6fBIxU/edit#responses
  - 새 응답이 오면 wjsdnjseo37@gmail.com 으로 알림 메일이 간다.
  - 폼 항목 ID는 `assets/js/main.js`의 `ENTRY` 상수에 있다. 폼 질문을 바꾸면 여기도 같이 고쳐야 한다.
- **이미지**: `assets/img/` — 모두 실제 운영 중인 서비스에서 직접 촬영(경력ON·AI 파트너·보험왕·멍냥 관상소·PawVoyage·쇼츠 제작기). 내부 관리자 화면·계정 정보는 넣지 않았다.
- **OG 이미지**: `assets/img/og.png` (1200×630)

## 고칠 때

1. `index.html` / `assets/css/style.css` / `assets/js/main.js` 수정
2. `git add -A && git commit -m "..." && git push origin main`
3. 1~2분 뒤 Pages가 자동 재배포된다.
