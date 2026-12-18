export type LogoData = {
  text: string;
};
/** A logo. */
export default function Logo({ d, cids }: { d: LogoData; cids: string[] }) {
  return (
    <li data-cid={cids[0]} className="h-5 flex items-center gap-1.5">
      <svg data-cid={cids[1]} className="w-4 h-4 block overflow-hidden align-middle text-primary" data-component="icon" aria-hidden="true" fill="none" height="24" stroke="currentColor" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6 9 17l-5-5" />
      </svg>
      {d.text}
    </li>
  );
}
