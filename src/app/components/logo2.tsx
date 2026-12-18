import type { Logo2Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type Logo2Data = {
  text: string;
};
/** A logo. */
export default function Logo2({ d, cids, styles }: { d: Logo2Data; cids: string[]; styles: Logo2Styles }) {
  return (
    <li data-cid={cids[0]} className={cn("w-67 h-[1.05rem] flex items-center gap-2 text-muted-foreground text-[0.6875rem] leading-[1.0625rem] [animation-name:mk-appear] [animation-duration:8s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-iteration-count:infinite] [animation-fill-mode:backwards] max-md:w-[16.6875rem]", styles.className)}>
      <svg data-cid={cids[1]} className="w-3 h-3 block overflow-hidden align-middle text-color-026 [animation-name:spin] [animation-duration:1s] [animation-timing-function:linear] [animation-iteration-count:infinite]" data-component="icon" aria-hidden="true" fill="none" height="24" stroke="currentColor" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12a9 9 0 1 1-6.219-8.56" />
      </svg>
      {d.text}
    </li>
  );
}
