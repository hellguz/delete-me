import { FiPlay, FiPause, FiRefreshCw, FiSettings, FiX, FiDisc } from 'react-icons/fi'

function Slider({ label, value, min, max, step = 1, onChange, format }) {
  const display = format ? format(value) : value
  return (
    <div className="mb-3">
      <div className="flex justify-between text-xs text-gray-300 mb-1">
        <span>{label}</span>
        <span className="text-blue-300 font-mono">{display}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="w-full h-1.5 bg-gray-700 rounded appearance-none cursor-pointer accent-blue-400"
      />
    </div>
  )
}

function SectionTitle({ children }) {
  return (
    <div className="text-gray-500 uppercase text-[10px] tracking-widest mb-2 mt-4 first:mt-0">
      {children}
    </div>
  )
}

export default function ControlPanel({
  params,
  paused,
  panelOpen,
  presets,
  onParamChange,
  onPreset,
  onPause,
  onReset,
  onTogglePanel,
}) {
  return (
    <div className="absolute top-4 right-4 z-10 flex flex-col items-end gap-2">
      {/* Toolbar buttons */}
      <div className="flex gap-2">
        <button
          onClick={onPause}
          title={paused ? 'Resume' : 'Pause'}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-white/10 hover:bg-white/20 text-white text-sm border border-white/20 transition"
        >
          {paused ? <FiPlay size={14} /> : <FiPause size={14} />}
          {paused ? 'Resume' : 'Pause'}
        </button>
        <button
          onClick={onReset}
          title="Reset galaxy"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-white/10 hover:bg-white/20 text-white text-sm border border-white/20 transition"
        >
          <FiRefreshCw size={14} />
          Reset
        </button>
        <button
          onClick={onTogglePanel}
          title="Toggle settings"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-white/10 hover:bg-white/20 text-white text-sm border border-white/20 transition"
        >
          {panelOpen ? <FiX size={14} /> : <FiSettings size={14} />}
          {panelOpen ? 'Close' : 'Settings'}
        </button>
      </div>

      {/* Settings panel */}
      {panelOpen && (
        <div className="w-64 bg-black/80 border border-white/15 rounded-xl p-4 text-white backdrop-blur-sm shadow-2xl">
          <SectionTitle>Presets</SectionTitle>
          <div className="grid grid-cols-2 gap-1.5 mb-1">
            {Object.entries(presets).map(([key, preset]) => (
              <button
                key={key}
                onClick={() => onPreset(key)}
                className="flex items-center justify-center gap-1 py-1.5 px-2 rounded text-xs border border-white/15 bg-white/5 hover:bg-blue-500/30 hover:border-blue-400/50 transition text-gray-200"
              >
                <FiDisc size={12} />
                {preset.name}
              </button>
            ))}
          </div>

          <SectionTitle>Structure</SectionTitle>
          <Slider
            label="Particles"
            value={params.numParticles}
            min={1000}
            max={20000}
            step={500}
            onChange={v => onParamChange('numParticles', v)}
            format={v => v.toLocaleString()}
          />
          <Slider
            label="Spiral Arms"
            value={params.numArms}
            min={1}
            max={8}
            onChange={v => onParamChange('numArms', v)}
          />
          <Slider
            label="Galaxy Size"
            value={params.galaxySize}
            min={100}
            max={900}
            step={10}
            onChange={v => onParamChange('galaxySize', v)}
          />
          <Slider
            label="Spiral Tightness"
            value={params.spiralTightness}
            min={1}
            max={15}
            step={0.5}
            onChange={v => onParamChange('spiralTightness', v)}
          />

          <SectionTitle>Physics</SectionTitle>
          <Slider
            label="Gravity"
            value={params.gravity}
            min={0.001}
            max={0.05}
            step={0.001}
            onChange={v => onParamChange('gravity', v)}
            format={v => v.toFixed(3)}
          />
          <Slider
            label="Center Mass"
            value={params.centerMass}
            min={10000}
            max={200000}
            step={5000}
            onChange={v => onParamChange('centerMass', v)}
            format={v => (v / 1000).toFixed(0) + 'k'}
          />
          <Slider
            label="Dampening"
            value={params.dampening}
            min={0.990}
            max={0.9999}
            step={0.0001}
            onChange={v => onParamChange('dampening', v)}
            format={v => v.toFixed(4)}
          />

          <p className="text-gray-600 text-[10px] mt-3 text-center">
            Changing structure params requires Reset
          </p>
        </div>
      )}
    </div>
  )
}
