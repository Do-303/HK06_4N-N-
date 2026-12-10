# ADR-001: Next.js App Router 채택

- 상태: 승인
- 날짜: 2026-12-10

## 배경
React 기반 웹앱이 필요하며, 라우팅·서버 렌더링·API를 한 프로젝트에서 다루고 싶다.

## 결정
Next.js(App Router) + TypeScript + Tailwind CSS 를 사용한다.

## 결과 (장단점)
- 장점: 설정이 단순하고 배포(Vercel 등)가 쉽다. 프론트와 API를 한 저장소에서 관리한다.
- 단점: App Router / 서버 컴포넌트 개념 학습이 필요하다.
