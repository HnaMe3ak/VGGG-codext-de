export default function Icon25({ cid }: { cid?: string }) {
  return (
    <svg className="w-7 h-7 block rounded-full overflow-hidden align-middle shadow-[var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-2)_0px_0px_0px_0px,var(--clr-42)_0px_0px_0px_1px,var(--clr-2)_0px_0px_0px_0px] pointer-events-none" data-component="icon" aria-hidden="true" fill="none" viewBox="0 0 64 64" data-cid={cid}>
      <rect width="64" height="64" rx="16" fill="#141413" />
      <path d="M18 44 L29 20 h6 L46 44" stroke="#fff" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 35 h16" stroke="#22c55e" strokeWidth="5.5" strokeLinecap="round" />
      <circle cx="46" cy="18" r="4" fill="#22c55e" />
    </svg>
  );
}
