// ─────────────────────────────────────────────────────────────────────────────
// AtlasHero3D — home immersiva con scena 3D guidata dallo scroll.
// Montagne dell'Atlas procedurali + sole dorato + particelle, camera che
// avanza nella scena mentre l'utente scrolla. Palette coerente col brand.
// ─────────────────────────────────────────────────────────────────────────────
import { useRef, useMemo, useEffect, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useLang } from '../App.jsx'
import { ATLAS_I18N } from '../data/i18n.js'
import AtlasWordmark from './AtlasWordmark.jsx'

// Copy dell'hero per lingua (fallback fr)
const HERO_COPY = {
  fr: {
    kicker: 'Maison Atlas · Depuis l\u2019Europe',
    line2a: 'Une sélection', line2b: 'd\u2019exception',
    line2sub: 'Beauté · Maison · Mode — choisis en Europe, livrés au Maroc.',
    line3a: 'Chaque', line3b: 'quinzaine',
    line3sub: 'Un départ toutes les deux semaines. Suivi de bout en bout.',
    cta: 'Découvrir la collection',
    scroll: 'Faites défiler',
  },
  it: {
    kicker: 'Maison Atlas · Dall\u2019Europa',
    line2a: 'Una selezione', line2b: 'd\u2019eccezione',
    line2sub: 'Bellezza · Casa · Moda — scelti in Europa, consegnati in Marocco.',
    line3a: 'Ogni', line3b: 'quindici giorni',
    line3sub: 'Una partenza ogni due settimane. Tracciamento completo.',
    cta: 'Scopri la collezione',
    scroll: 'Scorri',
  },
  en: {
    kicker: 'Maison Atlas · From Europe',
    line2a: 'An exceptional', line2b: 'selection',
    line2sub: 'Beauty · Home · Fashion — curated in Europe, delivered to Morocco.',
    line3a: 'Every', line3b: 'two weeks',
    line3sub: 'A departure every fortnight. Tracked end to end.',
    cta: 'Discover the collection',
    scroll: 'Scroll',
  },
  es: {
    kicker: 'Maison Atlas · Desde Europa',
    line2a: 'Una selección', line2b: 'excepcional',
    line2sub: 'Belleza · Hogar · Moda — elegidos en Europa, entregados en Marruecos.',
    line3a: 'Cada', line3b: 'quince días',
    line3sub: 'Una salida cada dos semanas. Seguimiento completo.',
    cta: 'Descubrir la colección',
    scroll: 'Desliza',
  },
  ar: {
    kicker: 'ميزون أطلس · من أوروبا',
    line2a: 'تشكيلة', line2b: 'استثنائية',
    line2sub: 'تجميل · منزل · أزياء — مختارة في أوروبا، تُسلَّم إلى المغرب.',
    line3a: 'كل', line3b: 'أسبوعين',
    line3sub: 'انطلاقة كل أسبوعين. تتبع من البداية إلى النهاية.',
    cta: 'اكتشف التشكيلة',
    scroll: 'مرّر للأسفل',
  },
}

// ── Value noise deterministico (niente dipendenze extra) ────────────────────
function makeNoise(seed = 7) {
  const rand = (x, y) => {
    const s = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453
    return s - Math.floor(s)
  }
  const smooth = t => t * t * (3 - 2 * t)
  return (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y)
    const xf = x - xi, yf = y - yi
    const a = rand(xi, yi), b = rand(xi + 1, yi)
    const c = rand(xi, yi + 1), d = rand(xi + 1, yi + 1)
    const u = smooth(xf), v = smooth(yf)
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v
  }
}

// ── Catena montuosa procedurale ──────────────────────────────────────────────
function MountainRange({ z, amp, color, seed, width = 90, depth = 26, segs = 120 }) {
  const geometry = useMemo(() => {
    const noise = makeNoise(seed)
    const geo = new THREE.PlaneGeometry(width, depth, segs, Math.round(segs * depth / width))
    geo.rotateX(-Math.PI / 2)
    const pos = geo.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), zz = pos.getZ(i)
      // Ridged fbm: creste appuntite tipo Atlante
      let h = 0, f = 0.055, a = 1
      for (let o = 0; o < 4; o++) {
        h += (1 - Math.abs(noise(x * f, zz * f) * 2 - 1)) * a
        f *= 2.1; a *= 0.48
      }
      // Le montagne si alzano verso il fondo, valle al centro davanti
      const back = THREE.MathUtils.smoothstep(-zz, -4, depth * 0.5)
      const valley = 1 - Math.exp(-(x * x) / 180) * Math.exp(-((zz + depth * 0.3) ** 2) / 60)
      pos.setY(i, h * amp * back * valley)
    }
    geo.computeVertexNormals()
    return geo
  }, [z, amp, seed, width, depth, segs])

  return (
    <mesh geometry={geometry} position={[0, 0, z]} receiveShadow>
      <meshStandardMaterial color={color} roughness={0.95} metalness={0.05} flatShading />
    </mesh>
  )
}

