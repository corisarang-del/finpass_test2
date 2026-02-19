# 2026-02-19 개발일지 - 중단 작업 복구 + PRD 보강

## 목표
- 중단된 작업 복구
  - `NotificationsContext + 알림 배지`
  - `MilestoneModal 다국어 + formatCurrency`
- PRD 대비 현재 구현 갭 점검 후 즉시 반영 가능한 항목 보강

## 변경 파일
- `context/NotificationsContext.tsx`
  - 알림 전역 상태 컨텍스트 추가
  - 읽음 처리/전체 읽음 처리/초기화 제공
  - `localStorage(finpass-notifications)` 동기화
- `lib/notifications.ts`
  - 알림 타입/초기 데이터/파싱 유틸/배지 포맷 유틸 추가
- `app/layout.tsx`
  - `NotificationsProvider` 연결
- `components/Header.tsx`
  - 알림 배지 숫자를 하드코딩 `3`에서 전역 unread count로 변경
- `app/notifications/page.tsx`
  - 페이지 로컬 알림 상태 제거
  - 전역 알림 컨텍스트 상태 사용으로 헤더 배지와 동기화
- `components/MilestoneModal.tsx`
  - 번역 리소스 연동 (`tr.milestoneModal`)
  - `savedAmount` 표시 추가 + `formatCurrency(lang)` 적용
- `app/goals/page.tsx`
  - 마일스톤 문구 하드코딩 제거
  - 번역 키 기반 데이터 + `savedAmount` 전달
- `lib/translations.ts`
  - `milestoneModal.savedAmount` (KO/EN) 추가
  - `goals.travelMilestoneTitle`, `goals.travelMilestoneDesc` (KO/EN) 추가

## PRD 대비 이번 보강 범위
- Phase 4 알림 엔진 MVP 방향 보강
  - 알림 목록 페이지와 헤더 배지 상태를 단일 소스로 연결
- 다국어 정책 보강
  - 마일스톤 모달 고정 한국어 문구 제거
- 금액 표기 정책 보강
  - 마일스톤 모달 누적 저축액에 locale별 통화 포맷 적용

## 남은 주요 갭 (대규모라 이번 범위 제외)
- URL locale 라우팅 (`/ko`, `/en`) 미적용
- `next-intl`, `middleware.ts` 기반 i18n 아키텍처 미적용
- Zustand 스토어 구조 미도입
- PRD의 일부 성능/테스트 기준(예: 시뮬레이션 <100ms, 단위 테스트) 미검증

## 검증 계획
- `npm run build` 성공 여부 확인
- 수동 확인
  - `/notifications`에서 읽음 처리 시 헤더 배지 즉시 감소
  - `마일스톤` 모달에서 번역 문자열/누적 저축액 통화 포맷 표시

## 추가 보강 (2차)
- `app/dashboard/page.tsx`
  - 하드코딩 KRW 문구를 `formatCurrency(lang)` 기반으로 교체
  - 총자산/월저축/예상자산/목표 카드 금액 표기 locale 연동
- `app/simulation/page.tsx`
  - 최종 예측값/차이값/툴팁/레퍼런스 라벨 금액을 locale 연동
  - 차트 툴팁 레이블도 번역 키(`currentPath`, `simulated`) 사용
- `app/goals/page.tsx`
  - 성장 차트 툴팁 금액을 locale 연동

## 2차 검증 계획
- `npm run build` 재검증
- 수동 확인
  - KO/EN 토글 시 대시보드/시뮬레이션/목표 툴팁 금액 단위 변화 확인

## 추가 보강 (3차)
- `app/goals/page.tsx`
  - 목표 카드 CTA를 `/goals/[id]` 상세 페이지로 연결
- `app/dashboard/page.tsx`
  - 목표 카드별 상세 진입 링크 추가 (`/goals/[id]`)
- `lib/translations.ts`
  - `goals.viewDetail`, `dashboard.viewDetail` 번역 키 추가 (KO/EN)

## 3차 검증 계획
- `npm run build` 재검증
- 수동 확인
  - 대시보드/목표목록에서 목표 상세 페이지 진입 동작 확인

## 추가 보강 (4차: URL Locale + Middleware)
- `middleware.ts` 추가
  - 비로케일 경로 접근 시 `/ko` 또는 `/en`으로 리다이렉트
  - locale 결정 기준: `finpass-lang` 쿠키 (없으면 `ko`)
- `lib/i18n.ts` 추가
  - locale/lang 변환, pathname locale 파싱/제거, locale prefix 유틸
- `context/LanguageContext.tsx` 보강
  - URL locale 우선으로 언어 상태 동기화
  - 언어 토글 시 localStorage + cookie 저장 후 `/ko↔/en` 경로 전환
- `components/Header.tsx` 보강
  - active 판별을 locale 제거 경로 기준으로 변경
  - 주요 링크를 locale prefix 경로로 생성
- `app/[locale]/**` 라우트 추가 (re-export)
  - 기존 페이지를 재사용해 `/ko/*`, `/en/*` 실제 라우트 제공

## 추가 보강 (5차: Next 16 proxy 컨벤션)
- `middleware.ts` 제거
- `proxy.ts`로 동일 로직 이전
  - 비로케일 경로를 `/ko` 또는 `/en`으로 리다이렉트
  - static/API 경로 제외

