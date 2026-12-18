import Icon23 from "../svgs/svg-icon23";
import Icon9 from "../svgs/svg-icon9";
import { ctaSectionContent } from "../content";
/** Cta section. */
export default function CtaSection({ content = ctaSectionContent } = {}) {
  return (
    <section className="block pb-28 max-md:pb-20" data-cid="n1666" aria-labelledby="final-cta">
      <div className="block mx-auto px-8 w-full max-w-6xl max-md:px-4 md:max-lg:px-6" data-cid="n1667">
        <div className="h-120 block relative py-20 px-12 rounded-[26.4px] overflow-hidden text-color-001 text-center bg-color-007 [background-size:auto,_auto,_auto] [background-position:0%_0%,_0%_0%,_0%_0%] [background-repeat:repeat,_repeat,_repeat] [background-clip:border-box,_border-box,_border-box] [background-origin:padding-box,_padding-box,_padding-box] [background-attachment:scroll,_scroll,_scroll] [background-blend-mode:normal,_normal,_normal] [-webkit-background-clip:border-box,_border-box,_border-box] max-md:h-135 max-md:py-16 max-md:px-6" style={{ backgroundImage: "radial-gradient(60% 80% at 100% 0px, var(--clr-10), var(--clr-2) 60%), radial-gradient(50% 60% at 0px 100%, var(--clr-38), var(--clr-2) 60%), none" }} data-cid="n1668">
          <div className="w-272 h-full block absolute top-0 left-0 [background-size:18px_18px] max-md:w-[21.4375rem] md:max-lg:w-180" style={{ backgroundImage: "radial-gradient(var(--surface) 1px, var(--clr-2) 1px)" }} data-cid="n1669" aria-hidden="true" />
          <div className="h-full block relative" data-cid="n1670">
            <Icon23 cid={"n1671"} />
            <h2 className="block mt-6 mx-auto text-5xl font-semibold leading-12 tracking-[-1.2px] text-balance max-w-2xl max-md:text-3xl max-md:leading-9 max-md:tracking-[-0.75px]" data-cid="n1672" data-component="heading" id="final-cta">
              {content.title}
            </h2>
            <p className="block mt-4 mx-auto text-color-028 text-lg leading-7 text-pretty max-w-xl" data-cid="n1673">
              Get your own AutoSEO Cloud workspace for $50/month, or self-host the open-source edition for free.
            </p>
            <div className="h-12 flex mt-8 justify-center items-center gap-3 max-md:h-27 max-md:flex-col" data-cid="n1674">
              <a className="flex px-6 rounded-full justify-center items-center gap-2 text-color-007 text-[0.9375rem] font-medium leading-[1.4375rem] whitespace-nowrap text-nowrap bg-color-001 cursor-pointer h-12 w-auto max-md:w-full hover:bg-color-006" data-cid="n1675" data-component="button" href={content.actions[0].href}>
                {content.actions[0].label}
                <Icon9 cid={"n1676"} />
              </a>
              <a className="border border-solid border-surface-2 flex px-6 rounded-full justify-center items-center gap-2 text-[0.9375rem] font-medium leading-[1.4375rem] whitespace-nowrap text-nowrap cursor-pointer h-12 w-auto max-md:w-full hover:bg-surface" data-cid="n1677" data-component="button" href={content.actions[1].href}>
                {content.actions[1].label}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
