// Small authored icon set, one 24px grid, 2px rounded strokes.
type P = { size?: number; className?: string }

const base = (size = 20) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
})

export const Pin = ({ size, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
)

export const Back = ({ size, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M15 5l-7 7 7 7" />
  </svg>
)

export const Chevron = ({ size, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M9 5l7 7-7 7" />
  </svg>
)

export const Clock = ({ size, className }: P) => (
  <svg {...base(size)} className={className}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>
)

export const Star = ({ size = 14, className }: P) => (
  <svg {...base(size)} className={className} fill="currentColor" stroke="none">
    <path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" />
  </svg>
)

export const Check = ({ size, className }: P) => (
  <svg {...base(size)} className={className} strokeWidth={3}>
    <path className="check-path" d="M5 12.5l4.5 4.5L19 7.5" pathLength={1} />
  </svg>
)

export const Bike = ({ size, className }: P) => (
  <svg {...base(size)} className={className}>
    <circle cx="5.5" cy="17" r="3" />
    <circle cx="18.5" cy="17" r="3" />
    <path d="M5.5 17l4-7h5l4 7M9.5 10L8 6.5H6M14.5 10l1.5-3.5h2.5" />
  </svg>
)

export const Bolt = ({ size, className }: P) => (
  <svg {...base(size)} className={className} fill="currentColor" stroke="none">
    <path d="M13.5 2.5L5 13.5h6l-1 8 8.5-11h-6z" />
  </svg>
)

export const Gift = ({ size, className }: P) => (
  <svg {...base(size)} className={className}>
    <rect x="3.5" y="8.5" width="17" height="4" rx="1" />
    <path d="M5 12.5v8h14v-8M12 8.5v12M12 8.5S10.5 4 8 4.5 7 8.5 12 8.5zM12 8.5s1.5-4.5 4-4 1 4-4 4z" />
  </svg>
)

// Cuisine marks for restaurant tiles.
export const Bowl = ({ size, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M3.5 11.5h17a8.5 8.5 0 0 1-17 0z" />
    <path d="M8 8c0-1.5 1.5-1.5 1.5-3M12 8c0-1.5 1.5-1.5 1.5-3M16 8c0-1.5 1.5-1.5 1.5-3" />
  </svg>
)

export const Roll = ({ size, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M6 18L16.5 4.5a2.5 2.5 0 0 1 3.5 3.5L7.5 19.5z" />
    <path d="M6 18l-2 2.5M11 12l2 2M14 8.5l2 2" />
  </svg>
)

export const Cup = ({ size, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M4.5 9h12v5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5z" />
    <path d="M16.5 10.5h1.5a2.5 2.5 0 0 1 0 5h-2M8 3.5c0 1.5 1.5 1.5 1.5 3M12 3.5c0 1.5 1.5 1.5 1.5 3" />
  </svg>
)

export const cuisineIcon = { bowl: Bowl, roll: Roll, cup: Cup }

// App chrome icons.
export const Search = ({ size, className }: P) => (
  <svg {...base(size)} className={className}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="M16 16l4 4" />
  </svg>
)

export const Mic = ({ size, className }: P) => (
  <svg {...base(size)} className={className}>
    <rect x="9" y="3.5" width="6" height="11" rx="3" />
    <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v2.5" />
  </svg>
)

export const Down = ({ size, className }: P) => (
  <svg {...base(size)} className={className} strokeWidth={2.5}>
    <path d="M6 9l6 6 6-6" />
  </svg>
)

export const HomeIcon = ({ size, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M4 10.5L12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5H15v-6H9v6H5.5A1.5 1.5 0 0 1 4 19z" />
  </svg>
)

export const Bag = ({ size, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M5 8h14l-1 12.5H6z" />
    <path d="M9 10V7a3 3 0 0 1 6 0v3" />
  </svg>
)

export const Dine = ({ size, className }: P) => (
  <svg {...base(size)} className={className}>
    <circle cx="12" cy="13" r="6" />
    <path d="M3.5 4v5a1.5 1.5 0 0 0 3 0V4M5 9.5V20M20.5 4c-1.5 1-2 3-2 5h2V20" />
  </svg>
)

// SplitPlate tab mark: one plate cut into shares.
export const SplitPlateIcon = ({ size, className }: P) => (
  <svg {...base(size)} className={className}>
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="4.5" />
    <path d="M12 2v20" />
  </svg>
)

export const Offer = ({ size, className }: P) => (
  <svg {...base(size)} className={className} fill="currentColor" stroke="none">
    <path d="M12 2l2.4 2.1 3.2-.3.8 3.1 2.8 1.6-1.2 3 1.2 3-2.8 1.6-.8 3.1-3.2-.3L12 22l-2.4-2.1-3.2.3-.8-3.1L2.8 15.5l1.2-3-1.2-3 2.8-1.6.8-3.1 3.2.3z" />
    <path d="M9 15l6-6" stroke="#fff" strokeWidth="2" />
    <circle cx="9.5" cy="9.5" r="1.2" fill="#fff" />
    <circle cx="14.5" cy="14.5" r="1.2" fill="#fff" />
  </svg>
)
