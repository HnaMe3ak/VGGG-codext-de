import type { ListRow4Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type ListRow4Data = {
  text: string;
  text2: string;
  text3: string;
  text4: string;
};
/** A list row. */
export default function ListRow4({ d, cids, styles }: { d: ListRow4Data; cids: string[]; styles: ListRow4Styles }) {
  return (
    <li data-cid={cids[0]} className={cn("w-67 h-[29.3px] grid py-1.5 rounded-[9.6px] items-center gap-2 grid-rows-[17.3px] text-xs leading-[1.0625rem] [animation-name:mk-cycle] [animation-duration:8s] [animation-timing-function:ease-in-out] [animation-iteration-count:infinite] grid-cols-[1fr_4.5rem_2rem_5rem] max-md:w-[16.6875rem]", styles.className)}>
      <span data-cid={cids[1]} className="h-[17.3px] block overflow-hidden font-medium whitespace-nowrap text-nowrap">
        {d.text}
      </span>
      <span data-cid={cids[2]} className="flex items-center gap-1">
        <span data-cid={cids[3]} className="block rounded-full flex-1 overflow-hidden bg-surface-3 h-1.5">
          <span data-cid={cids[4]} className={cn("block rounded-full bg-color-018 h-full", styles.className2)} />
        </span>
        <span data-cid={cids[5]} className="block text-right w-8">
          {d.text2}
        </span>
      </span>
      <span data-cid={cids[6]} className={cn("block px-1 rounded-sm font-semibold text-center", styles.className3)}>
        {d.text3}
      </span>
      <span data-cid={cids[7]} className={cn("block overflow-hidden text-muted-foreground whitespace-nowrap text-nowrap", styles.className4)}>
        {d.text4}
      </span>
    </li>
  );
}
