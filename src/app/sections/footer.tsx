import Icon24 from "../svgs/svg-icon24";
import Icon2 from "../svgs/svg-icon2";
import ListRow8 from "../components/list-row8";
import ListRow9 from "../components/list-row9";
import ListRow10 from "../components/list-row10";
import ListRow11 from "../components/list-row11";
import { ListRow8_cids, ListRow9_cids, ListRow10_cids, ListRow10_cids2, ListRow11_cids, ListRow11_cids2, ListRow10_cids3 } from "../_cids";
import { ListRow8_styles, ListRow9_styles, ListRow10_styles, ListRow10_styles2, ListRow11_styles, ListRow11_styles2, ListRow10_styles3 } from "../_styles";
import { listRow8Data as listRow8DataContent, listRow9Data as listRow9DataContent, listRow10Data as listRow10DataContent, listRow10Data2 as listRow10Data2Content, listRow11Data as listRow11DataContent, listRow11Data2 as listRow11Data2Content, listRow10Data3 as listRow10Data3Content } from "../content";
/** Site footer. */
export default function Footer({ listRow8Data = listRow8DataContent, listRow9Data = listRow9DataContent, listRow10Data = listRow10DataContent, listRow10Data2 = listRow10Data2Content, listRow11Data = listRow11DataContent, listRow11Data2 = listRow11Data2Content, listRow10Data3 = listRow10Data3Content } = {}) {
  return (
    <footer className="h-308 border-t border-solid border-t-surface block relative overflow-hidden text-color-002 bg-color-025 max-md:h-711 md:max-lg:h-552" data-cid="n1678">
      <div className="h-full block absolute top-0 inset-x-0 [background-size:18px_18px] pointer-events-none" style={{ backgroundImage: "radial-gradient(var(--surface) 1px, var(--clr-2) 1px)", maskImage: "linear-gradient(var(--clr-7), var(--clr-2) 40%)" }} data-cid="n1679" aria-hidden="true" />
      <div className="h-full block relative py-16 px-8 mx-auto w-full max-w-7xl max-md:py-14 max-md:px-4 md:max-lg:px-6" data-cid="n1680">
        <div className="border-b border-solid border-b-surface flex pb-10 justify-between items-start gap-8 max-lg:flex-col max-lg:[justify-content:initial] max-lg:[align-items:initial]" data-cid="n1681">
          <div className="w-full block max-w-md" data-cid="n1682">
            <a className="h-7 inline-flex rounded-[9.6px] items-center gap-2 font-semibold tracking-[-0.4px] cursor-pointer" data-cid="n1683" data-component="link" href="/">
              <Icon24 cid={"n1684"} />
              <span className="block text-[1.0625rem] leading-[1.5625rem]" data-cid="n1685">
                AutoSEO
              </span>
            </a>
            <p className="block mt-4 text-muted text-[0.875rem]" data-cid="n1686">
              The open-source AI visibility and SEO platform. Track, understand and improve how AI search talks about your brand.
            </p>
          </div>
          <div className="flex items-start gap-10 max-md:flex-col max-md:gap-5 max-md:[align-items:initial]" data-cid="n1687">
            <address className="h-18 block text-muted text-[0.875rem]" data-cid="n1688">
              Codext GmbH
              <br className="inline" data-cid="n1689" />
              Frankenstraße 10
              <br className="inline" data-cid="n1690" />
              74549 Wolpertshausen, Deutschland
            </address>
            <div className="h-9 flex flex-wrap items-center gap-3" data-cid="n1691">
              <a className="border border-solid border-surface flex px-4 rounded-full items-center gap-2 text-sm font-medium leading-5 bg-foreground cursor-pointer h-9 hover:bg-clr-58" data-cid="n1692" data-component="button" href="https://github.com/codextde/autoseo" rel="noopener" target="_blank">
                <Icon2 cid={"n1693"} />
                Star on GitHub
              </a>
              <div className="border border-solid border-surface flex p-0.5 rounded-full items-center bg-foreground" data-cid="n1694" aria-label="Language" role="group">
                <span className="block py-1 px-2.5 rounded-full text-color-025 text-xs font-semibold leading-4 bg-color-002" data-cid="n1695" aria-current="true" lang="en">
                  EN
                  <span className="w-px h-px block absolute -m-px overflow-hidden whitespace-nowrap text-nowrap [clip-path:inset(50%)]" data-cid="n1696">
                    {" (English)"}
                  </span>
                </span>
                <a className="h-6 block py-1 px-2.5 rounded-full text-muted text-xs font-semibold leading-4 cursor-pointer hover:text-color-002 hover:[text-decoration-color:var(--color-002)]" data-cid="n1697" data-component="link" href="/de" hrefLang="de" lang="de">
                  DE
                  <span className="w-px h-px block absolute -m-px overflow-hidden whitespace-nowrap text-nowrap [clip-path:inset(50%)]" data-cid="n1698">
                    {" (Deutsch)"}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="grid mt-12 gap-y-12 gap-x-8 grid-rows-[822px] grid-cols-7 max-md:grid-rows-[774px_710px_400px_162px] max-md:grid-cols-2 md:max-lg:grid-rows-[774px_638px_162px] md:max-lg:grid-cols-3" data-cid="n1699">
          <nav className="block" data-cid="n1700" data-component="nav" aria-label="Product">
            <h2 className="block text-sm font-semibold leading-5" data-cid="n1701" data-component="heading">
              Product
            </h2>
            <ul className="block mt-4 [list-style-type:none] list-outside" data-cid="n1702">
              {listRow8Data.map((d, i) => <ListRow8 key={i} d={d} cids={ListRow8_cids[i]} styles={ListRow8_styles[i]} />)}
            </ul>
          </nav>
          <nav className="h-205.5 block max-lg:h-193.5" data-cid="n1747" data-component="nav" aria-label="AI platforms">
            <h2 className="block text-sm font-semibold leading-5" data-cid="n1748" data-component="heading">
              AI platforms
            </h2>
            <ul className="block mt-4 [list-style-type:none] list-outside" data-cid="n1749">
              {listRow9Data.map((d, i) => <ListRow9 key={i} d={d} cids={ListRow9_cids[i]} styles={ListRow9_styles[i]} />)}
            </ul>
          </nav>
          <nav className="h-205.5 block max-md:h-177.5 md:max-lg:h-193.5" data-cid="n1780" data-component="nav" aria-label="Solutions">
            <h2 className="block text-sm font-semibold leading-5" data-cid="n1781" data-component="heading">
              Solutions
            </h2>
            <ul className="block mt-4 [list-style-type:none] list-outside" data-cid="n1782">
              {listRow10Data.map((d, i) => <ListRow10 key={i} d={d} cids={ListRow10_cids[i]} styles={ListRow10_styles[i]} />)}
            </ul>
          </nav>
          <nav className="block" data-cid="n1809" data-component="nav" aria-label="Integrations">
            <h2 className="block text-sm font-semibold leading-5" data-cid="n1810" data-component="heading">
              Integrations
            </h2>
            <ul className="block mt-4 [list-style-type:none] list-outside" data-cid="n1811">
              {listRow10Data2.map((d, i) => <ListRow10 key={i} d={d} cids={ListRow10_cids2[i]} styles={ListRow10_styles2[i]} />)}
            </ul>
          </nav>
          <nav className="h-205.5 block max-md:h-100 md:max-lg:h-159.5" data-cid="n1848" data-component="nav" aria-label="Resources">
            <h2 className="block text-sm font-semibold leading-5" data-cid="n1849" data-component="heading">
              Resources
            </h2>
            <ul className="block mt-4 [list-style-type:none] list-outside" data-cid="n1850">
              {listRow11Data.map((d, i) => <ListRow11 key={i} d={d} cids={ListRow11_cids[i]} styles={ListRow11_styles[i]} />)}
            </ul>
          </nav>
          <nav className="h-205.5 block max-md:h-100 md:max-lg:h-159.5" data-cid="n1873" data-component="nav" aria-label="Company">
            <h2 className="block text-sm font-semibold leading-5" data-cid="n1874" data-component="heading">
              Company
            </h2>
            <ul className="block mt-4 [list-style-type:none] list-outside" data-cid="n1875">
              {listRow11Data2.map((d, i) => <ListRow11 key={i} d={d} cids={ListRow11_cids2[i]} styles={ListRow11_styles2[i]} />)}
            </ul>
          </nav>
          <nav className="block" data-cid="n1898" data-component="nav" aria-label="Legal">
            <h2 className="block text-sm font-semibold leading-5" data-cid="n1899" data-component="heading">
              Legal
            </h2>
            <ul className="block mt-4 [list-style-type:none] list-outside" data-cid="n1900">
              {listRow10Data3.map((d, i) => <ListRow10 key={i} d={d} cids={ListRow10_cids3[i]} styles={ListRow10_styles3[i]} />)}
            </ul>
          </nav>
        </div>
        <div className="border-t border-solid border-t-surface flex mt-12 pt-6 justify-between items-center gap-3 text-muted text-sm leading-5 max-md:flex-col max-md:[justify-content:initial] max-md:[align-items:initial]" data-cid="n1909">
          <p className="h-5 block max-lg:h-10" data-cid="n1910">
            {"© 2026 "}
            <a className="inline cursor-pointer hover:text-color-002 hover:[text-decoration-color:var(--color-002)]" data-cid="n1911" data-component="link" href="https://www.codext.de/" rel="noopener" target="_blank">
              Codext GmbH
            </a>
            . AutoSEO is open source under the MIT license.
          </p>
          <p className="flex flex-wrap items-center gap-y-1 gap-x-4" data-cid="n1912">
            <button className="block text-center cursor-pointer hover:text-color-002 hover:[text-decoration-color:var(--color-002)] hover:underline" data-cid="n1913" data-component="button" type="button">
              Privacy choices
            </button>
            <span className="block" data-cid="n1914">
              Made by Codext GmbH in Germany
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
