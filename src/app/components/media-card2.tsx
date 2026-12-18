import type { MediaCard2Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type MediaCard2Data = {
  title: string;
  description: string;
};
/** A card with media + heading. */
export default function MediaCard2({ d, cids, styles }: { d: MediaCard2Data; cids: string[]; styles: MediaCard2Styles }) {
  return (
    <details data-cid={cids[0]} className={cn("block px-6 max-md:px-5", styles.className)}>
      <summary data-cid={cids[1]} className={cn("flex py-5 rounded-[9.6px] justify-between items-start gap-6 font-medium text-left cursor-pointer", styles.className2)}>
        <h3 data-cid={cids[2]} className={cn("block text-[1rem]", styles.className3)} data-component="heading">
          {d.title}
        </h3>
        <svg data-cid={cids[3]} className="w-5 h-5 block mt-0.5 shrink-0 overflow-hidden align-middle text-muted-foreground focus:[outline-style:auto] focus:outline-[5px]" data-component="icon" aria-hidden="true" fill="none" height="24" stroke="currentColor" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14" />
          <path d="M12 5v14" />
        </svg>
      </summary>
      <p data-cid={cids[4]} className="block -mt-1 pb-5 text-muted-foreground text-[0.9375rem] leading-7 text-pretty">
        {d.description}
      </p>
    </details>
  );
}
