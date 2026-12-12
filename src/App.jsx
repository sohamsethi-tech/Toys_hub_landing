import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Gift, Menu, Sparkles, X } from 'lucide-react'
import { BEE_MASCOT, BRAND_LOGO, CAMPAIGN_IMAGE, categories, HERO_MASCOT, products, SHOP, SNAIL_MASCOT } from './content.js'

const money = (value) => `₹${value.toLocaleString('en-IN')}`

function ExternalArrow() {
  return <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" />
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const links = [
    { label: 'Happy finds', href: '#finds' },
    { label: 'Pick your play', href: '#moods' },
    { label: 'The ₹99 nook', href: '#about' },
  ]

  return (
    <>
      <div className="ticker" aria-label="Little things, big smiles. Same-day delivery around Panipat.">
        <div className="ticker-track" aria-hidden="true">
          {Array.from({ length: 2 }).map((_, index) => (
            <span className="ticker-set" key={index}>
              <Sparkles size={13} />
              <span>LITTLE THINGS, BIG SMILES</span>
              <i>✳</i>
              <span>SAME-DAY DELIVERY AROUND PANIPAT</span>
              <Sparkles size={13} />
            </span>
          ))}
        </div>
      </div>
      <header className="site-header">
        <div className="header-shell">
          <a className="brand-lockup" href="#home" aria-label="ToysHub home">
            <img className="brand-logo" src={BRAND_LOGO} alt="" />
            <span className="brand-copy"><strong>toys<span>hub</span></strong><small>WHERE FUN BEGINS</small></span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {links.map((link) => <a href={link.href} key={link.label}>{link.label}</a>)}
          </nav>
          <div className="header-actions">
            <a className="header-shop" href={SHOP + '/products'} aria-label="Shop ToysHub toys">
              <span>Pick a little joy</span><Gift size={17} aria-hidden="true" /><ExternalArrow />
            </a>
            <button
              className="menu-toggle"
              type="button"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
          >
            {links.map((link) => (
              <a href={link.href} key={link.label} onClick={() => setMenuOpen(false)}>{link.label}<ArrowRight size={18} /></a>
            ))}
            <a href={SHOP + '/products'}>Shop all toys<ExternalArrow /></a>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  )
}

function Hero() {
  return (
    <section className="hero" id="home">
      <motion.div
        className="hero-copy"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.2, 0.75, 0.25, 1] }}
      >
        <p className="eyebrow"><span className="eyebrow-dot" /> A little wonderland in Panipat</p>
        <h1>Small finds.<br />Big <em>play.</em></h1>
        <p className="hero-intro">The toy they didn’t know they needed. The gift they won’t put down. Find a little something for every kind of curious.</p>
        <div className="hero-actions">
          <a className="button button-dark" href={SHOP + '/products'}>Find your next favourite <ExternalArrow /></a>
          <a className="under-link" href="#finds">Take a look around <ArrowDown size={16} aria-hidden="true" /></a>
        </div>
        <div className="hero-note"><span>₹</span><p>Little joys, all over town.<br /><b>Same-day delivery available in Panipat.</b></p></div>
      </motion.div>
      <motion.div
        className="hero-art"
        initial={{ opacity: 0, scale: 0.94, rotate: 2 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.9, delay: 0.1, ease: [0.2, 0.75, 0.25, 1] }}
      >
        <img src={HERO_MASCOT} alt="ToysHub's happy pink-and-white panda mascot" fetchPriority="high" />
        <span className="art-stamp">HELLO,<br />PLAYTIME!</span>
        <span className="art-caption">A LITTLE JOY, FROM TOYSHUB</span>
      </motion.div>
      <a className="hero-scroll" href="#finds"><span>SCROLL FOR THE GOOD STUFF</span><ArrowDown size={15} aria-hidden="true" /></a>
      <span className="hero-index">TOYSHUB · 01 / 04</span>
    </section>
  )
}

function ProductCard({ product, index }) {
  const saving = Math.round((1 - product.price / product.mrp) * 100)
  return (
    <motion.article
      className="product"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <a className="product-image" href={product.url} aria-label={`View ${product.name}`}>
        <span className="sale-tag">-{saving}%</span>
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="product-view">TAKE A CLOSER LOOK <ArrowUpRight size={15} aria-hidden="true" /></span>
      </a>
      <div className="product-details">
        <div><h3>{product.name}</h3><span>TOYSHUB PICK</span></div>
        <p><b>{money(product.price)}</b><s>{money(product.mrp)}</s></p>
      </div>
    </motion.article>
  )
}

