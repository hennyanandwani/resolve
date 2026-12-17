import { useMemo, useState } from 'react'
import { ArrowRight, BadgeCheck, ChevronDown, CircleCheck, Clock3, Headphones, Heart, Languages, MapPin, Menu, Search, ShieldCheck, Star, UserRound, UsersRound, X } from 'lucide-react'
import './App.css'

const services = [
  { name: 'Home cleaning', category: 'Cleaning', icon: 'H', color: '#dcebe7', price: 499, worker: 'Sushila', rating: '4.9', jobs: 186 },
  { name: 'Everyday cooking', category: 'Cooking', icon: 'C', color: '#f1e8d8', price: 600, worker: 'Asha', rating: '4.8', jobs: 142 },
  { name: 'Electrician', category: 'Repairs', icon: 'E', color: '#d8e6ef', price: 250, worker: 'Vikram', rating: '4.9', jobs: 229 },
  { name: 'Plumber', category: 'Repairs', icon: 'P', color: '#e6e0ef', price: 300, worker: 'Ravi', rating: '4.7', jobs: 118 },
  { name: 'Elder care', category: 'Care', icon: 'E', color: '#dfeae8', price: 450, worker: 'Meena', rating: '5.0', jobs: 96 },
  { name: 'Math tutoring', category: 'Teaching', icon: 'M', color: '#ece4d7', price: 300, worker: 'Arjun', rating: '4.9', jobs: 74 },
]

const categories = ['All', 'Cleaning', 'Cooking', 'Repairs', 'Care', 'Teaching']

function Logo() {
  return <a className="logo" href="#top" aria-label="RESOLVE home"><span className="logo-mark">R</span><span>RESOLVE</span></a>
}

