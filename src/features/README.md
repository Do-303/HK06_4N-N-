# features/

기능(도메인) 단위로 코드를 모읍니다. 하나의 **사용자 스토리 / 에픽 = 하나의 feature 폴더**를 권장합니다.

```
features/<feature-name>/
├── components/   # 이 기능 전용 UI 컴포넌트
├── hooks/        # 이 기능 전용 훅
├── api.ts        # 서버/외부 API 호출
├── types.ts      # 타입 정의
└── index.ts      # 외부로 공개할 것만 export
```

- 다른 기능에서 import 할 때는 `@/features/<name>` (index.ts)만 사용합니다.
- 여러 기능이 공유하는 것은 `src/components`, `src/hooks`, `src/lib` 로 올립니다.
