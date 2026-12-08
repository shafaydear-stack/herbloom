import { useState } from 'react'
import {
  Activity, Apple, ArrowDownRight, ArrowRight, Bell, BookHeart, CalendarDays,
  Check, ChevronDown, CircleHelp, Flower2, Heart, Home, Leaf, Menu, Moon,
  Plus, Settings, Sparkles, Sun, Target, Waves, X,
} from 'lucide-react'

type Section = 'Overview' | 'My cycle' | 'Mind & mood' | 'Self-care' | 'Health' | 'My planner' | 'Journal'

const navigation: { label: Section; icon: typeof Home }[] = [
  { label: 'Overview', icon: Home },
  { label: 'My cycle', icon: Flower2 },
  { label: 'Mind & mood', icon: Waves },
  { label: 'Self-care', icon: Sparkles },
  { label: 'Health', icon: Activity },
  { label: 'My planner', icon: CalendarDays },
  { label: 'Journal', icon: BookHeart },
]

const tasks = [
  { title: 'Drink a glass of water', detail: 'A little hydration goes a long way', done: true },
  { title: 'Take a mindful break', detail: 'Give yourself five quiet minutes', done: false },
  { title: 'Follow your evening skincare', detail: 'A gentle moment just for you', done: false },
]

function App() {
  const [active, setActive] = useState<Section>('Overview')
  const [completed, setCompleted] = useState(tasks.map((task) => task.done))
  const [menuOpen, setMenuOpen] = useState(false)
  const [showReminder, setShowReminder] = useState(false)
  const finished = completed.filter(Boolean).length

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <div className="brand-lockup">
          <div className="brand-mark"><Flower2 size={22} strokeWidth={1.6} /></div>
          <div><div className="brand-name">HerBloom<span>.</span></div><div className="brand-caption">A little space for you</div></div>
          <button className="icon-button close-menu" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X size={19} /></button>
        </div>
        <div className="nav-label">YOUR SPACE</div>
        <nav className="main-nav" aria-label="Main navigation">
          {navigation.map(({ label, icon: Icon }) => (
            <button key={label} className={`nav-item ${active === label ? 'active' : ''}`} onClick={() => { setActive(label); setMenuOpen(false) }}>
              <Icon size={18} strokeWidth={1.8} /><span>{label}</span>{label === 'Overview' && <span className="nav-dot" />}
            </button>
          ))}
        </nav>
        <div className="sidebar-note">
          <div className="note-flower"><Flower2 size={19} /></div>
          <p className="note-title">A gentle reminder</p>
          <p className="note-copy">You don't have to bloom every day. Rest is part of growing, too.</p>
          <span className="note-sign">With love, HerBloom</span>
        </div>
        <button className="profile-row" onClick={() => setShowReminder(true)}>
          <div className="avatar">N</div><div className="profile-copy"><strong>Your profile</strong><span>Your personal space</span></div><Settings size={17} className="profile-settings" />
        </button>
      </aside>

      {menuOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMenuOpen(false)} />}

      <main className="main-content">
        <header className="topbar">
          <button className="icon-button mobile-menu" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu size={21} /></button>
          <div className="breadcrumb">My space <span>/</span> <strong>{active}</strong></div>
          <div className="top-actions"><span className="today-label">Tuesday, December 8</span><button className="icon-button notification-button" onClick={() => setShowReminder(!showReminder)} aria-label="Notifications"><Bell size={19} /><i /></button></div>
        </header>

        {active === 'Overview' ? (
          <>
            <section className="welcome-row">
              <div><div className="eyebrow"><Sparkles size={14} /> YOUR DAILY RESET</div><h1>A fresh day, <em>a fresh start.</em></h1><p className="welcome-subtitle">A little progress is still progress. Let's make today yours.</p></div>
              <div className="date-pill"><Sun size={17} /><span>Tuesday, 8 December</span></div>
            </section>

            <section className="hero-card">
              <div className="hero-content"><span className="hero-kicker">A NOTE TO SELF</span><h2>Grow at your<br />own <em>pace.</em></h2><p>There is beauty in becoming. Celebrate the little things you do for yourself today.</p><button className="hero-link" onClick={() => setActive('Journal')}>Write a little note <ArrowRight size={16} /></button></div>
              <div className="hero-art" aria-hidden="true"><div className="sun-disc" /><div className="art-blob" /><div className="stem stem-one"><i /><b /><span /></div><div className="stem stem-two"><i /><b /></div><div className="art-sparkle sparkle-one">✳</div><div className="art-sparkle sparkle-two">✧</div><div className="art-caption">slow down<br />and bloom</div></div>
              <div className="hero-index">01 <span>/</span> 07</div>
            </section>

            <section className="section-heading"><div><span className="eyebrow">YOUR LITTLE CHECK-IN</span><h2>How are you, really?</h2></div><button className="text-link" onClick={() => setActive('Mind & mood')}>Check in <ArrowRight size={15} /></button></section>
            <section className="mood-grid" aria-label="Mood check-in">
              {[['Radiant','☀️'],['Good','🌷'],['Okay','☁️'],['Low','🌧️'],['Tired','🌙']].map(([mood, emoji]) => <button className="mood-card" key={mood} onClick={() => setActive('Mind & mood')}><span>{emoji}</span><strong>{mood}</strong></button>)}
            </section>

            <section className="dashboard-grid">
              <article className="panel routine-panel"><div className="panel-heading"><div><span className="eyebrow">ONE STEP AT A TIME</span><h3>Today's gentle list</h3></div><span className="progress-count">{finished}/{tasks.length} done</span></div><div className="progress-track"><span style={{ width: `${(finished / tasks.length) * 100}%` }} /></div><div className="task-list">{tasks.map((task, index) => <button className={`task-row ${completed[index] ? 'task-done' : ''}`} key={task.title} onClick={() => setCompleted((old) => old.map((value, i) => i === index ? !value : value))}><span className="check-circle">{completed[index] && <Check size={13} />}</span><span className="task-copy"><strong>{task.title}</strong><small>{task.detail}</small></span><ArrowDownRight size={16} className="task-arrow" /></button>)}</div><button className="panel-footer" onClick={() => setActive('My planner')}>See your planner <ArrowRight size={15} /></button></article>

              <article className="panel cycle-panel"><div className="panel-heading"><div><span className="eyebrow">BODY & CYCLE</span><h3>Your cycle space</h3></div><div className="mini-icon"><Flower2 size={18} /></div></div><div className="cycle-empty"><div className="cycle-orbit"><div className="orbit-dot" /><Flower2 size={32} strokeWidth={1.3} /></div><strong>Get to know your rhythm</strong><p>Track your cycle and notice patterns in your own time.</p><button className="soft-button" onClick={() => setActive('My cycle')}>Explore cycle tracking <ArrowRight size={14} /></button></div><p className="privacy-note"><Heart size={12} /> Your body data should always stay private.</p></article>
            </section>

            <section className="bottom-grid"><article className="mini-panel"><div className="mini-panel-icon blush"><Moon size={18} /></div><div><span className="eyebrow">REST & RESET</span><h3>Make room for rest</h3><p>Your well-being is more than your to-do list.</p></div><button aria-label="Open self-care" onClick={() => setActive('Self-care')}><ArrowRight size={17} /></button></article><article className="mini-panel"><div className="mini-panel-icon sage"><Apple size={18} /></div><div><span className="eyebrow">DAILY WELLNESS</span><h3>Care for your whole self</h3><p>Small, kind habits can add up over time.</p></div><button aria-label="Open health" onClick={() => setActive('Health')}><ArrowRight size={17} /></button></article></section>
            <footer className="page-footer"><span>Made with care, for every version of you.</span><span><Flower2 size={13} /> HerBloom</span></footer>
          </>
        ) : (
          <section className="coming-page"><div className="coming-icon"><Flower2 size={34} /></div><span className="eyebrow">YOUR SPACE, YOUR PACE</span><h1>{active}<em>.</em></h1><p>This part of HerBloom is taking shape. Soon, you'll have a thoughtful space to care for this part of your life.</p><button className="soft-button" onClick={() => setActive('Overview')}>Back to your overview <ArrowRight size={15} /></button><div className="coming-decoration"><Leaf size={34} /><Sparkles size={18} /></div></section>
        )}
      </main>
      {showReminder && <div className="toast" role="status"><div className="toast-icon"><Heart size={16} /></div><div><strong>A little note for you</strong><span>Take things one gentle step at a time.</span></div><button onClick={() => setShowReminder(false)} aria-label="Dismiss"><X size={16} /></button></div>}
    </div>
  )
}

export default App
