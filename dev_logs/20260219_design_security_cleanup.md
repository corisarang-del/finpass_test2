# 2026-02-19 개발일지 (디자인 정리 + 보안 보강)

## 작업 목표
- UI를 더 깔끔하고 일관된 톤으로 정리
- 최소한의 보안 하드닝 적용
- 빌드 검증 후 커밋

## 변경 내용
1. 디자인 정리
- `app/globals.css`
  - 배경 톤/그라데이션 정돈
  - 공통 카드 스타일(`.fp-card`) 및 포커스 표시 강화
- `components/Header.tsx`
  - 반투명+블러 헤더로 시인성 개선
  - 언어 토글 텍스트 단순화(EN/KO)
- `app/page.tsx`, `app/goals/page.tsx`, `app/simulation/page.tsx`
  - 카드 스타일 공통 클래스 적용으로 시각적 일관성 향상

2. 보안 보강
- `next.config.ts`
  - `poweredByHeader: false`
  - 보안 헤더 추가
    - `X-Content-Type-Options: nosniff`
    - `X-Frame-Options: DENY`
    - `Referrer-Policy: strict-origin-when-cross-origin`
    - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
    - `Cross-Origin-Opener-Policy: same-origin`
    - `Cross-Origin-Resource-Policy: same-origin`
- `context/LanguageContext.tsx`
  - 언어 쿠키 저장 시 `encodeURIComponent` 적용
  - HTTPS 환경에서 `Secure` 속성 자동 부여
- `app/onboarding/goals/page.tsx`
  - `values` 쿼리 파라미터 allowlist 검증
  - 목표명 입력 sanitize(`<`, `>` 제거) + 최대 40자 제한
  - 금액/기간 값 clamp 적용
- `app/onboarding/values/page.tsx`, `app/onboarding/profile/page.tsx`
  - locale-aware 경로 이동으로 경로 일관성 강화

## 검증
- `npm run build` 성공
- Next.js 16 빌드 및 정적 페이지 생성 정상 완료

## 회귀 영향
- 기존 기능 로직 변경 최소화(스타일/입력 검증/헤더 설정 중심)
- 라우팅은 locale 기반으로 일관성 증가
