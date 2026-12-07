import { useEffect, useRef, useState } from 'react'
import { cuisineIcon } from './Icons'
import type { Restaurant } from './data'

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Tween a number toward its target with an exponential ease-out.
export function useTween(target: number, ms = 700) {
  const [val, setVal] = useState(target)
  const from = useRef(target)
  useEffect(() => {
    if (reducedMotion()) {
      from.current = target
      setVal(target)
      return
    }
    const start = performance.now()
    const a = from.current
    let raf = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / ms)
      const e = 1 - Math.pow(2, -10 * t)
      const v = a + (target - a) * (t === 1 ? 1 : e)
      from.current = v
      setVal(v)
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, ms])
  return val
}

const COLORS = ['#FF7A1A', '#FFC93C', '#12B76A', '#E8486B', '#FFFFFF', '#FF5A1F']

// A bounded, one-shot burst of paper bits. CSS-only, removed by its parent.
export function Confetti({ count = 26 }: { count?: number }) {
  const [bits] = useState(() =>
    Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.4
      const dist = 90 + Math.random() * 90
      return {
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist - 40,
        r: Math.random() * 540 - 270,
        c: COLORS[i % COLORS.length],
        d: Math.random() * 120,
        w: 6 + Math.random() * 5,
      }
    }),
  )
  return (
    <div className="confetti" aria-hidden>
      {bits.map((b, i) => (
        <span
          key={i}
          style={
            {
              '--x': `${b.x}px`,
              '--y': `${b.y}px`,
              '--r': `${b.r}deg`,
              background: b.c,
              width: b.w,
              animationDelay: `${b.d}ms`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  )
}

export function RestTile({ r, size = 'md' }: { r: Restaurant; size?: 'md' | 'lg' }) {
  const Icon = cuisineIcon[r.icon]
  return (
    <div className={`tile tile-${size}`} style={{ '--tint': r.tint } as React.CSSProperties}>
      <Icon size={size === 'lg' ? 30 : 24} />
    </div>
  )
}
