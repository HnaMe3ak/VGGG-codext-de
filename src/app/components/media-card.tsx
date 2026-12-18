import type { ReactNode } from "react";
import type { MediaCardStyles } from "../_styles";
import { cn } from "../../lib/utils";
export type MediaCardData = {
  icon: ReactNode;
  title: string;
  description: string;
};
/** A card with media + heading. */
export default function MediaCard({ d, cids, styles }: { d: MediaCardData; cids: string[]; styles: MediaCardStyles }) {
  return (
    <li data-cid={cids[0]} className={cn("flex gap-4 [animation-name:mk-in] [animation-duration:0.75s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-fill-mode:backwards]", styles.className)}>
      <span data-cid={cids[1]} className="w-10 h-10 grid rounded-[16.8px] items-center shrink-0 grid-rows-[40px] justify-items-center text-primary bg-accent grid-cols-[minmax(0,_1fr)]">
        <svg data-cid={cids[2]} className="w-5 h-5 block overflow-hidden align-middle" data-component="icon" aria-hidden="true" fill="none" height="24" stroke="currentColor" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{d.icon}</svg>
      </span>
      <div data-cid={cids[3]} className={cn("w-[364.7px] block min-w-0 flex-1 max-md:w-[17.9375rem] md:max-lg:w-73", styles.className2)}>
        <h3 data-cid={cids[4]} className="block font-semibold tracking-[-0.4px]" data-component="heading">
          {d.title}
        </h3>
        <p data-cid={cids[5]} className="block mt-1 text-muted-foreground text-[0.875rem]">
          {d.description}
        </p>
      </div>
    </li>
  );
}