function App() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [booking, setBooking] = useState(null)
  const [booked, setBooked] = useState(false)
  const [favourites, setFavourites] = useState([])

  const filteredServices = useMemo(() => services.filter((service) => {
    const categoryMatches = activeCategory === 'All' || service.category === activeCategory
    const searchMatches = !query.trim() || `${service.name} ${service.category} ${service.worker}`.toLowerCase().includes(query.trim().toLowerCase())
    return categoryMatches && searchMatches
  }), [activeCategory, query])

  const toggleFavourite = (name) => setFavourites((current) => current.includes(name) ? current.filter((item) => item !== name) : [...current, name])
  const openBooking = (service) => { setBooking(service); setBooked(false) }
  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div className="app" id="top">
      <header className="nav-wrap">
        <nav className="nav container">
          <Logo />
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <a href="#services" onClick={() => setMenuOpen(false)}>Find help</a>
            <a href="#plans" onClick={() => setMenuOpen(false)}>Plans</a>
            <a href="#how" onClick={() => setMenuOpen(false)}>How it works</a>
            <a href="#community" onClick={() => setMenuOpen(false)}>Our community</a>
          </div>
          <div className="nav-actions">
            <button className="language-button"><Languages size={15} /> EN <ChevronDown size={13} /></button>
            <button className="login-button"><UserRound size={15} /> Log in</button>
            <button className="signup-button" onClick={() => scrollTo('#services')}>Get started</button>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero container">
            <div className="hero-copy">
              <div className="eyebrow"><span></span> Local help, verified by community</div>
              <h1>Good help,<br /><em>close to</em><br />home.</h1>
              <p>Find skilled, verified people for the everyday jobs that keep your home running. Fair pay. Clear prices. No guesswork.</p>
              <div className="hero-actions">
                <button className="primary-button" onClick={() => scrollTo('#services')}>Find help now <ArrowRight size={16} /></button>
                <button className="text-button">I’m a service provider <ArrowRight size={15} /></button>
              </div>
              <div className="hero-stats">
                <div><strong>1,340+</strong><span>Verified providers</span></div>
                <div><strong>8 cities</strong><span>Growing locally</span></div>
                <div><strong>4.9/5</strong><span>Average rating</span></div>
              </div>
            </div>
            <div className="hero-visual" aria-label="Example worker search">
              <div className="hero-orbit orbit-one"></div><div className="hero-orbit orbit-two"></div>
              <div className="booking-preview">
                <div className="preview-heading"><div><span>Available nearby</span><strong>Choose your time</strong></div><MapPin size={18} /></div>
                <div className="preview-worker">
                  <div className="worker-avatar saffron">S</div>
                  <div className="worker-details"><strong>Sushila K. <BadgeCheck size={14} fill="#c95d40" /></strong><span>Home cleaning · 2.4 km away</span></div>
                  <div className="worker-rating"><Star size={12} fill="currentColor" /> 4.9</div>
                </div>
                <div className="preview-meta"><span><Clock3 size={13} /> Today · 10:30 AM</span><span>From <strong>₹499</strong></span></div>
                <button onClick={() => openBooking(services[0])}>View available times</button>
              </div>
            </div>
          </div>
          <div className="trust-strip"><div className="container"><ShieldCheck size={16} /> Every provider is ID-verified and community-reviewed <span>•</span> Transparent prices <span>•</span> No hidden fees</div></div>
        </section>

        <section className="marketplace section" id="services">
          <div className="container">
            <div className="section-heading split">
              <div><span className="section-kicker">Explore services</span><h2>Everyday work.<br /><em>Done well.</em></h2><p>Book trusted local help for the jobs that matter.</p></div>
              <div className="search-box"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a service or locality" /><button><MapPin size={15} /> Indore <ChevronDown size={13} /></button></div>
            </div>
            <div className="category-row">{categories.map((category) => <button key={category} className={activeCategory === category ? 'active' : ''} onClick={() => setActiveCategory(category)}>{category}</button>)}</div>
            {filteredServices.length > 0 ? <div className="service-grid">{filteredServices.map((service) => (
              <article className="service-card" key={service.name}>
                <div className="service-top"><div className="service-icon" style={{ background: service.color }}>{service.icon}</div><button className={favourites.includes(service.name) ? 'heart active' : 'heart'} onClick={() => toggleFavourite(service.name)} aria-label={`Favourite ${service.name}`}><Heart size={15} fill={favourites.includes(service.name) ? 'currentColor' : 'none'} /></button><span className="verified"><BadgeCheck size={12} /> Verified</span></div>
                <h3>{service.name}</h3><p>{service.worker} · {service.jobs} completed jobs</p>
                <div className="service-bottom"><div><small>from</small><strong>₹{service.price}</strong></div><button onClick={() => openBooking(service)}>View <ArrowRight size={14} /></button></div>
              </article>
            ))}</div> : <div className="empty-state">No services match your search. Try a broader term.</div>}
            <button className="outline-button">See all services <ArrowRight size={15} /></button>
          </div>
        </section>

        <section className="plans section" id="plans">
          <div className="container">
            <div className="section-heading plans-heading"><span className="section-kicker">Flexible plans</span><h2>Good help, on a<br />plan that <em>fits.</em></h2></div>
            <div className="plan-grid">
              <article className="plan-card"><span className="plan-label">Occasional</span><h3>Weekday rhythm</h3><p>For people who need help once in a while.</p><div className="plan-price"><strong>₹299</strong><span>/ visit</span></div><ul><li><CircleCheck size={14} /> Book any available service</li><li><CircleCheck size={14} /> Flexible rescheduling</li><li><CircleCheck size={14} /> Standard support</li></ul><button onClick={() => openBooking(services[0])}>Choose a service <ArrowRight size={15} /></button></article>
              <article className="plan-card featured"><span className="plan-label">Most popular</span><h3>Monthly circle</h3><p>Reliable recurring help with your favourite provider.</p><div className="plan-price"><strong>₹399</strong><span>/ month</span></div><ul><li><CircleCheck size={14} /> Save repeat providers</li><li><CircleCheck size={14} /> Priority time slots</li><li><CircleCheck size={14} /> Priority support</li></ul><button onClick={() => openBooking(services[1])}>Join monthly circle <ArrowRight size={15} /></button></article>
              <article className="plan-card"><span className="plan-label">Community</span><h3>Yearly neighbour</h3><p>For homes and housing societies that need ongoing care.</p><div className="plan-price"><strong>₹3,999</strong><span>/ year</span></div><ul><li><CircleCheck size={14} /> Dedicated provider pool</li><li><CircleCheck size={14} /> Society-level support</li><li><CircleCheck size={14} /> Community dispute desk</li></ul><button onClick={() => openBooking(services[4])}>Explore community <ArrowRight size={15} /></button></article>
            </div>
          </div>
        </section>

        <section className="community section" id="community">
          <div className="container"><span className="section-kicker light">Built with local communities</span><div className="community-grid"><h2>A marketplace<br />with a <em>memory.</em></h2><p>RESOLVE is shaped by workers and neighbours—not algorithms. Every rating, referral and resolution makes the network more reliable.</p><div className="community-features"><div><span><ShieldCheck size={17} /></span><strong>A real identity</strong><p>Identity and skill checks, explained clearly.</p></div><div><span><UsersRound size={17} /></span><strong>A clear voice</strong><p>Providers vote on commission and policies.</p></div><div><span><Headphones size={17} /></span><strong>A shared say</strong><p>Human support for every dispute.</p></div></div></div></div>
        </section>

        <section className="how section" id="how">
          <div className="container">
            <div className="section-heading split"><div><span className="section-kicker">How it works</span><h2>From “I need help”<br />to <em>sorted.</em></h2></div><p>Three simple steps, with a real person at every stage.</p></div>
            <div className="steps-grid"><article><div className="step-number">1</div><h3>Choose your help</h3><p>Search, filter and compare nearby verified providers.</p></article><article><div className="step-number">2</div><h3>Book a clear slot</h3><p>See the price and choose a time that works for you.</p></article><article><div className="step-number">3</div><h3>Get it done, together</h3><p>Track the job, pay securely and share a review.</p></article></div>
            <div className="support-banner"><div><span className="support-kicker">We stay accountable</span><h3>You should not have to take a<br />leap of faith to ask for help.</h3><p>Track every booking and raise an issue with a named resolution team.</p><button>Explore resolve support <ArrowRight size={15} /></button></div><div className="support-ticket"><span className="ticket-status">Resolved</span><div className="ticket-person"><div>MK</div><strong>Meena K.<small>Community support</small></strong></div><div className="ticket-copy"><CircleCheck size={13} /> Your booking issue has been resolved.</div></div></div>
          </div>
        </section>

        <section className="live-section"><div className="container"><div className="section-heading split light-heading"><div><span className="section-kicker light">Live confidence</span><h2>It works better<br />when everyone <em>does.</em></h2></div></div><div className="live-grid"><article className="live-card"><span className="live-status"><i></i> TODAY · 10:30 AM</span><h3>Book with confidence. Live with less admin.</h3><p>Track arrival, progress and completion in one place.</p><div className="job-progress"><span className="done">Confirmed</span><span className="done">On the way</span><span>In progress</span></div></article><article className="chat-card"><div className="chat-row"><div className="small-avatar">SK</div><strong>Sushila is on the way</strong><span>10:32</span></div><div className="chat-message">I’ll reach your building in about 8 minutes.</div><div className="chat-message">Please share the key at reception. <CircleCheck size={12} /></div></article></div></div></section>

        <footer className="footer"><div className="container"><div className="footer-grid"><div><Logo /><p>Fair work, trusted homes and stronger local communities.</p></div><div><h4>For households</h4><a href="#services">Find a provider</a><a href="#plans">Membership</a><a href="#how">Safety</a></div><div><h4>For providers</h4><a href="#community">Join the cooperative</a><a href="#community">Provider support</a><a href="#community">Cooperative council</a></div><div><h4>Need help?</h4><a href="tel:+911800000000">1800 000 000</a><a href="mailto:hello@resolve.local">hello@resolve.local</a><button className="sos-button">Report a safety issue</button></div></div><div className="footer-bottom"><span>© 2026 RESOLVE Cooperative</span><span>Privacy · Terms · Grievance policy</span></div></div></footer>
      </main>

      {booking && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setBooking(null)}><div className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title"><button className="modal-close" onClick={() => setBooking(null)} aria-label="Close"><X size={18} /></button>{!booked ? <><span className="section-kicker">Confirm booking</span><h2 id="booking-title">{booking.name}</h2><p className="modal-provider"><BadgeCheck size={15} /> {booking.worker} · Verified provider · {booking.rating} rating</p><div className="booking-options"><button className="selected"><span>Today</span><strong>10:30 AM</strong></button><button><span>Today</span><strong>2:00 PM</strong></button><button><span>Tomorrow</span><strong>9:00 AM</strong></button></div><div className="booking-summary"><span>Estimated cost</span><strong>₹{booking.price}</strong></div><button className="confirm-button" onClick={() => setBooked(true)}>Confirm booking <ArrowRight size={16} /></button></> : <div className="success-state"><div><CircleCheck size={32} /></div><h2>Booking confirmed</h2><p>{booking.worker} is scheduled for 10:30 AM today.</p><button className="confirm-button" onClick={() => setBooking(null)}>Done</button></div>}</div></div>}
    </div>
  )
}

export default App
