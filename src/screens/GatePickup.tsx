import { useEffect, useState } from 'react'
import { restaurants, rupees, subtotalOf } from '../data'
import type { Placed } from '../App'
import { Bike, Check, Gift } from '../Icons'
import { Confetti, useTween } from '../fx'

const STEPS = ['Order placed', 'Preparing your food', 'Rider on the way', 'At Block B gate']

type Props = { placed: Placed; onRestart: () => void }

export default function GatePickup({ placed, onRestart }: Props) {
  const [step, setStep] = useState(0)
  const [got, setGot] = useState<Record<string, boolean>>({})
  const r = restaurants.find((x) => x.id === placed.restaurantId)!
  const n = placed.people.length
  const share = placed.fees / n
  const arrived = step === STEPS.length - 1
  const doneCount = placed.people.filter((p) => got[p.name]).length
  const allDone = doneCount === n

  useEffect(() => {
    if (arrived) return
    const t = setTimeout(() => setStep((s) => s + 1), 1500)
    return () => clearTimeout(t)
  }, [step, arrived])

  // Mock impact: one rider trip instead of one per person.
  const trips = useTween(arrived ? n - 1 : 0, 900)
  const savedEach = useTween(arrived ? placed.soloFees - share : 0, 900)

  return (
    <div className="screen">
      <header className="subbar">
        <div className="grow">
          <div className="subbar-title">Gate pickup</div>
          <div className="muted">{r.name} · {n} people · 1 rider</div>
        </div>
      </header>

      <div className="scroll">
        <section className="card track" style={{ '--p': step / (STEPS.length - 1) } as React.CSSProperties}>
          <div className="rail">
            <div className="rail-fill" />
          </div>
          {STEPS.map((s, i) => (
            <div className={`step ${i <= step ? 'done' : ''} ${i === step ? 'now' : ''}`} key={s}>
              <span className="step-dot">{i < step && <Check size={11} />}</span>
              <span className="step-text">{s}</span>
              {i === step && i === 2 && <Bike size={18} className="rider" />}
            </div>
          ))}
        </section>

        <div className="h2-row">
          <h2 className="h2">Pickup checklist</h2>
          <span className={`count-chip ${arrived ? 'live' : ''}`}>
            {arrived ? `${doneCount} of ${n} collected` : 'Opens when rider arrives'}
          </span>
        </div>

        {placed.people.map((p, i) => (
          <label
            className={`pick ${got[p.name] ? 'ticked' : ''} ${arrived ? 'open' : 'locked'}`}
            key={p.name}
            style={{ animationDelay: `${i * 70}ms` }}
          >
            <input
              type="checkbox"
              disabled={!arrived}
              checked={!!got[p.name]}
              onChange={() => setGot((g) => ({ ...g, [p.name]: !g[p.name] }))}
            />
            <span className="box">
              <Check size={16} />
            </span>
            <div className="grow">
              <div className="person-name">
                Bag {i + 1} · {p.name} <span className="muted small">Room {p.room}</span>
              </div>
              <div className="muted small">
                {p.items.map((it) => `${it.qty > 1 ? `${it.qty}× ` : ''}${it.name}`).join(', ')}
              </div>
            </div>
            <div className="right">
              <div className="person-amt">{rupees(subtotalOf(p) + share)}</div>
              <div className="muted tiny">paid</div>
            </div>
          </label>
        ))}

        {allDone && (
          <div className="all-done">
            <Confetti count={22} />
            <Gift size={20} /> Everyone has their food. Order complete.
          </div>
        )}

        {arrived && (
        <section className="card impact enter">
          <div className="impact-head">
            <span className="title">Impact of this order</span>
            <span className="sim">Simulated</span>
          </div>
          <div className="impact-grid">
            <div>
              <div className="impact-num">{Math.round(trips)}</div>
              <div className="muted small">rider trips saved</div>
            </div>
            <div>
              <div className="impact-num">{rupees(savedEach)}</div>
              <div className="muted small">fee saved by you</div>
            </div>
          </div>
        </section>
        )}

        <button className="btn outline block" onClick={onRestart}>Back to floor feed</button>
      </div>
    </div>
  )
}
