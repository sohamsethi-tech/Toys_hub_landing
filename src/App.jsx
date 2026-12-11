import { useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import Lenis from 'lenis'
import Scene from './Scene.jsx'
import { SHOP, ticker, categories, stats, products } from './content.js'

const bgs = ['#38bdf8', '#fcd34d', '#fdf2f8', '#fff7ed', '#7c3aed']

export default function App() {
  const progress = useRef(0), squash = useRef(0), [load, setLoad] = useState(0), [count, setCount] = useState(0)

  useEffect(() => { // fake-but-smooth loader
    let n = 0; const id = setInterval(() => { n += 4; setLoad(Math.min(n, 100)); if (n >= 100) clearInterval(id) }, 40)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09 })
    const secs = [...document.querySelectorAll('[data-s]')]
    const update = () => {
      const y = window.scrollY + innerHeight * 0.5
      let i = 0; secs.forEach((s, k) => { if (s.offsetTop <= y) i = k })
      const top = secs[i].offsetTop, next = secs[i + 1] ? secs[i + 1].offsetTop : top + secs[i].offsetHeight
      progress.current = i + Math.min(Math.max((y - top) / (next - top), 0), 1) * 0.999
      document.documentElement.style.setProperty('--bg', bgs[i])
    }
    lenis.on('scroll', update); update()
    let raf; const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop) }; raf = requestAnimationFrame(loop)
    const io = new IntersectionObserver((e) => e.forEach((x) => x.isIntersecting && x.target.classList.add('in')), { threshold: 0.15 })
    document.querySelectorAll('.rv').forEach((el) => io.observe(el))
    return () => { cancelAnimationFrame(raf); lenis.destroy(); io.disconnect() }
  }, [])

  return (
    <>
      <div className={'loader' + (load >= 100 ? ' done' : '')}><b>ToysHub</b><span>{load}%</span></div>
      <Canvas className="cv" dpr={[1, 1.75]} camera={{ position: [0, 0, 7], fov: 40 }} gl={{ alpha: true, powerPreference: 'high-performance' }}>
        <Scene progress={progress} squash={squash} />
      </Canvas>

      <main className="content">
        <nav><b>ToysHub<small> Panipat</small></b><a className="btn sm" href={SHOP + '/products'}>Shop now</a></nav>

        <section data-s className="hero">
          <div className="col rv">
            <p className="tag">Big fun · Small price</p>
            <h1>Endless <em>joy</em>,<br />sab kuchh sirf <span className="n">₹99</span></h1>
            <p>Toys, games, gifts aur bahut kuch. Same day shipping available.</p>
            <a className="btn" href={SHOP + '/products'}>Shop now →</a>
            <p className="hint">👆 Bear ko click karke dekho</p>
          </div>
        </section>

        <section data-s className="why">
          <div className="col right rv">
            <h2>You name it,<br />we have it.</h2>
            <div className="stats">{stats.map(([a, b]) => <div key={a}><b>{a}</b><span>{b}</span></div>)}</div>
          </div>
        </section>

        <section data-s className="cats">
          <h2 className="rv">Category you may like</h2>
          <div className="grid5">
            {categories.map((c, i) => (
              <a key={c.name} className="cat rv" style={{ '--c': c.color, transitionDelay: i * 70 + 'ms' }} href={SHOP + c.link}>
                <i>{c.emoji}</i><span>{c.name}</span>
              </a>
            ))}
          </div>
        </section>

        <section data-s className="prods">
          <h2 className="rv">Top picks · 30% off</h2>
          <div className="grid3">
            {products.map((p, i) => (
              <article key={p.name} className="card rv" style={{ transitionDelay: (i % 3) * 80 + 'ms' }}>
                <div className="pic" style={{ background: p.color }}>{p.img ? <img src={p.img} alt={p.name} loading="lazy" /> : <i>{p.emoji}</i>}</div>
                <h3>{p.name}</h3>
                <div className="row"><span><b>₹{p.price}</b> <s>₹{p.mrp}</s></span><a className="btn sm" href={SHOP + '/products'}>Add</a></div>
              </article>
            ))}
          </div>
        </section>

        <section data-s className="end">
          <div className="rv"><h2>Ready to play?</h2><a className="btn yellow" href={SHOP + '/products'}>Shop now 🛒</a>
            <footer>© ToysHub Panipat · Toys for every child</footer></div>
        </section>
      </main>
    </>
  )
}