// ── Particelle dorate fluttuanti ─────────────────────────────────────────────
function GoldDust({ count = 350 }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 50
      arr[i * 3 + 1] = Math.random() * 12
      arr[i * 3 + 2] = -Math.random() * 45 + 6
    }
    return arr
  }, [count])

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.elapsedTime * 0.008
      ref.current.position.y = Math.sin(clock.elapsedTime * 0.3) * 0.25
    }
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.07} color="#C9963B" transparent opacity={0.75}
        sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

// ── Sole dorato con alone ────────────────────────────────────────────────────
function GoldenSun({ sunRef }) {
  const glowTexture = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = c.height = 256
    const ctx = c.getContext('2d')
    const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128)
    g.addColorStop(0, 'rgba(250,225,160,0.9)')
    g.addColorStop(0.35, 'rgba(220,160,60,0.35)')
    g.addColorStop(1, 'rgba(220,160,60,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 256, 256)
    return new THREE.CanvasTexture(c)
  }, [])

  return (
    <group ref={sunRef} position={[-6, 7, -38]}>
      <mesh>
        <sphereGeometry args={[2.4, 48, 48]} />
        <meshBasicMaterial color="#F2C879" toneMapped={false} />
      </mesh>
      <sprite scale={[16, 16, 1]}>
        <spriteMaterial map={glowTexture} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
    </group>
  )
}

// ── Regia della camera legata allo scroll ────────────────────────────────────
function SceneDirector({ progressRef, mouseRef, reduced }) {
  const { camera, scene } = useThree()
  const sunRef = useRef()
  const smooth = useRef(0)

  useEffect(() => {
    scene.fog = new THREE.Fog('#F7F2E8', 14, 70)
    camera.position.set(0, 2.2, 14)
  }, [scene, camera])

  useFrame((_, dt) => {
    const target = reduced ? 0 : progressRef.current
    // Smorzamento: la scena "insegue" lo scroll con eleganza
    smooth.current = THREE.MathUtils.damp(smooth.current, target, 3.2, dt)
    const p = smooth.current

    // Percorso camera: avanza nella valle, sale leggermente, poi plana
    const z = THREE.MathUtils.lerp(14, -6, THREE.MathUtils.smoothstep(p, 0, 1))
    const y = 2.2 + Math.sin(p * Math.PI) * 1.6
    const mx = mouseRef.current.x * 0.6
    const my = mouseRef.current.y * 0.3
    camera.position.set(mx, y + my, z)
    camera.lookAt(mx * 0.3, 1.6 + Math.sin(p * Math.PI * 0.5) * 0.8, z - 18)

    // Il sole scende verso l'orizzonte (tramonto) mentre scrolli
    if (sunRef.current) {
      sunRef.current.position.y = THREE.MathUtils.lerp(7, 2.6, p)
      sunRef.current.position.x = THREE.MathUtils.lerp(-6, 3, p)
    }

    // La nebbia si scalda leggermente verso il fondo
    if (scene.fog) {
      scene.fog.color.lerpColors(
        new THREE.Color('#F7F2E8'),
        new THREE.Color('#F3E6CB'),
        p
      )
    }
  })

  return <GoldenSun sunRef={sunRef} />
}

// ── Scena completa ───────────────────────────────────────────────────────────
function AtlasScene({ progressRef, mouseRef, reduced }) {
  return (
    <>
      <color attach="background" args={['#F7F2E8']} />
      <hemisphereLight args={['#FFF6E3', '#8A8278', 0.9]} />
      <directionalLight position={[-8, 12, -20]} intensity={1.4} color="#F2C879" />
      <SceneDirector progressRef={progressRef} mouseRef={mouseRef} reduced={reduced} />
      {/* Tre catene: lontana chiara → vicina scura, come il sipario originale */}
      <MountainRange z={-34} amp={7.5} color="#C9BFAC" seed={11} />
      <MountainRange z={-22} amp={6.0} color="#7A7264" seed={23} />
      <MountainRange z={-8}  amp={4.6} color="#2A2620" seed={37} />
      <GoldDust />
    </>
  )
}

