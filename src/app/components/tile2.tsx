export type Tile2Data = {
  text: string;
};
/** A content tile. */
export default function Tile2({ d, cids }: { d: Tile2Data; cids: string[] }) {
  return (
    <span data-cid={cids[0]} className="border border-solid border-border flex py-0.5 px-2 rounded-full items-center gap-1.5 text-[0.6875rem] font-medium leading-[1.0625rem] bg-background">
      <span data-cid={cids[1]} className="w-1.5 h-1.5 block rounded-full bg-color-004" />
      {d.text}
    </span>
  );
}
