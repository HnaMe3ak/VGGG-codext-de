import ListRow6, { type ListRow6Data } from "../components/list-row6";
import Icon10 from "../svgs/svg-icon10";
import { ListRow6_cids } from "../_cids";
import { ListRow6_styles } from "../_styles";
const ListRow6_data: ListRow6Data[] = [
    { text: "REST API v1 with an OpenAPI spec" },
    { text: "MCP server with 100+ tools — OAuth 2.1 or API keys" },
    { text: "Scoped API keys: read, write, spend and export" },
    { text: "17 agent skills and plugins for Claude Code, Codex and Cursor" }
];
/** Plug Autoseo Into section. */
export default function PlugAutoseoIntoSection({ listRow6Data = ListRow6_data } = {}) {
  return (
    <section className="block py-4" data-cid="n1008" aria-labelledby="developers-title">
      <div className="block mx-auto px-8 w-full max-w-6xl max-md:px-4 md:max-lg:px-6" data-cid="n1009">
        <div className="h-141 block relative p-14 rounded-[26.4px] overflow-hidden text-color-001 bg-color-007 [background-size:auto,_auto,_auto] [background-position:0%_0%,_0%_0%,_0%_0%] [background-repeat:repeat,_repeat,_repeat] [background-clip:border-box,_border-box,_border-box] [background-origin:padding-box,_padding-box,_padding-box] [background-attachment:scroll,_scroll,_scroll] [background-blend-mode:normal,_normal,_normal] [-webkit-background-clip:border-box,_border-box,_border-box] max-md:h-297 max-md:p-6 md:max-lg:h-211 md:max-lg:p-10" style={{ backgroundImage: "radial-gradient(60% 80% at 100% 0px, var(--clr-10), var(--clr-2) 60%), radial-gradient(50% 60% at 0px 100%, var(--clr-38), var(--clr-2) 60%), none" }} data-cid="n1010">
          <div className="w-272 h-full block absolute top-0 left-0 [background-size:18px_18px] max-md:w-[21.4375rem] md:max-lg:w-180" style={{ backgroundImage: "radial-gradient(var(--surface) 1px, var(--clr-2) 1px)" }} data-cid="n1011" aria-hidden="true" />
          <div className="h-full grid relative items-center gap-14 grid-rows-[452px] grid-cols-2 max-lg:gap-10 max-md:grid-rows-[528px_572px] max-lg:grid-cols-1 md:max-lg:grid-rows-[320px_404px]" data-cid="n1012">
            <div className="block [animation-name:mk-in] [animation-duration:0.75s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-fill-mode:backwards]" data-cid="n1013">
              <p className="block text-color-005 text-sm font-semibold leading-5 tracking-[0.35px] uppercase" data-cid="n1014">
                {"API, MCP & plugins"}
              </p>
              <h2 className="block mt-3 text-4xl font-semibold leading-10 tracking-[-0.9px] text-balance max-md:text-3xl max-md:leading-9 max-md:tracking-[-0.75px]" data-cid="n1015" data-component="heading" id="developers-title">
                Plug AutoSEO into every agent and workflow
              </h2>
              <p className="block mt-4 text-color-028 text-[1.0625rem] leading-7" data-cid="n1016">
                Everything in the app is available programmatically. Connect Claude Code, Codex or Cursor to AutoSEO and let your agents work with real SEO and AI visibility data.
              </p>
              <ul className="grid mt-7 gap-3 grid-rows-[48px_72px] [list-style-type:none] list-outside grid-cols-[repeat(auto-fit,_minmax(223px,_1fr))] max-md:grid-rows-[24px_48px_48px_48px] md:max-lg:grid-rows-[48px_48px]" data-cid="n1017">
                {listRow6Data.map((d, i) => <ListRow6 key={i} d={d} cids={ListRow6_cids[i]} styles={ListRow6_styles[i]} />)}
              </ul>
            </div>
            <div className="w-115 block min-w-0 max-md:w-[18.4375rem] md:max-lg:w-160" data-cid="n1026">
              <div className="h-72.5 border border-solid border-surface block mb-4 rounded-[16.8px] overflow-hidden text-color-003 bg-color-007 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-3)_0px_1px_3px_0px,var(--clr-3)_0px_1px_2px_-1px] max-md:h-90.5 md:max-lg:h-66.5" data-cid="n1027">
                <div className="border-b border-solid border-b-surface flex pr-1.5 pl-4 justify-between items-center gap-3 h-10" data-cid="n1028">
                  <span className="block overflow-hidden text-clr-39 [font-family:'Geist_Mono',_'Geist_Mono_Fallback'] text-xs leading-4 whitespace-nowrap text-nowrap" data-cid="n1029">
                    Claude Code
                  </span>
                  <button className="w-8 h-8 grid opacity-70 rounded-[9.6px] items-center shrink-0 grid-rows-[32px] justify-items-center text-center cursor-pointer grid-cols-[minmax(0,_1fr)] hover:bg-surface hover:opacity-100" data-cid="n1030" data-component="button" aria-label="Copy Claude Code" title="Copy Claude Code" type="button">
                    <Icon10 cid={"n1031"} />
                    <span className="w-px h-px block absolute min-w-0 -m-px overflow-hidden whitespace-nowrap text-nowrap [clip-path:inset(50%)]" data-cid="n1032" aria-live="polite" />
                  </button>
                </div>
                <pre className="block p-4 [font-family:'Geist_Mono',_'Geist_Mono_Fallback'] text-[0.875rem] whitespace-pre-wrap [overflow-wrap:anywhere] max-md:text-[0.8125rem]" data-cid="n1033">
                  <code className="inline" data-cid="n1034">
                    <span className="h-6 min-h-6 block" data-cid="n1035">
                      <span className="inline text-clr-40" data-cid="n1036">
                        # Plugin: MCP server + 17 skills
                      </span>
                    </span>
                    <span className="h-18 min-h-6 block md:max-lg:h-12" data-cid="n1037">
                      <span className="inline text-color-005" data-cid="n1038" aria-hidden="true">
                        {"$ "}
                      </span>
                      <span className="inline" data-cid="n1039">
                        claude plugin marketplace add https://app.autoseo.codext.de/api/plugin/marketplace.json
                      </span>
                    </span>
                    <span className="h-6 min-h-6 block max-md:h-12" data-cid="n1040">
                      <span className="inline text-color-005" data-cid="n1041" aria-hidden="true">
                        {"$ "}
                      </span>
                      <span className="inline" data-cid="n1042">
                        claude plugin install autoseo@autoseo
                      </span>
                    </span>
                    <span className="h-6 min-h-6 block" data-cid="n1043" />
                    <span className="h-6 min-h-6 block" data-cid="n1044">
                      <span className="inline text-clr-40" data-cid="n1045">
                        # Or only the MCP server
                      </span>
                    </span>
                    <span className="h-12 min-h-6 block max-md:h-24" data-cid="n1046">
                      <span className="inline text-color-005" data-cid="n1047" aria-hidden="true">
                        {"$ "}
                      </span>
                      <span className="inline" data-cid="n1048">
                        claude mcp add --transport http autoseo https://app.autoseo.codext.de/api/mcp
                      </span>
                    </span>
                  </code>
                </pre>
              </div>
              <div className="h-36.5 border border-solid border-surface block rounded-[16.8px] overflow-hidden text-color-003 bg-color-007 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-3)_0px_1px_3px_0px,var(--clr-3)_0px_1px_2px_-1px] max-md:h-48.5 md:max-lg:h-30.5" data-cid="n1049">
                <div className="border-b border-solid border-b-surface flex pr-1.5 pl-4 justify-between items-center gap-3 h-10" data-cid="n1050">
                  <span className="block overflow-hidden text-clr-39 [font-family:'Geist_Mono',_'Geist_Mono_Fallback'] text-xs leading-4 whitespace-nowrap text-nowrap" data-cid="n1051">
                    REST API
                  </span>
                  <button className="w-8 h-8 grid opacity-70 rounded-[9.6px] items-center shrink-0 grid-rows-[32px] justify-items-center text-center cursor-pointer grid-cols-[minmax(0,_1fr)] hover:bg-surface hover:opacity-100" data-cid="n1052" data-component="button" aria-label="Copy REST API" title="Copy REST API" type="button">
                    <Icon10 cid={"n1053"} />
                    <span className="w-px h-px block absolute min-w-0 -m-px overflow-hidden whitespace-nowrap text-nowrap [clip-path:inset(50%)]" data-cid="n1054" aria-live="polite" />
                  </button>
                </div>
                <pre className="block p-4 [font-family:'Geist_Mono',_'Geist_Mono_Fallback'] text-[0.875rem] whitespace-pre-wrap [overflow-wrap:anywhere] max-md:text-[0.8125rem]" data-cid="n1055">
                  <code className="inline" data-cid="n1056">
                    <span className="h-12 min-h-6 block max-md:h-18 md:max-lg:h-6" data-cid="n1057">
                      <span className="inline text-color-005" data-cid="n1058" aria-hidden="true">
                        {"$ "}
                      </span>
                      <span className="inline" data-cid="n1059">
                        curl https://app.autoseo.codext.de/api/v1/projects \
                      </span>
                    </span>
                    <span className="h-6 min-h-6 block max-md:h-12" data-cid="n1060">
                      <span className="inline" data-cid="n1061">
                        {"  -H \"Authorization: Bearer $AUTOSEO_API_KEY\""}
                      </span>
                    </span>
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
