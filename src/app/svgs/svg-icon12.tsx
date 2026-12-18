export default function Icon12({ cid }: { cid?: string }) {
  return (
    <svg className="w-3 h-3 block shrink-0 overflow-hidden align-middle" data-component="icon" aria-hidden="true" viewBox="0 0 3 3" data-loop="" fill="currentColor" data-cid={cid}>
      <rect x="1" y="0" width="0.86" height="0.86" rx="0.12" className="mk-blink fill-green-500" style={{ "-I": "0" }} />
      <rect x="0" y="1" width="0.86" height="0.86" rx="0.12" className="mk-blink fill-green-500" style={{ "-I": "1" }} />
      <rect x="1" y="1" width="0.86" height="0.86" rx="0.12" className="mk-blink fill-green-500" style={{ "-I": "2" }} />
      <rect x="2" y="1" width="0.86" height="0.86" rx="0.12" className="mk-blink fill-green-500" style={{ "-I": "3" }} />
      <rect x="1" y="2" width="0.86" height="0.86" rx="0.12" className="mk-blink fill-green-500" style={{ "-I": "4" }} />
    </svg>
  );
}
