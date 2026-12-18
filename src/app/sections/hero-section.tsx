import Icon7 from "../svgs/svg-icon7";
import Icon8 from "../svgs/svg-icon8";
import Icon9 from "../svgs/svg-icon9";
import Logo from "../components/logo";
import Icon10 from "../svgs/svg-icon10";
import Icon11 from "../svgs/svg-icon11";
import Tile, { type TileData } from "../components/tile";
import { Logo_cids, Tile_cids } from "../_cids";
import { Tile_styles } from "../_styles";
import { logos as logosContent } from "../content";
const Tile_data: TileData[] = [
    { text: "Mentioned", text2: "Yes" },
    { text: "Cited", text2: "3 sources" },
    { text: "Position", text2: "#1" }
];
/** Hero section — the page's lead block. */
export default function HeroSection({ logos = logosContent, tileData = Tile_data } = {}) {
  return (
    <section className="block relative overflow-clip" data-cid="n37">
      <div className="h-full block absolute top-0 inset-x-0 [background-size:auto,_auto] [background-position:0%_0%,_0%_0%] [background-repeat:repeat,_repeat] [background-clip:border-box,_border-box] [background-origin:padding-box,_padding-box] [background-attachment:scroll,_scroll] [background-blend-mode:normal,_normal] [-webkit-background-clip:border-box,_border-box] pointer-events-none" style={{ backgroundImage: "radial-gradient(60% 55% at 50% 0%, var(--clr-4), var(--clr-2) 70%), radial-gradient(40% 40% at 85% 20%, var(--clr-5), var(--clr-2) 70%)" }} data-cid="n38" aria-hidden="true" />
      <div className="h-full block absolute top-0 inset-x-0 [background-size:56px_56px,_56px_56px] [background-position:0%_0%,_0%_0%] [background-repeat:repeat,_repeat] [background-clip:border-box,_border-box] [background-origin:padding-box,_padding-box] [background-attachment:scroll,_scroll] [background-blend-mode:normal,_normal] [-webkit-background-clip:border-box,_border-box] pointer-events-none" style={{ backgroundImage: "linear-gradient(to right, var(--clr-6) 1px, var(--clr-2) 1px), linear-gradient(var(--clr-6) 1px, var(--clr-2) 1px)", maskImage: "radial-gradient(70% 60% at 50% 0px, var(--clr-7) 30%, var(--clr-2) 75%)" }} data-cid="n39" aria-hidden="true" />
      <div className="h-full block relative mx-auto pt-20 pb-24 px-8 w-full max-w-6xl max-md:pt-12 max-md:pb-16 max-md:px-4 md:max-lg:px-6" data-cid="n40">
        <div className="block mx-auto text-center max-w-4xl" data-cid="n41">
          <a className="h-7.5 border border-solid border-border inline-flex py-1 pr-2 pl-3 rounded-full items-center gap-2 text-sm leading-5 bg-clr-8 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-9)_0px_1px_2px_0px] [filter:blur(0px)] [backdrop-filter:blur(8px)] [animation-name:mk-rise] [animation-duration:0.9s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-delay:0.05s] [animation-fill-mode:both] cursor-pointer max-w-full hover:bg-color-001" data-cid="n42" data-component="link" href="https://github.com/codextde/autoseo" rel="noopener" target="_blank">
            <span className="w-2 h-2 flex relative" data-cid="n43" aria-hidden="true">
              <span className="w-2 h-2 flex absolute top-0 left-0 opacity-[0.55583] min-w-0 rounded-full bg-color-004 [animation-name:ping] [animation-duration:1s] [animation-timing-function:cubic-bezier(0,_0,_0.2,_1)] [animation-iteration-count:infinite] hover:opacity-[0.410714] hover:transform-[matrix(1.31548,0,0,1.31548,0,0)] focus:opacity-[0.0682329] focus:transform-[matrix(1.88628,0,0,1.88628,0,0)]" data-cid="n44" />
              <span className="w-2 h-2 flex relative rounded-full bg-color-004" data-cid="n45" />
            </span>
            <span className="h-5 block overflow-hidden font-medium whitespace-nowrap text-nowrap" data-cid="n46">
              Open source · MIT licensed
            </span>
            <span className="block bg-border h-4 w-px" data-cid="n47" aria-hidden="true" />
            <span className="h-5 flex items-center gap-1.5 text-muted-foreground max-md:h-3.5" data-cid="n48">
              <Icon7 cid={"n49"} />
              <span className="block max-md:hidden" data-cid="n50">
                Star on GitHub
              </span>
              <Icon8 cid={"n51"} />
            </span>
          </a>
          <h1 className="block mt-7 text-7xl font-semibold leading-[4.6875rem] tracking-[-2.88px] text-balance max-md:text-[2.625rem] max-md:leading-[2.6875rem] max-md:tracking-[-1.66px] md:max-lg:text-6xl md:max-lg:leading-[3.875rem] md:max-lg:tracking-[-2.4px]" data-cid="n52" data-component="heading">
            <span className="inline-block [filter:blur(0px)] [animation-name:mk-word] [animation-duration:0.8s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-fill-mode:both]" data-cid="n53">
              See
            </span>
            {" "}
            <span className="inline-block [filter:blur(0px)] [animation-name:mk-word] [animation-duration:0.8s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-delay:0.045s] [animation-fill-mode:both]" data-cid="n54">
              how
            </span>
            {" "}
            <span className="inline-block [filter:blur(0px)] [animation-name:mk-word] [animation-duration:0.8s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-delay:0.09s] [animation-fill-mode:both]" data-cid="n55">
              AI
            </span>
            {" "}
            <span className="inline-block [filter:blur(0px)] [animation-name:mk-word] [animation-duration:0.8s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-delay:0.135s] [animation-fill-mode:both]" data-cid="n56">
              search
            </span>
            {" "}
            <span className="inline-block [filter:blur(0px)] [animation-name:mk-word] [animation-duration:0.8s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-delay:0.18s] [animation-fill-mode:both]" data-cid="n57">
              talks
            </span>
            {" "}
            <span className="inline-block [filter:blur(0px)] [animation-name:mk-word] [animation-duration:0.8s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-delay:0.225s] [animation-fill-mode:both]" data-cid="n58">
              about
            </span>
            {" "}
            <span className="inline-block [filter:blur(0px)] [animation-name:mk-word] [animation-duration:0.8s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-delay:0.27s] [animation-fill-mode:both]" data-cid="n59">
              your
            </span>
            {" "}
            <span className="inline-block [filter:blur(0px)] [animation-name:mk-word] [animation-duration:0.8s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-delay:0.315s] [animation-fill-mode:both]" data-cid="n60">
              brand
            </span>
            {" "}
            <span className="inline-block text-primary [filter:blur(0px)] [animation-name:mk-word] [animation-duration:0.8s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-delay:0.36s] [animation-fill-mode:both]" data-cid="n61">
              —
            </span>
            {" "}
            <span className="inline-block text-primary [filter:blur(0px)] [animation-name:mk-word] [animation-duration:0.8s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-delay:0.405s] [animation-fill-mode:both]" data-cid="n62">
              and
            </span>
            {" "}
            <span className="inline-block text-primary [filter:blur(0px)] [animation-name:mk-word] [animation-duration:0.8s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-delay:0.45s] [animation-fill-mode:both]" data-cid="n63">
              fix
            </span>
            {" "}
            <span className="inline-block text-primary [filter:blur(0px)] [animation-name:mk-word] [animation-duration:0.8s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-delay:0.495s] [animation-fill-mode:both]" data-cid="n64">
              it
            </span>
          </h1>
          <p className="block mt-6 mx-auto text-muted-foreground text-xl leading-8 text-pretty [filter:blur(0px)] [animation-name:mk-rise] [animation-duration:0.9s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-delay:0.37s] [animation-fill-mode:both] max-w-2xl max-md:text-[1.125rem]" data-cid="n65">
            AutoSEO is the open-source AI visibility and SEO platform. Track what ChatGPT, Perplexity, Gemini, Claude and Google AI Overviews say about you, see which sources they trust, and close the gaps with a complete SEO suite and an AI agent that runs on your own Claude Code or Codex.
          </p>
          <div className="h-12 flex mt-9 justify-center items-center gap-3 [filter:blur(0px)] [animation-name:mk-rise] [animation-duration:0.9s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-delay:0.45s] [animation-fill-mode:both] max-md:h-27 max-md:flex-col max-md:items-stretch" data-cid="n66">
            <a className="flex px-6 rounded-full justify-center items-center gap-2 text-color-014 text-[0.9375rem] font-medium leading-[1.4375rem] whitespace-nowrap text-nowrap bg-color-015 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-3)_0px_1px_3px_0px,var(--clr-3)_0px_1px_2px_-1px] cursor-pointer h-12 hover:bg-clr-55" data-cid="n67" data-component="button" href="/signup">
              Start for $50/month
              <Icon9 cid={"n68"} />
            </a>
            <a className="border border-solid border-border flex px-6 rounded-full justify-center items-center gap-2 text-[0.9375rem] font-medium leading-[1.4375rem] whitespace-nowrap text-nowrap bg-color-001 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-9)_0px_1px_2px_0px] cursor-pointer h-12 hover:bg-surface-3" data-cid="n69" data-component="button" href="/self-hosting">
              Self-host for free
            </a>
          </div>
          <ul className="flex mt-6 flex-wrap justify-center items-center gap-y-2 gap-x-5 text-muted-foreground text-sm leading-5 [list-style-type:none] list-outside [filter:blur(0px)] [animation-name:mk-rise] [animation-duration:0.9s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-delay:0.53s] [animation-fill-mode:both]" data-cid="n70">
            {logos.map((d, i) => <Logo key={i} d={d} cids={Logo_cids[i]} />)}
          </ul>
          <div className="h-17 flex mt-10 mx-auto flex-col items-center gap-2.5 [filter:blur(0px)] [animation-name:mk-rise] [animation-duration:0.9s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-delay:0.61s] [animation-fill-mode:both] max-w-xl" data-cid="n77">
            <p className="block text-muted-foreground text-xs font-medium leading-4 tracking-[0.3px] uppercase" data-cid="n78">
              Or install it on your own server
            </p>
            <div className="h-10.5 border border-solid border-surface flex py-1 pr-1 pl-4 rounded-full items-center gap-2 text-color-003 bg-color-007 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-3)_0px_1px_3px_0px,var(--clr-3)_0px_1px_2px_-1px] max-w-full w-auto max-md:w-full" data-cid="n79">
              <code className="w-106 h-5 block min-w-0 rounded-[7.2px] overflow-auto [font-family:'Geist_Mono',_'Geist_Mono_Fallback'] text-sm leading-5 whitespace-nowrap text-nowrap max-md:w-[17.5625rem] max-md:h-[18.7px] max-md:text-[0.8125rem] max-md:leading-[1.1875rem]" data-cid="n80">
                <span className="inline text-color-005" data-cid="n81" aria-hidden="true">
                  {"$ "}
                </span>
                curl -fsSL https://autoseo.codext.de/install | bash
              </code>
              <button className="w-8 h-8 grid opacity-70 rounded-full items-center shrink-0 grid-rows-[32px] justify-items-center cursor-pointer grid-cols-[minmax(0,_1fr)] hover:bg-surface hover:opacity-[0.976238]" data-cid="n82" data-component="button" aria-label="Copy install command" title="Copy install command" type="button">
                <Icon10 cid={"n83"} />
                <span className="w-px h-px block absolute min-w-0 -m-px overflow-hidden whitespace-nowrap text-nowrap [clip-path:inset(50%)]" data-cid="n84" aria-live="polite" />
              </button>
            </div>
          </div>
        </div>
        <div className="block relative mt-20 mx-auto max-w-6xl max-md:mt-16" data-cid="n85">
          <div className="h-[791.5px] block absolute -top-10 -inset-x-10 [filter:blur(40px)] pointer-events-none max-md:h-[300.9px] md:max-lg:h-[549.5px]" style={{ backgroundImage: "radial-gradient(50% 50%, var(--clr-10), var(--clr-2) 70%)" }} data-cid="n86" aria-hidden="true" />
          <div className="h-[751.5px] border border-solid border-surface block relative p-10 rounded-[26.4px] overflow-hidden [background-size:auto,_auto,_auto] [background-position:0%_0%,_0%_0%,_0%_0%] [background-repeat:repeat,_repeat,_repeat] [background-clip:border-box,_border-box,_border-box] [background-origin:padding-box,_padding-box,_padding-box] [background-attachment:scroll,_scroll,_scroll] [background-blend-mode:normal,_normal,_normal] [-webkit-background-clip:border-box,_border-box,_border-box] max-md:h-[260.9px] max-md:p-3 md:max-lg:h-[509.5px] md:max-lg:p-6" style={{ backgroundImage: "radial-gradient(70% 90% at 85% 100%, var(--clr-11), var(--clr-2) 65%), radial-gradient(45% 60% at 10% 0px, var(--clr-12), var(--clr-2) 70%), linear-gradient(160deg, var(--foreground), var(--clr-13) 55%, var(--clr-14))" }} data-cid="n87">
            <div className="w-271.5 h-full block absolute top-0 left-0 opacity-60 [background-size:18px_18px] max-md:w-[21.3125rem] md:max-lg:w-179.5" style={{ backgroundImage: "radial-gradient(var(--surface) 1px, var(--clr-2) 1px)" }} data-cid="n88" aria-hidden="true" />
            <div className="w-259.5 h-[18.7375rem] flex absolute bottom-0 left-6 opacity-70 justify-between items-end pointer-events-none max-md:w-[18.3125rem] max-md:h-[103.5px] md:max-lg:w-167.5 md:max-lg:h-[12.6875rem]" data-cid="n89" aria-hidden="true">
              <span className="h-[4.6875rem] block [scale:1_0.362122] [animation-name:mk-eq] [animation-duration:2.4s] [animation-timing-function:ease-in-out] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[25.9px] max-lg:[scale:1_0.35] md:max-lg:h-[3.175rem] 2xl:[scale:1_0.454213]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n90" />
              <span className="h-[14.6125rem] block [scale:1_0.364351] [animation-name:mk-eq] [animation-duration:2.9s] [animation-timing-function:ease-in-out] [animation-delay:-0.23s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[5.05rem] max-lg:[scale:1_0.395813] md:max-lg:h-[158.3px] 2xl:[scale:1_0.352397]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n91" />
              <span className="h-[167.9px] block [scale:1_0.433247] [animation-name:mk-eq] [animation-duration:3.4s] [animation-timing-function:ease-in-out] [animation-delay:-0.46s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[3.625rem] max-lg:[scale:1_0.486723] md:max-lg:h-[113.7px] 2xl:[scale:1_0.369086]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n92" />
              <span className="h-[6.375rem] block [scale:1_0.521297] [animation-name:mk-eq] [animation-duration:3.9s] [animation-timing-function:ease-in-out] [animation-delay:-0.69s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[2.2rem] max-lg:[scale:1_0.58186] md:max-lg:h-[4.3125rem] 2xl:[scale:1_0.430139]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n93" />
              <span className="h-[16.3rem] block [scale:1_0.606018] [animation-name:mk-eq] [animation-duration:4.4s] [animation-timing-function:ease-in-out] [animation-delay:-0.92s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[5.625rem] max-lg:[scale:1_0.664799] md:max-lg:h-[11.0375rem] 2xl:[scale:1_0.506144]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n94" />
              <span className="h-[194.9px] block [scale:1_0.996105] [animation-name:mk-eq] [animation-duration:2.4s] [animation-timing-function:ease-in-out] [animation-delay:-1.15s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[67.3px] max-lg:[scale:1_0.99783] md:max-lg:h-[8.25rem] 2xl:[scale:1_0.925283]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n95" />
              <span className="h-[8.0625rem] block [scale:1_0.867625] [animation-name:mk-eq] [animation-duration:2.9s] [animation-timing-function:ease-in-out] [animation-delay:-1.38s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[44.5px] max-lg:[scale:1_0.791418] md:max-lg:h-[87.3px] 2xl:[scale:1_0.965079]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n96" />
              <span className="h-72 block [scale:1_0.594828] [animation-name:mk-eq] [animation-duration:3.4s] [animation-timing-function:ease-in-out] [animation-delay:-1.61s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[6.2125rem] max-lg:[scale:1_0.524489] md:max-lg:h-[194.9px] 2xl:[scale:1_0.736122]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n97" />
              <span className="h-[13.8625rem] block [scale:1_0.423449] [animation-name:mk-eq] [animation-duration:3.9s] [animation-timing-function:ease-in-out] [animation-delay:-1.84s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[4.7875rem] max-lg:[scale:1_0.390037] md:max-lg:h-[9.3875rem] 2xl:[scale:1_0.511703]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n98" />
              <span className="h-[155.9px] block [scale:1_0.359182] [animation-name:mk-eq] [animation-duration:4.4s] [animation-timing-function:ease-in-out] [animation-delay:-2.07s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[3.3625rem] max-lg:[scale:1_0.351262] md:max-lg:h-[105.5px] 2xl:[scale:1_0.394404]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n99" />
              <span className="h-[5.625rem] block [scale:1_0.350241] [animation-name:mk-eq] [animation-duration:2.4s] [animation-timing-function:ease-in-out] [animation-delay:-2.3s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[1.9375rem] max-lg:[scale:1_0.358838] md:max-lg:h-[60.9px] 2xl:[scale:1_0.400134]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n100" />
              <span className="h-[15.55rem] block [scale:1_0.696811] [animation-name:mk-eq] [animation-duration:2.9s] [animation-timing-function:ease-in-out] [animation-delay:-2.53s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[5.375rem] max-lg:[scale:1_0.784254] md:max-lg:h-[168.5px] 2xl:[scale:1_0.535399]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n101" />
              <span className="h-[182.9px] block [scale:1_0.98612] [animation-name:mk-eq] [animation-duration:3.4s] [animation-timing-function:ease-in-out] [animation-delay:-2.76s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[3.95rem] max-lg:[scale:1_0.998444] md:max-lg:h-[7.7375rem] 2xl:[scale:1_0.928344]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n102" />
              <span className="h-[7.3125rem] block [scale:1_0.95918] [animation-name:mk-eq] [animation-duration:3.9s] [animation-timing-function:ease-in-out] [animation-delay:-2.99s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[2.525rem] max-lg:[scale:1_0.925485] md:max-lg:h-[4.95rem] 2xl:[scale:1_0.994676]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n103" />
              <span className="h-[17.2375rem] block [scale:1_0.792134] [animation-name:mk-eq] [animation-duration:4.4s] [animation-timing-function:ease-in-out] [animation-delay:-3.22s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[95.3px] max-lg:[scale:1_0.735683] md:max-lg:h-[11.675rem] 2xl:[scale:1_0.883173]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n104" />
              <span className="h-[13.1125rem] block [scale:1_0.999045] [animation-name:mk-eq] [animation-duration:2.4s] [animation-timing-function:ease-in-out] [animation-delay:-3.45s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[72.5px] max-lg:[scale:1_0.979784] md:max-lg:h-[8.875rem] 2xl:[scale:1_0.969452]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n105" />
              <span className="h-36 block [scale:1_0.450995] [animation-name:mk-eq] [animation-duration:2.9s] [animation-timing-function:ease-in-out] [animation-delay:-3.68s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[49.7px] max-lg:[scale:1_0.399394] md:max-lg:h-[6.0875rem] 2xl:[scale:1_0.590055]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n106" />
              <span className="h-[4.875rem] block [scale:1_0.414305] [animation-name:mk-eq] [animation-duration:3.4s] [animation-timing-function:ease-in-out] [animation-delay:-3.91s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[1.6875rem] max-lg:[scale:1_0.462283] md:max-lg:h-[3.3rem] 2xl:[scale:1_0.36084]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n107" />
              <span className="h-[14.8rem] block [scale:1_0.769889] [animation-name:mk-eq] [animation-duration:3.9s] [animation-timing-function:ease-in-out] [animation-delay:-4.14s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[5.1125rem] max-lg:[scale:1_0.830276] md:max-lg:h-[10.025rem] 2xl:[scale:1_0.647209]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n108" />
              <span className="h-[170.9px] block [scale:1_0.977967] [animation-name:mk-eq] [animation-duration:4.4s] [animation-timing-function:ease-in-out] [animation-delay:-4.37s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[3.6875rem] max-lg:[scale:1_0.992413] md:max-lg:h-[115.7px] 2xl:[scale:1_0.929987]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n109" />
              <span className="h-[6.5625rem] block [scale:1_0.356093] [animation-name:mk-eq] [animation-duration:2.4s] [animation-timing-function:ease-in-out] [animation-delay:-4.6s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-9 max-lg:[scale:1_0.386474] md:max-lg:h-[4.4375rem] 2xl:[scale:1_0.36592]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n110" />
              <span className="h-[16.4875rem] block [scale:1_0.994369] [animation-name:mk-eq] [animation-duration:2.9s] [animation-timing-function:ease-in-out] [animation-delay:-4.83s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[91.1px] max-lg:[scale:1_0.999766] md:max-lg:h-[11.1625rem] 2xl:[scale:1_0.937724]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n111" />
              <span className="h-[197.9px] block [scale:1_0.626941] [animation-name:mk-eq] [animation-duration:3.4s] [animation-timing-function:ease-in-out] [animation-delay:-5.06s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[68.3px] max-lg:[scale:1_0.553642] md:max-lg:h-[8.375rem] 2xl:[scale:1_0.767866]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n112" />
              <span className="h-[8.25rem] block [scale:1_0.350015] [animation-name:mk-eq] [animation-duration:3.9s] [animation-timing-function:ease-in-out] [animation-delay:-5.29s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[45.5px] max-lg:[scale:1_0.354005] md:max-lg:h-[89.3px] 2xl:[scale:1_0.366926]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n113" />
              <span className="h-[18.175rem] block [scale:1_0.51318] [animation-name:mk-eq] [animation-duration:4.4s] [animation-timing-function:ease-in-out] [animation-delay:-5.52s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[6.275rem] max-lg:[scale:1_0.56571] md:max-lg:h-[12.3125rem] 2xl:[scale:1_0.432885]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n114" />
              <span className="h-[14.05rem] block [scale:1_0.984126] [animation-name:mk-eq] [animation-duration:2.4s] [animation-timing-function:ease-in-out] [animation-delay:-5.75s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[77.7px] max-lg:[scale:1_0.942286] md:max-lg:h-[152.3px] 2xl:[scale:1_0.993879]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n115" />
              <span className="h-[158.9px] block [scale:1_0.375572] [animation-name:mk-eq] [animation-duration:2.9s] [animation-timing-function:ease-in-out] [animation-delay:-5.98s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[54.9px] max-lg:[scale:1_0.414976] md:max-lg:h-[6.725rem] 2xl:[scale:1_0.350106]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n116" />
              <span className="h-[5.8125rem] block [scale:1_0.9769] [animation-name:mk-eq] [animation-duration:3.4s] [animation-timing-function:ease-in-out] [animation-delay:-6.21s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-8 max-lg:[scale:1_0.994707] md:max-lg:h-[3.9375rem] 2xl:[scale:1_0.908416]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n117" />
              <span className="h-[15.7375rem] block [scale:1_0.777187] [animation-name:mk-eq] [animation-duration:3.9s] [animation-timing-function:ease-in-out] [animation-delay:-6.44s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[5.4375rem] max-lg:[scale:1_0.712268] md:max-lg:h-[170.5px] 2xl:[scale:1_0.88173]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n118" />
              <span className="h-[185.9px] block [scale:1_0.390712] [animation-name:mk-eq] [animation-duration:4.4s] [animation-timing-function:ease-in-out] [animation-delay:-6.67s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-16 max-lg:[scale:1_0.369483] md:max-lg:h-[125.9px] 2xl:[scale:1_0.451496]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n119" />
              <span className="h-[7.5rem] block [scale:1_0.380485] [animation-name:mk-eq] [animation-duration:2.4s] [animation-timing-function:ease-in-out] [animation-delay:-6.9s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[2.5875rem] max-lg:[scale:1_0.433938] md:max-lg:h-[5.075rem] 2xl:[scale:1_0.350965]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n120" />
              <span className="h-[17.425rem] block [scale:1_0.836692] [animation-name:mk-eq] [animation-duration:2.9s] [animation-timing-function:ease-in-out] [animation-delay:-7.13s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[96.3px] max-lg:[scale:1_0.755103] md:max-lg:h-[11.8rem] 2xl:[scale:1_0.948205]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n121" />
              <span className="h-[13.3rem] block [scale:1_0.39784] [animation-name:mk-eq] [animation-duration:3.4s] [animation-timing-function:ease-in-out] [animation-delay:-7.36s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[73.5px] max-lg:[scale:1_0.440127] md:max-lg:h-36 2xl:[scale:1_0.354961]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n122" />
              <span className="h-[146.9px] block [scale:1_0.955809] [animation-name:mk-eq] [animation-duration:3.9s] [animation-timing-function:ease-in-out] [animation-delay:-7.59s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[50.7px] max-lg:[scale:1_0.980402] md:max-lg:h-[99.5px] 2xl:[scale:1_0.883033]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n123" />
              <span className="h-[5.0625rem] block [scale:1_0.876974] [animation-name:mk-eq] [animation-duration:4.4s] [animation-timing-function:ease-in-out] [animation-delay:-7.82s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-7 max-lg:[scale:1_0.829637] md:max-lg:h-[3.425rem] 2xl:[scale:1_0.945279]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n124" />
              <span className="h-60 block [scale:1_0.949947] [animation-name:mk-eq] [animation-duration:2.4s] [animation-timing-function:ease-in-out] [animation-delay:-8.05s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[5.175rem] max-lg:[scale:1_0.884987] md:max-lg:h-[10.15rem] 2xl:[scale:1_0.999764]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n125" />
              <span className="h-[173.9px] block [scale:1_0.73503] [animation-name:mk-eq] [animation-duration:2.9s] [animation-timing-function:ease-in-out] [animation-delay:-8.28s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[3.75rem] max-lg:[scale:1_0.819021] md:max-lg:h-[117.7px] 2xl:[scale:1_0.570443]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n126" />
              <span className="h-[6.75rem] block [scale:1_0.659682] [animation-name:mk-eq] [animation-duration:3.4s] [animation-timing-function:ease-in-out] [animation-delay:-8.51s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[37.3px] max-lg:[scale:1_0.584298] md:max-lg:h-[4.5625rem] 2xl:[scale:1_0.798428]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n127" />
              <span className="h-[16.675rem] block [scale:1_0.419057] [animation-name:mk-eq] [animation-duration:3.9s] [animation-timing-function:ease-in-out] [animation-delay:-8.74s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[5.7625rem] max-lg:[scale:1_0.461449] md:max-lg:h-[180.7px] 2xl:[scale:1_0.367415]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n128" />
              <span className="h-[200.9px] block [scale:1_0.934671] [animation-name:mk-eq] [animation-duration:4.4s] [animation-timing-function:ease-in-out] [animation-delay:-8.97s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[4.3375rem] max-lg:[scale:1_0.962824] md:max-lg:h-34 2xl:[scale:1_0.861438]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n129" />
              <span className="h-[8.4375rem] block [scale:1_0.424617] [animation-name:mk-eq] [animation-duration:2.4s] [animation-timing-function:ease-in-out] [animation-delay:-9.2s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[2.9125rem] max-lg:[scale:1_0.500631] md:max-lg:h-[91.3px] 2xl:[scale:1_0.353873]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n130" />
              <span className="h-[18.3625rem] block [scale:1_0.426644] [animation-name:mk-eq] [animation-duration:2.9s] [animation-timing-function:ease-in-out] [animation-delay:-9.43s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[101.5px] max-lg:[scale:1_0.382968] md:max-lg:h-[12.4375rem] 2xl:[scale:1_0.553969]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n131" />
              <span className="h-[14.2375rem] block [scale:1_0.965235] [animation-name:mk-eq] [animation-duration:3.4s] [animation-timing-function:ease-in-out] [animation-delay:-9.66s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[78.7px] max-lg:[scale:1_0.988666] md:max-lg:h-[154.3px] 2xl:[scale:1_0.886097]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n132" />
              <span className="h-[161.9px] block [scale:1_0.527963] [animation-name:mk-eq] [animation-duration:3.9s] [animation-timing-function:ease-in-out] [animation-delay:-9.89s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-14 max-lg:[scale:1_0.473941] md:max-lg:h-[6.85rem] 2xl:[scale:1_0.645416]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n133" />
              <span className="h-24 block [scale:1_0.438152] [animation-name:mk-eq] [animation-duration:4.4s] [animation-timing-function:ease-in-out] [animation-delay:-10.12s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[33.1px] max-lg:[scale:1_0.47939] md:max-lg:h-[4.0625rem] 2xl:[scale:1_0.382496]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n134" />
              <span className="h-[15.925rem] block [scale:1_0.895905] [animation-name:mk-eq] [animation-duration:2.4s] [animation-timing-function:ease-in-out] [animation-delay:-10.35s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-22 max-lg:[scale:1_0.809724] md:max-lg:h-[172.5px] 2xl:[scale:1_0.987917]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n135" />
              <span className="h-[188.9px] block [scale:1_0.998705] [animation-name:mk-eq] [animation-duration:2.9s] [animation-timing-function:ease-in-out] [animation-delay:-10.58s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[4.075rem] max-lg:[scale:1_0.997078] md:max-lg:h-32 2xl:[scale:1_0.956439]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n136" />
              <span className="h-[7.6875rem] block [scale:1_0.383867] [animation-name:mk-eq] [animation-duration:3.4s] [animation-timing-function:ease-in-out] [animation-delay:-10.81s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[42.5px] max-lg:[scale:1_0.420366] md:max-lg:h-[5.2rem] 2xl:[scale:1_0.35138]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n137" />
              <span className="h-[17.6125rem] block [scale:1_0.997131] [animation-name:mk-eq] [animation-duration:3.9s] [animation-timing-function:ease-in-out] [animation-delay:-11.04s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[97.3px] max-lg:[scale:1_0.985092] md:max-lg:h-[11.925rem] 2xl:[scale:1_0.99494]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n138" />
              <span className="h-[13.4875rem] block [scale:1_0.445846] [animation-name:mk-eq] [animation-duration:4.4s] [animation-timing-function:ease-in-out] [animation-delay:-11.27s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[74.5px] max-lg:[scale:1_0.410798] md:max-lg:h-[9.1375rem] 2xl:[scale:1_0.530646]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n139" />
              <span className="h-[149.9px] block [scale:1_0.48824] [animation-name:mk-eq] [animation-duration:2.4s] [animation-timing-function:ease-in-out] [animation-delay:-11.5s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[3.2375rem] max-lg:[scale:1_0.583211] md:max-lg:h-[101.5px] 2xl:[scale:1_0.375065]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n140" />
              <span className="h-[5.25rem] block [scale:1_0.390169] [animation-name:mk-eq] [animation-duration:2.9s] [animation-timing-function:ease-in-out] [animation-delay:-11.73s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[1.8125rem] max-lg:[scale:1_0.437539] md:max-lg:h-[3.55rem] 2xl:[scale:1_0.35079]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n141" />
              <span className="h-[15.175rem] block [scale:1_0.692625] [animation-name:mk-eq] [animation-duration:3.4s] [animation-timing-function:ease-in-out] [animation-delay:-11.96s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[83.9px] max-lg:[scale:1_0.61611] md:max-lg:h-[10.275rem] 2xl:[scale:1_0.827466]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n142" />
              <span className="h-[176.9px] block [scale:1_0.628225] [animation-name:mk-eq] [animation-duration:3.9s] [animation-timing-function:ease-in-out] [animation-delay:-12.19s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[3.8125rem] max-lg:[scale:1_0.695081] md:max-lg:h-[7.4875rem] 2xl:[scale:1_0.513206]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n143" />
              <span className="h-[6.9375rem] block [scale:1_0.940992] [animation-name:mk-eq] [animation-duration:4.4s] [animation-timing-function:ease-in-out] [animation-delay:-12.42s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[38.3px] max-lg:[scale:1_0.906407] md:max-lg:h-[75.1px] 2xl:[scale:1_0.983821]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n144" />
              <span className="h-[16.8625rem] block [scale:1_0.823391] [animation-name:mk-eq] [animation-duration:2.4s] [animation-timing-function:ease-in-out] [animation-delay:-12.65s] [animation-iteration-count:infinite] pointer-events-none w-px max-md:h-[5.825rem] max-lg:[scale:1_0.721517] md:max-lg:h-[182.7px] 2xl:[scale:1_0.95703]" style={{ backgroundImage: "linear-gradient(to top, var(--clr-2) 0%, var(--clr-15) 50%, var(--clr-16) 100%)" }} data-cid="n145" />
            </div>
            <figure className="h-full border border-solid border-border block relative rounded-[16.8px] overflow-hidden bg-color-001 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-17)_0px_0px_0px_1px,var(--clr-17)_0px_1px_2px_0px,var(--clr-18)_0px_24px_64px_-24px]" data-cid="n146">
              <div className="border-b border-solid border-b-border flex px-3.5 items-center gap-3 bg-surface-4 h-10 max-md:h-9" data-cid="n147" aria-hidden="true">
                <div className="flex gap-1.5" data-cid="n148">
                  <span className="w-2.5 h-2.5 block rounded-full bg-color-008" data-cid="n149" />
                  <span className="w-2.5 h-2.5 block rounded-full bg-color-010" data-cid="n150" />
                  <span className="w-2.5 h-2.5 block rounded-full bg-color-009" data-cid="n151" />
                </div>
                <div className="w-96 flex min-w-0 mx-auto px-3 rounded-[9.6px] justify-center items-center flex-1 gap-1.5 text-muted-foreground text-xs leading-4 bg-surface-5 h-6 max-w-sm max-md:w-[11.3125rem] max-md:text-[0.6875rem] max-md:leading-[1.0625rem]" data-cid="n152">
                  <Icon11 cid={"n153"} />
                  <span className="h-4 block overflow-hidden whitespace-nowrap text-nowrap max-md:h-[1.05rem]" data-cid="n154">
                    acme.autoseo.codext.de
                  </span>
                </div>
                <div className="block w-10" data-cid="n155" />
              </div>
              <img className="w-full block max-w-full overflow-clip aspect-[auto_1600/1000] align-middle text-clr-2 h-auto" data-cid="n156" data-component="image" alt="AutoSEO project dashboard with AI visibility score, mention rate, citation rate and competitor ranking across AI engines" height="1000" sizes="(min-width: 1152px) 1024px, calc(100vw - 3rem)" src="/assets/cloned/images/6f486b2d5fb5.png" srcSet="/assets/cloned/images/616f924f48bd.png 32w, /assets/cloned/images/eda7831055dc.png 48w, /assets/cloned/images/3432acd959e2.png 64w, /assets/cloned/images/c4ea6c0f8142.png 96w, /assets/cloned/images/0f779176ff7a.png 128w, /assets/cloned/images/68b3bbdcb494.png 256w, /assets/cloned/images/7524bbbbd25d.png 384w, /assets/cloned/images/c0f18a3b507e.png 640w, /assets/cloned/images/a1602b104735.png 750w, /assets/cloned/images/184b40ad7a4d.png 828w, /assets/cloned/images/884446a62c1d.webp 1080w, /assets/cloned/images/3d6ed71a9b68.webp 1200w, /assets/cloned/images/f0cfc9c74b99.png 1920w, /assets/cloned/images/7abadb608e5b.png 2048w, /assets/cloned/images/6f486b2d5fb5.png 3840w" width="1600" />
            </figure>
          </div>
          <div className="h-[13.425rem] border border-solid border-border block absolute top-[576.7px] -left-16 p-4 rounded-[21.6px] text-left bg-clr-19 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-20)_0px_24px_64px_-20px] [backdrop-filter:blur(8px)] [translate:0px_-5.40572px] [animation-name:mk-float] [animation-duration:7s] [animation-timing-function:ease-in-out] [animation-iteration-count:infinite] w-80 max-lg:hidden 2xl:[translate:0px_-1.22028px]" data-cid="n157" aria-hidden="true">
            <div className="h-4 flex justify-between items-center text-xs leading-4" data-cid="n158">
              <span className="block text-muted-foreground font-medium" data-cid="n159">
                Tracked prompt
              </span>
              <span className="flex items-center gap-1.5 text-primary font-medium" data-cid="n160">
                <span className="w-1.5 h-1.5 block rounded-full bg-color-004" data-cid="n161" />
                Live
              </span>
            </div>
            <p className="block mt-2 text-sm font-medium leading-5" data-cid="n162">
              “Which open-source tool tracks my brand in AI search?”
            </p>
            <div className="flex mt-3 py-2 px-2.5 rounded-xl items-center gap-2 text-xs leading-4 bg-surface-3" data-cid="n163">
              <span className="block text-muted-foreground" data-cid="n164">
                Answer from
              </span>
              <span className="block overflow-hidden font-semibold h-5" data-cid="n165">
                <span className="w-[5.0625rem] block [animation-name:mk-ticker] [animation-duration:12s] [animation-timing-function:cubic-bezier(0.65,_0,_0.35,_1)] [animation-iteration-count:infinite]" data-cid="n166">
                  <span className="block leading-5 h-5" data-cid="n167">
                    ChatGPT
                  </span>
                  <span className="block leading-5 h-5" data-cid="n168">
                    Perplexity
                  </span>
                  <span className="block leading-5 h-5" data-cid="n169">
                    Gemini
                  </span>
                  <span className="block leading-5 h-5" data-cid="n170">
                    Claude
                  </span>
                  <span className="block leading-5 whitespace-nowrap h-5" data-cid="n171">
                    AI Overviews
                  </span>
                  <span className="block leading-5 h-5" data-cid="n172">
                    ChatGPT
                  </span>
                </span>
              </span>
            </div>
            <dl className="grid mt-3 gap-2 grid-rows-[56.8px] grid-cols-3" data-cid="n173">
              {tileData.map((d, i) => <Tile key={i} d={d} cids={Tile_cids[i]} styles={Tile_styles[i]} />)}
            </dl>
          </div>
          <figure className="h-[401.5px] border-[6px] border-solid border-color-012 block absolute -right-14 -bottom-12 rounded-4xl overflow-hidden bg-color-012 shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-3)_0px_0px_0px_1px,var(--clr-21)_0px_24px_64px_-16px] w-48 max-lg:hidden max-lg:w-44" data-cid="n183">
            <img className="w-full block max-w-full rounded-[25.6px] overflow-clip aspect-[auto_780/1688] align-middle text-clr-2 h-auto" data-cid="n184" data-component="image" alt="AutoSEO AI visibility dashboard on a phone" height="1688" sizes="200px" src="/assets/cloned/images/cebdd1b70c8a.png" srcSet="/assets/cloned/images/1a8ca2ac717f.png 32w, /assets/cloned/images/0ac72f85c227.png 48w, /assets/cloned/images/655eb5babb4a.png 64w, /assets/cloned/images/c772f0513c97.png 96w, /assets/cloned/images/326722ab9e0f.png 128w, /assets/cloned/images/318d8efe0b83.webp 256w, /assets/cloned/images/9e12e44d30ff.png 384w, /assets/cloned/images/acd006acd5c8.png 640w, /assets/cloned/images/3dce8ab6358c.png 750w, /assets/cloned/images/4491c147389b.png 828w, /assets/cloned/images/7e8e4a9e963c.png 1080w, /assets/cloned/images/982854119e71.png 1200w, /assets/cloned/images/314501a8b23f.png 1920w, /assets/cloned/images/08219bfaf7ac.png 2048w, /assets/cloned/images/cebdd1b70c8a.png 3840w" width="780" />
          </figure>
        </div>
      </div>
    </section>
  );
}
