import type { MediaTile9Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type MediaTile9Data = {
  text: string;
  text2: string;
  text3: string;
};
/** A media tile. */
export default function MediaTile9({ d, cids, styles }: { d: MediaTile9Data; cids: string[]; styles: MediaTile9Styles }) {
  return (
    <tr data-cid={cids[0]} className={cn("table-row align-middle [border-collapse:collapse] [border-spacing:2px]", styles.className)}>
      <th data-cid={cids[1]} className={cn("table-cell py-4 px-5 align-middle font-medium [border-collapse:collapse] [border-spacing:2px]", styles.className2)}>
        {d.text}
      </th>
      <td data-cid={cids[2]} className={cn("table-cell py-4 px-5 align-middle bg-color-013 [border-collapse:collapse] [border-spacing:2px]", styles.className3)}>
        <span data-cid={cids[3]} className={cn("flex gap-2.5 [border-collapse:collapse] [border-spacing:2px]", styles.className4)}>
          <svg data-cid={cids[4]} className="w-4 h-4 block mt-0.5 shrink-0 overflow-hidden align-middle text-primary [border-collapse:collapse] [border-spacing:2px]" data-component="icon" aria-hidden="true" fill="none" height="24" stroke="currentColor" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
          {d.text2}
        </span>
      </td>
      <td data-cid={cids[5]} className={cn("table-cell py-4 px-5 align-middle text-muted-foreground [border-collapse:collapse] [border-spacing:2px]", styles.className5)}>
        <span data-cid={cids[6]} className={cn("flex gap-2.5 [border-collapse:collapse] [border-spacing:2px]", styles.className6)}>
          <svg data-cid={cids[7]} className="w-4 h-4 block mt-0.5 shrink-0 overflow-hidden align-middle [border-collapse:collapse] [border-spacing:2px]" data-component="icon" aria-hidden="true" fill="none" height="24" stroke="currentColor" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14" />
          </svg>
          {d.text3}
        </span>
      </td>
    </tr>
  );
}
