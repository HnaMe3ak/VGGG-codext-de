import type { MediaTile8Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type MediaTile8Data = {
  description: string;
  text: string;
  text2: string;
};
/** A media tile. */
export default function MediaTile8({ d, cids, styles }: { d: MediaTile8Data; cids: string[]; styles: MediaTile8Styles }) {
  return (
    <li data-cid={cids[0]} className={cn("list-item p-4", styles.className)}>
      <p data-cid={cids[1]} className="block font-medium">
        {d.description}
      </p>
      <dl data-cid={cids[2]} className="block mt-2.5 text-sm leading-5">
        <div data-cid={cids[3]} className="block mb-2 py-2 px-3 rounded-xl bg-color-013">
          <dt data-cid={cids[4]} className="w-px h-px block absolute -m-px overflow-hidden whitespace-nowrap text-nowrap [clip-path:inset(50%)]">
            AutoSEO
          </dt>
          <dd data-cid={cids[5]} className={cn("flex gap-2.5", styles.className2)}>
            <svg data-cid={cids[6]} className="w-4 h-4 block min-w-0 mt-0.5 shrink-0 overflow-hidden align-middle text-primary" aria-hidden="true" fill="none" height="24" stroke="currentColor" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6 9 17l-5-5" />
            </svg>
            <span data-cid={cids[7]} className={cn("block min-w-0", styles.className3)}>
              <span data-cid={cids[8]} className="inline font-medium">
                AutoSEO:
              </span>
              {d.text}
            </span>
          </dd>
        </div>
        <div data-cid={cids[9]} className="block px-3 text-muted-foreground">
          <dt data-cid={cids[10]} className="w-px h-px block absolute -m-px overflow-hidden whitespace-nowrap text-nowrap [clip-path:inset(50%)]">
            Typical closed-source SaaS
          </dt>
          <dd data-cid={cids[11]} className={cn("flex gap-2.5", styles.className4)}>
            <svg data-cid={cids[12]} className="w-4 h-4 block min-w-0 mt-0.5 shrink-0 overflow-hidden align-middle" aria-hidden="true" fill="none" height="24" stroke="currentColor" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" />
            </svg>
            <span data-cid={cids[13]} className={cn("block min-w-0", styles.className5)}>
              <span data-cid={cids[14]} className="inline font-medium">
                Closed SaaS:
              </span>
              {d.text2}
            </span>
          </dd>
        </div>
      </dl>
    </li>
  );
}
