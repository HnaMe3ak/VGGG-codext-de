// Semantic page content extracted from recognized recipe sections.

export type MediaTileDataItem = {
  label: string;
};
export const mediaTileData: MediaTileDataItem[] = [
    { label: "Product" },
    { label: "Solutions" },
    { label: "Resources" }
];

export type LogosItem = {
  text: string;
};
export const logos: LogosItem[] = [
    { text: "Your workspace in minutes" },
    { text: "Cancel anytime" },
    { text: "Open source (MIT)" }
];

export type ProductsItem = {
  text: string;
  title: string;
  description: string;
};
export const products: ProductsItem[] = [
    { text: "01", title: "AI picks the shortlist", description: "A single answer replaces ten blue links. If the model doesn't name you, you're not in the conversation — no matter where you rank." },
    { text: "02", title: "Answers are built from sources", description: "Engines lean on reviews, listicles, forums and documentation. If those pages don't mention you, the answer won't either." },
    { text: "03", title: "Rank trackers can't see it", description: "Position tracking won't tell you whether ChatGPT recommends you, what it gets wrong, or which competitor it prefers." }
];

export type Logos2Item = {
  text: string;
};
export const logos2: Logos2Item[] = [
    { text: "Reading visibility trend" },
    { text: "Comparing cited sources" },
    { text: "Checking competitor mentions" }
];

export type ListRow7DataItem = {
  href: string;
  label: string;
};
export const listRow7Data: ListRow7DataItem[] = [
    { href: "/solutions/geo-teams", label: "SEO & GEO" },
    { href: "/solutions/content-teams", label: "Content" },
    { href: "/solutions/pr-brand-teams", label: "PR & brand" },
    { href: "/solutions/customer-experience", label: "Customer experience" },
    { href: "/solutions/agencies", label: "Agencies" },
    { href: "/solutions/e-commerce", label: "E-commerce" }
];

export type Products2Item = {
  text3: string;
  title: string;
  description: string;
};
export const products2: Products2Item[] = [
    { text3: "ChatGPT, Perplexity, Gemini, Claude, AI Overviews and more", title: "AI engines tracked", description: "16" },
    { text3: "Country and language per prompt", title: "Markets", description: "143" },
    { text3: "For Claude Code, Codex, Cursor and ChatGPT", title: "MCP tools", description: "100+" },
    { text3: "Plus Lighthouse on mobile and desktop", title: "Site audit checks", description: "29" }
];

export type TextLinkDataItem = {
  href: string;
  label: string;
};
export const textLinkData: TextLinkDataItem[] = [
    { href: "/ai-visibility-tracking/chatgpt", label: "ChatGPT" },
    { href: "/ai-visibility-tracking/perplexity", label: "Perplexity" },
    { href: "/ai-visibility-tracking/claude", label: "Claude" },
    { href: "/ai-visibility-tracking/gemini", label: "Gemini" },
    { href: "/ai-visibility-tracking/google-ai-mode", label: "Google AI Mode" },
    { href: "/ai-visibility-tracking/google-ai-overviews", label: "Google AI Overviews" },
    { href: "/ai-visibility-tracking/microsoft-copilot", label: "Microsoft Copilot" },
    { href: "/ai-visibility-tracking/grok", label: "Grok" },
    { href: "/ai-visibility-tracking/mistral", label: "Mistral" },
    { href: "/ai-visibility-tracking/deepseek", label: "DeepSeek" },
    { href: "/ai-visibility-tracking/meta-ai", label: "Meta AI" },
    { href: "/ai-visibility-tracking/qwen", label: "Qwen" },
    { href: "/ai-visibility-tracking/kimi", label: "Kimi" },
    { href: "/ai-visibility-tracking/sabia", label: "Sabiá" },
    { href: "/ai-visibility-tracking/solar", label: "Solar" }
];

