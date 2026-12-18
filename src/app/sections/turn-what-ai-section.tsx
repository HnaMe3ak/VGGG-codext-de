import MediaCard, { type MediaCardData } from "../components/media-card";
import Icon11 from "../svgs/svg-icon11";
import { MediaCard_cids } from "../_cids";
import { MediaCard_styles } from "../_styles";
const MediaCard_data: MediaCardData[] = [
    { icon: <>
          <path d="M13 5h8" />
          <path d="M13 12h8" />
          <path d="M13 19h8" />
          <path d="m3 17 2 2 4-4" />
          <path d="m3 7 2 2 4-4" />
          </>, title: "Prioritized tasks", description: "Findings from visibility, citations, competitors and crawl data become evidence-backed tasks you can push to Jira, Linear and more." },
    { icon: <>
          <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
          <path d="M14 2v5a1 1 0 0 0 1 1h5" />
          <path d="M10 9H8" />
          <path d="M16 13H8" />
          <path d="M16 17H8" />
          </>, title: "Content briefs & drafts", description: "Data-backed briefs and drafts written for AI citations, ready to publish to WordPress, Webflow and other CMSs." },
    { icon: <>
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
          <path d="m9 12 2 2 4-4" />
          </>, title: "Fact check", description: "Check what AI engines claim about your products against your own reference material and track deviations." },
    { icon: <>
          <path d="M12 8V4H8" />
          <rect width="16" height="12" x="4" y="8" rx="2" />
          <path d="M2 14h2" />
          <path d="M20 14h2" />
          <path d="M15 13v2" />
          <path d="M9 13v2" />
          </>, title: "Bot & traffic analytics", description: "See which AI crawlers visit your pages, how much human traffic AI platforms send, and what it converts to." }
];
/** Turn What Ai section. */
export default function TurnWhatAiSection({ mediaCardData = MediaCard_data } = {}) {
  return (
    <section className="block pb-28 max-md:pb-20" data-cid="n916" aria-labelledby="actions-title">
      <div className="block mx-auto px-8 w-full max-w-6xl max-md:px-4 md:max-lg:px-6" data-cid="n917">
        <div className="block mx-auto text-center max-w-3xl" data-cid="n918">
          <p className="block text-primary text-sm font-semibold leading-5 tracking-[0.35px] uppercase" data-cid="n919">
            From insight to action
          </p>
          <h2 className="block mt-3 text-[2.75rem] font-semibold leading-[3rem] tracking-[-1.1px] text-balance max-md:text-3xl max-md:leading-9 max-md:tracking-[-0.75px] md:max-lg:text-4xl md:max-lg:leading-10 md:max-lg:tracking-[-0.9px]" data-cid="n920" data-component="heading" id="actions-title">
            Turn what AI says into work that gets done
          </h2>
        </div>
        <div className="w-full grid mt-14 items-center gap-14 grid-rows-[487.2px] grid-cols-12 max-lg:gap-10 max-md:grid-rows-[484px_251.234px] max-lg:grid-cols-1 md:max-lg:grid-rows-[228px_555.172px]" data-cid="n921">
          <ul className="w-[420.7px] grid min-w-0 gap-y-7 gap-x-6 grid-rows-[100px_100px_100px_76px] col-start-[span_5] col-end-[span_5] [list-style-type:none] list-outside grid-cols-[repeat(auto-fit,_minmax(342px,_1fr))] max-md:w-[21.4375rem] max-md:grid-rows-[100px_100px_100px_100px] max-lg:[grid-column-start:initial] max-lg:[grid-column-end:initial] md:max-lg:w-180 md:max-lg:grid-rows-[100px_100px]" data-cid="n922">
            {mediaCardData.map((d, i) => <MediaCard key={i} d={d} cids={MediaCard_cids[i]} styles={MediaCard_styles[i]} />)}
          </ul>
          <div className="w-[611.3px] block relative min-w-0 pb-16 col-start-[span_7] col-end-[span_7] max-md:w-[21.4375rem] max-md:pb-0 max-lg:[grid-column-start:initial] max-lg:[grid-column-end:initial] md:max-lg:w-180" data-cid="n947">
            <figure className="h-[26.45rem] border border-solid border-border block rounded-[16.8px] overflow-hidden bg-color-001 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-17)_0px_0px_0px_1px,var(--clr-17)_0px_1px_2px_0px,var(--clr-18)_0px_24px_64px_-24px] max-md:h-[15.7rem] md:max-lg:h-[30.7rem]" data-cid="n948">
              <div className="border-b border-solid border-b-border flex px-3.5 items-center gap-3 bg-surface-4 h-10 max-md:h-9" data-cid="n949" aria-hidden="true">
                <div className="flex gap-1.5" data-cid="n950">
                  <span className="w-2.5 h-2.5 block rounded-full bg-color-008" data-cid="n951" />
                  <span className="w-2.5 h-2.5 block rounded-full bg-color-010" data-cid="n952" />
                  <span className="w-2.5 h-2.5 block rounded-full bg-color-009" data-cid="n953" />
                </div>
                <div className="w-96 flex min-w-0 mx-auto px-3 rounded-[9.6px] justify-center items-center flex-1 gap-1.5 text-muted-foreground text-xs leading-4 bg-surface-5 h-6 max-w-sm max-md:w-[12.9375rem] max-md:text-[0.6875rem] max-md:leading-[1.0625rem]" data-cid="n954">
                  <Icon11 cid={"n955"} />
                  <span className="h-4 block overflow-hidden whitespace-nowrap text-nowrap max-md:h-[1.05rem]" data-cid="n956">
                    acme.autoseo.codext.de/tasks
                  </span>
                </div>
                <div className="block w-10" data-cid="n957" />
              </div>
              <img className="w-full block max-w-full overflow-clip aspect-[auto_1600/1000] align-middle text-clr-2 h-auto" data-cid="n958" data-component="image" alt="AutoSEO tasks with prioritized, evidence-backed actions for AI visibility and SEO" height="1000" sizes="(min-width: 1152px) 680px, (min-width: 1024px) 58vw, 100vw" src="/assets/cloned/images/94707e23fe2b.png" srcSet="/assets/cloned/images/3015ad426b0e.png 384w, /assets/cloned/images/118bff35baf7.png 640w, /assets/cloned/images/0fdcae06c653.webp 750w, /assets/cloned/images/6f0bd45fbade.webp 828w, /assets/cloned/images/6a20a4b4f6b7.webp 1080w, /assets/cloned/images/417ad080df98.png 1200w, /assets/cloned/images/642b3c829d3d.png 1920w, /assets/cloned/images/b2e9c46cc8eb.png 2048w, /assets/cloned/images/94707e23fe2b.png 3840w" width="1600" />
            </figure>
            <figure className="h-[262.3px] border border-solid border-border block absolute top-[14.05rem] -right-8 left-[18.05rem] rounded-[16.8px] overflow-hidden bg-color-001 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-17)_0px_0px_0px_1px,var(--clr-17)_0px_1px_2px_0px,var(--clr-18)_0px_24px_64px_-24px] w-[58%] max-md:hidden md:max-lg:h-[301.7px] md:max-lg:top-[15.8375rem] md:max-lg:-right-4 md:max-lg:left-[19.9rem]" data-cid="n959">
              <div className="border-b border-solid border-b-border flex px-3.5 items-center gap-3 bg-surface-4 h-10 max-md:h-9" data-cid="n960" aria-hidden="true">
                <div className="flex gap-1.5" data-cid="n961">
                  <span className="w-2.5 h-2.5 block rounded-full bg-color-008" data-cid="n962" />
                  <span className="w-2.5 h-2.5 block rounded-full bg-color-010" data-cid="n963" />
                  <span className="w-2.5 h-2.5 block rounded-full bg-color-009" data-cid="n964" />
                </div>
                <div className="w-[13.6625rem] flex min-w-0 px-3 rounded-[9.6px] justify-center items-center flex-1 gap-1.5 text-muted-foreground text-xs leading-4 bg-surface-5 mx-auto h-6 max-w-sm md:max-lg:w-[17.6rem]" data-cid="n965">
                  <Icon11 cid={"n966"} />
                  <span className="h-4 block overflow-hidden whitespace-nowrap text-nowrap" data-cid="n967">
                    acme.autoseo.codext.de/analytics/bots
                  </span>
                </div>
                <div className="block w-10" data-cid="n968" />
              </div>
              <img className="w-full block max-w-full overflow-clip aspect-[auto_1600/1000] align-middle text-clr-2 h-auto" data-cid="n969" data-component="image" alt="AutoSEO bot traffic analytics with daily visits from AI crawlers such as GPTBot and ClaudeBot" height="1000" sizes="(min-width: 1024px) 400px, 60vw" src="/assets/cloned/images/7de01fb1e760.png" srcSet="/assets/cloned/images/1e9ecb53095b.png 384w, /assets/cloned/images/e543861cffdf.webp 640w, /assets/cloned/images/36f75c02b6e9.png 750w, /assets/cloned/images/fc3b1236921a.png 828w, /assets/cloned/images/d21ed9a9b3ee.png 1080w, /assets/cloned/images/d4d409a79f74.png 1200w, /assets/cloned/images/f5ff5779c4a3.png 1920w, /assets/cloned/images/984d3c299ec6.png 2048w, /assets/cloned/images/7de01fb1e760.png 3840w" width="1600" />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
