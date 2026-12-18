import MediaTile4, { type MediaTile4Data } from "../components/media-tile4";
import Icon11 from "../svgs/svg-icon11";
import { MediaTile4_cids6 } from "../_cids";
import { MediaTile4_styles6 } from "../_styles";
const MediaTile4_data6: MediaTile4Data[] = [
    { text: "Brand kits with your agency's logo and colors" },
    { text: "Live data fields and charts that update with the reporting period" },
    { text: "PPTX and PDF export, presentation mode and share links" },
    { text: "AI-generated HTML reports straight from agent mode" }
];
/** Client Ready Reports section. */
export default function ClientReadyReportsSection({ mediaTile4Data6 = MediaTile4_data6 } = {}) {
  return (
    <section className="block pb-28 max-md:pb-20" data-cid="n970" aria-label="More features">
      <div className="block mx-auto px-8 w-full max-w-6xl max-md:px-4 md:max-lg:px-6" data-cid="n971">
        <div className="block" data-cid="n972">
          <article className="grid items-center gap-14 grid-rows-[423.2px] grid-cols-12 max-lg:gap-10 max-md:grid-rows-[484px_251.234px] max-lg:grid-cols-1 md:max-lg:grid-rows-[300px_491.172px]" data-cid="n973" aria-labelledby="reports-title" id="reports">
            <div className="w-[420.7px] block min-w-0 order-[2] col-start-[span_5] col-end-[span_5] max-md:w-[21.4375rem] max-lg:order-[initial] max-lg:[grid-column-start:initial] max-lg:[grid-column-end:initial] md:max-lg:w-180" data-cid="n974">
              <div className="block [animation-name:mk-in] [animation-duration:0.75s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-fill-mode:backwards]" data-cid="n975">
                <p className="block text-primary text-sm font-semibold leading-5 tracking-[0.35px] uppercase" data-cid="n976">
                  White-label reports
                </p>
                <h3 className="block mt-3 text-[2.125rem] font-semibold leading-[2.4375rem] tracking-[-0.84px] text-balance max-md:text-2xl max-md:leading-8 max-md:tracking-[-0.6px] md:max-lg:text-3xl md:max-lg:leading-9 md:max-lg:tracking-[-0.75px]" data-cid="n977" data-component="heading" id="reports-title">
                  Client-ready reports in minutes, not days
                </h3>
                <p className="block mt-4 text-muted-foreground text-[1.0625rem] leading-7 text-pretty" data-cid="n978">
                  Build branded decks with live data in a drag-and-drop editor, or start from one of 11 templates. Present in the browser, export to PowerPoint or PDF, or share a password-protected link.
                </p>
                <ul className="block mt-7 [list-style-type:none] list-outside" data-cid="n979">
                  {mediaTile4Data6.map((d, i) => <MediaTile4 key={i} d={d} cids={MediaTile4_cids6[i]} styles={MediaTile4_styles6[i]} />)}
                </ul>
              </div>
            </div>
            <div className="w-[611.3px] block relative min-w-0 order-[1] col-start-[span_7] col-end-[span_7] max-md:w-[21.4375rem] max-lg:order-[initial] max-lg:[grid-column-start:initial] max-lg:[grid-column-end:initial] md:max-lg:w-180" data-cid="n996">
              <figure className="h-[26.45rem] border border-solid border-border block rounded-[16.8px] overflow-hidden bg-color-001 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-17)_0px_0px_0px_1px,var(--clr-17)_0px_1px_2px_0px,var(--clr-18)_0px_24px_64px_-24px] max-md:h-[15.7rem] md:max-lg:h-[30.7rem]" data-cid="n997">
                <div className="border-b border-solid border-b-border flex px-3.5 items-center gap-3 bg-surface-4 h-10 max-md:h-9" data-cid="n998" aria-hidden="true">
                  <div className="flex gap-1.5" data-cid="n999">
                    <span className="w-2.5 h-2.5 block rounded-full bg-color-008" data-cid="n1000" />
                    <span className="w-2.5 h-2.5 block rounded-full bg-color-010" data-cid="n1001" />
                    <span className="w-2.5 h-2.5 block rounded-full bg-color-009" data-cid="n1002" />
                  </div>
                  <div className="w-96 flex min-w-0 mx-auto px-3 rounded-[9.6px] justify-center items-center flex-1 gap-1.5 text-muted-foreground text-xs leading-4 bg-surface-5 h-6 max-w-sm max-md:w-[12.9375rem] max-md:text-[0.6875rem] max-md:leading-[1.0625rem]" data-cid="n1003">
                    <Icon11 cid={"n1004"} />
                    <span className="h-4 block overflow-hidden whitespace-nowrap text-nowrap max-md:h-[1.05rem]" data-cid="n1005">
                      acme.autoseo.codext.de/reports
                    </span>
                  </div>
                  <div className="block w-10" data-cid="n1006" />
                </div>
                <img className="w-full block max-w-full overflow-clip aspect-[auto_1600/1000] align-middle text-clr-2 h-auto" data-cid="n1007" data-component="image" alt="AutoSEO report builder with a branded slide showing AI visibility metrics" height="1000" sizes="(min-width: 1152px) 680px, (min-width: 1024px) 58vw, 100vw" src="/assets/cloned/images/0aae14d61e80.png" srcSet="/assets/cloned/images/f9dc5e34a027.png 384w, /assets/cloned/images/2b88a878fb65.png 640w, /assets/cloned/images/e60a3d9f731b.webp 750w, /assets/cloned/images/313b3aa9e933.webp 828w, /assets/cloned/images/8844a73b4911.webp 1080w, /assets/cloned/images/1a271d1201ee.png 1200w, /assets/cloned/images/c136359c3939.png 1920w, /assets/cloned/images/7b8f96ec4096.png 2048w, /assets/cloned/images/0aae14d61e80.png 3840w" width="1600" />
              </figure>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
