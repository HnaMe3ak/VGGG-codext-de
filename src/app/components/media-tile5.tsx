import type { MediaTile5Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type MediaTile5Data = {
  href: string;
  label: string;
  label2: string;
};
/** A media tile. */
export default function MediaTile5({ d, cids, styles }: { d: MediaTile5Data; cids: string[]; styles: MediaTile5Styles }) {
  return (
    <li data-cid={cids[0]} className={cn("list-item bg-color-001 [animation-name:mk-in] [animation-duration:0.75s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-fill-mode:backwards]", styles.className)}>
      <a data-cid={cids[1]} className="flex p-6 flex-col cursor-pointer h-full hover:bg-clr-57" data-component="link" href={d.href}>
        <span data-cid={cids[2]} className={cn("flex justify-between items-start gap-3 font-semibold tracking-[-0.4px]", styles.className2)}>
          {d.label}
          <svg data-cid={cids[3]} className="w-4 h-4 block mt-0.5 shrink-0 overflow-hidden align-middle text-muted-foreground focus:[outline-style:auto] focus:outline-[5px]" data-component="icon" aria-hidden="true" fill="none" height="24" stroke="currentColor" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </span>
        <span data-cid={cids[4]} className="block mt-2 text-muted-foreground text-[0.875rem]">
          {d.label2}
        </span>
      </a>
    </li>
  );
}
