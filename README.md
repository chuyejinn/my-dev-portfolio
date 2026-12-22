# 추예진 포트폴리오

Spring Boot로 안정적인 API를 만들고, LLM을 서비스 기능으로 연결하는 백엔드 개발자 추예진의 포트폴리오입니다.

- **배포 주소**: https://my-dev-portfolio-one-omega.vercel.app
- **영문 버전**: https://my-dev-portfolio-one-omega.vercel.app/en
- **VS Code 보기**: https://my-dev-portfolio-one-omega.vercel.app/ide

## 디자인 방향

**"주장보다 근거"** 를 목표로 했습니다. 장식 효과를 걷어내고, 숫자와 구조로 경험을 보여줍니다.

- **흰색 · 검정 · 주황(#F75E27)** 세 가지 색만 씁니다. 주황은 핵심 영역과 측정된 변화에만 씁니다.
- **한 가지 서체**: 한글·영문 모두 Wanted Sans 하나로 통일하고, 굵기와 크기로 위계를 나눕니다.
- **정돈된 12단 그리드**: 넉넉한 여백, 얇은 구분선, 살짝 둥근 모서리로 정리했습니다.
- **다크 모드 기본**: 처음 방문하면 다크 모드로 열리고, 헤더에서 라이트 모드로 바꿀 수 있습니다.

## 주요 기능

| 기능 | 설명 |
| --- | --- |
| 핵심 역량 3단 섹션 | 왼쪽 역량 선택 → 가운데 시각화 → 오른쪽 근거 목록. 근거를 누르면 해당 프로젝트로 이동 |
| 숫자 시각화 | HOSPIN 요청 경로 구조도, 인증부터 예약까지 추적한 요청 흐름도, OLIVE YOU Tool Calling 과정, 축제 참여자 300명·신입생 OT 320명 점 그래프 |
| 프로젝트 상세 창 | 아래에서 올라오는 상세 창, 이미지 슬라이드(스와이프·화살표·키보드), 개선 전/후 비교 토글. `#hospin`처럼 주소로 바로 열기 가능 |
| 스크롤 애니메이션 | 섹션 제목과 밑줄이 그려지며 등장, 숫자 카운트, 점 그래프는 화면에 들어올 때마다 다시 실행 |
| 기술 스택 띠 | 첫 화면 아래 흐르는 기술 목록 (마우스를 올리면 멈춤) |
| Blur 집중 모드 | 보고 있는 섹션만 선명하게, 나머지는 흐리게 (기본 켜짐) |
| VS Code 보기 모드 | 탐색기·탭·문법 강조가 있는 IDE 형태로 포트폴리오 보기 (`/ide`) |
| 다국어 | 한국어 / 영어 전환 (`next-intl`) |
| 접근성 | 키보드로 모든 기능 사용 가능, 시스템의 '동작 줄이기' 설정 시 애니메이션 끔 |

## 구성

- **Hero** — 이름, 직무(Backend Developer × LLM), 소개, 이력서·GitHub·Email
- **핵심 역량** — 백엔드 API 설계·배포, 요청 흐름 분석·문제 해결, LLM 기능 연동, 실사용자 서비스·운영
- **개발 방식** — 문제를 대하는 방식 두 가지
- **프로젝트** — HOSPIN, OLIVE YOU, Git 네비게이터, BUSMATE
- **사이드 프로젝트** — 축제 성격유형 추천 웹 서비스
- **경험** — NVIDIA AI CAMPUS (AI코어 엔지니어 AX과정, 진행 중), 4년간의 공과대학 학생회 활동
- **기술 · 학력 · 자격** — 기술 스택, 전공과 수강 과목(과목 보기), 자격증
- **연락처** — 이메일, GitHub

## 주요 프로젝트

### HOSPIN — 의료 진료과 추천·예약 웹 서비스

- 백엔드 설계·개발 전담 (Spring Boot, JPA, MySQL, JWT, AWS EC2·RDS)
- 데이터 구조 설계부터 로그인·예약·진료과 추천 API, AWS 배포까지 단독 담당
- 인증부터 예약까지 로그로 추적해, 요청마다 반복되던 인증 필터의 사용자 DB 조회 제거

### OLIVE YOU — AI 뷰티케어 서비스 (AI코어 엔지니어 AX과정, 4인 팀, 3일)

- OpenAI Tool Calling으로 자연어 지역 입력을 날씨·대기질 API 호출로 연결
- 피부 분석 API의 7개 지표를 증상으로 바꾸고, 날씨·피부·개인 패턴으로 루틴 결정 (10개 조건 10/10 검증)
- Gradio 기반 모바일 반응형 UI 디자인

### Git 네비게이터 — Git 입문자를 위한 길찾기 서비스 (개인 프로젝트, 3일)

- 하고 싶은 일을 고르면 명령어를 단계별로 안내하는 웹 서비스와 VS Code 확장 (React, Vercel Functions, OpenAI API, Supabase)
- OpenAI 호출 전에 DB에서 한도를 예약하는 비용 방어와 fail closed 처리, 간단한 RAG
- Vitest 기반 기능 및 보안 자동화 테스트 111개 통과, GitHub Actions CI, VS Code 마켓플레이스 배포

### 축제 성격유형 추천 웹 서비스 — 사이드 프로젝트

- 학교 축제 부스용 체험형 웹 서비스, QR 배포로 축제 기간 300명 이상 참여
- 8문항 · 4지선다로 16가지 유형 계산, 점수 계산 로직 분리와 회귀 테스트

## 기술 스택

| 분류 | 기술 |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4 + 직접 작성한 CSS (디자인 토큰, 애니메이션) |
| UI | Radix Dialog (상세 창), Embla Carousel (이미지 슬라이드), lucide-react |
| i18n / Theme | next-intl, next-themes |
| Fonts | Wanted Sans (본문), JetBrains Mono · 나눔고딕코딩 (VS Code 보기) |
| Deploy | Vercel |

디자인 기준은 [`DESIGN.md`](DESIGN.md), 제품·독자 정의는 [`PRODUCT.md`](PRODUCT.md)에 정리했습니다.

## 이력서

이력서 PDF는 현재 준비 중입니다. 버튼을 누르면 안내 문구가 뜹니다.
파일을 `public/resume/yejin-chu-resume.pdf`에 넣고 `src/lib/site.ts`의 `RESUME_AVAILABLE`을 `true`로 바꾸면 다운로드가 동작합니다.

## 출처

오픈소스 포트폴리오 템플릿([junh0328/my-dev-portfolio](https://github.com/junh0328/my-dev-portfolio))에서 시작해, 디자인과 내용을 모두 새로 만들었습니다.

## 실행 방법

```bash
pnpm install   # 의존성 설치
pnpm dev       # 개발 서버 (http://localhost:3000)
pnpm build     # 배포용 빌드
```

## Contact

- Email: chuyejin403@gmail.com
- GitHub: https://github.com/chuyejinn
- Portfolio: https://my-dev-portfolio-one-omega.vercel.app
