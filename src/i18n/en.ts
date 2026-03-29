export default {
  nav: {
    ko: 'KO',
    en: 'EN',
  },
  hero: {
    title1: 'Backend Engineer',
    title2: 'who builds, improves',
    title3: '& automates.',
    subtitle: 'Focused on MSA architecture, AI/DX platform integration,\nand legacy system improvement.',
    github: 'GitHub',
    blog: 'Blog',
    email: 'Email',
  },
  about: {
    label: 'About',
    p1: 'I build B2B back-office and platform systems with Java/Kotlin on Spring Boot. Interested in MSA and DDD-based design, I work on domain-centric architecture improvements with experience in GPU-based LLM serving and AI dev environment setup.',
    p2: 'I aim for {architecture-first thinking} over simple implementation, improving both developer productivity and system structure from an {AX(AI Experience) + DX(Developer Experience)} perspective.',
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
        title: 'B2B Platform & Back-office Systems',
        desc: 'Merchant onboarding, e-contracts, KYC/review process design · Biz Space domain modeling · External API integration',
      },
      {
        title: 'MSA Architecture Design & Improvement',
        desc: 'Multi-module structure · Gateway routing/auth (Keycloak) · DB separation strategy · Shared module extraction',
      },
      {
        title: 'AI/DX Developer Productivity',
        desc: 'GPU vLLM server setup · OpenAI-compatible internal service · QA Automation Agent · IDE AI integration',
      },
      {
        title: 'Legacy System Improvement & Refactoring',
        desc: 'Structural refactoring · Logging/service flow improvements · Incremental modernization',
      },
    ],
  },
  projects: {
    label: 'Projects',
    items: [
      {
        name: 'Internal AI Platform',
        tags: 'vLLM · OpenAI API',
        desc: 'Internal LLM server with OpenAI-compatible API for developer productivity',
      },
      {
        name: 'QA Automation Agent',
        tags: 'AI · Git',
        desc: 'Automated code generation from QA requests with Git integration',
      },
      {
        name: 'Insa-IT',
        tags: 'React · Spring Boot',
        desc: 'Performance review system with RBAC and data visualization',
      },
      {
        name: 'tokingtoking',
        tags: 'TypeScript',
        desc: 'AI English vocabulary learning app for Toss',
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
