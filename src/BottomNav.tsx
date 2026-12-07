import { Bag, Bowl, Dine, HomeIcon, SplitPlateIcon } from './Icons'

export type Tab = 'home' | 'food' | 'split' | 'instamart' | 'dineout'

const TABS: { id: Tab; label: string; Icon: (p: { size?: number }) => React.ReactElement }[] = [
  { id: 'home', label: 'Swiggy', Icon: HomeIcon },
  { id: 'food', label: 'Food', Icon: Bowl },
  { id: 'split', label: 'SplitPlate', Icon: SplitPlateIcon },
  { id: 'instamart', label: 'Instamart', Icon: Bag },
  { id: 'dineout', label: 'Dineout', Icon: Dine },
]

export default function BottomNav({ tab, onTab }: { tab: Tab; onTab: (t: Tab) => void }) {
  return (
    <nav className="bnav" aria-label="Main">
      {TABS.map(({ id, label, Icon }) => (
        <button
          key={id}
          className={`bnav-item ${tab === id ? 'on' : ''} ${id === 'split' ? 'sp' : ''}`}
          aria-current={tab === id ? 'page' : undefined}
          onClick={() => onTab(id)}
        >
          <span className="bnav-icon">
            <Icon size={22} />
            {id === 'split' && <span className="bnav-new">NEW</span>}
          </span>
          <span className="bnav-label">{label}</span>
        </button>
      ))}
    </nav>
  )
}
