import type { ListRow6Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type ListRow6Data = {
  text: string;
};
/** A list row. */
export default function ListRow6({ d, cids, styles }: { d: ListRow6Data; cids: string[]; styles: ListRow6Styles }) {
  return (
    <li data-cid={cids[0]} className={cn("flex gap-2.5 text-color-011 text-[0.875rem]", styles.className)}>
      <span data-cid={cids[1]} className="w-1.5 h-1.5 block mt-2 rounded-full shrink-0 bg-color-005" aria-hidden="true" />
      {d.text}
    </li>
  );
}