export type MediaCard2DataItem = {
  title: string;
  description: string;
};
export const mediaCard2Data: MediaCard2DataItem[] = [
    { title: "What is AutoSEO?", description: "AutoSEO is an open-source AI visibility (GEO) and SEO platform. It tracks how AI answer engines such as ChatGPT, Perplexity, Gemini, Claude and Google AI Overviews talk about your brand and combines that with keyword research, rank tracking, backlinks, site audits, analytics, content tools and white-label reporting in a single app." },
    { title: "What is generative engine optimization (GEO)?", description: "Generative engine optimization is the practice of improving how often and how favorably AI assistants mention and cite your brand in their answers. It builds on SEO: the pages AI engines cite still need to be crawlable, relevant and trusted. AutoSEO measures your AI visibility and shows which sources, topics and competitors to work on." },
    { title: "Which AI engines does AutoSEO track?", description: "ChatGPT (search and app), Perplexity, Google AI Overviews, Google AI Mode, Gemini, Claude, Microsoft Copilot, Grok, Mistral, DeepSeek, Meta AI, Qwen, Kimi, Sabiá and Solar. You choose the engines, markets and tracking frequency per project." },
    { title: "Is AutoSEO really free?", description: "Yes. The complete application is open source under the MIT license and free to self-host with every feature. You only pay for the server you run it on and any third-party APIs you decide to use. AutoSEO Cloud is for teams that want us to run it for them." },
    { title: "What's the difference between self-hosting and AutoSEO Cloud?", description: "The software is identical. When you self-host, you run your own instance and keep full control over the server and your data. With AutoSEO Cloud, you get your own workspace in our fully managed instance at app.autoseo.codext.de, hosted in Germany: AI providers, SEO data and email are managed by us, updates are automatic and $10 of usage per month is included — for $50 per month." },
    { title: "Do I need API keys for the AI engines?", description: "Not with AutoSEO Cloud: AI providers and DataForSEO are managed by us, and $10 of usage per month is included. You can also connect your own Claude Code or Codex subscription through a lightweight local agent to run AI features without limits. When you self-host, you use the local agent or add API keys for Anthropic, OpenAI, OpenRouter, Perplexity, Gemini, xAI, Mistral, DeepSeek, Meta, Alibaba Cloud (Qwen), Moonshot AI (Kimi), Maritaca AI (Sabiá) or Upstage (Solar); Google AI Overviews, AI Mode and Copilot are tracked through DataForSEO. Without DataForSEO, those engines can optionally be simulated by an AI model with web search, and SEO data falls back to AI estimates — both clearly labelled." },
    { title: "Are there costs beyond the subscription?", description: "Not in AutoSEO Cloud. The plan includes $10 of AI and data-provider usage per month under fair use; once it's used up, features that incur provider costs are limited until the next month, while AI features keep running on your own Claude Code or Codex subscription via the local agent. When you self-host, providers such as DataForSEO or your AI provider bill you directly, and AutoSEO lets you set daily and monthly spend limits." },
    { title: "Can I switch from AutoSEO Cloud to self-hosting?", description: "Yes. AutoSEO Cloud runs the same open-source app you can self-host, so you can set up your own instance at any time. Cloud workspaces live in a shared database, so there is no one-click migration: export your reports and tables (CSV, Google Sheets, PPTX or PDF) and set up your projects and prompts on your own server." },
    { title: "Is AutoSEO a good fit for agencies?", description: "Yes. Organize clients in projects, give clients restricted access with the Client role, and send white-label reports with your own brand kit. There are no per-seat fees. AutoSEO Cloud includes up to 10 projects per workspace; self-hosted AutoSEO has no project limit." },
    { title: "Where is my data stored?", description: "AutoSEO Cloud runs on servers in Germany. Every customer gets their own workspace, and its data is logically separated from other workspaces within a shared database. When you self-host, your data stays on your server — apart from requests to the third-party providers you configure." }
];

