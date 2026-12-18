import type { MediaTile4Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type MediaTile4Data = {
  text: string;
};
/** A media tile. */
export default function MediaTile4({ d, cids, styles }: { d: MediaTile4Data; cids: string[]; styles: MediaTile4Styles }) {
  return (
    <li data-cid={cids[0]} className={cn("flex gap-3 text-[0.9375rem]", styles.className)}>
      <span data-cid={cids[1]} className="w-5 h-5 grid mt-0.5 rounded-full items-center shrink-0 grid-rows-[20px] justify-items-center text-primary bg-accent grid-cols-[minmax(0,_1fr)]">
        <svg data-cid={cids[2]} className="w-3.5 h-3.5 block overflow-hidden align-middle" data-component="icon" aria-hidden="true" fill="none" height="24" stroke="currentColor" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </span>
      <span data-cid={cids[3]} className="block">
        {d.text}
      </span>
    </li>
  );
}
