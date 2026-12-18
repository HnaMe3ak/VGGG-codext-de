import MediaTile4, { type MediaTile4Data } from "../components/media-tile4";
import Icon11 from "../svgs/svg-icon11";
import { MediaTile4_cids7 } from "../_cids";
import { MediaTile4_styles7 } from "../_styles";
const MediaTile4_data7: MediaTile4Data[] = [
    { text: "Passwordless magic-link sign-in with one-time codes and email-domain allow-lists" },
    { text: "Owner, Admin, Member and Client roles, custom roles and per-project access" },
    { text: "Audit log, GDPR export and erasure, daily and monthly spend limits" },
    { text: "Secrets encrypted with AES-256-GCM; API keys and tokens stored only as hashes" }
];
/** Built For Teams section. */
export default function BuiltForTeamsSection({ mediaTile4Data7 = MediaTile4_data7 } = {}) {
  return (
    <section className="block py-28 max-md:py-20" data-cid="n1062" aria-label="Administration and security">
      <div className="block mx-auto px-8 w-full max-w-6xl max-md:px-4 md:max-lg:px-6" data-cid="n1063">
        <article className="block" data-cid="n1064" aria-labelledby="admin-title" id="admin">
          <div className="grid items-center gap-14 grid-rows-[565.3px] grid-cols-12 max-lg:gap-10 max-md:grid-rows-[580px_251.234px] max-lg:grid-cols-1 md:max-lg:grid-rows-[372px_491.172px]" data-cid="n1065">
            <div className="w-[420.7px] block min-w-0 order-[2] col-start-[span_5] col-end-[span_5] max-md:w-[21.4375rem] max-lg:order-[initial] max-lg:[grid-column-start:initial] max-lg:[grid-column-end:initial] md:max-lg:w-180" data-cid="n1066">
              <div className="block [animation-name:mk-in] [animation-duration:0.75s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-fill-mode:backwards]" data-cid="n1067">
                <p className="block text-primary text-sm font-semibold leading-5 tracking-[0.35px] uppercase" data-cid="n1068">
                  {"Admin & security"}
                </p>
                <h3 className="block mt-3 text-[2.125rem] font-semibold leading-[2.4375rem] tracking-[-0.84px] text-balance max-md:text-2xl max-md:leading-8 max-md:tracking-[-0.6px] md:max-lg:text-3xl md:max-lg:leading-9 md:max-lg:tracking-[-0.75px]" data-cid="n1069" data-component="heading" id="admin-title">
                  Built for teams, agencies and security reviews
                </h3>
                <p className="block mt-4 text-muted-foreground text-[1.0625rem] leading-7 text-pretty" data-cid="n1070">
                  Invite your team and your clients, decide exactly who sees which project, and keep a complete audit trail. Self-hosted, you configure email, AI providers, branding and limits in the admin panel — in AutoSEO Cloud, we take care of it.
                </p>
                <ul className="block mt-7 [list-style-type:none] list-outside" data-cid="n1071">
                  {mediaTile4Data7.map((d, i) => <MediaTile4 key={i} d={d} cids={MediaTile4_cids7[i]} styles={MediaTile4_styles7[i]} />)}
                </ul>
              </div>
              <p className="block mt-6 text-muted-foreground text-sm leading-5" data-cid="n1088">
                Fully mobile optimized, in light and dark mode.
              </p>
            </div>
            <div className="w-[611.3px] block relative min-w-0 order-[1] col-start-[span_7] col-end-[span_7] max-md:w-[21.4375rem] max-lg:order-[initial] max-lg:[grid-column-start:initial] max-lg:[grid-column-end:initial] md:max-lg:w-180" data-cid="n1089">
              <figure className="h-[26.45rem] border border-solid border-border block rounded-[16.8px] overflow-hidden bg-color-001 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-17)_0px_0px_0px_1px,var(--clr-17)_0px_1px_2px_0px,var(--clr-18)_0px_24px_64px_-24px] max-md:h-[15.7rem] md:max-lg:h-[30.7rem]" data-cid="n1090">
                <div className="border-b border-solid border-b-border flex px-3.5 items-center gap-3 bg-surface-4 h-10 max-md:h-9" data-cid="n1091" aria-hidden="true">
                  <div className="flex gap-1.5" data-cid="n1092">
                    <span className="w-2.5 h-2.5 block rounded-full bg-color-008" data-cid="n1093" />
                    <span className="w-2.5 h-2.5 block rounded-full bg-color-010" data-cid="n1094" />
                    <span className="w-2.5 h-2.5 block rounded-full bg-color-009" data-cid="n1095" />
                  </div>
                  <div className="w-96 flex min-w-0 mx-auto px-3 rounded-[9.6px] justify-center items-center flex-1 gap-1.5 text-muted-foreground text-xs leading-4 bg-surface-5 h-6 max-w-sm max-md:w-[12.9375rem] max-md:text-[0.6875rem] max-md:leading-[1.0625rem]" data-cid="n1096">
                    <Icon11 cid={"n1097"} />
                    <span className="h-4 block overflow-hidden whitespace-nowrap text-nowrap max-md:h-[1.05rem]" data-cid="n1098">
                      acme.autoseo.codext.de/admin
                    </span>
                  </div>
                  <div className="block w-10" data-cid="n1099" />
                </div>
                <img className="w-full block max-w-full overflow-clip aspect-[auto_1600/1000] align-middle text-clr-2 h-auto" data-cid="n1100" data-component="image" alt="AutoSEO admin panel with users, roles and permissions" height="1000" sizes="(min-width: 1152px) 680px, (min-width: 1024px) 58vw, 100vw" src="/assets/cloned/images/7847fa2b9886.png" srcSet="/assets/cloned/images/a9ec4102674a.png 384w, /assets/cloned/images/b570d5cb186b.png 640w, /assets/cloned/images/abeaad7f6d0b.webp 750w, /assets/cloned/images/ad1071dac445.webp 828w, /assets/cloned/images/6be2fd1aa9ad.webp 1080w, /assets/cloned/images/bd8a58f20a94.png 1200w, /assets/cloned/images/d75151b3ecb9.png 1920w, /assets/cloned/images/f7256d49d276.png 2048w, /assets/cloned/images/7847fa2b9886.png 3840w" width="1600" />
              </figure>
              <figure className="h-[297.7px] border-[6px] border-solid border-color-012 block absolute -bottom-10 left-[479.3px] rounded-4xl overflow-hidden bg-color-012 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-3)_0px_0px_0px_1px,var(--clr-21)_0px_24px_64px_-16px] w-36 max-md:hidden max-lg:w-32 md:max-lg:h-[16.4375rem] md:max-lg:left-151" data-cid="n1101">
                <img className="w-full block max-w-full rounded-[25.6px] overflow-clip aspect-[auto_780/1688] align-middle text-clr-2 h-auto" data-cid="n1102" data-component="image" alt="AutoSEO AI visibility dashboard on a phone" height="1688" sizes="200px" src="/assets/cloned/images/cebdd1b70c8a.png" srcSet="/assets/cloned/images/1a8ca2ac717f.png 32w, /assets/cloned/images/0ac72f85c227.png 48w, /assets/cloned/images/655eb5babb4a.png 64w, /assets/cloned/images/c772f0513c97.png 96w, /assets/cloned/images/326722ab9e0f.png 128w, /assets/cloned/images/318d8efe0b83.webp 256w, /assets/cloned/images/9e12e44d30ff.png 384w, /assets/cloned/images/acd006acd5c8.png 640w, /assets/cloned/images/3dce8ab6358c.png 750w, /assets/cloned/images/4491c147389b.png 828w, /assets/cloned/images/7e8e4a9e963c.png 1080w, /assets/cloned/images/982854119e71.png 1200w, /assets/cloned/images/314501a8b23f.png 1920w, /assets/cloned/images/08219bfaf7ac.png 2048w, /assets/cloned/images/cebdd1b70c8a.png 3840w" width="780" />
              </figure>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
