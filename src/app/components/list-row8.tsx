import type { ListRow8Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type ListRow8Data = {
  href: string;
  label: string;
};
/** A list row. */
export default function ListRow8({ d, cids, styles }: { d: ListRow8Data; cids: string[]; styles: ListRow8Styles }) {
  return (
    <li data-cid={cids[0]} className={cn("list-item", styles.className)}>
      <a data-cid={cids[1]} className={cn("inline rounded-[7.2px] text-muted text-sm leading-5 cursor-pointer hover:text-color-002 hover:[text-decoration-color:var(--color-002)]", styles.className2)} data-component="link" href={d.href}>
        {d.label}
      </a>
    </li>
  );
}
