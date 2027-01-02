export type Post = Record<string, string>;

export interface Category {
  name: string;
  dir?: string;
  posts: Post[];
  hidden?: boolean;
}

export interface Config {
  title: string;
  label?: string;
  icon?: string;
  category: Category[];
  directory?: string;
  target: string;
}

const config: Config[] = [
  {
    title: "docs",
    icon: "book-open-line",
    target: "why-sendary",
    category: [
      {
        name: "Overview",
        posts: [{ "why-sendary": "Why Sendary" }],
      },
      {
        name: "Getting Started",
        posts: [
          { installation: "Installation" },
          { routing: "Routing" },
          { "layout-404": "Layout and Error" },
          { "static-props": "Static Props" },
          { ssr: "SSR" },
          { spa: "Static SPA Mode" },
          { "api-routes": "API Routes" },
          { navigating: "Navigating" },
          { styling: "Styling" },
          { typescript: "TypeScript" },
          { "build-app": "Build" },
          { options: "Options" },
          { deploy: "Deploy" },
          { sitemap: "Sitemap" },
          { i18n: "Internationalization" },
        ],
      },
      {
        name: "APIs",
        posts: [
          { "sendary-router": "Router" },
          { content: "Content Collections" },
          { server: "Server & SSR" },
        ],
      },
      {
        name: "Components",
        posts: [
          { image: "<Image />" },
          { link: "<Link />" },
          { head: "<Head />" },
        ],
      },
      {
        name: "Islands",
        posts: [
          { island: "<Island />" },
          { "islands-architecture": "Architecture and Limitations" },
        ],
      },
      {
        name: "Community",
        hidden: true,
        posts: [{ community: "Community" }, { contributing: "Contributing" }],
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
        name: "Overview",
        posts: [
          { "getting-started": "Getting Started" },
          { cli: "CLI & Vite Plugin" },
        ],
      },
      {
        name: "Guide",
        posts: [
          { configuration: "Configuration" },
          { mdx: "Markdown & MDX" },
          { blog: "Blog" },
          { "search-and-seo": "Search, Sitemap & llms.txt" },
          { i18n: "Internationalization" },
        ],
      },
      {
        name: "Customization",
        posts: [
          { theming: "Theming & Layout" },
          { deploy: "Deployment & Exports" },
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
        name: "Overview",
        posts: [{ "getting-started": "Getting Started" }],
      },
      {
        name: "Guide",
        posts: [
          { routing: "Routing & Exclusions" },
          { messages: "Translations & Messages" },
          { "data-loaders": "Data Loaders & Core" },
          { seo: "SEO & Sitemap" },
          { "docs-integration": "Using with @sendary/docs" },
        ],
      },
      {
        name: "API Reference",
        dir: "api",
        posts: [
          { options: "Plugin Options" },
          { "hooks-and-components": "Hooks & Components" },
          { "shared-helpers": "Shared Helpers" },
        ],
      },
    ],
  },
  {
    title: "changelog",
    target: "changelog",

    category: [
      {
        name: "Overview",
        posts: [{ changelog: "Changelog" }],
      },
      {
        name: "v2",
        posts: [
          { "2-0-0-beta-8": "v2.0.0-beta.8" },
          { "2-0-0-beta-7": "v2.0.0-beta.7" },
          { "2-0-0-beta-6": "v2.0.0-beta.6" },
        ],
      },
      {
        name: "v1",
        posts: [{ "1-1-0": "v1.1.0" }, { "1-0-0": "v1.0.0" }],
      },
    ],
  },
];

export default config;
