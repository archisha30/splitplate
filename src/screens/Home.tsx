import { restaurants } from '../data'
import { Bowl, Chevron, Clock, Cup, Down, Mic, Pin, Roll, Search, SplitPlateIcon, Star } from '../Icons'
import { cuisineIcon } from '../Icons'

const CATEGORIES = [
  { name: 'Biryani', Icon: Bowl, tint: '#FF7A1A' },
  { name: 'Rolls', Icon: Roll, tint: '#E8486B' },
  { name: 'Chai', Icon: Cup, tint: '#12A36B' },
  { name: 'Noodles', Icon: Bowl, tint: '#8A5CF6' },
  { name: 'Snacks', Icon: Roll, tint: '#E2A400' },
]

export default function Home({ onOpenSplit }: { onOpenSplit: () => void }) {
  return (
    <div className="screen">
      <div className="scroll has-nav">
        <header className="home-head">
          <div className="addr">
            <div className="addr-top">
              <Pin size={20} className="addr-pin" />
              <span>PST Hostel</span>
              <Down size={16} />
            </div>
            <div className="addr-sub">Block B, Floor 3, Bengaluru</div>
          </div>
          <div className="me-badge">A</div>
        </header>

        <div className="search">
          <span className="search-text">Search for 'Biryani'</span>
          <Search size={20} />
          <span className="search-div" />
          <Mic size={20} className="search-mic" />
        </div>

        <button className="sp-banner enter" onClick={onOpenSplit}>
          <div className="sp-banner-text">
            <span className="sp-new">NEW</span>
            <div className="sp-banner-title">Order with your floor, split the delivery fee</div>
            <div className="sp-banner-cta">
              Try SplitPlate <Chevron size={14} />
            </div>
          </div>
          <div className="sp-banner-art">
            <SplitPlateIcon size={54} />
          </div>
        </button>

        <h2 className="sec-title">What's on your mind?</h2>
        <div className="cats">
          {CATEGORIES.map(({ name, Icon, tint }, i) => (
            <div className="cat enter" key={name} style={{ animationDelay: `${i * 40}ms` }}>
              <div className="cat-circle" style={{ '--tint': tint } as React.CSSProperties}>
                <Icon size={28} />
              </div>
              <span>{name}</span>
            </div>
          ))}
        </div>

        <h2 className="sec-title">Restaurants near your hostel</h2>
        {restaurants.map((r, i) => {
          const Icon = cuisineIcon[r.icon]
          return (
            <article className="rest-card enter" key={r.id} style={{ animationDelay: `${i * 60}ms` }}>
              <div className="rest-img" style={{ '--tint': r.tint } as React.CSSProperties}>
                <Icon size={64} />
                <div className="rest-offer">{r.offer}</div>
              </div>
              <div className="rest-body">
                <div className="rest-name">{r.name}</div>
                <div className="rest-meta">
                  <span className="star-dot"><Star size={10} /></span>
                  <b>{r.rating}</b> · <Clock size={13} /> {r.eta}
                </div>
                <div className="rest-sub">{r.cuisine}</div>
                <div className="rest-sub">{r.area}</div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
