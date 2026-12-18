import MediaTile8, { type MediaTile8Data } from "../components/media-tile8";
import Icon22 from "../svgs/svg-icon22";
import MediaTile9, { type MediaTile9Data } from "../components/media-tile9";
import { MediaTile8_cids, MediaTile9_cids } from "../_cids";
import { MediaTile8_styles, MediaTile9_styles } from "../_styles";
const MediaTile8_data: MediaTile8Data[] = [
    { description: "Source code", text: " Open source (MIT)", text2: " Proprietary" },
    { description: "Where it runs", text: " Your own server, or our managed cloud in Germany", text2: " The vendor's cloud only" },
    { description: "Full control over your data", text: " Self-host and keep everything on your server", text2: " Always on the vendor's platform" },
    { description: "AI engine costs", text: " Your Claude Code / Codex subscription, own keys or included Cloud usage", text2: " Bundled into credits or plan limits" },
    { description: "Users & projects", text: " Unlimited users; 10 projects in Cloud, unlimited self-hosted", text2: " Usually limited by plan" },
    { description: "Classic SEO suite", text: " Included", text2: " Often a separate tool" },
    { description: "API & MCP server", text: " Included", text2: " Varies by plan" },
    { description: "Price", text: " Free self-hosted · $50/month managed", text2: " Typically tiered by prompts or seats" }
];
const MediaTile9_data: MediaTile9Data[] = [
    { text: "Source code", text2: "Open source (MIT)", text3: "Proprietary" },
    { text: "Where it runs", text2: "Your own server, or our managed cloud in Germany", text3: "The vendor's cloud only" },
    { text: "Full control over your data", text2: "Self-host and keep everything on your server", text3: "Always on the vendor's platform" },
    { text: "AI engine costs", text2: "Your Claude Code / Codex subscription, own keys or included Cloud usage", text3: "Bundled into credits or plan limits" },
    { text: "Users & projects", text2: "Unlimited users; 10 projects in Cloud, unlimited self-hosted", text3: "Usually limited by plan" },
    { text: "Classic SEO suite", text2: "Included", text3: "Often a separate tool" },
    { text: "API & MCP server", text2: "Included", text3: "Varies by plan" },
    { text: "Price", text2: "Free self-hosted · $50/month managed", text3: "Typically tiered by prompts or seats" }
];
/** Autoseo Vs Closed section. */
export default function AutoseoVsClosedSection({ mediaTile8Data = MediaTile8_data, mediaTile9Data = MediaTile9_data } = {}) {
  return (
    <section className="border-t border-solid border-t-border block py-28 bg-surface-7 max-md:py-20" data-cid="n1401" aria-labelledby="compare-title">
      <div className="block mx-auto px-8 w-full max-w-6xl max-md:px-4 md:max-lg:px-6" data-cid="n1402">
        <div className="block mx-auto text-center max-w-3xl" data-cid="n1403">
          <p className="block text-primary text-sm font-semibold leading-5 tracking-[0.35px] uppercase" data-cid="n1404">
            Compare
          </p>
          <h2 className="block mt-3 text-[2.75rem] font-semibold leading-[3rem] tracking-[-1.1px] text-balance max-md:text-3xl max-md:leading-9 max-md:tracking-[-0.75px] md:max-lg:text-4xl md:max-lg:leading-10 md:max-lg:tracking-[-0.9px]" data-cid="n1405" data-component="heading" id="compare-title">
            AutoSEO vs. closed AI visibility tools
          </h2>
          <p className="block mt-4 text-muted-foreground text-lg leading-7 text-pretty" data-cid="n1406">
            How an open-source platform compares with typical closed-source SaaS in this category.
          </p>
        </div>
        <div className="block mt-12 mx-auto max-w-4xl" data-cid="n1407">
          <ul className="border border-solid border-border hidden rounded-[21.6px] overflow-hidden [list-style-type:none] list-outside bg-color-001 max-md:h-[76.8125rem] max-md:block" data-cid="n1408">
            {mediaTile8Data.map((d, i) => <MediaTile8 key={i} d={d} cids={MediaTile8_cids[i]} styles={MediaTile8_styles[i]} />)}
          </ul>
          <div className="h-[35.1875rem] border border-solid border-border block rounded-[21.6px] overflow-hidden bg-color-001 max-md:hidden md:max-lg:h-159.5" data-cid="n1529">
            <table className="h-full table text-sm leading-5 text-left [border-collapse:collapse] [border-spacing:2px] w-full" data-cid="n1530">
              <caption className="w-px h-px block absolute -m-px overflow-hidden [text-align:-webkit-center] whitespace-nowrap text-nowrap [clip-path:inset(50%)] [border-collapse:collapse] [border-spacing:2px]" data-cid="n1531">
                AutoSEO vs. closed AI visibility tools
              </caption>
              <thead className="table-header-group align-middle [border-collapse:collapse] [border-spacing:2px]" data-cid="n1532">
                <tr className="border-b border-solid border-b-border table-row align-middle [border-collapse:collapse] [border-spacing:2px]" data-cid="n1533">
                  <th className="table-cell py-4 px-5 align-middle text-muted-foreground font-medium [border-collapse:collapse] [border-spacing:2px] w-[28%]" data-cid="n1534">
                    <span className="w-px h-px block absolute -m-px overflow-hidden whitespace-nowrap text-nowrap [clip-path:inset(50%)] [border-collapse:collapse] [border-spacing:2px]" data-cid="n1535">
                      Feature
                    </span>
                  </th>
                  <th className="table-cell py-4 px-5 align-middle font-semibold bg-color-013 [border-collapse:collapse] [border-spacing:2px]" data-cid="n1536">
                    <span className="inline-flex items-center gap-2 [border-collapse:collapse] [border-spacing:2px]" data-cid="n1537">
                      <Icon22 cid={"n1538"} />
                      AutoSEO
                    </span>
                  </th>
                  <th className="table-cell py-4 px-5 align-middle text-muted-foreground font-semibold [border-collapse:collapse] [border-spacing:2px]" data-cid="n1539">
                    Typical closed-source SaaS
                  </th>
                </tr>
              </thead>
              <tbody className="table-row-group align-middle [border-collapse:collapse] [border-spacing:2px]" data-cid="n1540">
                {mediaTile9Data.map((d, i) => <MediaTile9 key={i} d={d} cids={MediaTile9_cids[i]} styles={MediaTile9_styles[i]} />)}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
