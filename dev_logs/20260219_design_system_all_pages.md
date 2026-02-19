# 전체 페이지 디자인 시스템 통일

## 날짜
2026-02-19

## 작업 내용
대시보드에서 확립된 디자인 시스템을 나머지 전체 페이지에 적용

## 디자인 토큰

| 항목 | 이전 | 이후 |
|------|------|------|
| 배경 | `bg-[#f8fafc]` | `bg-[#f4f6fb]` |
| 카드 | `rounded-2xl border border-[#e5e7eb] shadow-sm` | `rounded-3xl shadow-[0_2px_16px_rgba(0,0,0,0.06)]` |
| Tooltip | `border: "1px solid #e5e7eb"` | `border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)"` |
| CTA 버튼 | `shadow-blue-200` | `shadow-blue-200/60 active:scale-[0.97]` |

## 수정 파일

- `app/simulation/page.tsx` - 입력 카드 3개 + 결과 패널 + 툴팁 + 버튼
- `app/notifications/page.tsx` - 배경 + 알림 아이템 (읽음/안읽음 구분 유지하면서 border 제거 → 그림자로 대체)
- `app/profile/page.tsx` - 배경 + 카드 5개 모두
- `app/goals/page.tsx` - 배경 + 차트 카드 + 오른쪽 카드 + 시뮬레이션 링크 + 목표 상태 카드 + 툴팁
- `app/vision-board/page.tsx` - 배경 + 카드 전체 (`replace_all`)
- `app/onboarding/values/page.tsx` - 배경 + 사이드바 카드
- `app/onboarding/goals/page.tsx` - 배경 + 목표 카드들 + 사이드바 카드
- `app/onboarding/profile/page.tsx` - 배경 + 입력 카드들 + 사이드바 + 저축 예상 카드
- `app/onboarding/result/page.tsx` - 배경 + 요약 카드 + 로딩 스텝 스타일

## 결과
- TypeScript 오류 0개
- 빌드 성공 (14/14 페이지)
- 전체 페이지 디자인 일관성 확보
