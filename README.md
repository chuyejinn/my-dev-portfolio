# 추예진 포트폴리오

Spring Boot로 안정적인 API를 만들고, LLM을 서비스 기능으로 연결하는 백엔드 개발자 추예진의 포트폴리오입니다.

- **배포 주소**: https://my-dev-portfolio-one-omega.vercel.app
- **영문 버전**: https://my-dev-portfolio-one-omega.vercel.app/en
- **VS Code 보기**: https://my-dev-portfolio-one-omega.vercel.app/ide

## 의도한 테마

**"Backend Developer × LLM"** 을 한눈에 보여주는 것을 목표로 했습니다.

- **차분한 블루 톤의 다크 테마**: 개발자 도구처럼 집중되는 분위기를 기본으로 두고, 라이트 모드는 쿨 블루로 맞췄습니다.
- **첫 화면에서 핵심 전달**: 이름·직무·소개를 왼쪽에, 프로젝트 수·실사용자·성능 개선·활동 기간을 수치 카드로 오른쪽에 배치했습니다.
- **개발자다운 재미 요소**: 헤더의 `</>` 버튼을 누르면 포트폴리오 전체를 VS Code 화면처럼 볼 수 있습니다. 각 섹션이 `about.ts`, `projects.java`, `experience.yml` 같은 코드 파일로 표현됩니다.
- **읽기 편한 구성**: Blur 집중 모드로 보고 있는 섹션만 선명하게 보여주고, 소개 글은 짧은 문단으로 나눴습니다.

## 주요 기능

| 기능 | 설명 |
| --- | --- |
| 수치 카드 | 첫 화면에 프로젝트 3 · 실사용자 300+ · 인증 처리 30% 개선 · 학생회 4년 표시 (숫자 카운트 애니메이션) |
| Blur 집중 모드 | 스크롤 위치의 섹션만 선명하게, 나머지는 흐리게 (기본 켜짐) |
| VS Code 보기 모드 | 탐색기·탭·미니맵·문법 강조가 있는 IDE 형태로 포트폴리오 보기 (`/ide`) |
| 다국어 | 한국어 / 영어 전환 (지구본 버튼, `next-intl`) |
| 커스텀 커서 | 블루 네온 원형 커서, 버튼 위에서 확대 |
| 기술 아이콘 | 프로젝트 기술 스택을 아이콘 타일과 툴팁으로 표시 |
| 등장 애니메이션 | 첫 진입 시 헤더와 소개 요소가 순서대로 나타남 |
| 다크 / 라이트 | 다크 모드 기본, 쿨 블루 라이트 모드 |

## 구성

- **About** — 핵심 역량 (백엔드 API, LLM 기반 기능 연동, 문제 해결, 서비스 연동 경험)
- **Projects** — HOSPIN, OLIVE YOU
- **Side Project** — 축제 MBTI 테스트 웹 서비스
- **Experience** — 4년간의 공과대학 학생회 활동
- **Skills** — Backend, Database, API & Security, AI & LLM, DevOps, Tools
- **Education** — 학력 및 자격증
- **Contact** — 이메일, GitHub

## 주요 프로젝트

### HOSPIN — 의료 진료과 추천·예약 웹 서비스

- 백엔드 설계·개발 전담 (Spring Boot, JPA, MySQL, JWT, AWS EC2·RDS)
- 인증·예약·진료기록 등 REST API 구현
- 권한 검증의 중복 조회를 제거해 인증 처리 시간 0.7초 → 0.5초 (약 30% 개선)

### OLIVE YOU — AI 뷰티케어 서비스 (AI코어 엔지니어 AX과정, 4인 팀, 3일)

- OpenAI Tool Calling으로 자연어 지역 입력을 날씨·대기질 API 호출로 연결
- 피부 분석 API 연동, 날씨·피부·개인 패턴 기반 루틴 결정 규칙 (10개 조건 10/10 검증)
- Gradio 기반 모바일 반응형 UI 디자인

### 축제 MBTI 테스트 — 사이드 프로젝트

- 학교 축제 부스용 체험형 웹 서비스, QR 배포로 축제 기간 300명 이상 참여
- Spring Boot · Thymeleaf · JavaScript, 점수 계산 로직 분리와 회귀 테스트

## 기술 스택

| 분류 | 기술 |
| --- | --- |
| Framework | Next.js 16, React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4, shadcn/ui |
| Animation | Framer Motion, Three.js (유체 배경) |
| i18n / Theme | next-intl, next-themes |
| Icons / Fonts | lucide-react, react-icons, JetBrains Mono, 나눔고딕코딩 |
| Deploy | Vercel |

## 참고 및 출처

- **템플릿**: [junh0328/my-dev-portfolio](https://github.com/junh0328/my-dev-portfolio) (JUNHEE LEE 님)를 포크해 시작했습니다. 유체 배경(LiquidEther), 리퀴드 글래스 테마, 스포트라이트 카드, 404 페이지, 다국어·다크모드 기본 구조를 이 템플릿에서 가져왔습니다.
- **참고 사이트**: [wjdtjddjq123.github.io](https://wjdtjddjq123.github.io/#/) — 지구본 언어 전환 버튼과 첫 진입 시 요소가 차례로 나타나는 애니메이션을 참고했습니다.
- **직접 추가·변경한 부분**: 내용 전체, 첫 화면 2단 배치와 수치 카드, VS Code 보기 모드, Blur 집중 모드, 커스텀 커서, 기술 아이콘 타일, 쿨 블루 라이트 테마, 영문 번역, OLIVE YOU 서비스 흐름도와 앱 화면 이미지.

## 실행 방법

```bash
pnpm install   # 의존성 설치
pnpm dev       # 개발 서버 (http://localhost:3000)
pnpm build     # 배포용 빌드
```

## Contact

- Email: chuyejin0403@naver.com
- GitHub: https://github.com/chuyejinn
- Portfolio: https://my-dev-portfolio-one-omega.vercel.app
