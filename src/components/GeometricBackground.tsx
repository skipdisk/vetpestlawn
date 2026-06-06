export function GeometricBackground() {
  return (
    <>
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-navy-950">
        {/* 1. Subtle Ambient Gradient — Navy with faint red/blue glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(30,58,110,0.25)_0%,_transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(191,29,44,0.1)_0%,_transparent_50%)]"></div>
      </div>

      {/* 2. Global Film Grain Texture (Overlay) */}
      <div className="fixed inset-0 z-50 pointer-events-none opacity-[0.2] mix-blend-overlay">
        {/* Static Noise for Mobile (Performance) */}
        <div
          className="block md:hidden w-full h-full bg-repeat"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.5'/%3E%3C/svg%3E")`,
          }}
        ></div>

        {/* Animated Noise for Desktop */}
        <svg className="hidden md:block h-full w-full">
          <filter id="noiseFilter">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.5"
              numOctaves="3"
              stitchTiles="stitch"
            >
              <animate
                attributeName="seed"
                values="0;5;10;15;20"
                dur="0.4s"
                repeatCount="indefinite"
                calcMode="discrete"
              />
            </feTurbulence>
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect
            width="100%"
            height="100%"
            filter="url(#noiseFilter)"
            className="w-full h-full"
          />
        </svg>
      </div>
    </>
  );
}
