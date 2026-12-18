import type { ListRowStyles } from "../_styles";
import { cn } from "../../lib/utils";
export type ListRowData = {
  kind?: string;
  href: string;
  label: string;
  label2: string;
  label3: string;
};
/** A list row. */
export default function ListRow({ d, cids, styles }: { d: ListRowData; cids: string[]; styles: ListRowStyles }) {
  return (
    <li data-cid={cids[0]} className={cn("list-item", styles.className)}>
      <a data-cid={cids[1]} className={cn("border border-solid border-border inline-flex py-1.5 pr-4 pl-1.5 rounded-full items-center gap-2.5 text-sm font-medium leading-5 whitespace-nowrap text-nowrap bg-background shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-9)_0px_1px_2px_0px] cursor-pointer hover:bg-surface-3", styles.className2)} data-component={d.kind} href={d.href}>
        <span data-cid={cids[2]} className="w-7 h-7 grid rounded-full items-center grid-rows-[28px] justify-items-center text-background text-[0.625rem] font-bold leading-[0.9375rem] bg-foreground grid-cols-[minmax(0,_1fr)]" aria-hidden="true">
          {d.label}
        </span>
        <span data-cid={cids[3]} className={cn("block", styles.className3)}>
          {d.label2}
          <span data-cid={cids[4]} className={cn("w-px h-px block absolute -m-px overflow-hidden [clip-path:inset(50%)]", styles.className4)}>
            {d.label3}
          </span>
        </span>
      </a>
    </li>
  );
}
