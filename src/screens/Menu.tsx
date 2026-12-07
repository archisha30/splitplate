import { useState } from 'react'
import { menus, restaurants, rupees, type Line, type OpenOrder } from '../data'
import { Back, Chevron, Clock, Search, Star, cuisineIcon } from '../Icons'
import { RestTile, useTween } from '../fx'

type Props = {
  order: OpenOrder
  isHost: boolean
  onPickRestaurant: (id: string) => void
  onBack: () => void
  onDone: (items: Line[]) => void
}

export default function Menu({ order, isHost, onPickRestaurant, onBack, onDone }: Props) {
  const [qty, setQty] = useState<Record<string, number>>({})

  // Host of a new order picks a restaurant first.
  if (!order.restaurantId) {
    return (
      <div className="screen">
        <header className="subbar">
          <button className="icon-btn" onClick={onBack} aria-label="Back">
            <Back />
          </button>
          <div>
            <div className="subbar-title">Pick a restaurant</div>
            <div className="muted">Your floor order goes to one place</div>
          </div>
        </header>
        <div className="scroll">
          {restaurants.map((r, i) => (
            <button
              className="card rest-row enter"
              key={r.id}
              style={{ animationDelay: `${i * 70}ms` }}
              onClick={() => onPickRestaurant(r.id)}
            >
              <RestTile r={r} size="lg" />
              <div className="grow left">
                <div className="title">{r.name}</div>
                <div className="muted">{r.cuisine}</div>
                <div className="meta-row">
                  <span className="rating"><Star /> {r.rating}</span>
                  <span className="muted small"><Clock size={13} /> {r.eta}</span>
                </div>
              </div>
              <Chevron className="chev" />
            </button>
          ))}
        </div>
      </div>
    )
  }

  return <MenuList order={order} isHost={isHost} onBack={onBack} onDone={onDone} qty={qty} setQty={setQty} />
}

function MenuList({
  order,
  isHost,
  onBack,
  onDone,
  qty,
  setQty,
}: Omit<Props, 'onPickRestaurant'> & {
  qty: Record<string, number>
  setQty: React.Dispatch<React.SetStateAction<Record<string, number>>>
}) {
  const r = restaurants.find((x) => x.id === order.restaurantId)!
  const menu = menus[r.id]
  const lines: Line[] = menu
    .filter((m) => qty[m.id])
    .map((m) => ({ name: m.name, price: m.price, qty: qty[m.id] }))
  const total = lines.reduce((s, l) => s + l.price * l.qty, 0)
  const count = lines.reduce((s, l) => s + l.qty, 0)
  const shown = useTween(total, 450)
  const bump = (id: string, d: number) =>
    setQty((q) => ({ ...q, [id]: Math.max(0, (q[id] ?? 0) + d) }))

  const Icon = cuisineIcon[r.icon]

  return (
    <div className="screen">
      <header className="subbar plain">
        <button className="icon-btn" onClick={onBack} aria-label="Back">
          <Back />
        </button>
        <div className="grow" />
        <Search size={20} />
      </header>

      <div className={`scroll ${count ? 'with-bar' : ''}`}>
        <section className="rinfo enter">
          <h1 className="rinfo-name">{r.name}</h1>
          <div className="rinfo-row">
            <span className="star-dot"><Star size={10} /></span>
            <b>{r.rating} (1K+ ratings)</b> · <b>₹250 for two</b>
          </div>
          <div className="rinfo-cuisine">{r.cuisine}</div>
          <div className="rinfo-line">
            <span className="rinfo-dots"><i /><i /></span>
            <div>
              <div><b>Outlet</b> <span className="muted">{r.area}</span></div>
              <div><b>{r.eta}</b></div>
            </div>
          </div>
          <div className="rinfo-split">
            <span className="banner-dot" />
            {isHost
              ? `You are starting a ${order.mode === 'group' ? 'group' : 'floor pool'} order`
              : `Joining ${order.mode === 'group' ? `${order.host}'s order` : 'the Floor 3 pool'} · ${order.joined} already in`}
          </div>
        </section>

        <h2 className="menu-head">Recommended ({menu.length})</h2>
        {menu.map((m, i) => (
          <div className="mitem enter" key={m.id} style={{ animationDelay: `${i * 50}ms` }}>
            <div className="grow">
              <span className={m.veg ? 'veg' : 'nonveg'} aria-label={m.veg ? 'Veg' : 'Non veg'} />
              <div className="item-name">{m.name}</div>
              <div className="item-price">{rupees(m.price)}</div>
            </div>
            <div className="mimg-wrap">
              <div className="mimg" style={{ '--tint': r.tint } as React.CSSProperties}>
                <Icon size={40} />
              </div>
              {qty[m.id] ? (
                <div className="stepper">
                  <button onClick={() => bump(m.id, -1)} aria-label={`Remove ${m.name}`}>−</button>
                  <span key={qty[m.id]} className="stepper-n">{qty[m.id]}</span>
                  <button onClick={() => bump(m.id, 1)} aria-label={`Add another ${m.name}`}>+</button>
                </div>
              ) : (
                <button className="add" onClick={() => bump(m.id, 1)}>ADD</button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className={`cart-bar ${count ? 'show' : ''}`} aria-hidden={!count}>
        <div>
          <div className="cart-label">{count} item{count === 1 ? '' : 's'} added</div>
          <div key={count} className="cart-total">{rupees(shown)}</div>
        </div>
        <button className="cart-cta" disabled={!count} tabIndex={count ? 0 : -1} onClick={() => onDone(lines)}>
          Add to floor order
          <Chevron size={18} />
        </button>
      </div>
    </div>
  )
}
