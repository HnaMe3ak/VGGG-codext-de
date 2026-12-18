import MediaTile4, { type MediaTile4Data } from "../components/media-tile4";
import Icon11 from "../svgs/svg-icon11";
import { MediaTile4_cids, MediaTile4_cids2, MediaTile4_cids3, MediaTile4_cids4, MediaTile4_cids5 } from "../_cids";
import { MediaTile4_styles, MediaTile4_styles2, MediaTile4_styles3, MediaTile4_styles4, MediaTile4_styles5 } from "../_styles";
const MediaTile4_data: MediaTile4Data[] = [
    { text: "Visibility, mention rate, citation rate and average position per prompt and engine" },
    { text: "Trends, breakdowns, prompt flow between periods and a map of results by location" },
    { text: "Query fan-outs: the searches AI engines run behind the scenes" },
    { text: "Prompt research by topic, funnel stage and persona to decide what to track" }
];
const MediaTile4_data2: MediaTile4Data[] = [
    { text: "Visibility ranking with mention depth, average position and per-model breakdown" },
    { text: "Sentiment score, praise and criticism, and brand perception by theme" },
    { text: "Head-to-head: when AI compares you with a competitor, who comes out ahead" },
    { text: "Products and ads that surface inside AI answers" }
];
const MediaTile4_data3: MediaTile4Data[] = [
    { text: "Top cited sources over time with citation and prompt counts" },
    { text: "Source types such as listicles, reviews, UGC, documentation and video" },
    { text: "Per-source analysis of which prompts cite it and which brands it mentions" },
    { text: "Crawlability checks for AI bots, robots.txt and llms.txt" }
];
const MediaTile4_data4: MediaTile4Data[] = [
    { text: "Keyword research, saved keyword lists and rank tracking by location" },
    { text: "Domain overview and backlink analysis" },
    { text: "Site audit with issues, pages, Lighthouse scores and crawl comparisons" },
    { text: "Local SEO, Search Console and GA4 — plus CSV and Google Sheets export" }
];
const MediaTile4_data5: MediaTile4Data[] = [
    { text: "Every AutoSEO tool available to the agent: tracking, keywords, audits and reports" },
    { text: "Local agents connect over outbound HTTPS only — no open ports" },
    { text: "Each job runs in a fresh, isolated CLI session; agents update themselves on every deploy" },
    { text: "No local agent? AutoSEO falls back to API providers such as Anthropic, OpenAI and OpenRouter" }
];
/** Know When Ai section. */
export default function KnowWhenAiSection({ mediaTile4Data = MediaTile4_data, mediaTile4Data2 = MediaTile4_data2, mediaTile4Data3 = MediaTile4_data3, mediaTile4Data4 = MediaTile4_data4, mediaTile4Data5 = MediaTile4_data5 } = {}) {
  return (
    <section className="block pb-28 max-md:pb-20" data-cid="n702" aria-label="Feature details">
      <div className="block mx-auto px-8 w-full max-w-6xl max-md:px-4 md:max-lg:px-6" data-cid="n703">
        <div className="block mb-32 max-md:mb-24" data-cid="n704">
          <article className="grid mb-32 items-center gap-14 grid-rows-[531.9px] grid-cols-12 max-md:mb-24 max-lg:gap-10 max-md:grid-rows-[508px_251.234px] max-lg:grid-cols-1 md:max-lg:grid-rows-[364px_491.172px]" data-cid="n705" aria-labelledby="ai-visibility-title" id="ai-visibility">
            <div className="w-[420.7px] block min-w-0 col-start-[span_5] col-end-[span_5] max-md:w-[21.4375rem] max-lg:[grid-column-start:initial] max-lg:[grid-column-end:initial] md:max-lg:w-180" data-cid="n706">
              <div className="block [animation-name:mk-in] [animation-duration:0.75s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-fill-mode:backwards]" data-cid="n707">
                <p className="block text-primary text-sm font-semibold leading-5 tracking-[0.35px] uppercase" data-cid="n708">
                  AI visibility tracking
                </p>
                <h3 className="block mt-3 text-[2.125rem] font-semibold leading-[2.4375rem] tracking-[-0.84px] text-balance max-md:text-2xl max-md:leading-8 max-md:tracking-[-0.6px] md:max-lg:text-3xl md:max-lg:leading-9 md:max-lg:tracking-[-0.75px]" data-cid="n709" data-component="heading" id="ai-visibility-title">
                  Know when AI recommends you — and when it doesn't
                </h3>
                <p className="block mt-4 text-muted-foreground text-[1.0625rem] leading-7 text-pretty" data-cid="n710">
                  Add the prompts your customers ask, choose markets and engines, and AutoSEO runs them on schedule. Every answer is stored, scored and compared over time, so you can prove what moved the needle.
                </p>
                <ul className="block mt-7 [list-style-type:none] list-outside" data-cid="n711">
                  {mediaTile4Data.map((d, i) => <MediaTile4 key={i} d={d} cids={MediaTile4_cids[i]} styles={MediaTile4_styles[i]} />)}
                </ul>
              </div>
            </div>
            <div className="w-[611.3px] block relative min-w-0 col-start-[span_7] col-end-[span_7] max-md:w-[21.4375rem] max-lg:[grid-column-start:initial] max-lg:[grid-column-end:initial] md:max-lg:w-180" data-cid="n728">
              <figure className="h-[26.45rem] border border-solid border-border block rounded-[16.8px] overflow-hidden bg-color-001 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-17)_0px_0px_0px_1px,var(--clr-17)_0px_1px_2px_0px,var(--clr-18)_0px_24px_64px_-24px] max-md:h-[15.7rem] md:max-lg:h-[30.7rem]" data-cid="n729">
                <div className="border-b border-solid border-b-border flex px-3.5 items-center gap-3 bg-surface-4 h-10 max-md:h-9" data-cid="n730" aria-hidden="true">
                  <div className="flex gap-1.5" data-cid="n731">
                    <span className="w-2.5 h-2.5 block rounded-full bg-color-008" data-cid="n732" />
                    <span className="w-2.5 h-2.5 block rounded-full bg-color-010" data-cid="n733" />
                    <span className="w-2.5 h-2.5 block rounded-full bg-color-009" data-cid="n734" />
                  </div>
                  <div className="w-96 flex min-w-0 mx-auto px-3 rounded-[9.6px] justify-center items-center flex-1 gap-1.5 text-muted-foreground text-xs leading-4 bg-surface-5 h-6 max-w-sm max-md:w-[12.9375rem] max-md:text-[0.6875rem] max-md:leading-[1.0625rem]" data-cid="n735">
                    <Icon11 cid={"n736"} />
                    <span className="h-4 block overflow-hidden whitespace-nowrap text-nowrap max-md:h-[1.05rem]" data-cid="n737">
                      acme.autoseo.codext.de/ai/tracker
                    </span>
                  </div>
                  <div className="block w-10" data-cid="n738" />
                </div>
                <img className="w-full block max-w-full overflow-clip aspect-[auto_1600/1000] align-middle text-clr-2 h-auto" data-cid="n739" data-component="image" alt="AutoSEO AI visibility tracker with visibility trend chart and tracked prompts per AI engine" height="1000" sizes="(min-width: 1152px) 680px, (min-width: 1024px) 58vw, 100vw" src="/assets/cloned/images/feaeee836aee.png" srcSet="/assets/cloned/images/5b8724255a97.png 384w, /assets/cloned/images/15b682753fdf.png 640w, /assets/cloned/images/407fae4e7a5d.webp 750w, /assets/cloned/images/5761d2619db6.webp 828w, /assets/cloned/images/991c9fec9015.webp 1080w, /assets/cloned/images/40677ae2761b.png 1200w, /assets/cloned/images/b11f511142b7.png 1920w, /assets/cloned/images/5123dbcf4e36.png 2048w, /assets/cloned/images/feaeee836aee.png 3840w" width="1600" />
              </figure>
            </div>
          </article>
          <article className="w-full grid mb-32 items-center gap-14 grid-rows-[487.2px] grid-cols-12 max-md:mb-24 max-lg:gap-10 max-md:grid-rows-[476px_251.234px] max-lg:grid-cols-1 md:max-lg:grid-rows-[300px_555.172px]" data-cid="n740" aria-labelledby="competitors-title" id="competitors">
            <div className="w-[420.7px] block min-w-0 order-[2] col-start-[span_5] col-end-[span_5] max-md:w-[21.4375rem] max-lg:order-[initial] max-lg:[grid-column-start:initial] max-lg:[grid-column-end:initial] md:max-lg:w-180" data-cid="n741">
              <div className="block [animation-name:mk-in] [animation-duration:0.75s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-fill-mode:backwards]" data-cid="n742">
                <p className="block text-primary text-sm font-semibold leading-5 tracking-[0.35px] uppercase" data-cid="n743">
                  {"Competitors & sentiment"}
                </p>
                <h3 className="block mt-3 text-[2.125rem] font-semibold leading-[2.4375rem] tracking-[-0.84px] text-balance max-md:text-2xl max-md:leading-8 max-md:tracking-[-0.6px] md:max-lg:text-3xl md:max-lg:leading-9 md:max-lg:tracking-[-0.75px]" data-cid="n744" data-component="heading" id="competitors-title">
                  See who AI prefers, and why
                </h3>
                <p className="block mt-4 text-muted-foreground text-[1.0625rem] leading-7 text-pretty" data-cid="n745">
                  Benchmark your brand against every competitor that shows up in AI answers. Understand the tone of each answer and the attributes AI associates with you — and with them.
                </p>
                <ul className="block mt-7 [list-style-type:none] list-outside" data-cid="n746">
                  {mediaTile4Data2.map((d, i) => <MediaTile4 key={i} d={d} cids={MediaTile4_cids2[i]} styles={MediaTile4_styles2[i]} />)}
                </ul>
              </div>
            </div>
            <div className="w-[611.3px] block relative min-w-0 pb-16 order-[1] col-start-[span_7] col-end-[span_7] max-md:w-[21.4375rem] max-md:pb-0 max-lg:order-[initial] max-lg:[grid-column-start:initial] max-lg:[grid-column-end:initial] md:max-lg:w-180" data-cid="n763">
              <figure className="h-[26.45rem] border border-solid border-border block rounded-[16.8px] overflow-hidden bg-color-001 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-17)_0px_0px_0px_1px,var(--clr-17)_0px_1px_2px_0px,var(--clr-18)_0px_24px_64px_-24px] max-md:h-[15.7rem] md:max-lg:h-[30.7rem]" data-cid="n764">
                <div className="border-b border-solid border-b-border flex px-3.5 items-center gap-3 bg-surface-4 h-10 max-md:h-9" data-cid="n765" aria-hidden="true">
                  <div className="flex gap-1.5" data-cid="n766">
                    <span className="w-2.5 h-2.5 block rounded-full bg-color-008" data-cid="n767" />
                    <span className="w-2.5 h-2.5 block rounded-full bg-color-010" data-cid="n768" />
                    <span className="w-2.5 h-2.5 block rounded-full bg-color-009" data-cid="n769" />
                  </div>
                  <div className="w-96 flex min-w-0 mx-auto px-3 rounded-[9.6px] justify-center items-center flex-1 gap-1.5 text-muted-foreground text-xs leading-4 bg-surface-5 h-6 max-w-sm max-md:w-[12.9375rem] max-md:text-[0.6875rem] max-md:leading-[1.0625rem]" data-cid="n770">
                    <Icon11 cid={"n771"} />
                    <span className="h-4 block overflow-hidden whitespace-nowrap text-nowrap max-md:h-[1.05rem]" data-cid="n772">
                      acme.autoseo.codext.de/ai/competitors
                    </span>
                  </div>
                  <div className="block w-10" data-cid="n773" />
                </div>
                <img className="w-full block max-w-full overflow-clip aspect-[auto_1600/1000] align-middle text-clr-2 h-auto" data-cid="n774" data-component="image" alt="AutoSEO competitor ranking comparing brand visibility, mention rate and sentiment in AI answers" height="1000" sizes="(min-width: 1152px) 680px, (min-width: 1024px) 58vw, 100vw" src="/assets/cloned/images/1ea50d944ab8.png" srcSet="/assets/cloned/images/e16c4b31fd64.png 384w, /assets/cloned/images/463ba96a1f3c.png 640w, /assets/cloned/images/590f9f54545e.webp 750w, /assets/cloned/images/3e30f5f20ebc.webp 828w, /assets/cloned/images/816faa3721d3.webp 1080w, /assets/cloned/images/7b7240c0054c.png 1200w, /assets/cloned/images/915904b174d6.png 1920w, /assets/cloned/images/431941a228a6.png 2048w, /assets/cloned/images/1ea50d944ab8.png 3840w" width="1600" />
              </figure>
              <figure className="h-[262.3px] border border-solid border-border block absolute top-[14.05rem] right-[18.05rem] -left-8 rounded-[16.8px] overflow-hidden bg-color-001 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-17)_0px_0px_0px_1px,var(--clr-17)_0px_1px_2px_0px,var(--clr-18)_0px_24px_64px_-24px] w-[58%] max-md:hidden md:max-lg:h-[301.7px] md:max-lg:top-[15.8375rem] md:max-lg:right-[19.9rem] md:max-lg:-left-4" data-cid="n775">
                <div className="border-b border-solid border-b-border flex px-3.5 items-center gap-3 bg-surface-4 h-10 max-md:h-9" data-cid="n776" aria-hidden="true">
                  <div className="flex gap-1.5" data-cid="n777">
                    <span className="w-2.5 h-2.5 block rounded-full bg-color-008" data-cid="n778" />
                    <span className="w-2.5 h-2.5 block rounded-full bg-color-010" data-cid="n779" />
                    <span className="w-2.5 h-2.5 block rounded-full bg-color-009" data-cid="n780" />
                  </div>
                  <div className="w-[13.6625rem] flex min-w-0 px-3 rounded-[9.6px] justify-center items-center flex-1 gap-1.5 text-muted-foreground text-xs leading-4 bg-surface-5 mx-auto h-6 max-w-sm md:max-lg:w-[17.6rem]" data-cid="n781">
                    <Icon11 cid={"n782"} />
                    <span className="h-4 block overflow-hidden whitespace-nowrap text-nowrap" data-cid="n783">
                      acme.autoseo.codext.de/ai/sentiment
                    </span>
                  </div>
                  <div className="block w-10" data-cid="n784" />
                </div>
                <img className="w-full block max-w-full overflow-clip aspect-[auto_1600/1000] align-middle text-clr-2 h-auto" data-cid="n785" data-component="image" alt="AutoSEO sentiment overview with praise, neutral and criticism share over time" height="1000" sizes="(min-width: 1024px) 400px, 60vw" src="/assets/cloned/images/447bb581a440.png" srcSet="/assets/cloned/images/7ef9bcedfc7e.png 384w, /assets/cloned/images/4732d567bf2c.webp 640w, /assets/cloned/images/120e8aa29923.png 750w, /assets/cloned/images/fa85ad558a69.png 828w, /assets/cloned/images/9dc15489970e.png 1080w, /assets/cloned/images/796aa57d5de2.png 1200w, /assets/cloned/images/18f81ccf13f7.png 1920w, /assets/cloned/images/2848dafe7c25.png 2048w, /assets/cloned/images/447bb581a440.png 3840w" width="1600" />
              </figure>
            </div>
          </article>
          <article className="w-full grid items-center gap-14 grid-rows-[469.3px] grid-cols-12 max-lg:gap-10 max-md:grid-rows-[508px_251.234px] max-lg:grid-cols-1 md:max-lg:grid-rows-[328px_491.172px]" data-cid="n786" aria-labelledby="sources-title" id="sources">
            <div className="w-[420.7px] block min-w-0 col-start-[span_5] col-end-[span_5] max-md:w-[21.4375rem] max-lg:[grid-column-start:initial] max-lg:[grid-column-end:initial] md:max-lg:w-180" data-cid="n787">
              <div className="block [animation-name:mk-in] [animation-duration:0.75s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-fill-mode:backwards]" data-cid="n788">
                <p className="block text-primary text-sm font-semibold leading-5 tracking-[0.35px] uppercase" data-cid="n789">
                  {"Sources & citations"}
                </p>
                <h3 className="block mt-3 text-[2.125rem] font-semibold leading-[2.4375rem] tracking-[-0.84px] text-balance max-md:text-2xl max-md:leading-8 max-md:tracking-[-0.6px] md:max-lg:text-3xl md:max-lg:leading-9 md:max-lg:tracking-[-0.75px]" data-cid="n790" data-component="heading" id="sources-title">
                  Find the pages that shape AI answers
                </h3>
                <p className="block mt-4 text-muted-foreground text-[1.0625rem] leading-7 text-pretty" data-cid="n791">
                  AI engines build answers from sources. AutoSEO shows every cited URL, groups them by content type and highlights where competitors are cited and you aren't — your outreach list, ready to go.
                </p>
                <ul className="block mt-7 [list-style-type:none] list-outside" data-cid="n792">
                  {mediaTile4Data3.map((d, i) => <MediaTile4 key={i} d={d} cids={MediaTile4_cids3[i]} styles={MediaTile4_styles3[i]} />)}
                </ul>
              </div>
            </div>
            <div className="w-[611.3px] block relative min-w-0 col-start-[span_7] col-end-[span_7] max-md:w-[21.4375rem] max-lg:[grid-column-start:initial] max-lg:[grid-column-end:initial] md:max-lg:w-180" data-cid="n809">
              <figure className="h-[26.45rem] border border-solid border-border block rounded-[16.8px] overflow-hidden bg-color-001 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-17)_0px_0px_0px_1px,var(--clr-17)_0px_1px_2px_0px,var(--clr-18)_0px_24px_64px_-24px] max-md:h-[15.7rem] md:max-lg:h-[30.7rem]" data-cid="n810">
                <div className="border-b border-solid border-b-border flex px-3.5 items-center gap-3 bg-surface-4 h-10 max-md:h-9" data-cid="n811" aria-hidden="true">
                  <div className="flex gap-1.5" data-cid="n812">
                    <span className="w-2.5 h-2.5 block rounded-full bg-color-008" data-cid="n813" />
                    <span className="w-2.5 h-2.5 block rounded-full bg-color-010" data-cid="n814" />
                    <span className="w-2.5 h-2.5 block rounded-full bg-color-009" data-cid="n815" />
                  </div>
                  <div className="w-96 flex min-w-0 mx-auto px-3 rounded-[9.6px] justify-center items-center flex-1 gap-1.5 text-muted-foreground text-xs leading-4 bg-surface-5 h-6 max-w-sm max-md:w-[12.9375rem] max-md:text-[0.6875rem] max-md:leading-[1.0625rem]" data-cid="n816">
                    <Icon11 cid={"n817"} />
                    <span className="h-4 block overflow-hidden whitespace-nowrap text-nowrap max-md:h-[1.05rem]" data-cid="n818">
                      acme.autoseo.codext.de/ai/sources
                    </span>
                  </div>
                  <div className="block w-10" data-cid="n819" />
                </div>
                <img className="w-full block max-w-full overflow-clip aspect-[auto_1600/1000] align-middle text-clr-2 h-auto" data-cid="n820" data-component="image" alt="AutoSEO source analysis listing the URLs AI engines cite most, with content types and citation counts" height="1000" sizes="(min-width: 1152px) 680px, (min-width: 1024px) 58vw, 100vw" src="/assets/cloned/images/0f9c7263fcdb.png" srcSet="/assets/cloned/images/84d1fdff0feb.png 384w, /assets/cloned/images/b83762888c9a.png 640w, /assets/cloned/images/7e783d428673.webp 750w, /assets/cloned/images/e6ef704e9c90.webp 828w, /assets/cloned/images/f43247fbec50.webp 1080w, /assets/cloned/images/fcba6695e3ea.png 1200w, /assets/cloned/images/7ad43e05ba24.png 1920w, /assets/cloned/images/84d6d8293227.png 2048w, /assets/cloned/images/0f9c7263fcdb.png 3840w" width="1600" />
              </figure>
            </div>
          </article>
        </div>
        <article className="block mb-32 max-md:mb-24" data-cid="n821" aria-labelledby="seo-title" id="seo">
          <div className="grid items-center gap-14 grid-rows-[666px] grid-cols-12 max-lg:gap-10 max-md:grid-rows-[484px_785.484px] max-lg:grid-cols-1 md:max-lg:grid-rows-[300px_767.922px]" data-cid="n822">
            <div className="w-[420.7px] block min-w-0 order-[2] col-start-[span_5] col-end-[span_5] max-md:w-[21.4375rem] max-lg:order-[initial] max-lg:[grid-column-start:initial] max-lg:[grid-column-end:initial] md:max-lg:w-180" data-cid="n823">
              <div className="block [animation-name:mk-in] [animation-duration:0.75s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-fill-mode:backwards]" data-cid="n824">
                <p className="block text-primary text-sm font-semibold leading-5 tracking-[0.35px] uppercase" data-cid="n825">
                  Complete SEO suite
                </p>
                <h3 className="block mt-3 text-[2.125rem] font-semibold leading-[2.4375rem] tracking-[-0.84px] text-balance max-md:text-2xl max-md:leading-8 max-md:tracking-[-0.6px] md:max-lg:text-3xl md:max-lg:leading-9 md:max-lg:tracking-[-0.75px]" data-cid="n826" data-component="heading" id="seo-title">
                  All the classic SEO tools, right next to your AI data
                </h3>
                <p className="block mt-4 text-muted-foreground text-[1.0625rem] leading-7 text-pretty" data-cid="n827">
                  AI visibility builds on solid SEO. AutoSEO includes the research and monitoring tools you'd otherwise pay for separately — powered by DataForSEO and your own Google accounts.
                </p>
                <ul className="block mt-7 [list-style-type:none] list-outside" data-cid="n828">
                  {mediaTile4Data4.map((d, i) => <MediaTile4 key={i} d={d} cids={MediaTile4_cids4[i]} styles={MediaTile4_styles4[i]} />)}
                </ul>
              </div>
            </div>
            <div className="w-[611.3px] grid min-w-0 order-[1] gap-4 grid-rows-[423.188px_226.781px] col-start-[span_7] col-end-[span_7] grid-cols-1 max-md:w-[21.4375rem] max-md:grid-rows-[251.234px_518.25px] max-lg:order-[initial] max-lg:[grid-column-start:initial] max-lg:[grid-column-end:initial] md:max-lg:w-180 md:max-lg:grid-rows-[491.172px_260.75px]" data-cid="n845">
              <figure className="h-[26.45rem] border border-solid border-border block rounded-[16.8px] overflow-hidden bg-color-001 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-17)_0px_0px_0px_1px,var(--clr-17)_0px_1px_2px_0px,var(--clr-18)_0px_24px_64px_-24px] max-md:h-[15.7rem] md:max-lg:h-[30.7rem]" data-cid="n846">
                <div className="border-b border-solid border-b-border flex px-3.5 items-center gap-3 bg-surface-4 h-10 max-md:h-9" data-cid="n847" aria-hidden="true">
                  <div className="flex gap-1.5" data-cid="n848">
                    <span className="w-2.5 h-2.5 block rounded-full bg-color-008" data-cid="n849" />
                    <span className="w-2.5 h-2.5 block rounded-full bg-color-010" data-cid="n850" />
                    <span className="w-2.5 h-2.5 block rounded-full bg-color-009" data-cid="n851" />
                  </div>
                  <div className="w-96 flex min-w-0 mx-auto px-3 rounded-[9.6px] justify-center items-center flex-1 gap-1.5 text-muted-foreground text-xs leading-4 bg-surface-5 h-6 max-w-sm max-md:w-[12.9375rem] max-md:text-[0.6875rem] max-md:leading-[1.0625rem]" data-cid="n852">
                    <Icon11 cid={"n853"} />
                    <span className="h-4 block overflow-hidden whitespace-nowrap text-nowrap max-md:h-[1.05rem]" data-cid="n854">
                      acme.autoseo.codext.de/seo/keywords
                    </span>
                  </div>
                  <div className="block w-10" data-cid="n855" />
                </div>
                <img className="w-full block max-w-full overflow-clip aspect-[auto_1600/1000] align-middle text-clr-2 h-auto" data-cid="n856" data-component="image" alt="AutoSEO keyword research with search volume, difficulty and intent" height="1000" sizes="(min-width: 1152px) 680px, (min-width: 1024px) 58vw, 100vw" src="/assets/cloned/images/d49704acb5cc.png" srcSet="/assets/cloned/images/6da6a1f026ef.png 384w, /assets/cloned/images/ae181d619c15.png 640w, /assets/cloned/images/8ffaa42219af.webp 750w, /assets/cloned/images/76808ee0c59b.webp 828w, /assets/cloned/images/c106e9988510.webp 1080w, /assets/cloned/images/177ebc353ff8.png 1200w, /assets/cloned/images/2d42027d093a.png 1920w, /assets/cloned/images/4835abce6777.png 2048w, /assets/cloned/images/d49704acb5cc.png 3840w" width="1600" />
              </figure>
              <div className="grid gap-4 grid-rows-[226.8px] grid-cols-[repeat(auto-fit,_minmax(297px,_1fr))] max-md:grid-rows-[251.125px_251.125px] md:max-lg:grid-rows-[260.8px]" data-cid="n857">
                <figure className="h-[14.175rem] border border-solid border-border block rounded-[16.8px] overflow-hidden bg-color-001 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-17)_0px_0px_0px_1px,var(--clr-17)_0px_1px_2px_0px,var(--clr-18)_0px_24px_64px_-24px] max-md:h-[251.1px] md:max-lg:h-[16.3rem]" data-cid="n858">
                  <div className="border-b border-solid border-b-border flex px-3.5 items-center gap-3 bg-surface-4 h-10 max-md:h-9" data-cid="n859" aria-hidden="true">
                    <div className="flex gap-1.5" data-cid="n860">
                      <span className="w-2.5 h-2.5 block rounded-full bg-color-008" data-cid="n861" />
                      <span className="w-2.5 h-2.5 block rounded-full bg-color-010" data-cid="n862" />
                      <span className="w-2.5 h-2.5 block rounded-full bg-color-009" data-cid="n863" />
                    </div>
                    <div className="w-[161.7px] flex min-w-0 px-3 rounded-[9.6px] justify-center items-center flex-1 gap-1.5 text-muted-foreground text-xs leading-4 bg-surface-5 mx-auto h-6 max-w-sm max-md:w-[12.9375rem] max-md:text-[0.6875rem] max-md:leading-[1.0625rem] md:max-lg:w-54" data-cid="n864">
                      <Icon11 cid={"n865"} />
                      <span className="h-4 block overflow-hidden whitespace-nowrap text-nowrap max-md:h-[1.05rem]" data-cid="n866">
                        acme.autoseo.codext.de/seo/rank-tracking
                      </span>
                    </div>
                    <div className="block w-10" data-cid="n867" />
                  </div>
                  <img className="w-full block max-w-full overflow-clip aspect-[auto_1600/1000] align-middle text-clr-2 h-auto" data-cid="n868" data-component="image" alt="AutoSEO rank tracking with keyword positions over time" height="1000" sizes="(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw" src="/assets/cloned/images/2779b6174431.png" srcSet="/assets/cloned/images/49a963be0ac6.webp 384w, /assets/cloned/images/38d7ef596eb2.webp 640w, /assets/cloned/images/b37a2a7a94f7.png 750w, /assets/cloned/images/808bc559c154.png 828w, /assets/cloned/images/89343a3586e1.png 1080w, /assets/cloned/images/866d4ff3fa9e.png 1200w, /assets/cloned/images/0dfdef456576.png 1920w, /assets/cloned/images/5432aa570628.png 2048w, /assets/cloned/images/2779b6174431.png 3840w" width="1600" />
                </figure>
                <figure className="h-[14.175rem] border border-solid border-border block rounded-[16.8px] overflow-hidden bg-color-001 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-17)_0px_0px_0px_1px,var(--clr-17)_0px_1px_2px_0px,var(--clr-18)_0px_24px_64px_-24px] max-md:h-[251.1px] md:max-lg:h-[16.3rem]" data-cid="n869">
                  <div className="border-b border-solid border-b-border flex px-3.5 items-center gap-3 bg-surface-4 h-10 max-md:h-9" data-cid="n870" aria-hidden="true">
                    <div className="flex gap-1.5" data-cid="n871">
                      <span className="w-2.5 h-2.5 block rounded-full bg-color-008" data-cid="n872" />
                      <span className="w-2.5 h-2.5 block rounded-full bg-color-010" data-cid="n873" />
                      <span className="w-2.5 h-2.5 block rounded-full bg-color-009" data-cid="n874" />
                    </div>
                    <div className="w-[161.7px] flex min-w-0 px-3 rounded-[9.6px] justify-center items-center flex-1 gap-1.5 text-muted-foreground text-xs leading-4 bg-surface-5 mx-auto h-6 max-w-sm max-md:w-[12.9375rem] max-md:text-[0.6875rem] max-md:leading-[1.0625rem] md:max-lg:w-54" data-cid="n875">
                      <Icon11 cid={"n876"} />
                      <span className="h-4 block overflow-hidden whitespace-nowrap text-nowrap max-md:h-[1.05rem]" data-cid="n877">
                        acme.autoseo.codext.de/seo/audit
                      </span>
                    </div>
                    <div className="block w-10" data-cid="n878" />
                  </div>
                  <img className="w-full block max-w-full overflow-clip aspect-[auto_1600/1000] align-middle text-clr-2 h-auto" data-cid="n879" data-component="image" alt="AutoSEO site audit with health score, issues and Lighthouse results" height="1000" sizes="(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw" src="/assets/cloned/images/57d575e520c7.png" srcSet="/assets/cloned/images/598662975a0b.webp 384w, /assets/cloned/images/b8c77e2ba29f.webp 640w, /assets/cloned/images/0101a5a326b9.png 750w, /assets/cloned/images/56015ca67c71.png 828w, /assets/cloned/images/c6e4a54f79c8.png 1080w, /assets/cloned/images/836b45f4b076.png 1200w, /assets/cloned/images/9862d2db99bd.png 1920w, /assets/cloned/images/b27a904228c4.png 2048w, /assets/cloned/images/57d575e520c7.png 3840w" width="1600" />
                </figure>
              </div>
            </div>
          </div>
        </article>
        <div className="block" data-cid="n880">
          <article className="grid items-center gap-14 grid-rows-[521.3px] grid-cols-12 max-lg:gap-10 max-md:grid-rows-[560px_251.234px] max-lg:grid-cols-1 md:max-lg:grid-rows-[364px_491.172px]" data-cid="n881" aria-labelledby="agent-title" id="agent">
            <div className="w-[420.7px] block min-w-0 col-start-[span_5] col-end-[span_5] max-md:w-[21.4375rem] max-lg:[grid-column-start:initial] max-lg:[grid-column-end:initial] md:max-lg:w-180" data-cid="n882">
              <div className="block [animation-name:mk-in] [animation-duration:0.75s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-fill-mode:backwards]" data-cid="n883">
                <p className="block text-primary text-sm font-semibold leading-5 tracking-[0.35px] uppercase" data-cid="n884">
                  Agent mode
                </p>
                <h3 className="block mt-3 text-[2.125rem] font-semibold leading-[2.4375rem] tracking-[-0.84px] text-balance max-md:text-2xl max-md:leading-8 max-md:tracking-[-0.6px] md:max-lg:text-3xl md:max-lg:leading-9 md:max-lg:tracking-[-0.75px]" data-cid="n885" data-component="heading" id="agent-title">
                  An AI SEO analyst that runs on your own subscription
                </h3>
                <p className="block mt-4 text-muted-foreground text-[1.0625rem] leading-7 text-pretty" data-cid="n886">
                  Chat with all of your AutoSEO data. Agent mode uses your own Claude Code or Codex CLI through a lightweight local agent, so the heavy AI work runs on the subscription you already pay for. API providers are only a fallback.
                </p>
                <ul className="block mt-7 [list-style-type:none] list-outside" data-cid="n887">
                  {mediaTile4Data5.map((d, i) => <MediaTile4 key={i} d={d} cids={MediaTile4_cids5[i]} styles={MediaTile4_styles5[i]} />)}
                </ul>
              </div>
            </div>
            <div className="w-[611.3px] block relative min-w-0 col-start-[span_7] col-end-[span_7] max-md:w-[21.4375rem] max-lg:[grid-column-start:initial] max-lg:[grid-column-end:initial] md:max-lg:w-180" data-cid="n904">
              <figure className="h-[26.45rem] border border-solid border-border block rounded-[16.8px] overflow-hidden bg-color-001 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-17)_0px_0px_0px_1px,var(--clr-17)_0px_1px_2px_0px,var(--clr-18)_0px_24px_64px_-24px] max-md:h-[15.7rem] md:max-lg:h-[30.7rem]" data-cid="n905">
                <div className="border-b border-solid border-b-border flex px-3.5 items-center gap-3 bg-surface-4 h-10 max-md:h-9" data-cid="n906" aria-hidden="true">
                  <div className="flex gap-1.5" data-cid="n907">
                    <span className="w-2.5 h-2.5 block rounded-full bg-color-008" data-cid="n908" />
                    <span className="w-2.5 h-2.5 block rounded-full bg-color-010" data-cid="n909" />
                    <span className="w-2.5 h-2.5 block rounded-full bg-color-009" data-cid="n910" />
                  </div>
                  <div className="w-96 flex min-w-0 mx-auto px-3 rounded-[9.6px] justify-center items-center flex-1 gap-1.5 text-muted-foreground text-xs leading-4 bg-surface-5 h-6 max-w-sm max-md:w-[12.9375rem] max-md:text-[0.6875rem] max-md:leading-[1.0625rem]" data-cid="n911">
                    <Icon11 cid={"n912"} />
                    <span className="h-4 block overflow-hidden whitespace-nowrap text-nowrap max-md:h-[1.05rem]" data-cid="n913">
                      acme.autoseo.codext.de/agent
                    </span>
                  </div>
                  <div className="block w-10" data-cid="n914" />
                </div>
                <img className="w-full block max-w-full overflow-clip aspect-[auto_1600/1000] align-middle text-clr-2 h-auto" data-cid="n915" data-component="image" alt="AutoSEO agent mode chat answering questions about AI visibility data" height="1000" sizes="(min-width: 1152px) 680px, (min-width: 1024px) 58vw, 100vw" src="/assets/cloned/images/df9e27860aab.png" srcSet="/assets/cloned/images/f6b2aac5ff62.png 384w, /assets/cloned/images/0bdd0b9bb15c.png 640w, /assets/cloned/images/bb9379c7a8a8.webp 750w, /assets/cloned/images/5007750cb827.webp 828w, /assets/cloned/images/6a8dc80542cb.webp 1080w, /assets/cloned/images/76ba502a08c3.png 1200w, /assets/cloned/images/631ee8e0d477.png 1920w, /assets/cloned/images/7bb47bd03fd6.png 2048w, /assets/cloned/images/df9e27860aab.png 3840w" width="1600" />
              </figure>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