export type ListRow8DataItem = {
  href: string;
  label: string;
};
export const listRow8Data: ListRow8DataItem[] = [
    { href: "/ai-visibility-tracking", label: "AI visibility tracking" },
    { href: "/prompt-research", label: "Prompt research" },
    { href: "/ai-competitor-analysis", label: "AI competitor analysis" },
    { href: "/ai-brand-sentiment", label: "AI brand sentiment" },
    { href: "/ai-citation-tracking", label: "AI citation tracking" },
    { href: "/query-fanout-analysis", label: "Query fan-out analysis" },
    { href: "/ai-shopping-visibility", label: "AI shopping visibility" },
    { href: "/ai-ads-tracking", label: "AI ads tracking" },
    { href: "/ai-traffic-analytics", label: "AI traffic analytics" },
    { href: "/ai-search-attribution", label: "AI search attribution" },
    { href: "/ai-bot-traffic", label: "AI bot traffic" },
    { href: "/ai-crawlability", label: "AI crawlability check" },
    { href: "/ai-seo-tasks", label: "AI SEO tasks" },
    { href: "/ai-content-optimization", label: "AI content optimization" },
    { href: "/ai-fact-check", label: "AI fact check" },
    { href: "/keyword-research", label: "Keyword research" },
    { href: "/rank-tracking", label: "Rank tracking" },
    { href: "/site-audit", label: "Site audit" },
    { href: "/report-builder", label: "Report builder" },
    { href: "/ai-seo-agent", label: "AI SEO agent" },
    { href: "/rest-api", label: "REST API" },
    { href: "/mcp-server", label: "MCP server" }
];

export type ListRow9DataItem = {
  href: string;
  label: string;
};
export const listRow9Data: ListRow9DataItem[] = [
    { href: "/ai-visibility-tracking/chatgpt", label: "ChatGPT tracking" },
    { href: "/ai-visibility-tracking/perplexity", label: "Perplexity tracking" },
    { href: "/ai-visibility-tracking/claude", label: "Claude tracking" },
    { href: "/ai-visibility-tracking/gemini", label: "Gemini tracking" },
    { href: "/ai-visibility-tracking/google-ai-mode", label: "AI Mode tracking" },
    { href: "/ai-visibility-tracking/google-ai-overviews", label: "AI Overviews tracking" },
    { href: "/ai-visibility-tracking/microsoft-copilot", label: "Copilot tracking" },
    { href: "/ai-visibility-tracking/grok", label: "Grok tracking" },
    { href: "/ai-visibility-tracking/mistral", label: "Mistral tracking" },
    { href: "/ai-visibility-tracking/deepseek", label: "DeepSeek tracking" },
    { href: "/ai-visibility-tracking/meta-ai", label: "Meta AI tracking" },
    { href: "/ai-visibility-tracking/qwen", label: "Qwen tracking" },
    { href: "/ai-visibility-tracking/kimi", label: "Kimi tracking" },
    { href: "/ai-visibility-tracking/sabia", label: "Sabiá tracking" },
    { href: "/ai-visibility-tracking/solar", label: "Solar tracking" }
];

export type ListRow10DataItem = {
  href: string;
  label: string;
};
export const listRow10Data: ListRow10DataItem[] = [
    { href: "/solutions/geo-teams", label: "For GEO & SEO teams" },
    { href: "/solutions/content-teams", label: "For content teams" },
    { href: "/solutions/pr-brand-teams", label: "For PR & brand teams" },
    { href: "/solutions/customer-experience", label: "For CX teams" },
    { href: "/solutions/agencies", label: "For agencies" },
    { href: "/solutions/e-commerce", label: "For e-commerce" },
    { href: "/solutions/finance", label: "For financial services" },
    { href: "/solutions/saas-tech", label: "For SaaS & tech" },
    { href: "/solutions/healthcare", label: "For healthcare" },
    { href: "/solutions/pharma", label: "For pharma" },
    { href: "/solutions/automotive", label: "For automotive" },
    { href: "/solutions/travel", label: "For travel & hospitality" },
    { href: "/solutions", label: "All solutions" }
];

