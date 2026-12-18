import Icon from "../svgs/svg-icon";
import MediaTile from "../components/media-tile";
import NavLink, { type NavLinkData } from "../components/nav-link";
import Icon2 from "../svgs/svg-icon2";
import Icon3 from "../svgs/svg-icon3";
import Icon4 from "../svgs/svg-icon4";
import Icon5 from "../svgs/svg-icon5";
import Icon6 from "../svgs/svg-icon6";
import { MediaTile_cids, NavLink_cids } from "../_cids";
import { NavLink_styles } from "../_styles";
import { mediaTileData as mediaTileDataContent } from "../content";
const NavLink_data: NavLinkData[] = [
    { kind: "link", href: "/integrations", label: "Integrations" },
    { kind: "link", href: "/pricing", label: "Pricing" },
    { href: "/self-hosting", label: "Self-hosting" }
];
/** Top navigation bar. */
export default function Navbar({ mediaTileData = mediaTileDataContent, navLinkData = NavLink_data } = {}) {
  return (
    <header className="h-[4.0625rem] border-b border-solid border-b-clr-0 block sticky top-0 z-40 bg-clr-1 [backdrop-filter:blur(24px)]" data-cid="n2">
      <div className="flex px-8 items-center gap-4 mx-auto w-full h-16 max-w-7xl max-md:px-4 md:max-lg:px-6" data-cid="n3">
        <a className="h-7 flex rounded-[9.6px] items-center gap-2 font-semibold tracking-[-0.4px] cursor-pointer" data-cid="n4" data-component="link" href="/">
          <Icon cid={"n5"} />
          <span className="block text-[1.0625rem] leading-[1.5625rem]" data-cid="n6">
            AutoSEO
          </span>
        </a>
        <nav className="flex ml-6 items-center gap-0.5 max-lg:hidden" data-cid="n7" data-component="nav" aria-label="Main">
          {mediaTileData.map((d, i) => <MediaTile key={i} d={d} cids={MediaTile_cids[i]} />)}
          {navLinkData.map((d, i) => <NavLink key={i} d={d} cids={NavLink_cids[i]} styles={NavLink_styles[i]} />)}
          <a className="h-9 flex py-2 px-3 rounded-full items-center gap-1.5 text-muted-foreground text-sm font-medium leading-5 whitespace-nowrap text-nowrap cursor-pointer max-lg:hidden hover:text-foreground hover:[text-decoration-color:var(--foreground)]" data-cid="n20" data-component="link" href="https://github.com/codextde/autoseo" rel="noopener" target="_blank">
            <Icon2 cid={"n21"} />
            GitHub
            <Icon3 cid={"n22"} />
          </a>
        </nav>
        <div className="flex ml-[7.425rem] items-center gap-2 max-md:ml-8 max-md:gap-1 md:max-lg:ml-[14.8625rem] 2xl:ml-1.5" data-cid="n23">
          <nav className="border border-solid border-border flex p-0.5 rounded-full items-center bg-color-001 max-md:hidden" data-cid="n24" data-component="nav" aria-label="Language">
            <span className="block py-1 px-2.5 rounded-full text-background text-xs font-semibold leading-4 bg-foreground" data-cid="n25" aria-current="true" lang="en">
              EN
              <span className="w-px h-px block absolute -m-px overflow-hidden whitespace-nowrap text-nowrap [clip-path:inset(50%)]" data-cid="n26">
                {" (English)"}
              </span>
            </span>
            <a className="h-6 block py-1 px-2.5 rounded-full text-muted-foreground text-xs font-semibold leading-4 cursor-pointer hover:text-foreground hover:[text-decoration-color:var(--foreground)]" data-cid="n27" data-component="link" href="/de" hrefLang="de" lang="de">
              DE
              <span className="w-px h-px block absolute -m-px overflow-hidden whitespace-nowrap text-nowrap [clip-path:inset(50%)]" data-cid="n28">
                {" (Deutsch)"}
              </span>
            </a>
          </nav>
          <button className="w-9 h-9 grid rounded-full items-center grid-rows-[36px] justify-items-center text-muted-foreground text-center cursor-pointer grid-cols-[minmax(0,_1fr)] hover:bg-surface-3 hover:text-foreground hover:[text-decoration-color:var(--foreground)]" data-cid="n29" data-component="button" aria-label="Toggle dark mode" type="button">
            <Icon4 cid={"n30"} />
            <Icon5 cid={"n31"} />
          </button>
          <a className="h-9 flex py-2 px-3 rounded-full text-muted-foreground text-sm font-medium leading-5 whitespace-nowrap text-nowrap cursor-pointer max-md:hidden hover:text-foreground hover:[text-decoration-color:var(--foreground)]" data-cid="n32" data-component="link" href="/login">
            Log in
          </a>
          <a className="flex px-4 rounded-full justify-center items-center gap-2 text-color-014 text-sm font-medium leading-5 whitespace-nowrap text-nowrap bg-color-015 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-3)_0px_1px_3px_0px,var(--clr-3)_0px_1px_2px_-1px] cursor-pointer h-9 max-md:px-3.5 hover:bg-clr-55" data-cid="n33" data-component="button" href="/signup">
            Get started
          </a>
          <button className="w-9 h-9 hidden min-w-0 rounded-full items-center justify-items-center text-center cursor-pointer max-lg:grid max-lg:grid-rows-[36px] max-lg:grid-cols-[minmax(0,_1fr)]" data-cid="n34" aria-label="Open menu" type="button">
            <Icon6 cid={"n35"} />
          </button>
        </div>
      </div>
    </header>
  );
}
