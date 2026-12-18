import type { TileStyles } from "../_styles";
import { cn } from "../../lib/utils";
export type TileData = {
  text: string;
  text2: string;
};
/** A content tile. */
export default function Tile({ d, cids, styles }: { d: TileData; cids: string[]; styles: TileStyles }) {
  return (
    <div data-cid={cids[0]} className="border border-solid border-border block py-2 px-2.5 rounded-xl">
      <dt data-cid={cids[1]} className="block text-muted-foreground text-[0.6875rem] leading-[1.0625rem]">
        {d.text}
      </dt>
      <dd data-cid={cids[2]} className={cn("block mt-0.5 text-sm font-semibold leading-5", styles.className)}>
        {d.text2}
      </dd>
    </div>
  );
}
