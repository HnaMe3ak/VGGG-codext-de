import type { ListRow3Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type ListRow3Data = {
  text: string;
  text2: string;
  text3: string;
  text4: string;
  text5: string;
};
/** A list row. */
export default function ListRow3({ d, cids, styles }: { d: ListRow3Data; cids: string[]; styles: ListRow3Styles }) {
  return (
    <li data-cid={cids[0]} className={cn("w-67 h-9 grid mb-1 p-1.5 rounded-xl items-center gap-2.5 grid-rows-[24px] text-xs leading-4 [animation-name:mk-cycle] [animation-duration:8s] [animation-timing-function:ease-in-out] [animation-iteration-count:infinite] grid-cols-[1.5rem_1fr_auto_2rem] max-md:w-[16.6875rem]", styles.className)}>
      <span data-cid={cids[1]} className={cn("w-6 h-6 grid rounded-[9.6px] items-center shrink-0 grid-rows-[24px] justify-items-center text-color-001 text-[0.625rem] font-bold leading-[0.8125rem] grid-cols-[minmax(0,_1fr)]", styles.className2)}>
        {d.text}
      </span>
      <span data-cid={cids[2]} className={cn("flex min-w-0 items-center gap-1.5", styles.className3)}>
        <span data-cid={cids[3]} className={cn("block overflow-hidden font-medium whitespace-nowrap text-nowrap", styles.className4)}>
          {d.text2}
        </span>
        <span data-cid={cids[4]} className={cn("block px-1 rounded-sm text-[0.625rem] font-semibold leading-[0.8125rem]", styles.className5)}>
          {d.text3}
        </span>
      </span>
      <span data-cid={cids[5]} className="border border-solid border-border block py-0.5 px-1.5 rounded-[9.6px] text-muted-foreground text-[0.625rem] leading-[0.875rem]">
        {d.text4}
      </span>
      <span data-cid={cids[6]} className="block font-semibold text-right">
        {d.text5}
      </span>
    </li>
  );
}
