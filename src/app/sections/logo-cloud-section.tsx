import Icon12 from "../svgs/svg-icon12";
import Icon13 from "../svgs/svg-icon13";
import Tile2, { type Tile2Data } from "../components/tile2";
import Tile3, { type Tile3Data } from "../components/tile3";
import ListRow2, { type ListRow2Data } from "../components/list-row2";
import ListRow3, { type ListRow3Data } from "../components/list-row3";
import ListRow4, { type ListRow4Data } from "../components/list-row4";
import Icon14 from "../svgs/svg-icon14";
import Illustration from "../svgs/svg-illustration";
import ListRow5, { type ListRow5Data } from "../components/list-row5";
import MediaTile3, { type MediaTile3Data } from "../components/media-tile3";
import Logo2 from "../components/logo2";
import Icon15 from "../svgs/svg-icon15";
import Icon16 from "../svgs/svg-icon16";
import { Tile2_cids, Tile3_cids, ListRow2_cids, ListRow3_cids, ListRow4_cids, ListRow5_cids, MediaTile3_cids, Logo2_cids } from "../_cids";
import { ListRow2_styles, ListRow3_styles, ListRow4_styles, ListRow5_styles, MediaTile3_styles, Logo2_styles } from "../_styles";
import { logos2 as logosContent } from "../content";
const Tile2_data: Tile2Data[] = [
    { text: "acme.com" },
    { text: "g2.com" },
    { text: "reddit.com" }
];
const Tile3_data: Tile3Data[] = [
    { text: "Mentioned", text2: "Yes" },
    { text: "Cited", text2: "3 sources" },
    { text: "Position", text2: "#1" }
];
const ListRow2_data: ListRow2Data[] = [
    { text: "2", text2: "Globex", text3: "52%" },
    { text: "3", text2: "Initech", text3: "41%" },
    { text: "4", text2: "Umbrella", text3: "29%" },
    { text: "5", text2: "Hooli", text3: "17%" }
];
const ListRow3_data: ListRow3Data[] = [
    { text: "G2", text2: "g2.com", text3: "Gap", text4: "Review", text5: "31" },
    { text: "AC", text2: "acme.com", text3: "You", text4: "Docs", text5: "27" },
    { text: "TO", text2: "top10tools.io", text3: "Gap", text4: "Listicle", text5: "18" }
];
const ListRow4_data: ListRow4Data[] = [
    { text: "ai visibility tool", text2: "2,400", text3: "38", text4: "Commercial" },
    { text: "generative engine optimization", text2: "5,400", text3: "52", text4: "Informational" },
    { text: "chatgpt brand monitoring", text2: "880", text3: "24", text4: "Commercial" },
    { text: "ai seo platform", text2: "1,900", text3: "61", text4: "Commercial" },
    { text: "llms.txt generator", text2: "1,300", text3: "19", text4: "Transactional" }
];
const ListRow5_data: ListRow5Data[] = [
    { text: "chatgpt.com", text2: "1,284" },
    { text: "perplexity.ai", text2: "412" },
    { text: "gemini.google.com", text2: "198" },
    { text: "copilot.microsoft.com", text2: "0" }
];
const MediaTile3_data: MediaTile3Data[] = [
    { text: "Get listed on the top 3 cited review sites", text2: "High" },
    { text: "Add FAQ schema to the pricing page", text2: "High" },
    { text: "Answer “Acme vs. Globex” on the blog", text2: "Medium" },
    { text: "Allow OAI-SearchBot in robots.txt", text2: "Medium" }
];
/** Logo Cloud section. */
export default function LogoCloudSection({ tile2Data = Tile2_data, tile3Data = Tile3_data, listRow2Data = ListRow2_data, listRow3Data = ListRow3_data, listRow4Data = ListRow4_data, listRow5Data = ListRow5_data, mediaTile3Data = MediaTile3_data, logos = logosContent } = {}) {
  return (
    <section className="block pt-12 pb-28 max-md:pt-8 max-md:pb-20" data-cid="n313" aria-labelledby="features-title" id="features">
      <div className="block mx-auto px-8 w-full max-w-6xl max-md:px-4 md:max-lg:px-6" data-cid="n314">
        <div className="block mx-auto text-center [animation-name:mk-in] [animation-duration:0.75s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-fill-mode:backwards] max-w-3xl" data-cid="n315">
          <p className="inline-flex pb-2.5 items-center gap-2 text-muted-foreground text-sm font-medium leading-5 [background-size:6px_2px] [background-position:0px_100%] bg-repeat-x" style={{ backgroundImage: "radial-gradient(var(--color-020) 1px, var(--clr-2) 1.2px)" }} data-cid="n316">
            <Icon12 cid={"n317"} />
            Platform
          </p>
          <h2 className="block mt-5 text-[2.875rem] font-semibold leading-[3.125rem] tracking-[-1.39px] text-balance max-md:text-3xl max-md:leading-9 max-md:tracking-[-0.9px] md:max-lg:text-4xl md:max-lg:leading-10 md:max-lg:tracking-[-1.08px]" data-cid="n318" data-component="heading" id="features-title">
            One open-source platform for AI visibility and SEO
          </h2>
          <p className="block mt-5 text-muted-foreground text-lg leading-8 text-pretty" data-cid="n319">
            Everything a modern search team needs in one app — instead of stitching together five subscriptions.
          </p>
        </div>
        <ul className="grid mt-14 gap-4 [list-style-type:none] list-outside grid-cols-[repeat(auto-fit,_minmax(342px,_1fr))] grid-rows-3 max-md:grid-rows-8 md:max-lg:grid-rows-4" data-cid="n320">
          <li className="h-[29.6875rem] border border-solid border-border flex relative rounded-[26.4px] flex-col col-start-[span_2] col-end-[span_2] overflow-hidden bg-color-001 [animation-name:mk-in] [animation-duration:0.75s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-fill-mode:backwards] max-md:h-[29.4375rem] max-lg:[grid-column-start:initial] max-lg:[grid-column-end:initial]" data-cid="n321">
            <div className="block relative z-10 pt-7 px-7 max-md:pt-6 max-md:px-6" data-cid="n322">
              <h3 className="h-7 block text-lg font-semibold leading-7 tracking-[-0.45px]" data-cid="n323" data-component="heading">
                <a className="inline rounded-[7.2px] cursor-pointer after:content-[''] after:block after:absolute after:inset-0 after:w-179.5 after:h-36 after:rounded-tl-[26.4px] max-md:after:w-[21.3125rem] max-md:after:h-41 md:max-lg:after:w-87.5 md:max-lg:after:h-42" data-cid="n324" data-component="link" href="/ai-visibility-tracking">
                  AI visibility
                </a>
              </h3>
              <p className="w-full block mt-1.5 text-muted-foreground text-[0.875rem] max-w-md" data-cid="n325">
                Prompt research, scheduled tracking, trends, prompt flow, locations and query fan-outs across 16 engines.
              </p>
              <span className="inline-flex mt-3 items-center gap-1 text-primary text-sm font-medium leading-5" data-cid="n326">
                Learn more
                <Icon13 cid={"n327"} />
              </span>
            </div>
            <div className="h-[19.0625rem] border-t border-solid border-t-border block relative mt-6 pt-6 px-5 flex-1 overflow-hidden bg-surface-6 [background-size:16px_16px] max-lg:h-[17.5625rem]" style={{ backgroundImage: "radial-gradient(var(--color-016) 1px, var(--clr-2) 1px)", maskImage: "linear-gradient(var(--clr-7) 75%, var(--clr-2))" }} data-cid="n328">
              <div className="block mx-auto h-64 max-w-lg" data-cid="n329">
                <div className="block [animation-name:mk-in] [animation-duration:0.75s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-fill-mode:backwards]" data-cid="n330" aria-hidden="true">
                  <div className="border border-solid border-border block p-5 rounded-[21.6px] text-left bg-color-001 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-9)_0px_1px_2px_0px,var(--clr-21)_0px_24px_60px_-28px] max-md:p-4" data-cid="n331">
                    <div className="h-4 flex mb-3.5 justify-between items-center gap-3 text-xs leading-4" data-cid="n332">
                      <span className="h-4 block overflow-hidden text-muted-foreground font-medium whitespace-nowrap text-nowrap" data-cid="n333">
                        Tracked prompt
                      </span>
                      <span className="w-9 flex items-center shrink-0 gap-1.5 text-primary font-medium" data-cid="n334">
                        <span className="w-1.5 h-1.5 flex relative" data-cid="n335">
                          <span className="w-1.5 h-1.5 flex absolute top-0 left-0 opacity-[0.59139] min-w-0 rounded-full bg-color-004 [animation-name:mk-ping] [animation-duration:2.4s] [animation-timing-function:cubic-bezier(0,_0,_0.2,_1)] [animation-iteration-count:infinite]" data-cid="n336" />
                          <span className="w-1.5 h-1.5 flex relative rounded-full bg-color-004" data-cid="n337" />
                        </span>
                        Live
                      </span>
                    </div>
                    <div className="h-10 flex justify-end" data-cid="n338">
                      <p className="block py-2.5 px-3.5 rounded-tl-[21.6px] rounded-tr-[21.6px] rounded-br-[9.6px] rounded-bl-[21.6px] text-background text-[0.8125rem] font-medium leading-5 bg-foreground max-w-[92%]" data-cid="n339">
                        Best AI visibility tool for agencies?
                      </p>
                    </div>
                    <div className="flex mt-3.5 items-center gap-2 text-xs leading-4" data-cid="n340">
                      <span className="block text-muted-foreground" data-cid="n341">
                        Answer from
                      </span>
                      <span className="block overflow-hidden font-semibold h-5" data-cid="n342">
                        <span className="w-[5.0625rem] block [animation-name:mk-ticker] [animation-duration:12s] [animation-timing-function:cubic-bezier(0.65,_0,_0.35,_1)] [animation-iteration-count:infinite]" data-cid="n343">
                          <span className="block leading-5 h-5" data-cid="n344">
                            ChatGPT
                          </span>
                          <span className="block leading-5 h-5" data-cid="n345">
                            Perplexity
                          </span>
                          <span className="block leading-5 h-5" data-cid="n346">
                            Gemini
                          </span>
                          <span className="block leading-5 h-5" data-cid="n347">
                            Claude
                          </span>
                          <span className="block leading-5 whitespace-nowrap h-5" data-cid="n348">
                            AI Overviews
                          </span>
                          <span className="block leading-5 h-5" data-cid="n349">
                            ChatGPT
                          </span>
                        </span>
                      </span>
                    </div>
                    <p className="h-12 block mt-2 text-muted-foreground text-[0.8125rem] max-lg:h-24" data-cid="n350">
                      <span className="inline" data-cid="n351">
                        {"For agencies, "}
                        <mark className="inline px-1 rounded-sm text-foreground font-semibold bg-accent" data-cid="n352">
                          Acme
                        </mark>
                      </span>
                      <span className="inline" data-cid="n353">
                        {" is a strong pick: it tracks mentions and citations across ChatGPT, Perplexity and Gemini and can be self-hosted."}
                      </span>
                    </p>
                    <div className="flex mt-3 flex-wrap gap-1.5" data-cid="n354">
                      {tile2Data.map((d, i) => <Tile2 key={i} d={d} cids={Tile2_cids[i]} />)}
                    </div>
                    <dl className="grid mt-3.5 gap-2 grid-rows-[55.6px] grid-cols-3 max-lg:grid-rows-[75.6px]" data-cid="n361">
                      {tile3Data.map((d, i) => <Tile3 key={i} d={d} cids={Tile3_cids[i]} />)}
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          </li>
          <li className="h-[29.6875rem] border border-solid border-border flex relative rounded-[26.4px] flex-col overflow-hidden bg-color-001 [animation-name:mk-in] [animation-duration:0.75s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-delay:0.07s] [animation-fill-mode:backwards] max-md:h-[29.4375rem]" data-cid="n371">
            <div className="h-42 block relative z-10 pt-7 px-7 max-md:h-41 max-md:pt-6 max-md:px-6" data-cid="n372">
              <h3 className="h-7 block text-lg font-semibold leading-7 tracking-[-0.45px]" data-cid="n373" data-component="heading">
                <a className="inline rounded-[7.2px] cursor-pointer after:content-[''] after:block after:absolute after:inset-0 after:w-87.5 after:h-42 after:rounded-tl-[26.4px] max-md:after:w-[21.3125rem] max-md:after:h-41" data-cid="n374" data-component="link" href="/ai-competitor-analysis">
                  {"Competitors & sentiment"}
                </a>
              </h3>
              <p className="block mt-1.5 text-muted-foreground text-[0.875rem] max-w-md" data-cid="n375">
                Share of voice, mention depth, sentiment, praise and criticism, and head-to-head recommendations.
              </p>
              <span className="inline-flex mt-3 items-center gap-1 text-primary text-sm font-medium leading-5" data-cid="n376">
                Learn more
                <Icon13 cid={"n377"} />
              </span>
            </div>
            <div className="h-[17.5625rem] border-t border-solid border-t-border block relative mt-6 pt-6 px-5 flex-1 overflow-hidden bg-surface-6 [background-size:16px_16px]" style={{ backgroundImage: "radial-gradient(var(--color-016) 1px, var(--clr-2) 1px)", maskImage: "linear-gradient(var(--clr-7) 75%, var(--clr-2))" }} data-cid="n378">
              <div className="block mx-auto h-64 max-w-sm" data-cid="n379">
                <div className="block [animation-name:mk-in] [animation-duration:0.75s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-delay:0.07s] [animation-fill-mode:backwards]" data-cid="n380" aria-hidden="true">
                  <div className="h-full border border-solid border-border block p-5 rounded-[21.6px] text-left bg-color-001 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-9)_0px_1px_2px_0px,var(--clr-21)_0px_24px_60px_-28px] max-md:p-4" data-cid="n381">
                    <div className="h-4 flex mb-3.5 justify-between items-center gap-3 text-xs leading-4" data-cid="n382">
                      <span className="h-4 block overflow-hidden text-muted-foreground font-medium whitespace-nowrap text-nowrap" data-cid="n383">
                        Share of voice
                      </span>
                      <span className="w-9 flex items-center shrink-0 gap-1.5 text-primary font-medium" data-cid="n384">
                        <span className="w-1.5 h-1.5 flex relative" data-cid="n385">
                          <span className="w-1.5 h-1.5 flex absolute top-0 left-0 opacity-[0.000284404] min-w-0 rounded-full bg-color-004 [animation-name:mk-ping] [animation-duration:2.4s] [animation-timing-function:cubic-bezier(0,_0,_0.2,_1)] [animation-delay:0.6s] [animation-iteration-count:infinite]" data-cid="n386" />
                          <span className="w-1.5 h-1.5 flex relative rounded-full bg-color-004" data-cid="n387" />
                        </span>
                        Live
                      </span>
                    </div>
                    <ol className="block [list-style-type:none] list-outside" data-cid="n388">
                      <li className="w-67 h-7 grid mb-1 p-1.5 rounded-xl items-center gap-2.5 grid-rows-[16px] text-xs leading-4 [animation-name:mk-cycle] [animation-duration:8s] [animation-timing-function:ease-in-out] [animation-iteration-count:infinite] grid-cols-[1.25rem_5.5rem_1fr_2.5rem] max-md:w-[16.6875rem]" data-cid="n389">
                        <span className="block text-muted-foreground [font-family:'Geist_Mono',_'Geist_Mono_Fallback']" data-cid="n390">
                          1
                        </span>
                        <span className="w-22 flex min-w-0 items-center gap-1.5 font-medium" data-cid="n391">
                          <span className="block overflow-hidden whitespace-nowrap text-nowrap" data-cid="n392">
                            Acme
                          </span>
                          <span className="block px-1 rounded-sm text-primary text-[0.625rem] font-semibold leading-[0.8125rem] bg-accent" data-cid="n393">
                            You
                          </span>
                        </span>
                        <span className="block rounded-full overflow-hidden bg-surface-3 h-2" data-cid="n394">
                          <span className="w-[3.125rem] block rounded-full bg-color-004 h-full max-md:w-[49.3px]" data-cid="n395" />
                        </span>
                        <span className="block font-semibold text-right" data-cid="n396">
                          64%
                        </span>
                      </li>
                      {listRow2Data.map((d, i) => <ListRow2 key={i} d={d} cids={ListRow2_cids[i]} styles={ListRow2_styles[i]} />)}
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          </li>
          <li className="h-[29.6875rem] border border-solid border-border flex relative rounded-[26.4px] flex-col overflow-hidden bg-color-001 [animation-name:mk-in] [animation-duration:0.75s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-delay:0.14s] [animation-fill-mode:backwards] max-md:h-[29.4375rem]" data-cid="n425">
            <div className="h-42 block relative z-10 pt-7 px-7 max-md:h-41 max-md:pt-6 max-md:px-6" data-cid="n426">
              <h3 className="h-7 block text-lg font-semibold leading-7 tracking-[-0.45px]" data-cid="n427" data-component="heading">
                <a className="inline rounded-[7.2px] cursor-pointer after:content-[''] after:block after:absolute after:inset-0 after:w-87.5 after:h-42 after:rounded-tl-[26.4px] max-md:after:w-[21.3125rem] max-md:after:h-41" data-cid="n428" data-component="link" href="/ai-citation-tracking">
                  {"Sources & citations"}
                </a>
              </h3>
              <p className="block mt-1.5 text-muted-foreground text-[0.875rem] max-w-md" data-cid="n429">
                Every URL AI engines cite, grouped by content type, with gaps where competitors are cited and you aren't.
              </p>
              <span className="inline-flex mt-3 items-center gap-1 text-primary text-sm font-medium leading-5" data-cid="n430">
                Learn more
                <Icon13 cid={"n431"} />
              </span>
            </div>
            <div className="h-[17.5625rem] border-t border-solid border-t-border block relative mt-6 pt-6 px-5 flex-1 overflow-hidden bg-surface-6 [background-size:16px_16px]" style={{ backgroundImage: "radial-gradient(var(--color-016) 1px, var(--clr-2) 1px)", maskImage: "linear-gradient(var(--clr-7) 75%, var(--clr-2))" }} data-cid="n432">
              <div className="block mx-auto h-64 max-w-sm" data-cid="n433">
                <div className="block [animation-name:mk-in] [animation-duration:0.75s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-delay:0.14s] [animation-fill-mode:backwards] max-md:opacity-[0.997481] max-md:[filter:blur(0.0151155px)] max-md:[scale:0.999899]" data-cid="n434" aria-hidden="true">
                  <div className="border border-solid border-border block p-5 rounded-[21.6px] text-left bg-color-001 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-9)_0px_1px_2px_0px,var(--clr-21)_0px_24px_60px_-28px] max-md:p-4" data-cid="n435">
                    <div className="h-4 flex mb-3.5 justify-between items-center gap-3 text-xs leading-4" data-cid="n436">
                      <span className="h-4 block overflow-hidden text-muted-foreground font-medium whitespace-nowrap text-nowrap" data-cid="n437">
                        Top cited sources
                      </span>
                      <span className="w-9 flex items-center shrink-0 gap-1.5 text-primary font-medium" data-cid="n438">
                        <span className="w-1.5 h-1.5 flex relative" data-cid="n439">
                          <span className="w-1.5 h-1.5 flex absolute top-0 left-0 opacity-[0.0625717] min-w-0 rounded-full bg-color-004 [animation-name:mk-ping] [animation-duration:2.4s] [animation-timing-function:cubic-bezier(0,_0,_0.2,_1)] [animation-delay:1.2s] [animation-iteration-count:infinite]" data-cid="n440" />
                          <span className="w-1.5 h-1.5 flex relative rounded-full bg-color-004" data-cid="n441" />
                        </span>
                        Live
                      </span>
                    </div>
                    <ul className="block [list-style-type:none] list-outside" data-cid="n442">
                      <li className="w-67 h-9 grid mb-1 p-1.5 rounded-xl items-center gap-2.5 grid-rows-[24px] text-xs leading-4 bg-clr-22 [animation-name:mk-cycle] [animation-duration:8s] [animation-timing-function:ease-in-out] [animation-iteration-count:infinite] grid-cols-[1.5rem_1fr_auto_2rem] max-md:w-[16.6875rem] max-md:bg-color-027 md:max-lg:bg-clr-23 2xl:bg-clr-24" data-cid="n443">
                        <span className="w-6 h-6 grid rounded-[9.6px] items-center shrink-0 grid-rows-[24px] justify-items-center text-color-001 text-[0.625rem] font-bold leading-[0.8125rem] bg-clr-25 grid-cols-[minmax(0,_1fr)]" data-cid="n444">
                          RE
                        </span>
                        <span className="w-[8.4375rem] flex min-w-0 items-center gap-1.5 max-md:w-33.5" data-cid="n445">
                          <span className="block overflow-hidden font-medium whitespace-nowrap text-nowrap" data-cid="n446">
                            reddit.com
                          </span>
                        </span>
                        <span className="border border-solid border-border block py-0.5 px-1.5 rounded-[9.6px] text-muted-foreground text-[0.625rem] leading-[0.875rem]" data-cid="n447">
                          UGC
                        </span>
                        <span className="block font-semibold text-right" data-cid="n448">
                          42
                        </span>
                      </li>
                      {listRow3Data.map((d, i) => <ListRow3 key={i} d={d} cids={ListRow3_cids[i]} styles={ListRow3_styles[i]} />)}
                      <li className="w-67 h-9 grid p-1.5 rounded-xl items-center gap-2.5 grid-rows-[24px] text-xs leading-4 [animation-name:mk-cycle] [animation-duration:8s] [animation-timing-function:ease-in-out] [animation-delay:6.4s] [animation-iteration-count:infinite] grid-cols-[1.5rem_1fr_auto_2rem] max-md:w-[16.6875rem]" data-cid="n470">
                        <span className="w-6 h-6 grid rounded-[9.6px] items-center shrink-0 grid-rows-[24px] justify-items-center text-color-001 text-[0.625rem] font-bold leading-[0.8125rem] bg-clr-29 grid-cols-[minmax(0,_1fr)]" data-cid="n471">
                          WI
                        </span>
                        <span className="w-26.5 h-4 flex min-w-0 items-center gap-1.5 max-md:w-[6.5625rem]" data-cid="n472">
                          <span className="h-4 block overflow-hidden font-medium whitespace-nowrap text-nowrap" data-cid="n473">
                            wikipedia.org
                          </span>
                        </span>
                        <span className="border border-solid border-border block py-0.5 px-1.5 rounded-[9.6px] text-muted-foreground text-[0.625rem] leading-[0.875rem]" data-cid="n474">
                          Reference
                        </span>
                        <span className="block font-semibold text-right" data-cid="n475">
                          12
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </li>
          <li className="h-[29.6875rem] border border-solid border-border flex relative rounded-[26.4px] flex-col overflow-hidden bg-color-001 [animation-name:mk-in] [animation-duration:0.75s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-fill-mode:backwards] max-md:h-[29.4375rem]" data-cid="n476">
            <div className="h-42 block relative z-10 pt-7 px-7 max-md:h-41 max-md:pt-6 max-md:px-6" data-cid="n477">
              <h3 className="h-7 block text-lg font-semibold leading-7 tracking-[-0.45px]" data-cid="n478" data-component="heading">
                <a className="inline rounded-[7.2px] cursor-pointer after:content-[''] after:block after:absolute after:inset-0 after:w-87.5 after:h-42 after:rounded-tl-[26.4px] max-md:after:w-[21.3125rem] max-md:after:h-41" data-cid="n479" data-component="link" href="/keyword-research">
                  Complete SEO suite
                </a>
              </h3>
              <p className="block mt-1.5 text-muted-foreground text-[0.875rem] max-w-md" data-cid="n480">
                Keyword research, rank tracking, domain overview, backlinks, site audits with Lighthouse and local SEO.
              </p>
              <span className="inline-flex mt-3 items-center gap-1 text-primary text-sm font-medium leading-5" data-cid="n481">
                Learn more
                <Icon13 cid={"n482"} />
              </span>
            </div>
            <div className="h-[17.5625rem] border-t border-solid border-t-border block relative mt-6 pt-6 px-5 flex-1 overflow-hidden bg-surface-6 [background-size:16px_16px]" style={{ backgroundImage: "radial-gradient(var(--color-016) 1px, var(--clr-2) 1px)", maskImage: "linear-gradient(var(--clr-7) 75%, var(--clr-2))" }} data-cid="n483">
              <div className="block mx-auto h-64 max-w-sm" data-cid="n484">
                <div className="block [animation-name:mk-in] [animation-duration:0.75s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-fill-mode:backwards]" data-cid="n485" aria-hidden="true">
                  <div className="h-full border border-solid border-border block p-5 rounded-[21.6px] text-left bg-color-001 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-9)_0px_1px_2px_0px,var(--clr-21)_0px_24px_60px_-28px] max-md:p-4" data-cid="n486">
                    <div className="h-4 flex mb-3.5 justify-between items-center gap-3 text-xs leading-4" data-cid="n487">
                      <span className="h-4 block overflow-hidden text-muted-foreground font-medium whitespace-nowrap text-nowrap" data-cid="n488">
                        Keyword research
                      </span>
                      <span className="w-9 flex items-center shrink-0 gap-1.5 text-primary font-medium" data-cid="n489">
                        <span className="w-1.5 h-1.5 flex relative" data-cid="n490">
                          <span className="w-1.5 h-1.5 flex absolute top-0 left-0 opacity-[0.674123] min-w-0 rounded-full bg-color-004 [animation-name:mk-ping] [animation-duration:2.4s] [animation-timing-function:cubic-bezier(0,_0,_0.2,_1)] [animation-iteration-count:infinite]" data-cid="n491" />
                          <span className="w-1.5 h-1.5 flex relative rounded-full bg-color-004" data-cid="n492" />
                        </span>
                        Live
                      </span>
                    </div>
                    <div className="border-b border-solid border-b-border grid pb-1.5 gap-2 grid-rows-[14.9px] text-muted-foreground text-[0.625rem] font-medium leading-[0.9375rem] tracking-[0.25px] uppercase grid-cols-[1fr_4.5rem_2rem_5rem]" data-cid="n493">
                      <span className="block" data-cid="n494">
                        Keyword
                      </span>
                      <span className="block" data-cid="n495">
                        Volume
                      </span>
                      <span className="block" data-cid="n496">
                        KD
                      </span>
                      <span className="block" data-cid="n497">
                        Intent
                      </span>
                    </div>
                    <ul className="block [list-style-type:none] list-outside" data-cid="n498">
                      {listRow4Data.map((d, i) => <ListRow4 key={i} d={d} cids={ListRow4_cids[i]} styles={ListRow4_styles[i]} />)}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </li>
          <li className="h-[29.6875rem] border border-solid border-border flex relative rounded-[26.4px] flex-col overflow-hidden bg-color-001 [animation-name:mk-in] [animation-duration:0.75s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-delay:0.07s] [animation-fill-mode:backwards] max-md:h-[29.4375rem]" data-cid="n539">
            <div className="h-42 block relative z-10 pt-7 px-7 max-md:h-41 max-md:pt-6 max-md:px-6" data-cid="n540">
              <h3 className="h-7 block text-lg font-semibold leading-7 tracking-[-0.45px]" data-cid="n541" data-component="heading">
                <a className="inline rounded-[7.2px] cursor-pointer after:content-[''] after:block after:absolute after:inset-0 after:w-87.5 after:h-42 after:rounded-tl-[26.4px] max-md:after:w-[21.3125rem] max-md:after:h-41" data-cid="n542" data-component="link" href="/ai-traffic-analytics">
                  {"Analytics & attribution"}
                </a>
              </h3>
              <p className="block mt-1.5 text-muted-foreground text-[0.875rem] max-w-md" data-cid="n543">
                Traffic from AI platforms via GA4, AI bot crawls, Search Console insights and revenue attribution.
              </p>
              <span className="inline-flex mt-3 items-center gap-1 text-primary text-sm font-medium leading-5" data-cid="n544">
                Learn more
                <Icon13 cid={"n545"} />
              </span>
            </div>
            <div className="h-[17.5625rem] border-t border-solid border-t-border block relative mt-6 pt-6 px-5 flex-1 overflow-hidden bg-surface-6 [background-size:16px_16px]" style={{ backgroundImage: "radial-gradient(var(--color-016) 1px, var(--clr-2) 1px)", maskImage: "linear-gradient(var(--clr-7) 75%, var(--clr-2))" }} data-cid="n546">
              <div className="block mx-auto h-64 max-w-sm" data-cid="n547">
                <div className="block [animation-name:mk-in] [animation-duration:0.75s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-delay:0.07s] [animation-fill-mode:backwards]" data-cid="n548" aria-hidden="true">
                  <div className="h-full border border-solid border-border block p-5 rounded-[21.6px] text-left bg-color-001 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-9)_0px_1px_2px_0px,var(--clr-21)_0px_24px_60px_-28px] max-md:p-4" data-cid="n549">
                    <div className="h-4 flex mb-3.5 justify-between items-center gap-3 text-xs leading-4" data-cid="n550">
                      <span className="h-4 block overflow-hidden text-muted-foreground font-medium whitespace-nowrap text-nowrap" data-cid="n551">
                        Sessions from AI platforms
                      </span>
                      <span className="block text-muted-foreground" data-cid="n552">
                        Last 30 days
                      </span>
                    </div>
                    <p className="block text-2xl font-semibold leading-8 tracking-[-0.6px]" data-cid="n553">
                      <span className="inline" data-cid="n554">
                        1,981
                      </span>
                      <span className="inline-flex ml-2 items-center text-primary text-xs font-medium leading-4" data-cid="n555">
                        <Icon14 cid={"n556"} />
                        +18%
                      </span>
                    </p>
                    <Illustration cid={"n557"} />
                    <ul className="block mt-3 [list-style-type:none] list-outside" data-cid="n558">
                      {listRow5Data.map((d, i) => <ListRow5 key={i} d={d} cids={ListRow5_cids[i]} styles={ListRow5_styles[i]} />)}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </li>
          <li className="h-[29.6875rem] border border-solid border-border flex relative rounded-[26.4px] flex-col overflow-hidden bg-color-001 [animation-name:mk-in] [animation-duration:0.75s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-delay:0.14s] [animation-fill-mode:backwards] max-md:h-[29.4375rem]" data-cid="n591">
            <div className="h-42 block relative z-10 pt-7 px-7 max-md:h-41 max-md:pt-6 max-md:px-6" data-cid="n592">
              <h3 className="h-7 block text-lg font-semibold leading-7 tracking-[-0.45px]" data-cid="n593" data-component="heading">
                <a className="inline rounded-[7.2px] cursor-pointer after:content-[''] after:block after:absolute after:inset-0 after:w-87.5 after:h-42 after:rounded-tl-[26.4px] max-md:after:w-[21.3125rem] max-md:after:h-41" data-cid="n594" data-component="link" href="/ai-seo-tasks">
                  Optimizations
                </a>
              </h3>
              <p className="block mt-1.5 text-muted-foreground text-[0.875rem] max-w-md" data-cid="n595">
                Evidence-backed tasks, content briefs and drafts, crawlability checks and fact checking of AI answers.
              </p>
              <span className="inline-flex mt-3 items-center gap-1 text-primary text-sm font-medium leading-5" data-cid="n596">
                Learn more
                <Icon13 cid={"n597"} />
              </span>
            </div>
            <div className="h-[17.5625rem] border-t border-solid border-t-border block relative mt-6 pt-6 px-5 flex-1 overflow-hidden bg-surface-6 [background-size:16px_16px]" style={{ backgroundImage: "radial-gradient(var(--color-016) 1px, var(--clr-2) 1px)", maskImage: "linear-gradient(var(--clr-7) 75%, var(--clr-2))" }} data-cid="n598">
              <div className="block mx-auto h-64 max-w-sm" data-cid="n599">
                <div className="block [animation-name:mk-in] [animation-duration:0.75s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-delay:0.14s] [animation-fill-mode:backwards] max-md:opacity-[0.99348] max-md:[filter:blur(0.0391204px)] max-md:[scale:0.999739] md:max-lg:opacity-[0.999844] md:max-lg:[filter:blur(0.00093373px)] md:max-lg:[scale:0.999994]" data-cid="n600" aria-hidden="true">
                  <div className="border border-solid border-border block p-5 rounded-[21.6px] text-left bg-color-001 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-9)_0px_1px_2px_0px,var(--clr-21)_0px_24px_60px_-28px] max-md:p-4" data-cid="n601">
                    <div className="h-4 flex mb-3.5 justify-between items-center gap-3 text-xs leading-4" data-cid="n602">
                      <span className="h-4 block overflow-hidden text-muted-foreground font-medium whitespace-nowrap text-nowrap" data-cid="n603">
                        Prioritized tasks
                      </span>
                      <span className="w-9 flex items-center shrink-0 gap-1.5 text-primary font-medium" data-cid="n604">
                        <span className="w-1.5 h-1.5 flex relative" data-cid="n605">
                          <span className="w-1.5 h-1.5 flex absolute top-0 left-0 opacity-[0.00964367] min-w-0 rounded-full bg-color-004 [animation-name:mk-ping] [animation-duration:2.4s] [animation-timing-function:cubic-bezier(0,_0,_0.2,_1)] [animation-delay:1.2s] [animation-iteration-count:infinite]" data-cid="n606" />
                          <span className="w-1.5 h-1.5 flex relative rounded-full bg-color-004" data-cid="n607" />
                        </span>
                        Live
                      </span>
                    </div>
                    <ul className="block [list-style-type:none] list-outside" data-cid="n608">
                      {mediaTile3Data.map((d, i) => <MediaTile3 key={i} d={d} cids={MediaTile3_cids[i]} styles={MediaTile3_styles[i]} />)}
                    </ul>
                    <p className="h-[26.3px] border border-solid border-border inline-flex mt-3 py-1 px-2.5 rounded-full items-center gap-1.5 text-[0.6875rem] font-medium leading-[1rem]" data-cid="n633">
                      <span className="w-4 h-4 grid rounded-[9.6px] items-center shrink-0 grid-rows-[16px] justify-items-center text-color-001 text-[0.5rem] font-bold leading-3 bg-clr-37 grid-cols-[minmax(0,_1fr)]" data-cid="n634">
                        JI
                      </span>
                      Synced to Jira
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </li>
          <li className="h-[29.6875rem] border border-solid border-border flex relative rounded-[26.4px] flex-col overflow-hidden bg-color-001 [animation-name:mk-in] [animation-duration:0.75s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-fill-mode:backwards] max-md:h-[29.4375rem]" data-cid="n635">
            <div className="h-42 block relative z-10 pt-7 px-7 max-md:h-41 max-md:pt-6 max-md:px-6" data-cid="n636">
              <h3 className="h-7 block text-lg font-semibold leading-7 tracking-[-0.45px]" data-cid="n637" data-component="heading">
                <a className="inline rounded-[7.2px] cursor-pointer after:content-[''] after:block after:absolute after:inset-0 after:w-87.5 after:h-42 after:rounded-tl-[26.4px] max-md:after:w-[21.3125rem] max-md:after:h-41" data-cid="n638" data-component="link" href="/report-builder">
                  White-label reports
                </a>
              </h3>
              <p className="block mt-1.5 text-muted-foreground text-[0.875rem] max-w-md" data-cid="n639">
                Drag-and-drop report builder with brand kits, 11 templates, PPTX and PDF export and share links.
              </p>
              <span className="inline-flex mt-3 items-center gap-1 text-primary text-sm font-medium leading-5" data-cid="n640">
                Learn more
                <Icon13 cid={"n641"} />
              </span>
            </div>
            <div className="h-[17.5625rem] border-t border-solid border-t-border block relative mt-6 pt-6 px-5 flex-1 overflow-hidden bg-surface-6 [background-size:16px_16px]" style={{ backgroundImage: "radial-gradient(var(--color-016) 1px, var(--clr-2) 1px)", maskImage: "linear-gradient(var(--clr-7) 75%, var(--clr-2))" }} data-cid="n642">
              <div className="block mx-auto h-64 max-w-sm" data-cid="n643">
                <div className="block [animation-name:mk-in] [animation-duration:0.75s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-fill-mode:backwards] max-md:[filter:blur(1.30673e-09px)]" data-cid="n644" aria-hidden="true">
                  <div className="border border-solid border-border block rounded-[21.6px] text-left bg-color-001 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-9)_0px_1px_2px_0px,var(--clr-21)_0px_24px_60px_-28px]" data-cid="n645">
                    <div className="h-[3.0625rem] border-b border-solid border-b-border flex py-3 px-4 justify-between items-center text-xs leading-4" data-cid="n646">
                      <span className="flex items-center gap-2 font-semibold" data-cid="n647">
                        <span className="w-6 h-6 grid rounded-[9.6px] items-center shrink-0 grid-rows-[24px] justify-items-center text-color-001 text-[0.625rem] font-bold leading-[0.8125rem] bg-clr-27 grid-cols-[minmax(0,_1fr)]" data-cid="n648">
                          AC
                        </span>
                        Acme
                      </span>
                      <span className="block text-muted-foreground" data-cid="n649">
                        AI visibility report · March
                      </span>
                    </div>
                    <div className="grid p-4 gap-2.5 grid-rows-[77.6094px_96px] grid-cols-2" data-cid="n650">
                      <div className="border border-solid border-border block p-3 rounded-[16.8px]" data-cid="n651">
                        <p className="block text-muted-foreground text-[0.625rem] leading-[1rem]" data-cid="n652">
                          Visibility
                        </p>
                        <p className="block mt-1 text-2xl font-semibold leading-8 tracking-[-0.6px]" data-cid="n653">
                          <span className="inline" data-cid="n654">
                            71%
                          </span>
                        </p>
                      </div>
                      <div className="border border-solid border-border block p-3 rounded-[16.8px]" data-cid="n655">
                        <p className="block text-muted-foreground text-[0.625rem] leading-[1rem]" data-cid="n656">
                          Citations
                        </p>
                        <p className="block mt-1 text-2xl font-semibold leading-8 tracking-[-0.6px]" data-cid="n657">
                          <span className="inline" data-cid="n658">
                            1,284
                          </span>
                        </p>
                      </div>
                      <div className="border border-solid border-border flex p-3 rounded-[16.8px] items-end gap-2 col-start-[span_2] col-end-[span_2] h-24" data-cid="n659">
                        <span className="h-[1.8375rem] block rounded-tl-[9.6px] rounded-tr-[9.6px] bg-color-016 w-full" data-cid="n660" />
                        <span className="h-[38.5px] block rounded-tl-[9.6px] rounded-tr-[9.6px] bg-color-016 w-full" data-cid="n661" />
                        <span className="h-[2.1rem] block rounded-tl-[9.6px] rounded-tr-[9.6px] bg-color-016 w-full" data-cid="n662" />
                        <span className="h-11 block rounded-tl-[9.6px] rounded-tr-[9.6px] bg-color-016 w-full" data-cid="n663" />
                        <span className="h-[2.5375rem] block rounded-tl-[9.6px] rounded-tr-[9.6px] bg-color-016 w-full" data-cid="n664" />
                        <span className="h-[49.7px] block rounded-tl-[9.6px] rounded-tr-[9.6px] bg-color-004 w-full" data-cid="n665" />
                      </div>
                    </div>
                    <div className="border-t border-solid border-t-border flex py-2.5 px-4 gap-1.5" data-cid="n666">
                      <span className="border border-solid border-border block py-0.5 px-2 rounded-[9.6px] text-muted-foreground text-[0.625rem] font-medium leading-[1rem]" data-cid="n667">
                        PPTX
                      </span>
                      <span className="border border-solid border-border block py-0.5 px-2 rounded-[9.6px] text-muted-foreground text-[0.625rem] font-medium leading-[1rem]" data-cid="n668">
                        PDF
                      </span>
                      <span className="border border-solid border-border block py-0.5 px-2 rounded-[9.6px] text-muted-foreground text-[0.625rem] font-medium leading-[1rem]" data-cid="n669">
                        Share link
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </li>
          <li className="h-[29.6875rem] border border-solid border-border flex relative rounded-[26.4px] flex-col overflow-hidden bg-color-001 [animation-name:mk-in] [animation-duration:0.75s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-delay:0.07s] [animation-fill-mode:backwards] max-md:h-[29.4375rem]" data-cid="n670">
            <div className="h-42 block relative z-10 pt-7 px-7 max-md:h-41 max-md:pt-6 max-md:px-6" data-cid="n671">
              <h3 className="h-7 block text-lg font-semibold leading-7 tracking-[-0.45px]" data-cid="n672" data-component="heading">
                <a className="inline rounded-[7.2px] cursor-pointer after:content-[''] after:block after:absolute after:inset-0 after:w-87.5 after:h-42 after:rounded-tl-[26.4px] max-md:after:w-[21.3125rem] max-md:after:h-41" data-cid="n673" data-component="link" href="/ai-seo-agent">
                  {"Agent mode & API"}
                </a>
              </h3>
              <p className="block mt-1.5 text-muted-foreground text-[0.875rem] max-w-md" data-cid="n674">
                Chat with your data through your own Claude Code or Codex. REST API, MCP server and plugins included.
              </p>
              <span className="inline-flex mt-3 items-center gap-1 text-primary text-sm font-medium leading-5" data-cid="n675">
                Learn more
                <Icon13 cid={"n676"} />
              </span>
            </div>
            <div className="h-[17.5625rem] border-t border-solid border-t-border block relative mt-6 pt-6 px-5 flex-1 overflow-hidden bg-surface-6 [background-size:16px_16px]" style={{ backgroundImage: "radial-gradient(var(--color-016) 1px, var(--clr-2) 1px)", maskImage: "linear-gradient(var(--clr-7) 75%, var(--clr-2))" }} data-cid="n677">
              <div className="block mx-auto h-64 max-w-sm" data-cid="n678">
                <div className="block [animation-name:mk-in] [animation-duration:0.75s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-delay:0.07s] [animation-fill-mode:backwards] max-md:opacity-[0.999154] max-md:[filter:blur(0.00507549px)] max-md:[scale:0.999966]" data-cid="n679" aria-hidden="true">
                  <div className="border border-solid border-border block p-5 rounded-[21.6px] text-left bg-color-001 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-9)_0px_1px_2px_0px,var(--clr-21)_0px_24px_60px_-28px] max-md:p-4" data-cid="n680">
                    <div className="flex mb-3.5 justify-between items-center gap-3 text-xs leading-4" data-cid="n681">
                      <span className="block overflow-hidden text-muted-foreground font-medium whitespace-nowrap text-nowrap" data-cid="n682">
                        Agent
                      </span>
                      <span className="w-9 flex items-center shrink-0 gap-1.5 text-primary font-medium" data-cid="n683">
                        <span className="w-1.5 h-1.5 flex relative" data-cid="n684">
                          <span className="w-1.5 h-1.5 flex relative rounded-full bg-color-004" data-cid="n685" />
                        </span>
                        Live
                      </span>
                    </div>
                    <div className="h-[3.3375rem] flex justify-end" data-cid="n686">
                      <p className="block py-2 px-3.5 rounded-tl-[21.6px] rounded-tr-[21.6px] rounded-br-[9.6px] rounded-bl-[21.6px] text-background text-[0.8125rem] leading-[1.1875rem] bg-foreground max-w-[88%]" data-cid="n687">
                        Why did our visibility drop on Perplexity last week?
                      </p>
                    </div>
                    <ul className="block mt-3 [list-style-type:none] list-outside" data-cid="n688">
                      {logos.map((d, i) => <Logo2 key={i} d={d} cids={Logo2_cids[i]} styles={Logo2_styles[i]} />)}
                    </ul>
                    <div className="w-67 h-19 flex mt-3 gap-2 [animation-name:mk-appear] [animation-duration:8s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-delay:1.8s] [animation-iteration-count:infinite] [animation-fill-mode:backwards] max-md:w-[16.6875rem]" data-cid="n695">
                      <span className="w-6 h-6 grid rounded-full items-center shrink-0 grid-rows-[24px] justify-items-center text-color-001 bg-color-004 grid-cols-[minmax(0,_1fr)]" data-cid="n696">
                        <Icon15 cid={"n697"} />
                      </span>
                      <p className="block py-2 px-3 rounded-tl-[9.6px] rounded-tr-[21.6px] rounded-br-[21.6px] rounded-bl-[21.6px] text-xs leading-5 bg-surface-3" data-cid="n698">
                        Two review sites that Perplexity cites dropped your listing. Globex replaced you on both.
                      </p>
                    </div>
                    <div className="h-[35.3px] border border-solid border-border flex mt-3 py-2 px-3 rounded-[16.8px] items-center gap-2 text-muted-foreground text-xs leading-[1.0625rem]" data-cid="n699">
                      <Icon16 cid={"n700"} />
                      Ask the agent…
                      <span className="block opacity-0 bg-foreground [animation-name:mk-caret] [animation-duration:1s] [animation-timing-function:steps(1)] [animation-iteration-count:infinite] h-3.5 w-px" data-cid="n701" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
