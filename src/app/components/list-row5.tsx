import type { ListRow5Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type ListRow5Data = {
  text: string;
  text2: string;
};
/** A list row. */
export default function ListRow5({ d, cids, styles }: { d: ListRow5Data; cids: string[]; styles: ListRow5Styles }) {
  return (
    <li data-cid={cids[0]} className={cn("grid items-center gap-2 grid-rows-[17.3px] text-xs leading-[1.0625rem] grid-cols-[1fr_4rem_2.75rem]", styles.className)}>
      <span data-cid={cids[1]} className={cn("w-36 flex min-w-0 items-center gap-1.5 max-md:w-[8.9375rem]", styles.className2)}>
        <span data-cid={cids[2]} className={cn("w-2 h-2 block rounded-full shrink-0", styles.className3)} />
        <span data-cid={cids[3]} className={cn("block overflow-hidden whitespace-nowrap text-nowrap", styles.className4)}>
          {d.text}
        </span>
      </span>
      <span data-cid={cids[4]} className="block rounded-full overflow-hidden bg-surface-3 h-1.5">
        <span data-cid={cids[5]} className={cn("block rounded-full h-full", styles.className5)} />
      </span>
      <span data-cid={cids[6]} className="block font-semibold text-right">
        <span data-cid={cids[7]} className="inline">
          {d.text2}
        </span>
      </span>
    </li>
  );
}
