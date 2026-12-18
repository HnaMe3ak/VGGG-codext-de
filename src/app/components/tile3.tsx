export type Tile3Data = {
  text: string;
  text2: string;
};
/** A content tile. */
export default function Tile3({ d, cids }: { d: Tile3Data; cids: string[] }) {
  return (
    <div data-cid={cids[0]} className="border border-solid border-border block py-2 px-2.5 rounded-xl">
      <dt data-cid={cids[1]} className="block text-muted-foreground text-[0.625rem] leading-[1rem]">
        {d.text}
      </dt>
      <dd data-cid={cids[2]} className="block mt-0.5 text-sm font-semibold leading-5">
        {d.text2}
      </dd>
    </div>
  );
}
