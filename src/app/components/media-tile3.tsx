import type { MediaTile3Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type MediaTile3Data = {
  text: string;
  text2: string;
};
/** A media tile. */
export default function MediaTile3({ d, cids, styles }: { d: MediaTile3Data; cids: string[]; styles: MediaTile3Styles }) {
  return (
    <li data-cid={cids[0]} className={cn("h-[2.275rem] border border-solid border-border flex py-2 px-2.5 rounded-xl items-center gap-2.5 text-xs leading-[1.125rem] bg-background", styles.className)}>
      <span data-cid={cids[1]} className="w-4 h-4 border border-solid border-border grid relative rounded-sm items-center shrink-0 justify-items-center">
        <span data-cid={cids[2]} className={cn("w-3.5 h-full grid absolute top-0 left-0 min-w-0 rounded-sm items-center grid-rows-[14px] justify-items-center text-color-001 bg-color-004 [animation-name:mk-appear] [animation-duration:8s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-iteration-count:infinite] [animation-fill-mode:backwards] grid-cols-[minmax(0,_1fr)]", styles.className2)}>
          <svg data-cid={cids[3]} className="w-3 h-3 block overflow-hidden align-middle" data-component="icon" aria-hidden="true" fill="none" height="24" stroke="currentColor" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </span>
      </span>
      <span data-cid={cids[4]} className={cn("h-[1.1125rem] block min-w-0 flex-1 overflow-hidden whitespace-nowrap text-nowrap", styles.className3)}>
        {d.text}
      </span>
      <span data-cid={cids[5]} className={cn("block py-0.5 px-1.5 rounded-sm shrink-0 text-[0.625rem] font-semibold leading-[0.875rem]", styles.className4)}>
        {d.text2}
      </span>
    </li>
  );
}
