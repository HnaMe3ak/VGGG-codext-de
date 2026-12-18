export default function Illustration({ cid }: { cid?: string }) {
  return (
    <svg className="w-full block mt-2 align-middle h-20" data-component="image" viewBox="0 0 200 80" preserveAspectRatio="none" fill="currentColor" data-cid={cid}>
      <defs>
        <linearGradient id="mk-traffic-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="rgb(34 197 94 / 0.35)" />
          <stop offset="100%" stopColor="rgb(34 197 94 / 0)" />
        </linearGradient>
      </defs>
      <path d="M0 70 C 20 66, 30 58, 45 60 S 70 48, 85 44 S 110 40, 125 30 S 150 26, 165 18 S 185 12, 200 8 L200 80 L0 80 Z" fill="url(#mk-traffic-fill)" className="mk-pop" />
      <path d="M0 70 C 20 66, 30 58, 45 60 S 70 48, 85 44 S 110 40, 125 30 S 150 26, 165 18 S 185 12, 200 8" pathLength="1" fill="none" strokeWidth="2" vectorEffect="non-scaling-stroke" className="mk-draw stroke-green-500" />
    </svg>
  );
}
