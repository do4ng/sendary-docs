export type Post = Record<string, string>;

export interface Category {
  name: string;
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
        posts: [{ "getting-started": "Getting Started" }],
      },
      {
        name: "Guide",
        posts: [
          { configuration: "Configuration" },
          { "mdx-and-blog": "MDX & Blog" },
          { customization: "Customization & Deployment" },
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
          { configuration: "Configuration & Routing" },
          { "client-api": "Client Hooks & Components" },
          { "docs-integration": "Using with @sendary/docs" },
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
