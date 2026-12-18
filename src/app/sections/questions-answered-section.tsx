import MediaCard2 from "../components/media-card2";
import { MediaCard2_cids } from "../_cids";
import { MediaCard2_styles } from "../_styles";
import { mediaCard2Data as mediaCard2DataContent } from "../content";
/** Questions Answered section. */
export default function QuestionsAnsweredSection({ mediaCard2Data = mediaCard2DataContent } = {}) {
  return (
    <section className="block py-28 max-md:py-20" data-cid="n1605" aria-labelledby="faq-title" id="faq">
      <div className="grid mx-auto px-8 gap-14 grid-rows-[651px] grid-cols-12 w-full max-w-6xl max-md:px-4 max-lg:gap-10 max-md:grid-rows-[132px_819px] max-lg:grid-cols-1 md:max-lg:px-6 md:max-lg:grid-rows-[112px_651px]" data-cid="n1606">
        <div className="block col-start-[span_4] col-end-[span_4] max-lg:[grid-column-start:initial] max-lg:[grid-column-end:initial]" data-cid="n1607">
          <div className="block max-w-3xl" data-cid="n1608">
            <p className="block text-primary text-sm font-semibold leading-5 tracking-[0.35px] uppercase" data-cid="n1609">
              FAQ
            </p>
            <h2 className="block mt-3 text-[2.75rem] font-semibold leading-[3rem] tracking-[-1.1px] text-balance max-md:text-3xl max-md:leading-9 max-md:tracking-[-0.75px] md:max-lg:text-4xl md:max-lg:leading-10 md:max-lg:tracking-[-0.9px]" data-cid="n1610" data-component="heading" id="faq-title">
              Questions, answered
            </h2>
          </div>
          <p className="block mt-4 text-muted-foreground" data-cid="n1611">
            {"Something else on your mind? "}
            <a className="inline text-foreground font-medium underline cursor-pointer hover:no-underline" data-cid="n1612" data-component="link" href="mailto:kontakt@codext.de">
              Email us
            </a>
            {" or open a discussion on "}
            <a className="inline text-foreground font-medium underline cursor-pointer hover:no-underline" data-cid="n1613" data-component="link" href="https://github.com/codextde/autoseo" rel="noopener" target="_blank">
              GitHub
            </a>
            .
          </p>
        </div>
        <div className="block col-start-[span_8] col-end-[span_8] max-lg:[grid-column-start:initial] max-lg:[grid-column-end:initial]" data-cid="n1614">
          <div className="h-full border border-solid border-border block rounded-[21.6px] bg-color-001" data-cid="n1615">
            {mediaCard2Data.map((d, i) => <MediaCard2 key={i} d={d} cids={MediaCard2_cids[i]} styles={MediaCard2_styles[i]} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
