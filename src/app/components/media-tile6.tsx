import type { MediaTile6Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type MediaTile6Data = {
  text: string;
};
/** A media tile. */
export default function MediaTile6({ d, cids, styles }: { d: MediaTile6Data; cids: string[]; styles: MediaTile6Styles }) {
  return (
    <li data-cid={cids[0]} className={cn("flex gap-3 text-color-011 text-[0.9375rem]", styles.className)}>
      <svg data-cid={cids[1]} className="w-5 h-5 block mt-0.5 shrink-0 overflow-hidden align-middle text-color-005" data-component="icon" aria-hidden="true" fill="none" height="24" stroke="currentColor" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6 9 17l-5-5" />
      </svg>
      {d.text}
    </li>
  );
}
