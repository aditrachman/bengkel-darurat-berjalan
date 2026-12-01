export function Baris({ label, nilai }: { label: string; nilai: string }) {
  return (
    <div className="flex items-center justify-between py-1 text-sm">
      <span className="text-navy/60">{label}</span>
      <span className="font-medium">{nilai}</span>
    </div>
  );
}

export function Peta() {
  return (
    <div className="relative h-36 overflow-hidden rounded-2xl bg-[#EDE7DC] ring-1 ring-navy/5">
      <svg viewBox="0 0 360 144" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <rect width="360" height="144" fill="#EDE7DC" />
        <path d="M-10 40 H370" stroke="#F7F3EC" strokeWidth="14" />
        <path d="M120 -10 V154" stroke="#F7F3EC" strokeWidth="12" />
        <path d="M250 -10 V154" stroke="#F7F3EC" strokeWidth="10" />
        <rect x="20" y="66" width="70" height="34" rx="6" fill="#D8E4D0" />
        <rect x="150" y="10" width="80" height="22" rx="5" fill="#D8E4D0" />
        <rect x="270" y="90" width="70" height="40" rx="6" fill="#D8E4D0" />
        <path
          d="M60 118 C 110 92, 170 96, 215 66 S 280 44, 310 48"
          fill="none"
          stroke="#10203C"
          strokeWidth="3"
          strokeDasharray="7 5"
        />
        <circle cx="310" cy="48" r="7" fill="#F97316" />
        <circle cx="60" cy="118" r="5" fill="#10203C" />
      </svg>
    </div>
  );
}
