export default {
  nav: {
    ko: 'KO',
    en: 'EN',
  },
  hero: {
    title1: 'Backend Engineer',
    title2: 'who builds, improves',
    title3: '& automates.',
    subtitle: 'MSA 아키텍처 설계, AI/DX 플랫폼 통합,\n그리고 레거시 시스템 개선에 집중하는 백엔드 엔지니어.',
    github: 'GitHub',
    blog: 'Blog',
    email: 'Email',
  },
  about: {
    label: 'About',
    p1: 'Java/Kotlin 기반 Spring Boot 환경에서 B2B 백오피스 및 플랫폼 시스템을 개발하고 있습니다. MSA·DDD 기반 설계에 관심을 가지고 도메인 중심 아키텍처 개선을 수행하며, GPU 서버 기반 LLM 서빙 및 AI 개발 환경 구축 경험이 있습니다.',
    p2: '단순 구현이 아닌 {구조와 아키텍처 중심의 사고}를 지향하며, {AX(AI Experience) + DX(Developer Experience)} 관점에서 조직의 개발 생산성과 구조를 함께 개선하는 것을 목표로 합니다.',
  },
  stack: {
    label: 'Stack',
    backend: 'Backend',
    architecture: 'Architecture',
    infra: 'Infra',
    ai: 'AI / LLM',
  },
  experience: {
    label: 'Experience',
    items: [
      {
        title: 'B2B 플랫폼 · 백오피스 시스템 개발',
        desc: '가맹점 온보딩, 전자계약, KYC/심사 프로세스 설계 · Biz Space 기반 도메인 모델링 · 외부 API 연동 구조 설계',
      },
      {
        title: 'MSA 아키텍처 설계 · 개선',
        desc: '멀티모듈 구조 설계 · Gateway 기반 라우팅/인증(Keycloak) · DB 분리 전략 · 공통 모듈 분리',
      },
      {
        title: 'AI/DX 기반 개발 생산성 향상',
        desc: 'GPU 서버 vLLM 구축 · OpenAI API 호환 내부 서비스 · QA 자동화 Agent · IDE 연동 AI 환경',
      },
      {
        title: '레거시 시스템 개선 · 리팩토링',
        desc: '구조 리팩토링 · 로깅/서비스 흐름 공통 기능 개선 · 점진적 개선 추진',
      },
    ],
  },
  projects: {
    label: 'Projects',
    items: [
      {
        name: 'Internal AI Platform',
        tags: 'vLLM · OpenAI API',
        desc: '사내 LLM 서버 구축, OpenAI API 호환 인터페이스로 개발자 생산성 향상',
      },
      {
        name: 'QA Automation Agent',
        tags: 'AI · Git',
        desc: 'QA 요청 기반 코드 자동 생성 및 Git 자동 반영, 워크플로우 자동화',
      },
      {
        name: 'Insa-IT',
        tags: 'React · Spring Boot',
        desc: '성과 평가 시스템, RBAC 기반 권한 관리 및 데이터 시각화',
      },
      {
        name: 'tokingtoking',
        tags: 'TypeScript',
        desc: '토스 앱 내 AI 영어 단어 학습 앱',
        link: 'https://github.com/silano08/tokingtoking',
      },
      {
        name: 'hecto-tech',
        tags: 'TypeScript',
        desc: '',
        link: 'https://github.com/silano08/hecto-tech',
      },
    ],
  },
  writing: {
    label: 'Writing',
  },
  footer: {
    copyright: '© 2026 silano08',
  },
} as const;
