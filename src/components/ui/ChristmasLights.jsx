const BULB_PALETTE = [
  { color: "#ef4444", glow: "rgba(239, 68, 68, 0.9)" },   // Holly Red
  { color: "#facc15", glow: "rgba(250, 204, 21, 0.9)" },  // Warm Gold
  { color: "#22c55e", glow: "rgba(34, 197, 94, 0.9)" },   // Evergreen
  { color: "#38bdf8", glow: "rgba(56, 189, 248, 0.9)" },  // Ice Blue
  { color: "#ffffff", glow: "rgba(255, 255, 255, 0.85)" }, // Starlight White
]

const BULB_COUNT = 28

export default function ChristmasLights() {
  return (
    <>
      {/* Subtle icy frost vignette around screen edges */}
      <div
        aria-hidden="true"
        className="xmas-frost-vignette pointer-events-none fixed inset-0 z-[14]"
      />

      {/* Top Festive String Lights & Hanging Ornaments */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[55] flex h-10 items-start justify-between overflow-hidden px-2 sm:px-5"
      >
        {/* Garland wire */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-red-500/40 via-emerald-400/55 to-amber-400/40 shadow-[0_0_12px_rgba(34,197,94,0.4)]" />

        {Array.from({ length: BULB_COUNT }).map((_, i) => {
          const bulb = BULB_PALETTE[i % BULB_PALETTE.length]
          const delay = `${(i % 6) * 0.35}s`
          const isOrnament = i % 5 === 2
          const responsiveClass = i % 2 === 1 ? "hidden sm:flex" : "flex"

          return (
            <div
              key={i}
              className={`${responsiveClass} flex-col items-center`}
            >
              <span
                className="w-[1.5px] bg-slate-400/60"
                style={{ height: isOrnament ? "12px" : "6px" }}
              />
              {isOrnament ? (
                <div
                  className="xmas-ornament flex flex-col items-center"
                  style={{ animationDelay: delay }}
                >
                  <span className="h-1 w-2 rounded-t-sm bg-amber-300" />
                  <span
                    className="h-4 w-4 rounded-full border border-white/40"
                    style={{
                      background: `radial-gradient(circle at 32% 30%, #ffffff, ${bulb.color} 55%, #09090b 100%)`,
                      boxShadow: `0 0 14px 3px ${bulb.glow}`,
                    }}
                  />
                </div>
              ) : (
                <span
                  className="xmas-bulb h-2.5 w-2 rounded-b-full rounded-t-sm"
                  style={{
                    backgroundColor: bulb.color,
                    boxShadow: `0 0 12px 3px ${bulb.glow}, 0 0 24px 6px ${bulb.glow}`,
                    animationDelay: delay,
                  }}
                />
              )}
            </div>
          )
        })}
      </div>
    </>
  )
}
