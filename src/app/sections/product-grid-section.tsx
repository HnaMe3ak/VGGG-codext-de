import ProductCard from "../components/product-card";
import MediaTile2, { type MediaTile2Data } from "../components/media-tile2";
import { ProductCard_cids, MediaTile2_cids } from "../_cids";
import { ProductCard_styles, MediaTile2_styles } from "../_styles";
import { products as productsContent } from "../content";
const MediaTile2_data: MediaTile2Data[] = [
    { text: "1", description: "Measure", description2: "Daily answers from 16 AI engines" },
    { text: "2", description: "Understand", description2: "Competitors, sentiment and sources" },
    { text: "3", description: "Improve", description2: "Tasks, content and technical fixes" }
];
/** Product Grid section. */
export default function ProductGridSection({ products = productsContent, mediaTile2Data = MediaTile2_data } = {}) {
  return (
    <section className="block py-28 max-md:py-20" data-cid="n268" aria-labelledby="problem-title">
      <div className="block mx-auto px-8 w-full max-w-6xl max-md:px-4 md:max-lg:px-6" data-cid="n269">
        <div className="w-full block max-w-3xl" data-cid="n270">
          <p className="block text-primary text-sm font-semibold leading-5 tracking-[0.35px] uppercase" data-cid="n271">
            Why generative engine optimization
          </p>
          <h2 className="block mt-3 text-[2.75rem] font-semibold leading-[3rem] tracking-[-1.1px] text-balance max-md:text-3xl max-md:leading-9 max-md:tracking-[-0.75px] md:max-lg:text-4xl md:max-lg:leading-10 md:max-lg:tracking-[-0.9px]" data-cid="n272" data-component="heading" id="problem-title">
            Search is turning into answers. Most brands can't see what's being said.
          </h2>
          <p className="block mt-4 text-muted-foreground text-lg leading-7 text-pretty" data-cid="n273">
            People now ask AI assistants which product to buy, which agency to hire, which tool to try. The answer names a few brands, cites a few pages — and classic SEO tools are blind to all of it.
          </p>
        </div>
        <div className="w-full grid mt-12 gap-4 grid-rows-[246px] max-md:grid-rows-[238px_210px_210px] md:max-lg:grid-rows-[330px] grid-cols-1 md:grid-cols-3" data-cid="n274">
          {products.map((d, i) => <ProductCard key={i} d={d} cids={ProductCard_cids[i]} styles={ProductCard_styles[i]} />)}
        </div>
        <div className="border border-solid border-border block mt-4 p-8 rounded-[21.6px] text-background bg-foreground [animation-name:mk-in] [animation-duration:0.75s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-fill-mode:backwards] max-md:p-6" data-cid="n287">
          <h3 className="block opacity-80 text-sm font-semibold leading-5 tracking-[0.35px] uppercase" data-cid="n288" data-component="heading">
            AutoSEO closes the loop
          </h3>
          <ol className="grid mt-5 grid-rows-[66px] [list-style-type:none] list-outside grid-cols-[repeat(auto-fit,_minmax(255px,_1fr))] max-lg:gap-5 max-md:grid-rows-[46px_46px_46px_46px] md:max-lg:grid-rows-[46px_46px]" data-cid="n289">
            {mediaTile2Data.map((d, i) => <MediaTile2 key={i} d={d} cids={MediaTile2_cids[i]} styles={MediaTile2_styles[i]} />)}
            <li className="flex pr-6 items-start gap-3 max-lg:pr-0" data-cid="n308">
              <span className="w-8 h-8 grid rounded-full items-center shrink-0 grid-rows-[32px] justify-items-center text-color-021 text-sm font-semibold leading-5 bg-color-004 grid-cols-[minmax(0,_1fr)]" data-cid="n309">
                4
              </span>
              <div className="w-[187.5px] h-full block min-w-0 flex-1 max-md:w-[15.5625rem] md:max-lg:w-[17.0625rem]" data-cid="n310">
                <p className="flex items-center gap-2 font-semibold" data-cid="n311">
                  Report
                </p>
                <p className="block opacity-80 mt-0.5 text-sm leading-5" data-cid="n312">
                  White-label decks for every client
                </p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
