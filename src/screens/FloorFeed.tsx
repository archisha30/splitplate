import { useEffect, useState } from 'react'
import { HOSTEL, clock, floorMates, openOrders, restaurants, type Mode, type OpenOrder } from '../data'
import { Clock, Pin, SplitPlateIcon } from '../Icons'
import { RestTile } from '../fx'

type Props = { onJoin: (o: OpenOrder) => void; onStart: (mode: Mode) => void }

const orderingNow = openOrders.reduce((s, o) => s + o.joined, 0)

export default function FloorFeed({ onJoin, onStart }: Props) {
  const [mode, setMode] = useState<Mode>('group')
  const [elapsed, setElapsed] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setElapsed((e) => e + 1), 1000)
    return () => clearInterval(t)
  }, [])

  const list = openOrders.filter((o) => o.mode === mode)

  return (
    <div className="screen">
      <header className="home-head sp-head">
        <div className="addr">
          <div className="addr-top">
            <span className="sp-logo"><SplitPlateIcon size={18} /></span>
            <span>SplitPlate</span>
          </div>
          <div className="addr-sub">
            <Pin size={13} /> {HOSTEL}
          </div>
        </div>
        <div className="me-badge">A</div>
      </header>

      <div className="scroll has-nav">
        <section className="hero">
          <h1 className="hero-title">Hungry? So is your floor.</h1>
          <p className="hero-sub">Join one order, get one delivery to the gate, split the fees.</p>
          <div className="live-strip">
            <div className="stack">
              {floorMates.slice(0, 4).map((m, i) => (
                <span key={m.name} className="stack-face" style={{ animationDelay: `${200 + i * 70}ms` }}>
                  {m.name[0]}
                </span>
              ))}
            </div>
            <span>
              <b>{orderingNow} floor mates</b> ordering now
            </span>
            <span className="live-dot" />
          </div>
        </section>

        <div className="seg" role="tablist" data-mode={mode}>
          <span className="seg-thumb" />
          <button role="tab" aria-selected={mode === 'group'} onClick={() => setMode('group')}>
            Small group <small>2 to 4 friends</small>
          </button>
          <button role="tab" aria-selected={mode === 'pool'} onClick={() => setMode('pool')}>
            Floor pool <small>anyone on Floor 3</small>
          </button>
        </div>

        <h2 className="h2">Open floor orders</h2>

        <div key={mode}>
          {list.map((o, i) => {
            const r = restaurants.find((x) => x.id === o.restaurantId)!
            const left = o.closesInSec - elapsed
            return (
              <article className="card order-card enter" key={o.id} style={{ animationDelay: `${i * 70}ms` }}>
                <div className="order-top">
                  <RestTile r={r} />
                  <div className="grow">
                    <div className="title">
                      {o.mode === 'group' ? `${o.host}'s order` : o.host}{' '}
                      <span className="muted small">{o.mode === 'group' ? `Room ${o.room}` : o.room}</span>
                    </div>
                    <div className="muted ellipsis">{r.name}</div>
                  </div>
                  <div className={`timer ${left < 300 ? 'urgent' : ''}`}>
                    <Clock size={14} />
                    {clock(left)}
                  </div>
                </div>
                <div className="order-meta">
                  <div className="seats">
                    {Array.from({ length: o.minPeople }).map((_, k) => (
                      <span key={k} className={k < o.joined ? 'seat full' : 'seat'} style={{ animationDelay: `${300 + k * 60}ms` }} />
                    ))}
                  </div>
                  <span className="muted small">
                    {o.joined} in · places at {o.minPeople} or when the timer ends
                  </span>
                </div>
                <button className="btn primary block" onClick={() => onJoin(o)}>
                  Join order
                </button>
              </article>
            )
          })}
        </div>

        <button className="btn outline block" onClick={() => onStart(mode)}>
          Start a new {mode === 'group' ? 'group' : 'floor'} order
        </button>
      </div>
    </div>
  )
}
