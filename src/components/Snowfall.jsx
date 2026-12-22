import { memo } from 'react'

const flakes = Array.from({ length: 28 }, (_, index) => ({
  id: index,
  left: (index * 37 + 11) % 100,
  delay: -((index * 1.7) % 18),
  duration: 13 + ((index * 7) % 12),
  size: 2 + ((index * 3) % 3),
  drift: ((index * 13) % 50) - 25,
}))

function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {flakes.map((flake) => (
        <span
          className="snowflake"
          key={flake.id}
          style={{
            '--left': `${flake.left}%`,
            '--delay': `${flake.delay}s`,
            '--duration': `${flake.duration}s`,
            '--size': `${flake.size}px`,
            '--drift': `${flake.drift}px`,
          }}
        />
      ))}
    </div>
  )
}

export default memo(Snowfall)