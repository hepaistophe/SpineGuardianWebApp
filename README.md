# SpineGuardian

장시간 컴퓨터 사용으로 무너진 자세와 목·허리 통증을 예방하기 위한 **스트레칭 알림 웹앱**입니다.  
대학생, 게이머, 개발자, 사무직 사용자를 위해 만들었습니다.

## 주요 기능

- **대시보드**: Hero 영역(큰 마스코트), 집중 타이머, 통계
- **스트레칭 가이드**: 목·어깨·허리 각 5단계(15초 타이머), 전체/카테고리 진행률
- **스트레칭 알림**: 설정 간격 후 팝업 + 브라우저 알림(선택)
- **설정**: 알림 간격, 사운드, 다크모드, 브라우저 알림
- **통계**: 오늘 횟수, 집중 시간, 연속 성공, 7일 미니 차트

## 기술 스택

- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS 3
- localStorage (백엔드/DB 없음)

## 데이터 저장 안내

**데이터는 사용자 브라우저 localStorage에 저장되며 서버로 전송되지 않습니다.**

- 다른 기기·브라우저와 동기화되지 않습니다.
- 브라우저 데이터 삭제 시 통계·설정이 사라질 수 있습니다.
- SSR 환경에서는 `window` 접근 전 기본값을 사용합니다.

## 폴더 구조

```
spine-guardian/
├── public/
│   ├── mascot/
│   │   └── mascot.png       # 투명 배경 마스코트 (필수)
│   └── stretches/           # 세부 동작 PNG (neck/shoulder/waist 각 5장)
├── src/
│   ├── app/                 # /, /stretch, /settings
│   ├── components/
│   │   ├── dashboard/       # HomeHero, CircularTimer, …
│   │   ├── stretch/         # StretchGuide, StretchStepCard, …
│   │   ├── mascot/          # MascotPlaceholder (Hero용)
│   │   ├── stats/
│   │   ├── layout/
│   │   └── ui/
│   ├── context/
│   ├── data/stretches.ts    # 3×5 스트레칭 데이터
│   ├── hooks/
│   ├── lib/
│   │   ├── storage-utils.ts # get/set/clearStorageData
│   │   ├── storage.ts       # 도메인별 load/save
│   │   ├── stats.ts
│   │   └── constants.ts
│   └── types/
└── README.md
```

## 스트레칭 동작 이미지 (PNG)

동작마다 다른 그림이 표시됩니다. [`public/stretches/README.txt`](public/stretches/README.txt)의 파일명·폴더 구조를 따르세요.

예: `public/stretches/neck/01-ceiling.png` → `/stretches/neck/01-ceiling.png`

## 마스코트 이미지

채팅으로 받은 **투명 배경 PNG**를 아래 경로에 저장하세요.

```
public/mascot/mascot.png
```

경로를 바꾸려면 [`src/lib/mascot.ts`](src/lib/mascot.ts)의 `MASCOT_IMAGE`만 수정하면 됩니다.

## 실행 방법

```bash
cd spine-guardian
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 을 엽니다.

### 빌드

```bash
npm run build
npm start
```

## Vercel 배포

1. GitHub에 저장소를 푸시합니다.
2. [Vercel](https://vercel.com)에서 **Import Project** → Next.js
3. Deploy (환경 변수 불필요)

## localStorage 키

| 키 | 내용 |
|----|------|
| `spineguardian_settings` | 알림 간격, 사운드, 다크모드, 알림 ON/OFF |
| `spineguardian_stats` | 오늘 통계, streak, 7일 히스토리 |
| `spineguardian_timer` | 집중 타이머 상태 (새로고침 복구) |
| `spineguardian_progress` | 스트레칭 세션 진행 (카테고리·단계·타이머) |

설정 페이지 **데이터 초기화**로 위 키를 모두 삭제할 수 있습니다.

## 라이선스

MIT
