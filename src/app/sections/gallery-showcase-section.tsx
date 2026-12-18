import Icon12 from "../svgs/svg-icon12";
import MediaTile5, { type MediaTile5Data } from "../components/media-tile5";
import TextLink from "../components/text-link";
import { MediaTile5_cids, TextLink_cids } from "../_cids";
import { MediaTile5_styles } from "../_styles";
import { textLinkData as textLinkDataContent } from "../content";
const MediaTile5_data: MediaTile5Data[] = [
    { href: "/ai-visibility-tracking", label: "AI visibility tracking", label2: "Track how often 16 AI engines mention and cite your brand, every day." },
    { href: "/prompt-research", label: "Prompt research", label2: "Find the questions buyers ask AI assistants and turn them into tracked prompts." },
    { href: "/ai-citation-tracking", label: "AI citation tracking", label2: "See which pages AI engines cite for your prompts, and where you need to be listed." },
    { href: "/query-fanout-analysis", label: "Query fan-out analysis", label2: "The searches AI engines run behind the scenes, turned into content plans." },
    { href: "/ai-bot-traffic", label: "AI bot traffic", label2: "See which AI crawlers read your site, which pages they fetch and how your server responds." },
    { href: "/ai-search-attribution", label: "AI search attribution", label2: "Tie leads, orders and revenue to AI search with a “How did you hear about us?” survey." },
    { href: "/report-builder", label: "Report builder", label2: "Branded client reports with live data, 11 templates, PPTX/PDF export and share links." },
    { href: "/mcp-server", label: "MCP server", label2: "Connect Claude, ChatGPT, Cursor or Codex to your data with 100+ MCP tools." }
];
/** Gallery Showcase section. */
export default function GalleryShowcaseSection({ mediaTile5Data = MediaTile5_data, textLinkData = textLinkDataContent } = {}) {
  return (
    <section className="block py-28 max-md:py-20" data-cid="n1164" aria-labelledby="platform-title">
      <div className="block mx-auto px-8 w-full max-w-6xl max-md:px-4 md:max-lg:px-6" data-cid="n1165">
        <div className="w-full block [animation-name:mk-in] [animation-duration:0.75s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-fill-mode:backwards] max-w-3xl" data-cid="n1166">
          <p className="h-7.5 inline-flex pb-2.5 items-center gap-2 text-muted-foreground text-sm font-medium leading-5 [background-size:6px_2px] [background-position:0px_100%] bg-repeat-x" style={{ backgroundImage: "radial-gradient(var(--color-020) 1px, var(--clr-2) 1.2px)" }} data-cid="n1167">
            <Icon12 cid={"n1168"} />
            Everything in one place
          </p>
          <h2 className="h-[50.1px] block mt-5 text-[2.875rem] font-semibold leading-[3.125rem] tracking-[-1.39px] text-balance max-md:text-3xl max-md:leading-9 max-md:tracking-[-0.9px] max-md:h-auto md:max-lg:h-10 md:max-lg:text-4xl md:max-lg:leading-10 md:max-lg:tracking-[-1.08px]" data-cid="n1169" data-component="heading" id="platform-title">
            {"The AutoSEO platform "}
            <span className="inline text-clr-48" data-cid="n1170">
              at a glance.
            </span>
          </h2>
          <p className="block mt-5 text-muted-foreground text-lg leading-8 text-pretty" data-cid="n1171">
            Every tool you need to measure and grow your brand's visibility in AI search — next to a complete SEO suite.
          </p>
        </div>
        <div className="block mt-10" data-cid="n1172">
          <ul className="h-[19.1875rem] border border-solid border-border grid rounded-[21.6px] gap-px grid-rows-[152px_152px] overflow-hidden [list-style-type:none] list-outside bg-border grid-cols-[repeat(auto-fit,_minmax(270px,_1fr))] max-md:h-[66.0625rem] max-md:grid-rows-[128px_128px_128px_128px_152px_128px_128px_128px] md:max-lg:h-[33.8125rem] md:max-lg:grid-rows-[128px_128px_152px_128px]" data-cid="n1173">
            {mediaTile5Data.map((d, i) => <MediaTile5 key={i} d={d} cids={MediaTile5_cids[i]} styles={MediaTile5_styles[i]} />)}
          </ul>
        </div>
        <div className="block mt-8" data-cid="n1214">
          <div className="flex flex-wrap items-center gap-2" data-cid="n1215">
            <span className="block mr-1 text-muted-foreground text-sm leading-5" data-cid="n1216">
              Track your brand in:
            </span>
            {textLinkData.map((d, i) => <TextLink key={i} d={d} cids={TextLink_cids[i]} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
