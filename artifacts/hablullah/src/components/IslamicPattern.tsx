interface IslamicPatternProps {
  className?: string
  opacity?: number
  size?: number
  animated?: boolean
  color?: string
}

export function IslamicPattern({
  className = "",
  opacity = 0.08,
  size = 80,
  animated = false,
  color = "currentColor",
}: IslamicPatternProps) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
      style={{ opacity }}
      aria-hidden="true"
    >
      <svg
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
        className={animated ? "rotate-slow" : ""}
      >
        <defs>
          <pattern
            id={`islamic-pattern-${size}`}
            x="0"
            y="0"
            width={size}
            height={size}
            patternUnits="userSpaceOnUse"
          >
            <g fill="none" stroke={color} strokeWidth="0.8">
              {/* 8-pointed Islamic star */}
              <polygon
                points={`${size/2},${size * 0.05} ${size * 0.59},${size * 0.27} ${size * 0.83},${size * 0.17} ${size * 0.73},${size * 0.41} ${size * 0.95},${size/2} ${size * 0.73},${size * 0.59} ${size * 0.83},${size * 0.83} ${size * 0.59},${size * 0.73} ${size/2},${size * 0.95} ${size * 0.41},${size * 0.73} ${size * 0.17},${size * 0.83} ${size * 0.27},${size * 0.59} ${size * 0.05},${size/2} ${size * 0.27},${size * 0.41} ${size * 0.17},${size * 0.17} ${size * 0.41},${size * 0.27}`}
              />
              {/* Inner octagon */}
              <polygon
                points={`${size/2},${size * 0.25} ${size * 0.65},${size * 0.31} ${size * 0.75},${size * 0.46} ${size * 0.69},${size * 0.62} ${size * 0.54},${size * 0.72} ${size * 0.38},${size * 0.66} ${size * 0.28},${size * 0.51} ${size * 0.34},${size * 0.35}`}
              />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#islamic-pattern-${size})`} />
      </svg>
    </div>
  )
}

export function IslamicGeometricBorder({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <svg width="24" height="24" viewBox="0 0 24 24" className="text-primary/60 flex-shrink-0">
        <path
          fill="currentColor"
          d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z"
        />
      </svg>
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
    </div>
  )
}

export function FloatingIslamicShape({
  className = "",
  size = 120,
  color = "rgba(0, 200, 212, 0.06)",
  delay = 0,
}: {
  className?: string
  size?: number
  color?: string
  delay?: number
}) {
  return (
    <div
      className={`absolute pointer-events-none ${className}`}
      style={{ animationDelay: `${delay}s` }}
      aria-hidden="true"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        className="rotate-slow"
        style={{ animationDelay: `${delay}s` }}
      >
        <g fill="none" stroke={color} strokeWidth="1.5">
          <circle cx="50" cy="50" r="45" />
          <polygon points="50,10 85,30 85,70 50,90 15,70 15,30" />
          <polygon points="50,5 90,27.5 90,72.5 50,95 10,72.5 10,27.5" opacity="0.5" />
          <circle cx="50" cy="50" r="20" />
          <line x1="50" y1="5" x2="50" y2="95" />
          <line x1="5" y1="50" x2="95" y2="50" />
          <line x1="15" y1="15" x2="85" y2="85" />
          <line x1="85" y1="15" x2="15" y2="85" />
        </g>
      </svg>
    </div>
  )
}
