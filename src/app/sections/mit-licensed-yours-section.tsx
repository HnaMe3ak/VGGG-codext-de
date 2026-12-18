import MediaTile6, { type MediaTile6Data } from "../components/media-tile6";
import Icon20 from "../svgs/svg-icon20";
import Icon9 from "../svgs/svg-icon9";
import { MediaTile6_cids } from "../_cids";
import { MediaTile6_styles } from "../_styles";
const MediaTile6_data: MediaTile6Data[] = [
    { text: "Self-host with one command, Docker Compose or Coolify" },
    { text: "Want full control? Run the identical app on your own server" },
    { text: "Bring your own AI keys or local Claude Code and Codex agents" },
    { text: "Self-hosted, your data stays in your own PostgreSQL database" }
];
/** Mit Licensed Yours section. */
export default function MitLicensedYoursSection({ mediaTile6Data = MediaTile6_data } = {}) {
  return (
    <section className="block py-28 max-md:py-20" data-cid="n1276" aria-labelledby="open-source-title" id="open-source">
      <div className="block mx-auto px-8 w-full max-w-6xl max-md:px-4 md:max-lg:px-6" data-cid="n1277">
        <div className="h-166 block relative p-14 rounded-[26.4px] overflow-hidden text-color-001 bg-color-007 [background-size:auto,_auto,_auto] [background-position:0%_0%,_0%_0%,_0%_0%] [background-repeat:repeat,_repeat,_repeat] [background-clip:border-box,_border-box,_border-box] [background-origin:padding-box,_padding-box,_padding-box] [background-attachment:scroll,_scroll,_scroll] [background-blend-mode:normal,_normal,_normal] [-webkit-background-clip:border-box,_border-box,_border-box] max-md:h-317.5 max-md:p-6 md:max-lg:h-235.5 md:max-lg:p-10" style={{ backgroundImage: "radial-gradient(60% 80% at 100% 0px, var(--clr-10), var(--clr-2) 60%), radial-gradient(50% 60% at 0px 100%, var(--clr-38), var(--clr-2) 60%), none" }} data-cid="n1278">
          <div className="w-272 h-full block absolute top-0 left-0 [background-size:18px_18px] max-md:w-[21.4375rem] md:max-lg:w-180" style={{ backgroundImage: "radial-gradient(var(--surface) 1px, var(--clr-2) 1px)" }} data-cid="n1279" aria-hidden="true" />
          <div className="h-full grid relative items-center gap-14 grid-rows-[552px] grid-cols-2 max-lg:gap-10 max-md:grid-rows-[692px_490px] max-lg:grid-cols-1 md:max-lg:grid-rows-[428px_394px]" data-cid="n1280">
            <div className="block" data-cid="n1281">
              <p className="block text-color-005 text-sm font-semibold leading-5 tracking-[0.35px] uppercase" data-cid="n1282">
                Open source
              </p>
              <h2 className="block mt-3 text-5xl font-semibold leading-12 tracking-[-1.2px] text-balance max-md:text-3xl max-md:leading-9 max-md:tracking-[-0.75px]" data-cid="n1283" data-component="heading" id="open-source-title">
                MIT licensed. Yours to keep.
              </h2>
              <p className="block mt-5 text-color-028 text-[1.0625rem] leading-7" data-cid="n1284">
                Every feature of AutoSEO lives in the public repository. Run it on your own server for free, read the code before your security review, or send a pull request. AutoSEO Cloud runs the exact same image.
              </p>
              <ul className="block mt-7 [list-style-type:none] list-outside" data-cid="n1285">
                {mediaTile6Data.map((d, i) => <MediaTile6 key={i} d={d} cids={MediaTile6_cids[i]} styles={MediaTile6_styles[i]} />)}
              </ul>
              <div className="flex mt-9 gap-3 max-md:flex-col" data-cid="n1294">
                <a className="flex px-6 rounded-full justify-center items-center gap-2 text-color-007 text-[0.9375rem] font-medium leading-[1.4375rem] whitespace-nowrap text-nowrap bg-color-001 cursor-pointer h-12 hover:bg-color-006" data-cid="n1295" data-component="button" href="https://github.com/codextde/autoseo" rel="noopener" target="_blank">
                  <Icon20 cid={"n1296"} />
                  Star on GitHub
                </a>
                <a className="border border-solid border-surface-2 flex px-6 rounded-full justify-center items-center gap-2 text-[0.9375rem] font-medium leading-[1.4375rem] whitespace-nowrap text-nowrap cursor-pointer h-12 hover:bg-surface" data-cid="n1297" data-component="button" href="/self-hosting">
                  Read the self-hosting guide
                  <Icon9 cid={"n1298"} />
                </a>
              </div>
            </div>
            <div className="w-115 h-104.5 border border-solid border-surface block min-w-0 rounded-[21.6px] overflow-hidden bg-clr-50 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-18)_0px_25px_50px_-12px] [backdrop-filter:blur(8px)] max-md:w-[18.4375rem] max-md:h-122.5 md:max-lg:w-160 md:max-lg:h-98.5" data-cid="n1299" aria-hidden="true" lang="en">
              <div className="border-b border-solid border-b-surface flex px-4 items-center gap-1.5 h-10" data-cid="n1300">
                <span className="w-2.5 h-2.5 block rounded-full bg-surface-2" data-cid="n1301" />
                <span className="w-2.5 h-2.5 block rounded-full bg-surface-2" data-cid="n1302" />
                <span className="w-2.5 h-2.5 block rounded-full bg-surface-2" data-cid="n1303" />
                <span className="block ml-3 text-surface-7 [font-family:'Geist_Mono',_'Geist_Mono_Fallback'] text-xs leading-4" data-cid="n1304">
                  root@my-server: ~
                </span>
              </div>
              <pre className="h-94 block p-5 overflow-hidden text-color-006 [font-family:'Geist_Mono',_'Geist_Mono_Fallback'] text-[0.8125rem] whitespace-pre-wrap max-md:h-112 max-md:text-[0.75rem] md:max-lg:h-88" data-cid="n1305">
                <span className="inline text-color-005" data-cid="n1306">
                  {"$ "}
                </span>
                {"curl -fsSL https://autoseo.codext.de/install | bash\n\n"}
                <span className="inline text-color-001 font-semibold" data-cid="n1307">
                  AutoSEO installer
                </span>
                {"\n"}
                <span className="inline text-color-005" data-cid="n1308">
                  {"▸ "}
                </span>
                {"Installing into /opt/autoseo\n"}
                <span className="inline text-surface-7" data-cid="n1309">
                  {"Domain for this AutoSEO instance: "}
                </span>
                {"seo.example.com\n"}
                <span className="inline text-color-005" data-cid="n1310">
                  {"▸ "}
                </span>
                {"Generated a Postgres password.\n"}
                <span className="inline text-color-005" data-cid="n1311">
                  {"▸ "}
                </span>
                {"DNS check: seo.example.com → 203.0.113.10 ✓\n"}
                <span className="inline text-color-005" data-cid="n1312">
                  {"▸ "}
                </span>
                {"Pulling images…\n"}
                <span className="inline text-color-005" data-cid="n1313">
                  {"▸ "}
                </span>
                {"Starting AutoSEO…\n\n"}
                <span className="inline text-color-001 font-semibold" data-cid="n1314">
                  AutoSEO is running
                </span>
                {"\n"}
                <span className="inline text-color-001" data-cid="n1315">
                  {"  Open https://seo.example.com/setup"}
                </span>
                {"\n"}
                <span className="inline text-color-001" data-cid="n1316">
                  {"  Setup code: "}
                </span>
                <span className="inline text-color-005" data-cid="n1317">
                  1234-5678
                </span>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
