import { memo } from 'react'
import Snowfall from './Snowfall.jsx'

function ChristmasScene() {
  return <><div className="scene-background" aria-hidden="true"><div className="red-aura"/><div className="ambient-grain"/><div className="distant-lights">{Array.from({length:8},(_,i)=><i key={i}/>)}</div></div><Snowfall/></>
}
export default memo(ChristmasScene)