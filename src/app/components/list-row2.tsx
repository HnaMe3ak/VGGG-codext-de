import type { ListRow2Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type ListRow2Data = {
  text: string;
  text2: string;
  text3: string;
};
/** A list row. */
export default function ListRow2({ d, cids, styles }: { d: ListRow2Data; cids: string[]; styles: ListRow2Styles }) {
  return (
    <li data-cid={cids[0]} className={cn("w-67 h-7 grid p-1.5 rounded-xl items-center gap-2.5 grid-rows-[16px] text-xs leading-4 [animation-name:mk-cycle] [animation-duration:8s] [animation-timing-function:ease-in-out] [animation-iteration-count:infinite] grid-cols-[1.25rem_5.5rem_1fr_2.5rem] max-md:w-[16.6875rem]", styles.className)}>
      <span data-cid={cids[1]} className="block text-muted-foreground [font-family:'Geist_Mono',_'Geist_Mono_Fallback']">
        {d.text}
      </span>
      <span data-cid={cids[2]} className="w-22 flex min-w-0 items-center gap-1.5 font-medium">
        <span data-cid={cids[3]} className="block overflow-hidden whitespace-nowrap text-nowrap">
          {d.text2}
        </span>
      </span>
      <span data-cid={cids[4]} className="block rounded-full overflow-hidden bg-surface-3 h-2">
        <span data-cid={cids[5]} className={cn("block rounded-full bg-color-020 h-full", styles.className2)} />
      </span>
      <span data-cid={cids[6]} className="block font-semibold text-right">
        {d.text3}
      </span>
    </li>
  );
}
