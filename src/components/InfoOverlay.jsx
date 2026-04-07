export default function InfoOverlay({ paused }) {
  return (
    <div className="absolute top-4 left-4 z-10 text-white bg-black/70 border border-white/15 rounded-xl px-4 py-3 text-sm backdrop-blur-sm shadow-xl pointer-events-none select-none">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-lg">🌌</span>
        <span className="font-semibold tracking-wide">Galaxy Simulator</span>
        {paused && (
          <span className="text-xs bg-yellow-500/30 border border-yellow-400/40 text-yellow-300 rounded px-1.5 py-0.5 ml-1">
            PAUSED
          </span>
        )}
      </div>
      <div className="space-y-0.5 text-gray-400 text-xs">
        <div><span className="text-gray-200">Left drag</span> — Rotate</div>
        <div><span className="text-gray-200">Right drag</span> — Pan</div>
        <div><span className="text-gray-200">Scroll</span> — Zoom</div>
      </div>
    </div>
  )
}
