export type MediaTileData = {
  label: string;
};
/** A media tile. */
export default function MediaTile({ d, cids }: { d: MediaTileData; cids: string[] }) {
  return (
    <div data-cid={cids[0]} className="contents min-w-0">
      <button data-cid={cids[1]} className="h-9 flex py-2 px-3 rounded-full items-center gap-1 text-muted-foreground text-sm font-medium leading-5 text-center whitespace-nowrap text-nowrap cursor-pointer hover:text-foreground hover:[text-decoration-color:var(--foreground)]" data-component="button" type="button">
        {d.label}
        <svg data-cid={cids[2]} className="w-3.5 h-3.5 block overflow-hidden align-middle focus:[outline-style:auto] focus:outline-[5px]" data-component="icon" aria-hidden="true" fill="none" height="24" stroke="currentColor" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
    </div>
  );
}
