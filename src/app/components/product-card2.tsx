import type { ProductCard2Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type ProductCard2Data = {
  text3: string;
  title: string;
  description: string;
};
/** A product card. */
export default function ProductCard2({ d, cids, styles }: { d: ProductCard2Data; cids: string[]; styles: ProductCard2Styles }) {
  return (
    <div data-cid={cids[0]} className={cn("flex p-7 flex-col bg-color-007 [animation-name:mk-in] [animation-duration:0.75s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-fill-mode:backwards] max-md:p-6", styles.className)}>
      <dt data-cid={cids[1]} className="block mt-2 order-[2] text-color-006 text-sm font-medium leading-5">
        {d.title}
      </dt>
      <dd data-cid={cids[2]} className="block order-[1] text-5xl font-semibold leading-12 tracking-[-1.92px] max-md:text-4xl max-md:leading-10 max-md:tracking-[-1.44px]">
        <span data-cid={cids[3]} className="inline">
          {d.description}
        </span>
      </dd>
      <dd data-cid={cids[4]} className="border-t border-solid border-t-surface block mt-4 pt-3 order-[3] text-color-024 text-xs leading-4">
        {d.text3}
      </dd>
    </div>
  );
}
