import Icon9 from "../svgs/svg-icon9";
import MediaTile7, { type MediaTile7Data } from "../components/media-tile7";
import Icon21 from "../svgs/svg-icon21";
import { MediaTile7_cids, MediaTile7_cids2 } from "../_cids";
import { MediaTile7_styles, MediaTile7_styles2 } from "../_styles";
const MediaTile7_data: MediaTile7Data[] = [
    { text: "Every feature, no limits" },
    { text: "MIT license — use it however you like" },
    { text: "Runs on your own server — full control over your data" },
    { text: "Your own AI keys, local agents and DataForSEO account" },
    { text: "One-line installer, Docker Compose or Coolify" },
    { text: "Community support via GitHub" }
];
const MediaTile7_data2: MediaTile7Data[] = [
    { text: "Every feature included" },
    { text: "Unlimited users in your workspace" },
    { text: "Up to 10 projects" },
    { text: "$10/month of AI & SEO data usage included (fair use)" },
    { text: "Unlimited AI on your own Claude Code / Codex subscription via the local agent" },
    { text: "AI providers, DataForSEO and email managed by us — no API keys needed" },
    { text: "Automatic updates" },
    { text: "One-click sign-in from your dashboard" },
    { text: "Email support" }
];
/** Product Grid section. */
export default function ProductGridSection4({ mediaTile7Data = MediaTile7_data, mediaTile7Data2 = MediaTile7_data2 } = {}) {
  return (
    <section className="block pb-28 max-md:pb-20" data-cid="n1318" aria-labelledby="pricing-title" id="pricing">
      <div className="block mx-auto px-8 w-full max-w-6xl max-md:px-4 md:max-lg:px-6" data-cid="n1319">
        <div className="block mx-auto text-center max-w-3xl" data-cid="n1320">
          <p className="block text-primary text-sm font-semibold leading-5 tracking-[0.35px] uppercase" data-cid="n1321">
            Pricing
          </p>
          <h2 className="block mt-3 text-[2.75rem] font-semibold leading-[3rem] tracking-[-1.1px] text-balance max-md:text-3xl max-md:leading-9 max-md:tracking-[-0.75px] md:max-lg:text-4xl md:max-lg:leading-10 md:max-lg:tracking-[-0.9px]" data-cid="n1322" data-component="heading" id="pricing-title">
            Simple pricing. No per-seat fees.
          </h2>
          <p className="block mt-4 text-muted-foreground text-lg leading-7 text-pretty" data-cid="n1323">
            Every feature in both plans. Pay for hosting and support — never for features.
          </p>
        </div>
        <div className="block mt-12" data-cid="n1324">
          <div className="block" data-cid="n1325">
            <div className="w-full grid mx-auto gap-5 grid-rows-[751px] max-w-4xl max-md:grid-rows-[635px_767px] md:max-lg:grid-rows-[775px] grid-cols-1 md:grid-cols-2" data-cid="n1326">
              <div className="border border-solid border-border flex relative p-8 rounded-[26.4px] flex-col bg-color-001 max-md:p-7" data-cid="n1327">
                <div className="flex justify-between items-center gap-3" data-cid="n1328">
                  <h3 className="block text-lg font-semibold leading-7" data-cid="n1329" data-component="heading">
                    Self-hosted
                  </h3>
                </div>
                <p className="min-h-10 block mt-2 text-muted-foreground text-sm leading-5 max-md:min-h-0" data-cid="n1330">
                  For teams that want to run AutoSEO on their own infrastructure.
                </p>
                <p className="flex mt-6 items-baseline gap-2" data-cid="n1331">
                  <span className="block text-5xl font-semibold leading-12 tracking-[-1.2px]" data-cid="n1332">
                    $0
                  </span>
                  <span className="block text-muted-foreground text-sm leading-5" data-cid="n1333">
                    free forever
                  </span>
                </p>
                <p className="block mt-1 text-muted-foreground text-xs leading-4 h-5" data-cid="n1334" />
                <a className="border border-solid border-border flex mt-6 px-6 rounded-full justify-center items-center gap-2 text-[0.9375rem] font-medium leading-[1.4375rem] whitespace-nowrap text-nowrap bg-color-001 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-9)_0px_1px_2px_0px] cursor-pointer h-12 w-full hover:bg-surface-3" data-cid="n1335" data-component="button" href="/self-hosting">
                  Deploy on your server
                  <Icon9 cid={"n1336"} />
                </a>
                <ul className="border-t border-solid border-t-border block mt-8 pt-6 [list-style-type:none] list-outside" data-cid="n1337">
                  {mediaTile7Data.map((d, i) => <MediaTile7 key={i} d={d} cids={MediaTile7_cids[i]} styles={MediaTile7_styles[i]} />)}
                </ul>
              </div>
              <div className="border border-solid border-clr-2 flex relative p-8 rounded-[26.4px] flex-col bg-color-001 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-51)_0px_0px_0px_2px,var(--clr-52)_0px_24px_64px_-28px] max-md:p-7" data-cid="n1356">
                <div className="h-7 flex justify-between items-center gap-3" data-cid="n1357">
                  <h3 className="block text-lg font-semibold leading-7" data-cid="n1358" data-component="heading">
                    Cloud
                  </h3>
                  <span className="block py-1 px-2.5 rounded-full text-clr-49 text-xs font-semibold leading-4 bg-accent" data-cid="n1359">
                    Fully managed
                  </span>
                </div>
                <p className="min-h-10 block mt-2 text-muted-foreground text-sm leading-5 max-md:min-h-0" data-cid="n1360">
                  Your own workspace in our fully managed AutoSEO, hosted in Germany.
                </p>
                <p className="h-12 flex mt-6 items-baseline gap-2" data-cid="n1361">
                  <span className="block text-5xl font-semibold leading-12 tracking-[-1.2px]" data-cid="n1362">
                    $50
                  </span>
                  <span className="block text-muted-foreground text-sm leading-5" data-cid="n1363">
                    per workspace / month
                  </span>
                </p>
                <p className="block mt-1 text-muted-foreground text-xs leading-4 h-5" data-cid="n1364">
                  Billed monthly · cancel anytime
                </p>
                <a className="flex mt-6 px-6 rounded-full justify-center items-center gap-2 text-color-014 text-[0.9375rem] font-medium leading-[1.4375rem] whitespace-nowrap text-nowrap bg-color-015 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-3)_0px_1px_3px_0px,var(--clr-3)_0px_1px_2px_-1px] cursor-pointer h-12 w-full hover:bg-clr-55" data-cid="n1365" data-component="button" href="/signup">
                  Start for $50/month
                  <Icon9 cid={"n1366"} />
                </a>
                <ul className="border-t border-solid border-t-border block mt-8 pt-6 [list-style-type:none] list-outside" data-cid="n1367">
                  {mediaTile7Data2.map((d, i) => <MediaTile7 key={i} d={d} cids={MediaTile7_cids2[i]} styles={MediaTile7_styles2[i]} />)}
                </ul>
              </div>
            </div>
            <div className="block mt-8 mx-auto text-muted-foreground text-sm leading-5 text-center max-w-2xl" data-cid="n1395">
              <p className="block mb-2" data-cid="n1396">
                AutoSEO Cloud includes $10 of AI and data-provider usage per workspace and month (fair use). AI features can also run without limits on your own Claude Code or Codex subscription through the local agent.
              </p>
              <p className="block" data-cid="n1397">
                Prices exclude VAT where applicable. AutoSEO Cloud is offered to business customers.
              </p>
            </div>
          </div>
        </div>
        <p className="block mt-6 text-center" data-cid="n1398">
          <a className="h-5 inline-flex rounded-[7.2px] items-center gap-1.5 text-primary text-sm font-medium leading-5 cursor-pointer hover:underline" data-cid="n1399" data-component="link" href="/pricing">
            Pricing details and billing FAQ
            <Icon21 cid={"n1400"} />
          </a>
        </p>
      </div>
    </section>
  );
}
