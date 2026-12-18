import type { ProductCardStyles } from "../_styles";
import { cn } from "../../lib/utils";
export type ProductCardData = {
  text: string;
  title: string;
  description: string;
};
/** A product card. */
export default function ProductCard({ d, cids, styles }: { d: ProductCardData; cids: string[]; styles: ProductCardStyles }) {
  return (
    <div data-cid={cids[0]} className={cn("border border-solid border-border block p-7 rounded-[21.6px] bg-color-001 [animation-name:mk-in] [animation-duration:0.75s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-fill-mode:backwards] max-md:p-6", styles.className)}>
      <span data-cid={cids[1]} className="inline text-muted-foreground [font-family:'Geist_Mono',_'Geist_Mono_Fallback'] text-sm leading-5">
        {d.text}
      </span>
      <h3 data-cid={cids[2]} className="block mt-4 text-lg font-semibold leading-7 tracking-[-0.45px]" data-component="heading">
        {d.title}
      </h3>
      <p data-cid={cids[3]} className="block mt-2 text-muted-foreground text-[0.9375rem] leading-7">
        {d.description}
      </p>
    </div>
  );
}
