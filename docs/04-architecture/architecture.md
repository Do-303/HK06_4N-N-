# 아키텍처

## 기술 스택
| 영역 | 선택 |
| --- | --- |
| 프레임워크 | Next.js (App Router) |
| UI | React, Tailwind CSS |
| 언어 | TypeScript |
| 린트 | ESLint |
| CI | GitHub Actions |

## 코드 구조 원칙
- 라우트는 `src/app`, 기능 로직은 `src/features/<기능>` 에 둡니다.
- 2개 이상 기능에서 쓰는 코드만 `src/components`, `src/hooks`, `src/lib` 로 올립니다.
- 중요한 기술 결정은 `adr/` 에 ADR로 남깁니다.
