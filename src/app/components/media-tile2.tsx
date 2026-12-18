import type { MediaTile2Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type MediaTile2Data = {
  text: string;
  description: string;
  description2: string;
};
/** A media tile. */
export default function MediaTile2({ d, cids, styles }: { d: MediaTile2Data; cids: string[]; styles: MediaTile2Styles }) {
  return (
    <li data-cid={cids[0]} className="flex pr-6 items-start gap-3 max-lg:pr-0">
      <span data-cid={cids[1]} className="w-8 h-8 grid rounded-full items-center shrink-0 grid-rows-[32px] justify-items-center text-color-021 text-sm font-semibold leading-5 bg-color-004 grid-cols-[minmax(0,_1fr)]">
        {d.text}
      </span>
      <div data-cid={cids[2]} className="w-[187.5px] h-full block min-w-0 flex-1 max-md:w-[15.5625rem] md:max-lg:w-[17.0625rem]">
        <p data-cid={cids[3]} className="flex items-center gap-2 font-semibold">
          {d.description}
          <svg data-cid={cids[4]} className={cn("w-4 h-4 block opacity-60 overflow-hidden align-middle max-lg:hidden", styles.className)} data-component="icon" aria-hidden="true" fill="none" height="24" stroke="currentColor" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </p>
        <p data-cid={cids[5]} className="block opacity-80 mt-0.5 text-sm leading-5">
          {d.description2}
        </p>
      </div>
    </li>
  );
}
