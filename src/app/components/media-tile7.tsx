import type { MediaTile7Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type MediaTile7Data = {
  text: string;
};
/** A media tile. */
export default function MediaTile7({ d, cids, styles }: { d: MediaTile7Data; cids: string[]; styles: MediaTile7Styles }) {
  return (
    <li data-cid={cids[0]} className={cn("flex gap-3 text-[0.875rem]", styles.className)}>
      <svg data-cid={cids[1]} className="w-4 h-4 block mt-1 shrink-0 overflow-hidden align-middle text-primary" data-component="icon" aria-hidden="true" fill="none" height="24" stroke="currentColor" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6 9 17l-5-5" />
      </svg>
      <span data-cid={cids[2]} className="block">
        {d.text}
      </span>
    </li>
  );
}
