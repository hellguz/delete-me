import { useState } from 'react'
import GalaxyScene from './components/GalaxyScene'
import ControlPanel from './components/ControlPanel'
import InfoOverlay from './components/InfoOverlay'

const PRESETS = {
  milkyWay: {
    name: 'Milky Way',
    numParticles: 10000,
    numArms: 3,
    galaxySize: 500,
    spiralTightness: 5,
    gravity: 0.01,
    centerMass: 50000,
    dampening: 0.999,
  },
  whirlpool: {
    name: 'Whirlpool',
    numParticles: 8000,
    numArms: 2,
    galaxySize: 400,
    spiralTightness: 8,
    gravity: 0.015,
    centerMass: 80000,
    dampening: 0.998,
  },
  pinwheel: {
    name: 'Pinwheel',
    numParticles: 12000,
    numArms: 5,
    galaxySize: 600,
    spiralTightness: 3,
    gravity: 0.008,
    centerMass: 40000,
    dampening: 0.9995,
  },
  elliptical: {
    name: 'Elliptical',
    numParticles: 10000,
    numArms: 1,
    galaxySize: 350,
    spiralTightness: 1,
    gravity: 0.02,
    centerMass: 100000,
    dampening: 0.997,
  },
}

export default function App() {
  const [params, setParams] = useState(PRESETS.milkyWay)
  const [paused, setPaused] = useState(false)
  const [resetKey, setResetKey] = useState(0)
  const [panelOpen, setPanelOpen] = useState(true)

  function applyPreset(presetKey) {
    setParams(PRESETS[presetKey])
    setResetKey(k => k + 1)
  }

  function updateParam(key, value) {
    setParams(prev => ({ ...prev, [key]: value }))
  }

  function reset() {
    setResetKey(k => k + 1)
  }

  return (
    <div className="w-screen h-screen relative bg-black">
      <GalaxyScene key={resetKey} params={params} paused={paused} />
      <InfoOverlay paused={paused} />
      <ControlPanel
        params={params}
        paused={paused}
        panelOpen={panelOpen}
        presets={PRESETS}
        onParamChange={updateParam}
        onPreset={applyPreset}
        onPause={() => setPaused(p => !p)}
        onReset={reset}
        onTogglePanel={() => setPanelOpen(p => !p)}
      />
    </div>
  )
}
