import type { NavLinkStyles } from "../_styles";
import { cn } from "../../lib/utils";
export type NavLinkData = {
  kind?: string;
  href: string;
  label: string;
};
/** A navigation link. */
export default function NavLink({ d, cids, styles }: { d: NavLinkData; cids: string[]; styles: NavLinkStyles }) {
  return (
    <a data-cid={cids[0]} className={cn("py-2 px-3 rounded-full text-muted-foreground text-sm font-medium leading-5 whitespace-nowrap text-nowrap cursor-pointer", styles.className)} data-component={d.kind} href={d.href}>
      {d.label}
    </a>
  );
}
