# KO 모드 한국어화 완성

## 날짜
2026-02-19

## 문제
KO(한국어) 모드 선택 시 영어 텍스트가 많이 노출됨. 목표: 95% 이상 한국어.

## 원인
- `onboarding/goals`, `onboarding/profile`, `onboarding/result` 페이지가 `useLang()` 미사용
- `dashboard`, `goals`, `vision-board` 페이지에 영어 하드코딩 50개 이상

## 수정 파일

### lib/translations.ts
- `KO.onboarding`에 신규 번역 키 대거 추가:
  - values 사이드바: `step1of4`, `complete25`, `sidebarDesc`, `psychSafety`, `positiveFeedback`, `howPacemaker`
  - goals 페이지: `step2of4`, `complete50`, `goalsTitle`, `goalsSubtitle`, `goalNamePlaceholder`, `targetAmountLabel`, `timeFrameLabel`, `addAnotherGoal`, `nextFinances`, `back`, `quickAddGoals`, `yearPrefix`, `yearSuffix`, `monthSuffix`, 프리셋 4개
  - profile 페이지: `step3of4`, `complete75`, `profileTitle`, `profileSubtitle`, 4개 입력 필드 레이블, `estimatedSavings`, `incomeMinusExpenses`, `generateRoadmap`, `dataSafeTitle`, `dataSafeDesc`, `safetyItems`
  - result 페이지: `loadingSteps`, `buildingPlan`, `pacemakerReady`, `personalizedRoadmap`, 카드 레이블 6개, `goToDashboard`
- `KO.dashboard`: `target`, `goalBuyHouse`, `goalTravelFund` 추가
- `KO.goals`: `onTrack`, `aggressive`, `medium`, `finalGoalStatus`, `target`, `progress`, `projected`, 목표 이름/설명, `yearPrefix/Suffix`, `tabLabels` 추가
- `KO.visionBoard`: `aiVision`, `weekDays`, 목표 이름 2개, 가치 이름 3개 추가
- EN 섹션도 동일 구조로 추가 (기존 하드코딩 텍스트로)

### app/onboarding/values/page.tsx
- 사이드바 영어 하드코딩 → `o.sidebarDesc`, `o.psychSafety` 등 번역 키 사용

### app/onboarding/goals/page.tsx
- `useLang()` 추가, 전체 텍스트 번역 키 사용
- 프리셋 라벨도 번역 처리
- 시간 단위(yr/개월) 번역 처리

### app/onboarding/profile/page.tsx
- `useLang()` 추가, 전체 텍스트 번역 키 사용
- safetyItems 배열로 처리

### app/onboarding/result/page.tsx
- `useLang()` 추가, STEPS_LOADING을 `o.loadingSteps`로 교체
- 완료 화면 카드 레이블 모두 번역 처리

### app/dashboard/page.tsx
- goals 배열 컴포넌트 내부로 이동, `d.goalBuyHouse`/`d.goalTravelFund` 사용
- "vs last year", "of goal", "saved so far", "of target" → 번역 키 사용
- 차트 툴팁 "Current Path"/"Pacemaker" → 번역 키 사용
- "Target:", "remaining" → 번역 키 사용

### app/goals/page.tsx
- GOALS 배열 컴포넌트 내부로 이동, 번역 키 사용
- "Aggressive", "Medium", "Final Goal Status:", "Target:", "Progress" → 번역 키
- BAR_RAW year 레이블 번역 처리 (`yearPrefix`/`yearSuffix` 활용)
- 탭 레이블 번역 처리 (`tabLabels`)

### app/vision-board/page.tsx
- SELECTED_VALUES 번역 처리 (`vb.valueFinancialFreedom` 등)
- "AI Vision" → `vb.aiVision`
- WEEKLY_EFS 요일 번역 (`vb.weekDays`)
- 목표 이름 번역 (`vb.goalBuyHouse`, `vb.goalTravelFund`)

## 결과
- TypeScript 오류 0개
- 빌드 성공 (14/14 페이지)
- KO 모드: 95%+ 한국어 출력
