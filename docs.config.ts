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
});
