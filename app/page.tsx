'use client'

import React, { useEffect, useRef, useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import * as THREE from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import {
  Code, Server, Cloud, Database, BarChart3, Bot, Globe2, LayoutDashboard,
  MessageCircle, Network, Smartphone, Cpu, Boxes, GitBranch, Terminal, Settings2, Linkedin, Github, Mail
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

/**
 * Full updated page with enhanced Hero: Three.js + GSAP animations.
 * Design and functionality preserved — animations layered in with performance guards.
 *
 * Notes:
 * - Ensure three, gsap and lucide-react are installed.
 * - Replace /Faisal.jpg and resume links as appropriate.
 */

export default function Page() {
  return (
    <div className="min-h-screen bg-bg-deep text-gray-100 antialiased selection:bg-indigo-600/30">
      <Head>
        <title>Faisal Khan — Full Stack Software Engineer</title>
        <meta name="description" content="Faisal Khan — Full Stack Software Engineer Portfolio" />
      </Head>

      <MainNav />
      <main className="relative">
        <Hero />
        <About />
        <Skills />
        <Services />
        <Projects />
        <ResumeSection />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* NAVIGATION (unchanged layout; small animation polish)                      */
/* -------------------------------------------------------------------------- */
function MainNav() {
  useEffect(() => {
    const links = document.querySelectorAll('.nav-item')

    const setActive = (id: string) => {
      links.forEach((link) => {
        const href = (link as HTMLAnchorElement).getAttribute('href')
        if (href === `#${id}`) {
          link.classList.add('text-indigo-400')
          link.classList.remove('text-white/90')
          link.setAttribute('aria-current', 'true')
        } else {
          link.classList.remove('text-indigo-400')
          link.classList.add('text-white/90')
          link.removeAttribute('aria-current')
        }
      })
    }

    links.forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault()
        const targetId = (link as HTMLAnchorElement).getAttribute('href')!
        gsap.to(window, { duration: 1, scrollTo: targetId, ease: 'power2.inOut' })
      })
    })

    const sections = document.querySelectorAll('section[id]')
    sections.forEach((section) => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActive(section.id),
        onEnterBack: () => setActive(section.id),
      })
    })

    gsap.from('.nav-item', {
      opacity: 0,
      y: -10,
      stagger: 0.08,
      duration: 0.6,
      ease: 'power2.out',
    })

    return () => {
      ScrollTrigger.getAll().forEach((s) => s.kill())
    }
  }, [])

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-bg-deep/70 backdrop-blur-md border-b border-white/10 py-3">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6">
        <div className="text-2xl font-bold text-white tracking-wide hover:text-indigo-400 transition-colors">
          Faisal Khan
        </div>
        <div className="space-x-6 hidden md:flex text-white text-sm font-medium">
          {['Home', 'About', 'Skills', 'Services', 'Projects', 'Resume', 'Contact'].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              className="nav-item relative group cursor-pointer transition-colors text-white/90"
            >
              {item}
              <span className="absolute bottom-[-2px] left-0 w-0 h-[2px] bg-indigo-400 transition-all group-hover:w-full"></span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}

