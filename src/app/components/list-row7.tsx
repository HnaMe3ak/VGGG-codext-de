import type { ListRow7Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type ListRow7Data = {
  href: string;
  label: string;
};
/** A list row. */
export default function ListRow7({ d, cids, styles }: { d: ListRow7Data; cids: string[]; styles: ListRow7Styles }) {
  return (
    <li data-cid={cids[0]} className={cn("h-8.5 list-item absolute min-w-0 [animation-name:mk-in] [animation-duration:0.75s] [animation-timing-function:cubic-bezier(0.2,_0.7,_0.2,_1)] [animation-fill-mode:backwards] max-lg:static", styles.className)}>
      <a data-cid={cids[1]} className="h-8.5 border border-solid border-surface-2 inline-flex py-2 px-3.5 items-center gap-3 text-color-006 [font-family:'Geist_Mono',_'Geist_Mono_Fallback'] text-xs leading-4 tracking-[1.68px] uppercase bg-foreground cursor-pointer hover:border-clr-56 hover:text-color-001 hover:[text-decoration-color:var(--color-001)]" data-component="button" href={d.href}>
        <span data-cid={cids[2]} className="w-1.5 h-1.5 block rounded-full bg-color-005" aria-hidden="true" />
        {d.label}
      </a>
    </li>
  );
}
