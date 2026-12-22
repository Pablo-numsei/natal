import { memo } from 'react'
import Snowfall from './Snowfall.jsx'

function ChristmasScene() {
  return (
    <>
      <div className="scene-background" aria-hidden="true">
        <div className="moon-glow" />
        <div className="distant-castle">
          <span className="castle-tower tower-one" />
          <span className="castle-tower tower-two" />
          <span className="castle-wall" />
          <span className="castle-window window-one" />
          <span className="castle-window window-two" />
        </div>
        <div className="pine-line pine-line-back" />
        <div className="pine-line pine-line-front" />
        <div className="ground-mist" />
      </div>
      <Snowfall />
    </>
  )
}

export default memo(ChristmasScene)