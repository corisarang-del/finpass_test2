# 2026-02-19 개발일지 (홈페이지 로딩 최적화)

## 요청
- 인트로 자동전환 속도는 그대로 유지
- 홈페이지 전반적인 로딩 속도 개선

## 핵심 변경
- 홈 페이지를 Client Component에서 Server Component로 전환
  - 파일: `app/page.tsx`
  - `useTranslations` 훅 제거, `getTranslations`/`getLocale` 서버 API 사용
- 인트로만 분리된 경량 Client Component로 유지
  - 파일: `components/LandingIntroGate.tsx`
  - 자동 전환 시간은 기존 1.4초 유지

## 기대 효과
- 홈 본문의 클라이언트 JS/hydration 부담 감소
- 초기 인터랙션 전 파싱/실행 비용 감소로 체감 로딩 개선

## 검증
- `npm run build` 성공