/* -------------------------------------------------------------------------- */
/* HERO - Enhanced animations (Three.js + GSAP)                               */
/* - preserves layout, copy, and actions                                        */
/* - performance-guarded WebGL init with graceful fallback                     */
/* - layered GSAP sequences for entrance, hover, and subtle scroll parallax    */
/* -------------------------------------------------------------------------- */
function Hero() {
  const mountRef = useRef<HTMLDivElement | null>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const composerRef = useRef<EffectComposer | null>(null)
  const frameRef = useRef<number | null>(null)
  const pointerRef = useRef({ x: 0, y: 0 })
  const [webglReady, setWebglReady] = useState(false)

  useEffect(() => {
    const container = mountRef.current!
    container.style.position = 'relative'
    container.style.overflow = 'hidden'

    // --- Capability check (safe)
    const canInitWebGL = (() => {
      try {
        const testCanvas = document.createElement('canvas')
        const ctx = testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl')
        return !!ctx
      } catch {
        return false
      }
    })()

    if (!canInitWebGL) {
      // fallback: keep design, no Three.js canvas
      console.warn('WebGL not available — hero will use static background + GSAP text animations only.')
      setWebglReady(false)
      return
    }

    // --- Create renderer & canvas
    const canvas = document.createElement('canvas')
    Object.assign(canvas.style, {
      position: 'absolute',
      inset: '0',
      width: '100%',
      height: '100%',
      zIndex: '0',
      display: 'block',
    })
    container.appendChild(canvas)

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.setSize(container.clientWidth, container.clientHeight)
      rendererRef.current = renderer
    } catch (err) {
      console.error('Failed to create WebGLRenderer:', err)
      setWebglReady(false)
      container.removeChild(canvas)
      return
    }

    // --- Scene + camera
    const scene = new THREE.Scene()
    scene.background = null // transparent to allow CSS gradient underneath
    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000)
    camera.position.set(0, 0, 8)

    // --- Glass sphere (keeps original visual but animated)
    const sphereGeo = new THREE.SphereGeometry(2.8, 64, 64)
    const sphereMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b1b3a,
      metalness: 0.35,
      roughness: 0.1,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      transmission: 0.85,
      thickness: 0.6,
      emissive: new THREE.Color('#324fff'),
      emissiveIntensity: 0.4,
    })
    const sphere = new THREE.Mesh(sphereGeo, sphereMat)
    sphere.position.set(0, 0.4, 0)
    scene.add(sphere)

    // --- Lights (animated)
    const light1 = new THREE.PointLight(0x6366f1, 1.2, 40)
    light1.position.set(5, 4, 8)
    const light2 = new THREE.PointLight(0x06b6d4, 1, 30)
    light2.position.set(-5, -3, 6)
    const ambient = new THREE.AmbientLight(0x101b3d, 0.6)
    scene.add(light1, light2, ambient)

    // --- Particles (buffer geometry)
    const particleCount = 300
    const positions = new Float32Array(particleCount * 3)
    const baseSpeed = 0.0006
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10
    }
    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const pMat = new THREE.PointsMaterial({ size: 0.06, color: 0x8b93ff, transparent: true, opacity: 0.65 })
    const particles = new THREE.Points(pGeo, pMat)
    scene.add(particles)

    // --- Optional post-processing bloom (try/catch because some environments disable extensions)
    let composer: EffectComposer | null = null
    try {
      composer = new EffectComposer(renderer)
      composer.addPass(new RenderPass(scene, camera))
      const bloom = new UnrealBloomPass(new THREE.Vector2(container.clientWidth, container.clientHeight), 0.4, 0.6, 0.2)
      bloom.threshold = 0.15
      bloom.strength = 0.6
      bloom.radius = 0.8
      composer.addPass(bloom)
      composerRef.current = composer
    } catch (err) {
      // If postprocessing isn't available, fallback to direct render
      composer = null
      composerRef.current = null
      console.warn('Postprocessing not available — skipping bloom:', err)
    }

    // --- Resize handler
    const onResize = () => {
      const w = container.clientWidth
      const h = container.clientHeight
      renderer.setSize(w, h)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      if (composerRef.current) composerRef.current.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    // --- Pointer interaction (light, sphere tilt, particle attraction)
    const pointer = { x: 0, y: 0 }
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect()
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1
      pointerRef.current.x = pointer.x
      pointerRef.current.y = pointer.y
    }
    container.addEventListener('pointermove', onPointerMove)

    // --- Visibility handling for performance
    let visible = true
    const onVisibility = () => {
      visible = !document.hidden
      if (!visible && frameRef.current) cancelAnimationFrame(frameRef.current)
      else if (visible) animate() // resume
    }
    document.addEventListener('visibilitychange', onVisibility)

    // --- Animation loop (GSAP-friendly timings & eased motions)
    let t = 0
    const animate = () => {
      if (!visible) return
      t += 0.02

      // breathing effect on sphere scale (subtle)
      const pulse = Math.sin(t) * 0.05 + 0.95
      sphere.scale.set(pulse, pulse, pulse)

      // sphere micro-rotation & pointer influenced tilt
      sphere.rotation.y += 0.002 + Math.sin(t * 0.3) * 0.0008
      sphere.rotation.x = Math.sin(t * 0.3) * 0.03 + pointerRef.current.y * 0.05
      sphere.rotation.z = pointerRef.current.x * -0.04

      // lights rhythm
      const intensity = 1 + Math.sin(t * 0.8) * 0.15
      light1.intensity = intensity
      light2.intensity = intensity * 0.85
      sphereMat.emissiveIntensity = 0.4 + Math.sin(t * 0.8) * 0.2

      // particles gentle rotation + attraction to pointer
      particles.rotation.y += baseSpeed * 1.2
      const posAttr = pGeo.getAttribute('position') as THREE.BufferAttribute
      for (let i = 0; i < particleCount; i++) {
        const ix = i * 3
        // mild attraction force towards pointer projected into world
        const dx = pointerRef.current.x * 6 - posAttr.array[ix]
        const dy = pointerRef.current.y * 3 - posAttr.array[ix + 1]
        posAttr.array[ix] += dx * 0.0006
        posAttr.array[ix + 1] += dy * 0.00035
        // wrap-around bounds
        if (posAttr.array[ix] > 22) posAttr.array[ix] = -22
        if (posAttr.array[ix] < -22) posAttr.array[ix] = 22
        if (posAttr.array[ix + 1] > 12) posAttr.array[ix + 1] = -12
        if (posAttr.array[ix + 1] < -12) posAttr.array[ix + 1] = 12
      }
      posAttr.needsUpdate = true

      // camera soft parallax based on pointer
      camera.position.x += (pointerRef.current.x * 0.18 - camera.position.x) * 0.06
      camera.position.y += (pointerRef.current.y * 0.08 - camera.position.y) * 0.06
      camera.lookAt(0, 0, 0)

      // render via composer if available (bloom), else direct renderer
      if (composerRef.current) composerRef.current.render()
      else renderer.render(scene, camera)

      frameRef.current = requestAnimationFrame(animate)
    }

    // --- initial small animation for entrance (smoother than immediate static)
    gsap.fromTo(
      sphere.scale,
      { x: 0.85, y: 0.85, z: 0.85 },
      { x: 1, y: 1, z: 1, duration: 1.2, ease: 'power3.out' }
    )

    setWebglReady(true)
    animate()

    // cleanup
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
      window.removeEventListener('resize', onResize)
      container.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('visibilitychange', onVisibility)
      if (composerRef.current) {
        try {
          composerRef.current.dispose()
        } catch {}
      }
      try {
        renderer.dispose()
      } catch {}
      try {
        container.querySelectorAll('canvas').forEach((c) => c.remove())
      } catch {}
    }
  }, [])

  // --- GSAP entrance + micro-interactions for text and buttons (keeps original layout)
  useEffect(() => {
    const tl = gsap.timeline()
    tl.from('.hero-img', { scale: 0.86, opacity: 0, duration: 0.9, ease: 'back.out(1.6)' })
    tl.from('.hero-title', { y: 40, opacity: 0, duration: 1, ease: 'power3.out' }, '-=0.6')
    tl.from('.hero-sub', { y: 20, opacity: 0, duration: 0.8 }, '-=0.6')
    tl.from('.hero-btn', { scale: 0.96, opacity: 0, stagger: 0.12, duration: 0.6 }, '-=0.3')

    // hover micro interactions on CTA using GSAP (keeps existing classes)
    const ctas = document.querySelectorAll('.hero-btn')
    ctas.forEach((btn) => {
      const enter = () => gsap.to(btn, { scale: 1.04, boxShadow: '0 10px 30px rgba(99,102,241,0.12)', duration: 0.28 })
      const leave = () => gsap.to(btn, { scale: 1, boxShadow: '0 8px 22px rgba(0,0,0,0.16)', duration: 0.28 })
      btn.addEventListener('pointerenter', enter)
      btn.addEventListener('pointerleave', leave)
    })

    return () => {
      ctas.forEach((btn) => {
        btn.removeEventListener('pointerenter', () => {})
        btn.removeEventListener('pointerleave', () => {})
      })
    }
  }, [])

  return (
    <section
      id="home"
      ref={mountRef}
      className="relative h-screen flex flex-col items-center justify-center text-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#071026]/50 via-transparent to-[#071026]/80 -z-10" />

      {/* Profile picture centered over sphere */}
      <div className="relative z-20 mb-6">
        <img
          src="/Faisal.jpg"
          alt="Faisal Khan"
          className="hero-img w-44 h-44 md:w-52 md:h-52 object-cover rounded-full ring-4 ring-indigo-600 shadow-2xl"
        />
      </div>

      <h1 className="hero-title text-6xl md:text-7xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-blue-400 to-indigo-600 drop-shadow-lg z-20">
        Faisal Khan
      </h1>
      <p className="hero-sub text-lg md:text-xl text-gray-300 max-w-2xl z-20">
        Full Stack Software Engineer — building intelligent, performant, and scalable applications with React, Next.js, and Node.js.
      </p>

      <div className="mt-8 flex gap-4 z-20">
        <Link
          href="/Faisal-Khan-Resume.pdf"
          download
          className="hero-btn px-6 py-3 rounded-md bg-gradient-to-r from-indigo-500 to-indigo-700 text-white font-medium hover:scale-105 transition-transform shadow-lg"
        >
          Download Resume
        </Link>
        <Link
          href="mailto:faisalafridi574@gmail.com"
          className="hero-btn px-6 py-3 rounded-md border border-indigo-500 text-white hover:bg-indigo-600/20 hover:scale-105 transition-transform shadow-md"
        >
          Contact Me
        </Link>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/* ABOUT (unchanged)                                                           */
/* -------------------------------------------------------------------------- */
function About() {
  useEffect(() => {
    gsap.from('#about h2', { y: 20, opacity: 0, duration: 0.6, scrollTrigger: '#about' })
    gsap.from('#about p', { y: 10, opacity: 0, duration: 0.7, delay: 0.1, scrollTrigger: '#about' })
  }, [])
  return (
    <section id="about" className="py-24 text-center">
      <h2 className="text-3xl font-semibold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-indigo-600">About Me</h2>
      <p className="text-gray-300 text-lg max-w-4xl mx-auto leading-relaxed">
        I’m a Full Stack Engineer with 5+ years of experience developing enterprise-grade web applications using React.js, Next.js, Vue.js, and Node.js.
        My focus is on scalable systems, dashboards, and AI integrations, with a strong foundation in CI/CD automation and cloud-native deployment.
      </p>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/* SKILLS (unchanged, minor GSAP reveal already present)                       */
/* -------------------------------------------------------------------------- */
function Skills() {
  const skills = [
    { icon: <Cpu size={40} />, name: 'Next.js & React.js' },
    { icon: <Boxes size={40} />, name: 'Node.js & Express' },
    { icon: <Database size={40} />, name: 'Postgres & MongoDB' },
    { icon: <GitBranch size={40} />, name: 'Git, GitHub & CI/CD' },
    { icon: <Terminal size={40} />, name: 'TypeScript & JavaScript' },
    { icon: <Settings2 size={40} />, name: 'AWS & Cloud Services' },
  ]

  useEffect(() => {
    gsap.utils.toArray('.skill-card').forEach((el: any, i) => {
      gsap.from(el, { y: 24, opacity: 0, delay: i * 0.1, scrollTrigger: { trigger: el, start: 'top 85%' } })
    })
  }, [])

  return (
    <section id="skills" className="py-20 bg-[linear-gradient(180deg,#071026_0%,#071428_100%)] text-center">
      <h2 className="text-3xl font-semibold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-indigo-600">Skills</h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {skills.map((s, i) => (
          <div key={i} className="skill-card bg-card-1 p-6 rounded-2xl shadow-lg flex flex-col items-center hover:shadow-[0_10px_30px_rgba(99,102,241,0.12)] transition">
            <div className="text-indigo-400 mb-4">{s.icon}</div>
            <h3 className="text-white font-medium">{s.name}</h3>
          </div>
        ))}
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/* SERVICES (unchanged)                                                        */
/* -------------------------------------------------------------------------- */
function Services() {
  const services = [
    { icon: <Code size={44} />, title: 'Full-Stack Development', desc: 'End-to-end development using React, Next.js, Node.js, and TypeScript.' },
    { icon: <Server size={44} />, title: 'API & System Design', desc: 'REST/GraphQL APIs, scalable architecture, and data modeling.' },
    { icon: <Cloud size={44} />, title: 'DevOps & Automation', desc: 'CI/CD pipelines, Docker, AWS deployments, and performance monitoring.' },
    { icon: <Database size={44} />, title: 'Cloud-Native Architecture', desc: 'Designing modular microservices for scalability and resilience.' },
    { icon: <BarChart3 size={44} />, title: 'Data Visualization', desc: 'Interactive dashboards with D3.js and Chart.js for analytics.' },
    { icon: <Bot size={44} />, title: 'AI & Automation', desc: 'Integrating OpenAI, chatbots, and automation systems for intelligent workflows.' },
  ]

  useEffect(() => {
    gsap.utils.toArray('.service-card').forEach((el: any, i) => {
      gsap.from(el, { y: 28, opacity: 0, delay: i * 0.08, scrollTrigger: { trigger: el, start: 'top 85%' } })
    })
  }, [])

  return (
    <section id="services" className="py-24 text-center">
      <h2 className="text-3xl font-semibold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-indigo-600">Services</h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {services.map((s, i) => (
          <div key={i} className="service-card bg-gradient-to-br from-card-1 to-card-2 p-6 rounded-2xl shadow-lg flex flex-col items-center hover:-translate-y-1 transition-transform">
            <div className="text-indigo-400 mb-4">{s.icon}</div>
            <h3 className="text-xl text-white font-medium mb-2">{s.title}</h3>
            <p className="text-gray-400 text-sm">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/* PROJECTS (unchanged)                                                        */
/* -------------------------------------------------------------------------- */
function Projects() {
  const projects = [
    { icon: <Globe2 size={44} />, title: 'Majlis', desc: 'Community-driven social platform for collaboration and discussion.', stack: 'React, Node, MongoDB' },
    { icon: <LayoutDashboard size={44} />, title: 'Neptune', desc: 'AI chat app with speech synthesis and token tracking.', stack: 'Next.js, OpenAI API' },
    { icon: <Network size={44} />, title: 'Genihunt', desc: 'Business search platform with intelligent filtering.', stack: 'Next.js, TailwindCSS' },
    { icon: <BarChart3 size={44} />, title: 'ECOWAS Energy Visualization', desc: 'Interactive Sankey chart for regional energy data.', stack: 'D3.js, Node.js' },
    { icon: <MessageCircle size={44} />, title: 'Sestranow', desc: 'Social media scheduling and automation suite.', stack: 'React, Express' },
    { icon: <Smartphone size={44} />, title: 'DeviceX', desc: 'Dynamic social-sharing mobile app for product discovery.', stack: 'React Native, Node.js' },
  ]

  useEffect(() => {
    gsap.utils.toArray('.project-card').forEach((el: any, i) => {
      gsap.from(el, { y: 30, opacity: 0, delay: i * 0.08, scrollTrigger: { trigger: el, start: 'top 85%' } })
    })
  }, [])

  return (
    <section id="projects" className="py-24 bg-[linear-gradient(180deg,#071026_0%,#071428_100%)] text-center">
      <h2 className="text-3xl font-semibold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-indigo-600">Projects</h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {projects.map((p, i) => (
          <div key={i} className="project-card bg-gradient-to-br from-card-1 to-card-2 p-6 rounded-2xl shadow-lg flex flex-col items-center">
            <div className="text-indigo-400 mb-4">{p.icon}</div>
            <h3 className="text-white font-medium">{p.title}</h3>
            <p className="text-gray-300 text-sm mt-2">{p.desc}</p>
            <p className="text-gray-500 text-xs mt-2">{p.stack}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/* RESUME + CONTACT + FOOTER (unchanged)                                       */
/* -------------------------------------------------------------------------- */
function ResumeSection() {
  return (
    <section id="resume" className="py-20 text-center">
      <h2 className="text-3xl font-semibold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-indigo-600">Resume</h2>
      <p className="text-gray-400 mb-6">Download my detailed resume showcasing full-stack expertise and impactful projects.</p>
      <a href="/resume.pdf" download className="px-6 py-3 bg-indigo-600 rounded-md shadow hover:bg-indigo-500 transition">Download Resume</a>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="py-20 text-center">
      <h3 className="text-2xl font-semibold mb-2 text-white">Let’s Build Something Together</h3>
      <p className="text-gray-400 mb-4">Open to freelance, contract, and full-time roles. I make complex systems simple.</p>
      <a href="mailto:faisalafridi574@gmail.com" className="px-6 py-3 bg-indigo-600 rounded-md shadow hover:bg-indigo-500 transition">Email Me</a>
    </section>
  )
}

function Footer() {
  return (
    <footer className="py-8 text-center text-sm text-gray-400 flex flex-col items-center gap-4">
      <div className="flex gap-6">
        <a href="https://linkedin.com/in/faisalkhan23" target="_blank" rel="noreferrer" className="hover:text-indigo-300" aria-label="LinkedIn"><Linkedin size={20} /></a>
        <a href="https://github.com/Faisal356" target="_blank" rel="noreferrer" className="hover:text-indigo-300" aria-label="GitHub"><Github size={20} /></a>
        <a href="mailto:faisalafridi574@gmail.com" className="hover:text-indigo-300" aria-label="Email"><Mail size={20} /></a>
      </div>
      <div>© {new Date().getFullYear()} Faisal Khan — Built with Next.js, Tailwind, Three.js & GSAP</div>
    </footer>
  )
}
