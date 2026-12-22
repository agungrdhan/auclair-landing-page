export default function AuClairIcon({ size = 44 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M 6 30 Q 14 8 36 4"
        stroke="#4DD9C9"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 6 37 Q 18 6 40 4"
        stroke="#4DD9C9"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
      <path
        d="M 6 23 Q 12 12 26 7"
        stroke="#4DD9C9"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
        opacity="0.45"
      />
      {/* Sparkle */}
      <path
        d="M 7 39 L 8.3 35.5 L 9.6 39 L 13.1 40.3 L 9.6 41.6 L 8.3 45.1 L 7 41.6 L 3.5 40.3 Z"
        fill="#E6C97A"
      />
    </svg>
  );
}
