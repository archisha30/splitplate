import { useEffect, useRef, useState } from 'react'
import {
  FEES,
  clock,
  floorMates,
  mockItemsFor,
  orderFees,
  restaurants,
  rupees,
  subtotalOf,
  type Line,
  type OpenOrder,
  type Person,
} from '../data'
import type { Placed } from '../App'
import { Bolt, Check, Clock } from '../Icons'
import { Confetti, useTween } from '../fx'

type Props = {
  order: OpenOrder
  isHost: boolean
  myItems: Line[]
  onPlaced: (p: Placed) => void
}

const JOIN_EVERY_MS = 2600

function initialPeople(order: OpenOrder, isHost: boolean, myItems: Line[]) {
  const you: Person = { name: 'You', room: '307', you: true, items: myItems }
  if (isHost) return { people: [you], nextMate: 0 }
  const rid = order.restaurantId
  const before: Person[] = []
  let mate = 0
  if (order.mode === 'group') {
    before.push({ name: order.host, room: order.room, items: mockItemsFor(rid, 0) })
  }
  while (before.length < order.joined) {
    before.push({ ...floorMates[mate], items: mockItemsFor(rid, mate + 1) })
    mate++
  }
  return { people: [...before, you], nextMate: mate }
}

const itemsText = (p: Person) =>
  p.items.map((i) => `${i.qty > 1 ? `${i.qty}× ` : ''}${i.name}`).join(', ')