## 추가 보강 (6차: next-intl 최소 연동)
- 패키지 설치: `next-intl`
- `next.config.ts`
  - `next-intl/plugin` 적용 (`./i18n/request.ts`)
- `i18n/request.ts` 추가
  - locale별 메시지 로딩(ko/en)
- `messages/ko.json`, `messages/en.json` 추가
- `app/[locale]/layout.tsx`
  - `NextIntlClientProvider` + `getMessages` 연동

## 비고
- 기존 커스텀 번역(`lib/translations.ts`, `LanguageContext`)은 유지
- 현재는 URL locale + next-intl 기반을 공존시켜 점진 이전 가능한 상태

## 추가 보강 (7차)
- `app/layout.tsx`
  - `cookies()` 기반으로 `html lang` 동기화 (`EN` 쿠키면 `en`, 기본 `ko`)

## 추가 보강 (8차: next-intl 점진 치환 1단계)
- `components/Header.tsx`
  - `useLang().tr` 의존 제거
  - `useTranslations('nav')`로 네비게이션 텍스트 치환
- `app/notifications/page.tsx`
  - `useLang().tr.notifications` 의존 제거
  - `useTranslations('notifications')`로 텍스트 치환
- `messages/ko.json`, `messages/en.json`
  - `nav`, `notifications` 네임스페이스 확장
- `app/layout.tsx`
  - 루트에도 `NextIntlClientProvider` 연결 (비로케일 라우트 안정성 보장)

## 비고
- 현재 구조: 커스텀 번역(`lib/translations.ts`)과 `next-intl` 공존
- 마이그레이션 전략: 화면 단위로 `next-intl` 점진 전환

## 추가 보강 (9차: next-intl 점진 치환 2단계)
- `app/dashboard/page.tsx`
  - `useLang().tr.dashboard` -> `useTranslations('dashboard')` 전환
  - 통화 포맷은 기존처럼 `useLang().lang + formatCurrency` 유지
- `app/goals/page.tsx`
  - `useLang().tr.goals` -> `useTranslations('goals')` 전환
  - 탭 라벨 배열은 `tab1/tab5/tab10` 키로 분리
- `messages/ko.json`, `messages/en.json`
  - `dashboard`, `goals` 네임스페이스 키 추가

## 검증
- `npm run build` 통과

## 추가 보강 (10차: next-intl 점진 치환 3단계)
- `app/simulation/page.tsx`
  - `useLang().tr.simulation` -> `useTranslations('simulation')` 전환
- `app/profile/page.tsx`
  - `useLang().tr.profile` -> `useTranslations('profile')` 전환
  - 동적 알림 라벨/설명 키를 메시지 기반으로 매핑
- `app/vision-board/page.tsx`
  - `useLang().tr.visionBoard` -> `useTranslations('visionBoard')` 전환
  - 메시지/팁/요일 배열을 메시지 키(`messages.*`, `tips.*`, `weekDays.*`) 기반으로 치환
- `messages/ko.json`, `messages/en.json`
  - `simulation`, `profile`, `visionBoard` 네임스페이스 추가

## 검증
- `npm run build` 통과

## 추가 보강 (11차: next-intl 점진 치환 4단계 - 온보딩)
- `app/onboarding/values/page.tsx`
  - `useLang().tr.onboarding` -> `useTranslations('onboarding')` 전환
  - 가치 카드 라벨/설명은 `values.*` 키 매핑으로 치환
- `app/onboarding/goals/page.tsx`
  - `useTranslations('onboarding')` 전환
  - 프리셋/폼 라벨/버튼/기간 단위 키 치환
- `app/onboarding/profile/page.tsx`
  - `useTranslations('onboarding')` 전환
  - 입력 레이블/안내 문구/보안 항목 키 치환
- `app/onboarding/result/page.tsx`
  - `useTranslations('onboarding')` 전환
  - 로딩 단계 배열을 `loadingSteps.step1~4` 키로 전환
- `messages/ko.json`, `messages/en.json`
  - `onboarding` 네임스페이스 신규 추가

## 검증
- `npm run build` 통과

## 추가 보강 (12차: 잔여 전면 정리)
- `app/page.tsx`
  - 랜딩 페이지를 `useTranslations('landing')` 기반으로 전환
- `app/goals/[id]/page.tsx`
  - `useTranslations('goals')`, `useTranslations('goalDetail')`로 전환
- `components/MilestoneModal.tsx`
  - `useTranslations('milestoneModal')`로 전환
- `context/LanguageContext.tsx`
  - `tr` 상태 제거, 언어 상태 전용 컨텍스트로 축소
- `lib/i18n.ts`
  - `Lang` 타입 소스 일원화
- `lib/formatCurrency.ts`, `lib/notifications.ts`
  - `Lang` import를 `lib/i18n.ts`로 변경
- `messages/ko.json`, `messages/en.json`
  - `landing`, `goalDetail`, `milestoneModal`, `onboarding` 보강
- `lib/translations.ts`
  - 전체 치환 완료로 파일 삭제

## 최종 검증
- `npm run build` 통과
- `useLang().tr` / `lib/translations.ts` 참조 0건 확인
