# HK06_Agile01

React · Next.js(App Router, TypeScript, Tailwind CSS) 기반 프로젝트이며, 애자일(스크럼) 프로세스 산출물을 같은 저장소의 `docs/` 에서 함께 관리합니다.

## 시작하기

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
```

| 명령 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 |
| `npm run build` | 프로덕션 빌드 |
| `npm run lint` | ESLint |

## 폴더 구조

```
HK06_Agile01/
├── .github/
│   ├── ISSUE_TEMPLATE/          # 사용자 스토리 · 버그 · 태스크 이슈 템플릿
│   ├── workflows/ci.yml         # PR/푸시 시 lint + build
│   └── pull_request_template.md # PR 체크리스트 (DoD 연동)
├── docs/                        # 📋 애자일 프로세스 산출물
│   ├── 00-vision/               # 제품 비전, 페르소나
│   ├── 01-product-backlog/      # 제품 백로그, DoR/DoD
│   ├── 02-sprints/sprint-NN/    # 스프린트 계획 · 리뷰
│   ├── 03-design/               # 와이어프레임, UI 시안
│   ├── 04-architecture/         # 아키텍처, ADR(의사결정 기록)
│   ├── 05-meetings/daily-scrum/ # 데일리 스크럼 기록
│   ├── 06-retrospectives/       # 회고 (KPT)
│   ├── 07-release-notes/        # 릴리스 노트
│   └── templates/               # 위 문서들의 템플릿
├── public/                      # 정적 파일
├── src/                         # 💻 애플리케이션 코드
│   ├── app/                     # Next.js App Router (라우트)
│   │   ├── (auth)/              # 인증 관련 라우트 그룹
│   │   ├── (main)/              # 메인 서비스 라우트 그룹
│   │   └── api/                 # Route Handlers (예: /api/health)
│   ├── components/
│   │   ├── ui/                  # 버튼·입력 등 공통 UI
│   │   └── layout/              # Header, Footer 등 레이아웃
│   ├── features/                # 기능(사용자 스토리/에픽) 단위 모듈
│   ├── hooks/                   # 공통 커스텀 훅
│   ├── lib/                     # 유틸리티, 설정
│   ├── services/                # API 클라이언트
│   ├── store/                   # 전역 상태
│   ├── types/                   # 공통 타입
│   ├── constants/               # 상수
│   └── styles/                  # 추가 스타일
└── tests/
    ├── unit/
    └── e2e/
```

## 애자일 작업 흐름

1. **백로그** – 사용자 스토리를 GitHub Issue(`사용자 스토리` 템플릿)로 만들고 `docs/01-product-backlog/backlog.md` 에 우선순위를 정리합니다.
2. **스프린트 계획** – `docs/templates/sprint-planning.md` 를 `docs/02-sprints/sprint-NN/planning.md` 로 복사해 목표와 스토리를 확정합니다.
3. **개발** – 스토리마다 브랜치를 만들고 PR을 올립니다. 코드는 `src/features/<기능>` 에 모읍니다.
4. **데일리 스크럼** – `docs/05-meetings/daily-scrum/YYYY-MM-DD.md`
5. **스프린트 리뷰 · 회고** – `sprint-NN/review.md`, `docs/06-retrospectives/sprint-NN.md`

### 브랜치 · 커밋 규칙

- 브랜치: `feature/US-001-login`, `fix/BUG-012-header`, `chore/...`, `docs/...`
- 커밋: `feat: 로그인 폼 추가 (#12)` — `feat` · `fix` · `docs` · `style` · `refactor` · `test` · `chore`
- `main` 에는 PR 리뷰 후 머지합니다.