export default function LiveSplit({ order, isHost, myItems, onPlaced }: Props) {
  const [{ people, nextMate }, setState] = useState(() => initialPeople(order, isHost, myItems))
  const [left, setLeft] = useState(order.closesInSec)
  const [closed, setClosed] = useState<null | 'min' | 'timer'>(null)
  const [toast, setToast] = useState<Person | null>(null)
  const startNames = useRef(new Set(people.map((p) => p.name)))
  const isNew = (p: Person) => !startNames.current.has(p.name)

  const r = restaurants.find((x) => x.id === order.restaurantId)!
  const n = people.length
  const groupSubtotal = people.reduce((s, p) => s + subtotalOf(p), 0)
  const fees = orderFees(groupSubtotal)
  const share = fees / n
  const mySubtotal = myItems.reduce((s, l) => s + l.price * l.qty, 0)
  const soloFees = orderFees(mySubtotal)
  const saved = soloFees - share
  const freeUnlocked = groupSubtotal >= FEES.freeDeliveryFrom
  const toFree = FEES.freeDeliveryFrom - groupSubtotal

  const shareShown = useTween(share, 900)
  const savedShown = useTween(saved, 900)

  // Timer for the smart close.
  useEffect(() => {
    if (closed) return
    const t = setInterval(() => setLeft((l) => l - 1), 1000)
    return () => clearInterval(t)
  }, [closed])

  // Simulated floor mates joining.
  useEffect(() => {
    if (closed || n >= order.minPeople) return
    const t = setTimeout(() => {
      const mate = floorMates[nextMate % floorMates.length]
      const p: Person = { ...mate, items: mockItemsFor(order.restaurantId, nextMate + 1) }
      setToast(p)
      setState({ people: [...people, p], nextMate: nextMate + 1 })
    }, JOIN_EVERY_MS)
    return () => clearTimeout(t)
  }, [people, nextMate, closed, n, order])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 1900)
    return () => clearTimeout(t)
  }, [toast])

  // Smart close: minimum reached OR timer ends, whichever comes first.
  const minReached = n >= order.minPeople
  useEffect(() => {
    if (closed || !minReached) return
    const t = setTimeout(() => setClosed('min'), 1400)
    return () => clearTimeout(t)
  }, [minReached, closed])
  useEffect(() => {
    if (!closed && !minReached && left <= 0) setClosed('timer')
  }, [left, closed, minReached])

  useEffect(() => {
    if (!closed) return
    const t = setTimeout(
      () => onPlaced({ people, restaurantId: order.restaurantId, fees, soloFees }),
      2800,
    )
    return () => clearTimeout(t)
  }, [closed]) // eslint-disable-line react-hooks/exhaustive-deps

  const progress = Math.min(1, n / order.minPeople)

  return (
    <div className="screen">
      <header className="subbar">
        <div className="grow">
          <div className="subbar-title">Live split</div>
          <div className="muted">{r.name} · to Block B gate</div>
        </div>
        <div className="stack small-stack">
          {people.map((p) => (
            <span key={p.name} className={`stack-face ${p.you ? 'you' : ''}`}>{p.name[0]}</span>
          ))}
        </div>
      </header>

      <div className={`toast ${toast ? 'show' : ''}`} role="status">
        {toast && (
          <>
            <span className="toast-face">{toast.name[0]}</span>
            <span><b>{toast.name}</b> from Room {toast.room} joined</span>
          </>
        )}
      </div>

      <div className="scroll">
        <section className="card fee-card">
          <div className="fee-label">Your delivery fee share</div>
          <div className="fee-now">{rupees(shareShown)}</div>
          <div className="fee-solo">
            Ordering alone you'd pay <s>{rupees(soloFees)}</s>
          </div>

          <div className="split-bar" aria-label={`Fees split ${n} ways`}>
            {people.map((p) => (
              <span
                key={p.name}
                className={`slice ${p.you ? 'you' : ''} ${isNew(p) ? 'grow-in' : ''}`}
              >
                {p.you ? 'You' : p.name[0]}
              </span>
            ))}
          </div>
          <div className="fee-math">
            {rupees(fees)} for one delivery, split {n} ways
          </div>

          {freeUnlocked ? (
            <div className="unlock" key="unlocked">
              <Bolt size={16} /> Free delivery unlocked for the floor
            </div>
          ) : (
            <div className="to-free">
              <div className="to-free-text">
                {rupees(toFree)} more as a floor unlocks free delivery
              </div>
              <div className="track-bar">
                <div className="track-fill" style={{ transform: `scaleX(${groupSubtotal / FEES.freeDeliveryFrom})` }} />
              </div>
            </div>
          )}

          <div className="saved-pill">You save {rupees(savedShown)} vs ordering alone</div>
        </section>

        <section className="card close-card">
          <div className="close-head">
            <span className="title">Smart close</span>
            <span className={`timer ${left < 60 ? 'urgent' : ''}`}>
              <Clock size={14} />
              {clock(left)}
            </span>
          </div>
          <div className="track-bar thick">
            <div className="track-fill orange" style={{ transform: `scaleX(${progress})` }} />
          </div>
          <p className="muted small">
            <b className="ink">{n} of {order.minPeople} in.</b> Places automatically at {order.minPeople} people or when
            the timer ends, whichever comes first.
          </p>
        </section>

        <h2 className="h2">In this order</h2>
        {people.map((p) => (
          <div className={`person ${p.you ? 'me' : ''} ${isNew(p) ? 'slide-in' : ''}`} key={p.name}>
            <div className="avatar">{p.name[0]}</div>
            <div className="grow">
              <div className="person-name">
                {p.name} <span className="muted small">Room {p.room}</span>
              </div>
              <div className="muted small">{itemsText(p)}</div>
            </div>
            <div className="right">
              <div className="person-amt">{rupees(subtotalOf(p) + share)}</div>
              <div className="muted tiny">incl. {rupees(share)} fee</div>
            </div>
          </div>
        ))}
        {!closed && n < order.minPeople && (
          <div className="waiting">
            <span /><span /><span /> Waiting for floor mates
          </div>
        )}
        <p className="disclaimer">Fees and floor mates are simulated for this prototype.</p>
      </div>

      {closed && (
        <div className="overlay">
          <div className="placed-card">
            <Confetti />
            <div className="check-badge">
              <Check size={34} />
            </div>
            <div className="placed-title">Order placed automatically</div>
            <div className="muted small">
              {closed === 'min'
                ? `${order.minPeople} people joined, so it closed early.`
                : 'Timer ended, so it placed with everyone in.'}
            </div>
            <div className="placed-sum">
              {n} people · 1 rider · you saved {rupees(saved)}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
