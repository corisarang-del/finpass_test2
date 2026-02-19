# Vercel Review CRITICAL+HIGH 이슈 수정 - 2026-02-19

## 수정 내용

### CRITICAL (1개)

**`app/simulation/page.tsx` — formatKRW 포맷 버그 수정**
- `toFixed(0)` 반올림으로 2.5억 → 3억으로 잘못 표시되던 버그
- 단위 불일치 문제 (₩3,000,000,000이 실제로는 3억원이어야 함)
- 수정: `Math.floor` + 억/만 단위로 표기 변경

```ts
// 수정 후
const formatKRW = (n: number) => {
  if (n >= 100000000) {
    const eok = Math.floor(n / 100000000);
    const man = Math.floor((n % 100000000) / 10000);
    return man > 0 ? `₩${eok}억 ${man.toLocaleString()}만` : `₩${eok}억`;
  }
  return `₩${Math.floor(n / 10000).toLocaleString()}만`;
};
```

### HIGH (6개)

**1. `simulation/page.tsx` — chartData useMemo 추가**
- 슬라이더 변경과 무관한 재계산 방지
- `currentPath`, `simPath` 의존성으로 useMemo 적용

**2. i18n 미완성 해결**
- `lib/translations.ts`에 추가된 섹션:
  - `notifications.types`: TYPE_LABELS KO/EN
  - `profile.notifLabels`: 6개 알림 설정 label/desc KO/EN
  - `profile.quietOptions`: 조용한 시간 옵션 4개 KO/EN
  - `goals.seedMoneySaved`, `goals.goalReached`: barData 뱃지 텍스트
  - `visionBoard.messages`: PACEMAKER_MESSAGES 4개 KO/EN
  - `visionBoard.tips`: TIPS 3개 KO/EN
- 적용 파일: notifications, profile, goals, vision-board

**3. Hydration Flash 해결 (`context/LanguageContext.tsx`)**
- `mounted` state 추가 (useEffect 실행 전 false)
- Header 언어 토글 버튼에서 `mounted` 체크로 초기 깜빡임 방지

**4. 알림 벨 aria-label 추가 (`components/Header.tsx`)**
```tsx
<Link href="/notifications" aria-label="알림" ...>
```

**5. input label 연결 (`app/profile/page.tsx`)**
```tsx
<label htmlFor="payday-input">💰 {p.payday}</label>
<input id="payday-input" type="number" ...>
```
- NOTIF_SETTINGS 하드코딩 상수 제거 → translations `p.notifLabels` 사용
- QUIET_HOURS 하드코딩 상수 제거 → translations `p.quietOptions` 사용
- 토글 버튼에 `aria-pressed`, `aria-label` 추가
- quietHour를 index 기반으로 변경 (lang 독립)

**6. aria-pressed 추가 (`app/onboarding/values/page.tsx`)**
```tsx
<button aria-pressed={isSelected} aria-label={o.values[v.id].label} ...>
```

## 빌드 결과
```
✓ Compiled successfully in 13.1s
✓ Generating static pages (14/14)
모든 라우트 ○ Static, TypeScript 에러 없음
```