export type ListRow10Data2Item = {
  href: string;
  label: string;
};
export const listRow10Data2: ListRow10Data2Item[] = [
    { href: "/integrations", label: "All integrations" },
    { href: "/integrations/cms", label: "CMS integrations" },
    { href: "/integrations/analytics", label: "Analytics integrations" },
    { href: "/integrations/search-console", label: "Search Console integrations" },
    { href: "/integrations/bot-traffic", label: "Bot traffic integrations" },
    { href: "/integrations/attribution", label: "Attribution integrations" },
    { href: "/integrations/project-management", label: "Project management integrations" },
    { href: "/integrations/data-reporting", label: "Data & reporting integrations" },
    { href: "/integrations/wordpress", label: "WordPress" },
    { href: "/integrations/webflow", label: "Webflow" },
    { href: "/integrations/shopify", label: "Shopify" },
    { href: "/integrations/google-analytics", label: "Google Analytics" },
    { href: "/integrations/google-search-console", label: "Google Search Console" },
    { href: "/integrations/cloudflare", label: "Cloudflare" },
    { href: "/integrations/hubspot", label: "HubSpot" },
    { href: "/integrations/salesforce", label: "Salesforce" },
    { href: "/integrations/jira", label: "Jira" },
    { href: "/integrations/linear", label: "Linear" }
];

export type ListRow11DataItem = {
  href: string;
  label: string;
  rel?: string;
  target?: string;
};
export const listRow11Data: ListRow11DataItem[] = [
    { href: "/blog", label: "Blog" },
    { href: "/case-studies", label: "Playbooks" },
    { href: "/ai-visibility-check", label: "Free AI visibility check" },
    { href: "/webinars", label: "Webinars" },
    { href: "/exhibitions", label: "Events" },
    { href: "/press", label: "Press kit" },
    { href: "/ai-agent-instructions", label: "AI agent instructions" },
    { href: "/entity-connections", label: "Entity connections" },
    { href: "/self-hosting", label: "Self-hosting guide" },
    { href: "https://github.com/codextde/autoseo", rel: "noopener", target: "_blank", label: "GitHub" },
    { href: "/llms.txt", label: "llms.txt" }
];

export type ListRow11Data2Item = {
  href: string;
  label: string;
  rel?: string;
  target?: string;
};
export const listRow11Data2: ListRow11Data2Item[] = [
    { href: "/pricing", label: "Pricing" },
    { href: "/enterprise", label: "Enterprise" },
    { href: "/customers", label: "Customers" },
    { href: "/partner-program", label: "Partner program" },
    { href: "/affiliate-program", label: "Referral program" },
    { href: "/careers", label: "Careers" },
    { href: "/security", label: "Security" },
    { href: "/support", label: "Support" },
    { href: "https://github.com/codextde/autoseo/issues", rel: "noopener", target: "_blank", label: "Report an issue" },
    { href: "/signup", label: "Get started" },
    { href: "/login", label: "Log in" }
];

export type ListRow10Data3Item = {
  href: string;
  label: string;
};
export const listRow10Data3: ListRow10Data3Item[] = [
    { href: "/imprint", label: "Imprint" },
    { href: "/privacy", label: "Privacy" },
    { href: "/terms", label: "Terms" },
    { href: "/affiliate-terms", label: "Referral program terms" }
];

export type CtaSectionContentAction = {
  label: string;
  href: string;
  ariaLabel?: string;
};

export type CtaSectionContent = {
  title?: string;
  actions: CtaSectionContentAction[];
};
export const ctaSectionContent: CtaSectionContent = {
  "title": "Find out what AI says about your brand",
  "actions": [
    {
      "label": "Start for $50/month",
      "href": "/signup"
    },
    {
      "label": "Self-host for free",
      "href": "/self-hosting"
    }
  ]
};

