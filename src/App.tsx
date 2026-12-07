import { useState } from 'react'
import { flushSync } from 'react-dom'
import { reducedMotion } from './fx'
import './App.css'
import { type Line, type Mode, type OpenOrder, type Person } from './data'
import FloorFeed from './screens/FloorFeed'
import Menu from './screens/Menu'
import LiveSplit from './screens/LiveSplit'
import GatePickup from './screens/GatePickup'
import Home from './screens/Home'
import BottomNav, { type Tab } from './BottomNav'

type Screen = 'home' | 'feed' | 'menu' | 'split' | 'gate'

export type Placed = { people: Person[]; restaurantId: string; fees: number; soloFees: number }

export default function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [tab, setTab] = useState<Tab>('food')
  const [order, setOrder] = useState<OpenOrder | null>(null)
  const [isHost, setIsHost] = useState(false)
  const [myItems, setMyItems] = useState<Line[]>([])
  const [placed, setPlaced] = useState<Placed | null>(null)

  // Slide between screens with the View Transitions API where supported.
  const go = (update: () => void, dir: 'fwd' | 'back' = 'fwd') => {
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown }
    if (!doc.startViewTransition || reducedMotion()) return update()
    document.documentElement.dataset.dir = dir
    doc.startViewTransition(() => flushSync(update))
  }

  const join = (o: OpenOrder) => {
    go(() => {
      setOrder(o)
      setIsHost(false)
      setScreen('menu')
    })
  }

  const start = (mode: Mode) => {
    go(() => {
      setOrder({
        id: 'new',
        mode,
        host: 'You',
        room: '307',
        restaurantId: '',
        joined: 0,
        minPeople: mode === 'group' ? 4 : 6,
        closesInSec: 10 * 60,
      })
      setIsHost(true)
      setScreen('menu')
    })
  }

  // Only the SplitPlate tab is built; the other tabs show the Food home.
  const onTab = (t: Tab) => {
    if (t === tab) return
    go(() => {
      setTab(t)
      setScreen(t === 'split' ? 'feed' : 'home')
    }, t === 'split' ? 'fwd' : 'back')
  }

  const restart = () => {
    go(() => {
      setOrder(null)
      setMyItems([])
      setPlaced(null)
      setScreen('feed')
    }, 'back')
  }

  return (
    <div className="stage">
      <div className="phone">
        {screen === 'home' && <Home onOpenSplit={() => onTab('split')} />}
        {screen === 'feed' && <FloorFeed onJoin={join} onStart={start} />}
        {screen === 'menu' && order && (
          <Menu
            order={order}
            isHost={isHost}
            onPickRestaurant={(id) => go(() => setOrder({ ...order, restaurantId: id }))}
            onBack={restart}
            onDone={(items) => {
              go(() => {
                setMyItems(items)
                setScreen('split')
              })
            }}
          />
        )}
        {screen === 'split' && order && (
          <LiveSplit
            order={order}
            isHost={isHost}
            myItems={myItems}
            onPlaced={(p) => {
              go(() => {
                setPlaced(p)
                setScreen('gate')
              })
            }}
          />
        )}
        {screen === 'gate' && placed && <GatePickup placed={placed} onRestart={restart} />}
        {(screen === 'home' || screen === 'feed') && <BottomNav tab={tab} onTab={onTab} />}
      </div>
    </div>
  )
}
