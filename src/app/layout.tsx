import "./globals.css";
import "./uirender.css";
import type { ReactNode } from "react";
import { SITE_ORIGIN } from "../lib/site";

export const metadata = {
  "metadataBase": new URL(SITE_ORIGIN || "http://localhost:3000"),
  "title": "AutoSEO — Open-Source AI SEO & GEO Platform",
  "description": "Track how ChatGPT, Perplexity, Gemini, Claude and Google AI Overviews mention your brand. Open-source GEO & SEO platform: self-host free or $50/month managed.",
  "alternates": {
    "canonical": "/",
    "languages": {
      "en": "https://autoseo.codext.de/",
      "de": "https://autoseo.codext.de/de",
      "x-default": "https://autoseo.codext.de/"
    }
  },
  "openGraph": {
    "title": "AutoSEO — Open-Source AI SEO & GEO Platform",
    "description": "Track how ChatGPT, Perplexity, Gemini, Claude and Google AI Overviews mention your brand. Open-source GEO & SEO platform: self-host free or $50/month managed.",
    "type": "website",
    "siteName": "AutoSEO",
    "url": "/",
    "images": [
      "https://autoseo.codext.de/opengraph-image"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "AutoSEO — Open-Source AI SEO & GEO Platform",
    "description": "Track how ChatGPT, Perplexity, Gemini, Claude and Google AI Overviews mention your brand. Open-source GEO & SEO platform: self-host free or $50/month managed.",
    "images": [
      "https://autoseo.codext.de/opengraph-image"
    ]
  },
  "icons": {
    "icon": [
      {
        "url": "/assets/cloned/svg/9f44ab85eb2e.svg",
        "type": "image/svg+xml"
      }
    ],
    "apple": [
      {
        "url": "/assets/cloned/images/cc56c6ab68d3.png",
        "type": "image/png",
        "sizes": "180x180"
      }
    ]
  }
};
export const viewport = {
  "width": "device-width",
  "initialScale": 1,
  "themeColor": "#f7f6f2"
};


export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={"en"}>
      <head>
        <script
          key="ditto-json-ld-0"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: ["{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"Organization\",\"@id\":\"", "/#organization\",\"name\":\"Codext GmbH\",\"legalName\":\"Codext GmbH\",\"url\":\"https://www.codext.de\",\"logo\":\"", "/icon.svg\",\"email\":\"kontakt@codext.de\",\"telephone\":\"+49 7904 5203106\",\"vatID\":\"DE327501500\",\"address\":{\"@type\":\"PostalAddress\",\"streetAddress\":\"Frankenstraße 10\",\"postalCode\":\"74549\",\"addressLocality\":\"Wolpertshausen\",\"addressCountry\":\"DE\"},\"sameAs\":[\"https://github.com/codextde\"]},{\"@type\":\"WebSite\",\"@id\":\"", "/#website\",\"name\":\"AutoSEO\",\"url\":\"", "\",\"description\":\"AutoSEO is the open-source AI visibility and SEO platform. Track how ChatGPT, Perplexity, Gemini, Claude and Google AI Overviews mention your brand, research keywords, track rankings, audit your site and automate content — self-host for free or get your own managed instance for $50/month.\",\"inLanguage\":[\"en\",\"de\"],\"publisher\":{\"@id\":\"", "/#organization\"}},{\"@type\":\"WebPage\",\"@id\":\"", "/#webpage\",\"url\":\"", "\",\"name\":\"AutoSEO — Open-Source AI SEO & GEO Platform\",\"description\":\"Track how ChatGPT, Perplexity, Gemini, Claude and Google AI Overviews mention your brand. Open-source GEO & SEO platform: self-host free or $50/month managed.\",\"inLanguage\":\"en\",\"isPartOf\":{\"@id\":\"", "/#website\"},\"about\":{\"@id\":\"", "/#software\"},\"publisher\":{\"@id\":\"", "/#organization\"}},{\"@type\":\"SoftwareApplication\",\"@id\":\"", "/#software\",\"name\":\"AutoSEO\",\"description\":\"AutoSEO is the open-source AI visibility and SEO platform. Track how ChatGPT, Perplexity, Gemini, Claude and Google AI Overviews mention your brand, research keywords, track rankings, audit your site and automate content — self-host for free or use the fully managed AutoSEO Cloud for $50/month.\",\"url\":\"", "\",\"image\":\"", "/opengraph-image\",\"applicationCategory\":\"BusinessApplication\",\"applicationSubCategory\":\"SEO and AI visibility software\",\"operatingSystem\":\"Web, Linux (Docker)\",\"license\":\"https://opensource.org/licenses/MIT\",\"isAccessibleForFree\":true,\"sameAs\":[\"https://github.com/codextde/autoseo\"],\"publisher\":{\"@id\":\"", "/#organization\"},\"offers\":[{\"@type\":\"Offer\",\"name\":\"Self-hosted\",\"description\":\"Open-source edition under the MIT license with every feature, running on your own server.\",\"price\":\"0\",\"priceCurrency\":\"USD\",\"url\":\"", "/self-hosting\",\"availability\":\"https://schema.org/InStock\"},{\"@type\":\"Offer\",\"name\":\"AutoSEO Cloud\",\"description\":\"Your own workspace in the fully managed AutoSEO Cloud, hosted in Germany: every feature, unlimited users, up to 10 projects and $10 of monthly usage included. Billed monthly.\",\"price\":\"50\",\"priceCurrency\":\"USD\",\"url\":\"", "/pricing\",\"availability\":\"https://schema.org/InStock\",\"priceSpecification\":{\"@type\":\"UnitPriceSpecification\",\"price\":\"50\",\"priceCurrency\":\"USD\",\"unitText\":\"MONTH\",\"billingDuration\":\"P1M\",\"valueAddedTaxIncluded\":false}}]},{\"@type\":\"SoftwareSourceCode\",\"@id\":\"", "/#source-code\",\"name\":\"AutoSEO source code\",\"codeRepository\":\"https://github.com/codextde/autoseo\",\"programmingLanguage\":\"TypeScript\",\"runtimePlatform\":\"Node.js, Docker\",\"license\":\"https://opensource.org/licenses/MIT\",\"targetProduct\":{\"@id\":\"", "/#software\"},\"publisher\":{\"@id\":\"", "/#organization\"}},{\"@type\":\"FAQPage\",\"@id\":\"", "/#faq\",\"inLanguage\":\"en\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"What is AutoSEO?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"AutoSEO is an open-source AI visibility (GEO) and SEO platform. It tracks how AI answer engines such as ChatGPT, Perplexity, Gemini, Claude and Google AI Overviews talk about your brand and combines that with keyword research, rank tracking, backlinks, site audits, analytics, content tools and white-label reporting in a single app.\"}},{\"@type\":\"Question\",\"name\":\"What is generative engine optimization (GEO)?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Generative engine optimization is the practice of improving how often and how favorably AI assistants mention and cite your brand in their answers. It builds on SEO: the pages AI engines cite still need to be crawlable, relevant and trusted. AutoSEO measures your AI visibility and shows which sources, topics and competitors to work on.\"}},{\"@type\":\"Question\",\"name\":\"Which AI engines does AutoSEO track?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"ChatGPT (search and app), Perplexity, Google AI Overviews, Google AI Mode, Gemini, Claude, Microsoft Copilot, Grok, Mistral, DeepSeek, Meta AI, Qwen, Kimi, Sabiá and Solar. You choose the engines, markets and tracking frequency per project.\"}},{\"@type\":\"Question\",\"name\":\"Is AutoSEO really free?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. The complete application is open source under the MIT license and free to self-host with every feature. You only pay for the server you run it on and any third-party APIs you decide to use. AutoSEO Cloud is for teams that want us to run it for them.\"}},{\"@type\":\"Question\",\"name\":\"What's the difference between self-hosting and AutoSEO Cloud?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"The software is identical. When you self-host, you run your own instance and keep full control over the server and your data. With AutoSEO Cloud, you get your own workspace in our fully managed instance at app.autoseo.codext.de, hosted in Germany: AI providers, SEO data and email are managed by us, updates are automatic and $10 of usage per month is included — for $50 per month.\"}},{\"@type\":\"Question\",\"name\":\"Do I need API keys for the AI engines?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Not with AutoSEO Cloud: AI providers and DataForSEO are managed by us, and $10 of usage per month is included. You can also connect your own Claude Code or Codex subscription through a lightweight local agent to run AI features without limits. When you self-host, you use the local agent or add API keys for Anthropic, OpenAI, OpenRouter, Perplexity, Gemini, xAI, Mistral, DeepSeek, Meta, Alibaba Cloud (Qwen), Moonshot AI (Kimi), Maritaca AI (Sabiá) or Upstage (Solar); Google AI Overviews, AI Mode and Copilot are tracked through DataForSEO. Without DataForSEO, those engines can optionally be simulated by an AI model with web search, and SEO data falls back to AI estimates — both clearly labelled.\"}},{\"@type\":\"Question\",\"name\":\"Are there costs beyond the subscription?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Not in AutoSEO Cloud. The plan includes $10 of AI and data-provider usage per month under fair use; once it's used up, features that incur provider costs are limited until the next month, while AI features keep running on your own Claude Code or Codex subscription via the local agent. When you self-host, providers such as DataForSEO or your AI provider bill you directly, and AutoSEO lets you set daily and monthly spend limits.\"}},{\"@type\":\"Question\",\"name\":\"Can I switch from AutoSEO Cloud to self-hosting?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. AutoSEO Cloud runs the same open-source app you can self-host, so you can set up your own instance at any time. Cloud workspaces live in a shared database, so there is no one-click migration: export your reports and tables (CSV, Google Sheets, PPTX or PDF) and set up your projects and prompts on your own server.\"}},{\"@type\":\"Question\",\"name\":\"Is AutoSEO a good fit for agencies?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. Organize clients in projects, give clients restricted access with the Client role, and send white-label reports with your own brand kit. There are no per-seat fees. AutoSEO Cloud includes up to 10 projects per workspace; self-hosted AutoSEO has no project limit.\"}},{\"@type\":\"Question\",\"name\":\"Where is my data stored?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"AutoSEO Cloud runs on servers in Germany. Every customer gets their own workspace, and its data is logically separated from other workspaces within a shared database. When you self-host, your data stays on your server — apart from requests to the third-party providers you configure.\"}}]}]}"].join(SITE_ORIGIN) }}
        />
      </head>
      <body className="min-h-full block text-foreground [font-family:Geist,_'Geist_Fallback'] text-base font-normal not-italic leading-6 tracking-[normal] [word-spacing:0px] text-start normal-case whitespace-normal [word-break:normal] [overflow-wrap:normal] indent-0 [text-shadow:none] [font-variant-caps:normal] [font-feature-settings:normal] list-outside [writing-mode:horizontal-tb] [direction:ltr] bg-background" data-cid="n0">
        {children}
      </body>
    </html>
  );
}
