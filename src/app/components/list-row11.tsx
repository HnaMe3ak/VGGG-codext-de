import type { ListRow11Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type ListRow11Data = {
  href: string;
  label: string;
  rel?: string;
  target?: string;
};
/** A list row. */
export default function ListRow11({ d, cids, styles }: { d: ListRow11Data; cids: string[]; styles: ListRow11Styles }) {
  return (
    <li data-cid={cids[0]} className={cn("list-item", styles.className)}>
      <a data-cid={cids[1]} className="inline rounded-[7.2px] text-muted text-sm leading-5 cursor-pointer hover:text-color-002 hover:[text-decoration-color:var(--color-002)]" data-component="link" href={d.href} rel={d.rel} target={d.target}>
        {d.label}
      </a>
    </li>
  );
}
