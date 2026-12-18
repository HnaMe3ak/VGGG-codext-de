export type TextLinkData = {
  href: string;
  label: string;
};
/** A text link. */
export default function TextLink({ d, cids }: { d: TextLinkData; cids: string[] }) {
  return (
    <a data-cid={cids[0]} className="border border-solid border-border block py-1.5 px-3 rounded-xl text-sm font-medium leading-5 bg-color-001 cursor-pointer hover:bg-surface-3" data-component="link" href={d.href}>
      {d.label}
    </a>
  );
}
