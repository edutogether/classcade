# CLASSCADE | 같이교육 같교오락실

**같교오락실**은 교실 NBTI로 나만의 플레이 유형을 발견하고, 선택으로 캐릭터를 성장시키며, 그 결과에 맞는 우리 반 놀이를 추천받는 몰입형 교육 어드벤처입니다.

**CLASSCADE by Edutogether** is an immersive educational adventure where participants discover their classroom play style through NBTI, grow a character through every choice, and get classroom play recommendations matched to their result.

## Product scope

- 교실 NBTI: 모바일·PC 지원
- 선택에 따라 성장하는 2D 캐릭터
- 최종 고해상도 결과 일러스트
- 결과 유형에 맞춘 같이교육 놀이 영상 추천
- 공식 배포 주소: `https://classcade.edutogether.kr` (Firebase Hosting, 2026-09-09 GitHub Pages에서 이전)

**(2026-08-27 정정)** 원래 계획에 있던 "우리 반 게임 만들기"(성향 기반 교실 게임 자동 생성)는 대표 결정으로 완전 삭제됐다 — 코드·데이터·아트 전부 제거, 나중에 다시 만들 수도 있지만 시기 미정. QR·6자리 코드로 노트북에 이어하는 기능(페어링)은 이 결정과 별개로 **보류(아카이브)** 상태다 — 나중에 다시 켤 기능으로 코드를 그대로 보존하며, 결함이나 미결 과제가 아니다. 이 폴더 `CLAUDE.md`의 LOCKED 항목을 따른다.

## Visual quality contract

승인된 **시작·질문·결과 시안은 참고 이미지가 아니라 최소 구현 품질 기준**입니다.

변경 가능한 범위는 실제 로고, 메뉴명, 문구, 기능 정합성, 반응형 재배치입니다. 레이아웃의 밀도, 판타지 세계관, 일러스트 비중, 광원, 음영, 캐릭터 존재감, 게임 UI 감각을 단순화해서는 안 됩니다.

## 기술 스택

React 19 + TypeScript + Vite 8, Firebase(Firestore·App Check·익명 인증, 페어링 기능에서만 사용), Sentry(오류 리포팅). 테스트는 Vitest + Testing Library, Firestore 규칙 테스트는 firebase-tools 에뮬레이터.

## 로컬 실행

```bash
npm install
npm run dev          # http://localhost:5173
```

| 목적 | 명령 |
|---|---|
| 테스트 (vitest + `tsc -b --noEmit`) | `npm run test` |
| 린트 | `npm run lint` |
| 빌드 | `npm run build` |
| Firestore 규칙 테스트 (JDK 25 필요) | `npm run rules:test` |

Node 26(CI 기준, `.github/workflows/deploy.yml`)를 권장한다. 페어링(모바일→노트북 이어하기) 기능을 로컬에서 실제로 동작시키려면 `VITE_FIREBASE_*` 환경변수(`src/lib/firebase.ts` 참고)가 필요하지만, 이 환경변수 없이도 앱 자체(교실 NBTI·결과·놀이 추천)는 정상 실행된다.

## 실운영 상태 (2026-10-10 종합감사 기준)

**그냥 돌리면 되는 상태다.** 끝나는 날짜는 없다(상시 서비스).

- **자동으로 도는 것**: `main` 푸시 → 검사·배포·라이브 점검(`.github/workflows/deploy.yml`), 의존성·액션 갱신 PR(Dependabot 매주), 코드 보안 스캔(CodeQL)·비밀 스캔, 오류 알림(Sentry), 예산 알림(GCP «CLASSCADE Budget Alert» 월 ₩10,000 · 50 · 90 · 100%, 메일만 오고 자동 정지는 아님).
- **사람이 주기적으로 할 일**: 없음. Dependabot PR이 오면 검사(`pr-checks`)가 초록일 때 병합하고, 알림이 뜨면 아래를 본다.
- **문제가 생기면 어디부터**: ① 라이브 화면과 `node D:/Projects/_shared/ops/smoke-check.mjs _docs/ops/smoke.json` ② `gh run list --workflow deploy.yml --limit 3`(방금 커밋의 배포 결과) ③ 되돌리기는 [`_docs/ops/rollback.md`](_docs/ops/rollback.md) ④ 이 앱만의 함정은 [`.claude/rules/app.md`](.claude/rules/app.md).

## 문서 안내

- 이 앱만의 규칙·상태: [`CLAUDE.md`](CLAUDE.md)
- 도구 무관 사실(명령·금지사항, Codex 등에서도 읽음): [`AGENTS.md`](AGENTS.md)
- 이 앱에서 겪은 함정과 그 근거: [`.claude/rules/app.md`](.claude/rules/app.md)
- 변경 이력: [`_docs/CHANGELOG.md`](_docs/CHANGELOG.md)
- 배포 후 문제 발생 시 롤백 절차: [`_docs/ops/rollback.md`](_docs/ops/rollback.md)

## Development gate (2026-08-26 정정 — 개발 극초반 계획, 지금은 아래처럼 안 함)

~~한 화면씩 만들고 매번 사용자 승인 받은 뒤 다음 화면 진행~~ — 이건 개발 착수 시점(8/1) 계획이고, 실제로는 골든패스 전체가 이미 구현·배포되어 라이브 서비스 중이다. 현재 작업 방식·승인 절차는 이 폴더의 `CLAUDE.md`와 최상위 `D:\Projects\CLAUDE.md`를 따른다.

## Status

- 2026-08-01 착수 → 골든패스 전체 구현 완료, `https://classcade.edutogether.kr`에서 라이브 서비스 중.
- EduPlus Week 2026(COEX, 8/12~14) 대응은 이미 종료됨. 현재 상태·최근 작업은 `CLAUDE.md` 참고.
