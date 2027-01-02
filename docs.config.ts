import { defineConfig } from "@sendary/docs";

import sections from "./config";
import { fetchBlogPostDetail, fetchBlogPosts } from "./lib/blog";

export default defineConfig({
  name: "Sendary",
  badge: "docs",
  description: "Sendary is a SSR/SSG Framework for React",
  url: "https://sendary.vercel.app",
  github: "https://github.com/zely-js/sendary",
  changelog: {
    label: "What's new?",
    href: "/changelog/changelog",
  },
  title: {
    default: "Sendary",
    template: "%s - Sendary",
  },
  home: {
    readme:
      "https://raw.githubusercontent.com/zely-js/sendary/refs/heads/main/README.md",
    heading: "Sendary",
    description: "Sendary is a SSR/SSG Framework for React",
    command: "npx create-sendary",
    actions: [
      { label: "Get started", href: "/docs/installation" },
      { label: "Why Sendary", href: "/docs/why-sendary" },
    ],
  },
  nav: [
    {
      title: "Docs",
      type: "link",
      href: "/docs/why-sendary",
    },
    {
      title: "@sendary/docs",
      type: "link",
      href: "/sendary-docs/getting-started",
    },
    {
      title: "@sendary/i18n",
      type: "link",
      href: "/sendary-i18n/getting-started",
    },
    {
      title: "Blog",
      type: "link",
      href: "/blog",
    },
    {
      title: "Changelog",
      type: "link",
      href: "/changelog/changelog",
    },
    {
      title: "llms.txt",
      type: "link",
      href: "/llms.txt",
    },
  ],
  sections,
  blog: {
    enabled: true,
    title: "Blog",
    description: "Release notes and updates on Sendary.",
    searchPlaceholder: "Filter posts...",
    defaultAuthor: { name: "do4ng", role: "Maintainer" },
    provider: {
      listPosts: fetchBlogPosts,
      getPost: fetchBlogPostDetail,
    },
  },
  examples: [
    "- [basic template example](https://github.com/zely-js/sendary/tree/main/packages/create-sendary/template): A Sendary template demonstrating the most basic routing setup.",
    "- [dev docs example](https://github.com/do4ng/website): A developer documentation example built with Sendary.",
    "- [blog example](https://github.com/do4ng/do4ng.github.io): A blog example built with Sendary.",
  ],
  theme: {
    defaultMode: "dark",
    layoutSlot: "./components/analytics.tsx",
  },
  i18n: {
    defaultLocale: "en",
    prefixDefaultLocale: false,
    fallbackToDefault: true,
    locales: {
      en: {
        label: "English",
        lang: "en",
      },
      ko: {
        label: "한국어",
        lang: "ko",
        description: "Sendary는 React를 위한 SSR/SSG 프레임워크입니다.",
        changelog: {
          label: "변경 내역",
          href: "/changelog/changelog",
        },
        title: {
          default: "Sendary",
          template: "%s - Sendary",
        },
        home: {
          heading: "Sendary",
          description: "React를 위한 SSR/SSG 프레임워크",
          command: "npx create-sendary",
          actions: [
            { label: "시작하기", href: "/docs/installation" },
            { label: "Sendary를 쓰는 이유", href: "/docs/why-sendary" },
          ],
        },
        nav: [
          {
            title: "문서",
            type: "link",
            href: "/docs/why-sendary",
          },
          {
            title: "@sendary/docs",
            type: "link",
            href: "/sendary-docs/getting-started",
          },
          {
            title: "@sendary/i18n",
            type: "link",
            href: "/sendary-i18n/getting-started",
          },
          {
            title: "블로그",
            type: "link",
            href: "/blog",
          },
          {
            title: "변경 로그",
            type: "link",
            href: "/changelog/changelog",
          },
          {
            title: "llms.txt",
            type: "link",
            href: "/llms.txt",
          },
        ],
        blog: {
          title: "블로그",
          description: "Sendary 릴리스 노트 및 업데이트 소식.",
          searchPlaceholder: "글 검색...",
        },
        sections: [
          {
            title: "docs",
            label: "문서",
            icon: "book-open-line",
            target: "why-sendary",
            category: [
              {
                name: "개요",
                dir: "overview",
                posts: [{ "why-sendary": "Sendary를 쓰는 이유" }],
              },
              {
                name: "시작하기",
                dir: "getting started",
                posts: [
                  { installation: "설치" },
                  { routing: "라우팅" },
                  { "layout-404": "레이아웃과 에러" },
                  { "static-props": "Static Props" },
                  { ssr: "SSR" },
                  { spa: "정적 SPA 모드" },
                  { "api-routes": "API 라우트" },
                  { navigating: "내비게이션" },
                  { styling: "스타일링" },
                  { typescript: "TypeScript" },
                  { "build-app": "빌드" },
                  { options: "옵션" },
                  { deploy: "배포" },
                  { sitemap: "사이트맵" },
                  { i18n: "다국어" },
                ],
              },
              {
                name: "APIs",
                dir: "apis",
                posts: [
                  { "sendary-router": "Router" },
                  { content: "Content Collections" },
                  { server: "Server & SSR" },
                ],
              },
              {
                name: "컴포넌트",
                dir: "components",
                posts: [
                  { image: "<Image />" },
                  { link: "<Link />" },
                  { head: "<Head />" },
                ],
              },
              {
                name: "Islands",
                dir: "islands",
                posts: [
                  { island: "<Island />" },
                  { "islands-architecture": "아키텍처와 제약 사항" },
                ],
              },
              {
                name: "커뮤니티",
                dir: "community",
                hidden: true,
                posts: [{ community: "커뮤니티" }, { contributing: "기여하기" }],
              },
            ],
          },
          {
            title: "sendary-docs",
            label: "@sendary/docs",
            icon: "booklet-line",
            target: "getting-started",
            category: [
              {
                name: "개요",
                dir: "overview",
                posts: [
                  { "getting-started": "시작하기" },
                  { cli: "CLI 및 Vite 플러그인" },
                ],
              },
              {
                name: "가이드",
                dir: "guide",
                posts: [
                  { configuration: "설정" },
                  { mdx: "Markdown & MDX" },
                  { blog: "블로그" },
                  { "search-and-seo": "검색, 사이트맵 및 llms.txt" },
                  { i18n: "다국어" },
                ],
              },
              {
                name: "커스터마이징",
                dir: "customization",
                posts: [
                  { theming: "테마 및 레이아웃" },
                  { deploy: "배포 및 Exports" },
                ],
              },
            ],
          },
          {
            title: "sendary-i18n",
            label: "@sendary/i18n",
            icon: "translate-2",
            target: "getting-started",
            category: [
              {
                name: "개요",
                dir: "overview",
                posts: [{ "getting-started": "시작하기" }],
              },
              {
                name: "가이드",
                dir: "guide",
                posts: [
                  { routing: "라우팅 및 제외 규칙" },
                  { messages: "번역 사전 및 메시지" },
                  { "data-loaders": "데이터 로더 및 코어 연동" },
                  { seo: "SEO 및 사이트맵" },
                  { "docs-integration": "@sendary/docs 연동" },
                ],
              },
              {
                name: "API 레퍼런스",
                dir: "api",
                posts: [
                  { options: "플러그인 옵션" },
                  { "hooks-and-components": "훅 및 컴포넌트" },
                  { "shared-helpers": "공용 헬퍼" },
                ],
              },
            ],
          },
          {
            title: "changelog",
            label: "변경 로그",
            target: "changelog",
            category: [
              {
                name: "개요",
                dir: "overview",
                posts: [{ changelog: "변경 로그" }],
              },
              {
                name: "v2",
                dir: "v2",
                posts: [
                  { "2-0-0-beta-8": "v2.0.0-beta.8" },
                  { "2-0-0-beta-7": "v2.0.0-beta.7" },
                  { "2-0-0-beta-6": "v2.0.0-beta.6" },
                ],
              },
              {
                name: "v1",
                dir: "v1",
                posts: [{ "1-1-0": "v1.1.0" }, { "1-0-0": "v1.0.0" }],
              },
            ],
          },
        ],
        ui: {
          searchDocs: "문서 검색...",
          searchPlaceholder: "문서 검색...",
          searchEmpty: "검색 결과가 없습니다:",
          searchEmptyHint: "다른 키워드로 시도해 보세요.",
          searchLoading: "검색 인덱스를 불러오는 중…",
          searchError: "검색 인덱스를 불러오지 못했습니다.",
          searchRetry: "다시 시도",
          searchNavigate: "이동",
          searchOpen: "열기",
          searchClose: "닫기",
          searchLabel: "문서 검색",
          clearSearch: "검색어 지우기",
          menu: "메뉴",
          onThisPage: "이 페이지 목차",
          navigation: "내비게이션",
          closeMenu: "메뉴 닫기",
          noHeadings: "목차가 없습니다",
          noHeadingsMobile: "이 페이지에는 목차가 없습니다",
          feedbackOnGithub: "GitHub에서 피드백 남기기",
          appearance: "테마",
          toggleTheme: "테마 전환",
          switchToLight: "라이트 테마로 전환",
          switchToDark: "다크 테마로 전환",
          githubRepo: "GitHub 저장소",
          language: "언어",
          previous: "이전",
          next: "다음",
          blogAll: "전체",
          blogNotFound: "글을 찾을 수 없습니다",
          blogNoPosts: "게시글이 없습니다",
          blogResetFilters: "필터 초기화",
          blogShowing: "총 {total}개 중 {count}개 표시",
          blogIn: "카테고리:",
          blogMatching: "검색어:",
          blogPinned: "고정됨",
          blogFilterPlaceholder: "글 검색...",
        },
      },
    },
  },
});