// ── Componente principale: canvas fisso + sezioni narrative ─────────────────
export default function AtlasHero3D({ onExplore }) {
  const { lang } = useLang()
  const T = ATLAS_I18N[lang] || ATLAS_I18N.fr
  const H = HERO_COPY[lang] || HERO_COPY.fr

  const wrapRef = useRef(null)
  const canvasWrapRef = useRef(null)
  const progressRef = useRef(0)
  const mouseRef = useRef({ x: 0, y: 0 })
  const [reduced, setReduced] = useState(false)

  // Rispetta prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const fn = e => setReduced(e.matches)
    mq.addEventListener('change', fn)
    return () => mq.removeEventListener('change', fn)
  }, [])

  // Progress dello scroll dentro l'hero (0 → 1)
  useEffect(() => {
    let raf = 0
    const tick = () => {
      const el = wrapRef.current
      if (el) {
        const total = el.offsetHeight - window.innerHeight
        const passed = -el.getBoundingClientRect().top
        const p = THREE.MathUtils.clamp(total > 0 ? passed / total : 0, 0, 1)
        progressRef.current = p
        // Dopo l'hero le montagne restano visibili in trasparenza dietro la
        // collezione, poi svaniscono del tutto (e la GPU si libera)
        if (canvasWrapRef.current) {
          const beyond = (passed - total) / window.innerHeight // vh oltre l'hero
          const fade = THREE.MathUtils.clamp((beyond - 0.35) / 1.1, 0, 1)
          canvasWrapRef.current.style.opacity = String(1 - fade)
          canvasWrapRef.current.style.visibility = fade >= 1 ? 'hidden' : 'visible'
        }
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  // Parallasse leggera col mouse
  useEffect(() => {
    const fn = e => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      mouseRef.current.y = -(e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('pointermove', fn)
    return () => window.removeEventListener('pointermove', fn)
  }, [])

  // Reveal delle sezioni narrative
  useEffect(() => {
    const els = wrapRef.current?.querySelectorAll('.atlas-hero-panel') || []
    const io = new IntersectionObserver(
      entries => entries.forEach(en => en.target.classList.toggle('atlas-in', en.isIntersecting)),
      { threshold: 0.45 }
    )
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [lang])

  return (
    <div ref={wrapRef} className="atlas-hero3d" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      {/* Canvas 3D fisso dietro tutto */}
      <div ref={canvasWrapRef} className="atlas-hero3d-canvas">
        <Canvas
          dpr={[1, 1.75]}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
          camera={{ fov: 52, near: 0.1, far: 120 }}
        >
          <AtlasScene progressRef={progressRef} mouseRef={mouseRef} reduced={reduced} />
        </Canvas>
        <div className="atlas-hero3d-grain" />
      </div>

      {/* Pannello 1 — apertura */}
      <section className="atlas-hero-panel">
        <div className="atlas-hero-inner">
          <div className="atlas-hero-kicker">{H.kicker}</div>
          <div className="atlas-hero-mark"><AtlasWordmark size={64} /></div>
          <p className="atlas-hero-tagline">{T.tagline}</p>
          <div className="atlas-hero-scrollcue">
            <span>{H.scroll}</span>
            <span className="atlas-hero-scrollline" />
          </div>
        </div>
      </section>

      {/* Pannello 2 — selezione */}
      <section className="atlas-hero-panel">
        <div className="atlas-hero-inner">
          <h2 className="atlas-hero-h">
            <span className="atlas-hero-h-l1">{H.line2a}</span>
            <span className="atlas-hero-h-l2">{H.line2b}</span>
          </h2>
          <p className="atlas-hero-sub">{H.line2sub}</p>
        </div>
      </section>

      {/* Pannello 3 — cadenza */}
      <section className="atlas-hero-panel">
        <div className="atlas-hero-inner">
          <h2 className="atlas-hero-h">
            <span className="atlas-hero-h-l1">{H.line3a}</span>
            <span className="atlas-hero-h-l2">{H.line3b}</span>
          </h2>
          <p className="atlas-hero-sub">{H.line3sub}</p>
          <button className="atlas-btn atlas-btn-primary atlas-hero-cta" onClick={onExplore}>
            {H.cta}
          </button>
        </div>
      </section>
    </div>
  )
}