function Finds() {
  return (
    <section className="finds section-wrap" id="finds">
      <div className="section-topline"><span>01 — THE HAPPY FINDS</span><a href={SHOP + '/products'}>See everything in store <ExternalArrow /></a></div>
      <div className="section-heading">
        <div><p className="eyebrow">A few very good picks</p><h2>Instant<br /><em>favourites.</em></h2></div>
        <div className="finds-aside">
          <p>Little treats, clever finds, and gifts that get the good kind of “wow”.</p>
          <span className="mascot-badge bee-badge"><img src={BEE_MASCOT} alt="" loading="lazy" /></span>
        </div>
      </div>
      <div className="product-grid">
        {products.map((product, index) => <ProductCard key={product.name} product={product} index={index} />)}
      </div>
    </section>
  )
}

function Moods() {
  return (
    <section className="moods" id="moods">
      <div className="section-wrap">
        <div className="section-topline"><span>02 — PICK YOUR KIND OF PLAY</span><span>FOUR WAYS TO FIND YOUR THING</span></div>
        <div className="section-heading mood-heading">
          <div><p className="eyebrow">Start wherever you like</p><h2>What are we<br />in the <em>mood for?</em></h2></div>
          <p>From pocket-money surprises to the one gift they’ve been talking about all week.</p>
        </div>
        <div className="mood-list">
          {categories.map((category, index) => (
            <a className="mood-row" href={category.url} key={category.name}>
              <span className="mood-number">0{index + 1}</span>
              <span className="mood-title">{category.name}</span>
              <span className="mood-detail">{category.detail}</span>
              <span className="mood-thumb"><img src={category.image} alt="" loading="lazy" /></span>
              <span className="mood-arrow"><ArrowUpRight size={21} aria-hidden="true" /></span>
            </a>
          ))}
        </div>
        <div className="moods-trail" aria-hidden="true">
          <span>NO RUSH. GOOD THINGS TAKE PLAYTIME.</span>
          <img src={SNAIL_MASCOT} alt="" loading="lazy" />
        </div>
      </div>
    </section>
  )
}

function Campaign() {
  return (
    <section className="campaign section-wrap" id="about">
      <div className="campaign-copy">
        <p className="eyebrow"><span className="eyebrow-dot" /> THE LITTLE-PRICE, BIG-SMILE DEPARTMENT</p>
        <h2>Good things<br />come in <em>₹99s.</em></h2>
        <p>Meet the 99 Store: a whole shelf of little surprises, ready to make an ordinary day a bit more fun.</p>
        <a className="button button-light" href={categories[0].url}>Wander through the 99 Store <ExternalArrow /></a>
      </div>
      <a className="campaign-image" href={categories[0].url} aria-label="Explore ToysHub's 99 Store">
        <img src={CAMPAIGN_IMAGE} alt="ToysHub 99 Store, with toys and gifts for every child" loading="lazy" />
      </a>
      <span className="campaign-index">THE 99 STORE · TOYSHUB PANIPAT</span>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main section-wrap">
        <div><a className="wordmark footer-wordmark" href="#home">toys<span>hub</span><b>®</b></a><p>A little wonderland in Panipat.<br />Toys, games, gifts & a whole lot of joy.</p></div>
        <div className="footer-links"><span>COME SAY HELLO</span><a href="tel:+917419174197">+91 74191 74197</a><a href="https://www.instagram.com/toyshub_pnp/" target="_blank" rel="noreferrer">Instagram <ExternalArrow /></a></div>
        <a className="footer-shop" href={SHOP + '/products'}>There’s more where that came from <ArrowUpRight size={22} aria-hidden="true" /></a>
      </div>
      <div className="footer-bottom section-wrap"><span>© ToysHub Panipat · Toys for every child</span><a href="#home">BACK TO THE TOP ↑</a><span>MADE FOR PLAY</span></div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Finds />
        <Moods />
        <Campaign />
      </main>
      <Footer />
    </>
  )
}
