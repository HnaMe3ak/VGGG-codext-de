export default function Icon22({ cid }: { cid?: string }) {
  return (
    <svg className="w-5 h-5 block rounded-[4.8px] overflow-hidden align-middle [border-collapse:collapse] [border-spacing:2px]" data-component="icon" aria-hidden="true" fill="none" viewBox="0 0 64 64" data-cid={cid}>
      <rect width="64" height="64" rx="16" fill="#141413" />
      <path d="M18 44 L29 20 h6 L46 44" stroke="#fff" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 35 h16" stroke="#22c55e" strokeWidth="5.5" strokeLinecap="round" />
      <circle cx="46" cy="18" r="4" fill="#22c55e" />
    </svg>
  );
}
