// File: app/page.tsx
// File: app/page.tsx
// Elegant corporate dark portfolio — rotating blue ambient sphere background (Three.js) + GSAP choreography
// Notes: Add Tailwind config custom colors (see comment below).

'use client'

import React, { useEffect, useRef } from 'react'
import Head from 'next/head'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import * as THREE from 'three'
import {
  Code,
  Server,
  Cloud,
  Database,
  BarChart3,
  Bot,
  Globe2,
  LayoutDashboard,
  MessageCircle,
  Network,
  Activity,
  Smartphone,
  Cpu,
  Boxes,
  GitBranch,
  Terminal,
  Settings2,
  Linkedin,
  Github,
  Mail
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)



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
        <ProfilePicture />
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

function MainNav() {
  return (
    <nav className="fixed top-4 left-0 right-0 z-50 px-6">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="text-xl font-semibold text-white">Faisal Khan</div>
        <div className="space-x-4 hidden md:flex">
          <a href="#home" className="hover:underline text-gray-300">Home</a>
          <a href="#about" className="hover:underline text-gray-300">About</a>
          <a href="#skills" className="hover:underline text-gray-300">Skills</a>
          <a href="#services" className="hover:underline text-gray-300">Services</a>
          <a href="#projects" className="hover:underline text-gray-300">Projects</a>
          <a href="#resume" className="hover:underline text-gray-300">Resume</a>
          <a href="#contact" className="hover:underline text-gray-300">Contact</a>
        </div>
      </div>
    </nav>
  )
}

function Hero() {
  const mountRef = useRef<HTMLDivElement | null>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const frameRef = useRef<number | null>(null)

  useEffect(() => {
    const container = mountRef.current!
    container.style.position = 'relative'

    // canvas
    const canvas = document.createElement('canvas')
    canvas.style.position = 'absolute'
    canvas.style.inset = '0'
    canvas.style.width = '100%'
    canvas.style.height = '100%'
    canvas.style.zIndex = '0'
    container.appendChild(canvas)

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setPixelRatio(window.devicePixelRatio)
    renderer.setSize(container.clientWidth, container.clientHeight)
    rendererRef.current = renderer

    const scene = new THREE.Scene()

    // Camera
    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000)
    camera.position.z = 8

    // Elegant sphere (glass-like) with blue emissive gradient
    const sphereGeo = new THREE.SphereGeometry(2.2, 64, 64)
    const sphereMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b1b3a,
      metalness: 0.2,
      roughness: 0.15,
      clearcoat: 0.6,
      clearcoatRoughness: 0.05,
      reflectivity: 0.5,
      transmission: 0.6,
      emissive: new THREE.Color('#0f1724'),
      emissiveIntensity: 0.2,
    })
    const sphere = new THREE.Mesh(sphereGeo, sphereMat)
    sphere.position.z = 0
    scene.add(sphere)

    // Soft point lights with indigo/cyan tones
    const light1 = new THREE.PointLight(0x6366f1, 1.2, 30)
    light1.position.set(5, 3, 5)
    const light2 = new THREE.PointLight(0x06b6d4, 0.8, 30)
    light2.position.set(-4, -2, 5)
    const ambient = new THREE.AmbientLight(0x0b1220, 0.6)
    scene.add(light1, light2, ambient)

    // subtle particle field
    const particleCount = 200
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3 + 0] = (Math.random() - 0.5) * 20
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10
    }
    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const pMat = new THREE.PointsMaterial({ size: 0.06, color: 0x8b93ff, transparent: true, opacity: 0.7 })
    const points = new THREE.Points(pGeo, pMat)
    scene.add(points)

    // Resize handling
    const onResize = () => {
      const w = container.clientWidth
      const h = container.clientHeight
      renderer.setSize(w, h)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    window.addEventListener('resize', onResize)

    // Orbiting subtle motion using GSAP ticker for smooth easing
    let t = 0
    const animate = () => {
      t += 0.002
      sphere.rotation.y += 0.0012
      sphere.rotation.x = Math.sin(t) * 0.02
      points.rotation.y += 0.0006
      // subtle light pulsing
      light1.intensity = 1.0 + Math.sin(t * 1.2) * 0.12
      light2.intensity = 0.9 + Math.cos(t * 1.5) * 0.08
      renderer.render(scene, camera)
      frameRef.current = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      container.removeChild(canvas)
    }
  }, [])

  useEffect(() => {
    // Hero title entrance
    const tl = gsap.timeline()
    tl.from('.hero-title', { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' })
    tl.from('.hero-sub', { y: 20, opacity: 0, duration: 0.8 }, '-=0.5')
  }, [])

  return (
    <section id="home" ref={mountRef} className="relative h-[90vh] flex items-center justify-center text-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#071026]/30 via-transparent to-[#071026]/60 -z-10" />
      <div className="max-w-3xl px-6 z-10">
        <h1 className="hero-title text-5xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 to-indigo-600">Faisal Khan</h1>
        <p className="hero-sub mt-4 text-xl text-gray-300">Full Stack Software Engineer — Building scalable, performant web applications with React, Next.js, and Node.js.</p>
      </div>
    </section>
  )
}

function ProfilePicture() {
  useEffect(() => {
    gsap.from('#profile-picture img', { scale: 0.8, opacity: 0, duration: 0.8, ease: 'power3.out' })
  }, [])

  return (
    <section id="profile-picture" className="py-16 bg-[linear-gradient(180deg,#071026_0%,#071428_100%)] text-center">
      <div className="max-w-md mx-auto">
        <img src="/faisal-profile.jpg" alt="Faisal Khan Profile" className="rounded-full w-48 h-48 object-cover mx-auto ring-4 ring-indigo-700 shadow-2xl" />
        <p className="mt-4 text-sm text-gray-400">Peshawar, Pakistan · faisalafridi574@gmail.com · +92 333 1738878</p>
      </div>
    </section>
  )
}

function About() {
  useEffect(() => {
    gsap.from('#about .section-title', { y: 20, opacity: 0, duration: 0.6 })
    gsap.from('#about p', { y: 10, opacity: 0, duration: 0.7, delay: 0.15 })
  }, [])

  return (
    <section id="about" className="py-24">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="section-title text-3xl font-semibold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-indigo-600">About Me</h2>
        <p className="text-gray-300 text-lg leading-relaxed">I’m a Full Stack Engineer with 5+ years of experience developing enterprise-grade web applications using React.js, Next.js, Vue.js, and Node.js. My focus is on scalable systems, dashboards, and AI chatbots, with a strong foundation in CI/CD automation and cloud-native deployment.</p>
      </div>
    </section>
  )
}

function Skills() {
  useEffect(() => {
    gsap.utils.toArray('.skill-card').forEach((el: any, i) => {
      gsap.from(el, { y: 24, opacity: 0, duration: 0.7, delay: i * 0.08, scrollTrigger: { trigger: el, start: 'top 85%' } })
      gsap.from(el.querySelectorAll('svg'), { scale: 0.6, opacity: 0, duration: 0.5, delay: 0.05 })
    })
  }, [])

  const skills = [
    { icon: <Cpu size={40} />, name: 'Next.js & React.js' },
    { icon: <Boxes size={40} />, name: 'Node.js & Express' },
    { icon: <Database size={40} />, name: 'Postgres & MongoDB' },
    { icon: <GitBranch size={40} />, name: 'Git, GitHub & CI/CD' },
    { icon: <Terminal size={40} />, name: 'TypeScript & JavaScript' },
    { icon: <Settings2 size={40} />, name: 'AWS & Cloud Services' }
  ]
  return (
    <section id="skills" className="py-20 bg-[linear-gradient(180deg,#071026_0%,#071428_100%)]">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="section-title text-3xl font-semibold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-indigo-600">Skills</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((s, i) => (
            <div key={i} className="skill-card bg-card-1 p-6 rounded-2xl shadow-lg flex flex-col items-center hover:shadow-[0_10px_30px_rgba(99,102,241,0.12)] transition">
              <div className="text-indigo-400 mb-4">{s.icon}</div>
              <h3 className="font-medium text-lg text-white">{s.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Services() {
  useEffect(() => {
    gsap.utils.toArray('.service-card').forEach((el: any, i) => {
      gsap.from(el, { y: 28, opacity: 0, duration: 0.7, delay: i * 0.06, scrollTrigger: { trigger: el, start: 'top 85%' } })
      gsap.from(el.querySelectorAll('svg'), { scale: 0.5, opacity: 0, duration: 0.5, delay: 0.05 })
    })
  }, [])

  const services = [
    { icon: <Code size={44} />, title: 'Full-Stack Development', desc: 'End-to-end development using React, Next.js, Node.js, and TypeScript.' },
    { icon: <Server size={44} />, title: 'API & System Design', desc: 'REST/GraphQL APIs, scalable architecture, and data modeling.' },
    { icon: <Cloud size={44} />, title: 'DevOps & Automation', desc: 'CI/CD pipelines, Docker, AWS deployments, and performance monitoring.' },
    { icon: <Database size={44} />, title: 'Cloud-Native Architecture', desc: 'Designing modular microservices for scalability and resilience.' },
    { icon: <BarChart3 size={44} />, title: 'Data Visualization', desc: 'Interactive dashboards with D3.js and Chart.js for analytics.' },
    { icon: <Bot size={44} />, title: 'AI & Automation', desc: 'Integrating OpenAI, chatbots, and voice systems for enhanced UX.' }
  ]

  return (
    <section id="services" className="py-24">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="section-title text-3xl font-semibold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-indigo-600">Services</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <div key={i} className="service-card bg-gradient-to-br from-card-1 to-card-2 p-6 rounded-2xl shadow-lg flex flex-col items-center hover:translate-y-[-4px] hover:shadow-[0_20px_40px_rgba(2,6,23,0.6)] transition-transform">
              <div className="text-indigo-400 mb-4">{s.icon}</div>
              <h3 className="text-xl font-medium mb-2 text-white">{s.title}</h3>
              <p className="text-sm text-gray-400">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Projects() {
  useEffect(() => {
    gsap.utils.toArray('.project-card').forEach((el: any, i) => {
      gsap.from(el, { y: 30, opacity: 0, duration: 0.75, delay: i * 0.06, scrollTrigger: { trigger: el, start: 'top 85%' } })
      gsap.from(el.querySelectorAll('svg'), { scale: 0.6, opacity: 0, duration: 0.45, delay: 0.05 })
    })
  }, [])

  const projects = [
    { icon: <Globe2 size={44} />, title: 'Majlis', desc: 'Community-driven social platform with discussions, voting, and moderation.', stack: 'React, Node, MongoDB' },
    { icon: <LayoutDashboard size={44} />, title: 'Neptune', desc: 'AI chat app with Speech-to-Speech and token dashboard.', stack: 'Next.js, OpenAI API' },
    { icon: <Network size={44} />, title: 'Genihunt', desc: 'Business search app with intelligent filtering.', stack: 'Next.js, TailwindCSS' },
    { icon: <BarChart3 size={44} />, title: 'Ecowas Energy Visualization', desc: 'D3 Sankey chart for ECOWAS energy analytics.', stack: 'D3.js, Node.js' },
    { icon: <MessageCircle size={44} />, title: 'Sestranow', desc: 'Social media scheduling dashboard for streamlined posting.', stack: 'React, Express' },
    { icon: <Smartphone size={44} />, title: 'DeviceX', desc: 'Dynamic social-sharing app for digital product tagging.', stack: 'React Native, Node.js' }
  ]

  return (
    <section id="projects" className="py-24 bg-[linear-gradient(180deg,#071026_0%,#071428_100%)]">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="section-title text-3xl font-semibold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-indigo-600">Projects</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <div key={i} className="project-card bg-gradient-to-br from-card-1 to-card-2 p-6 rounded-2xl shadow-lg flex flex-col items-center">
              <div className="text-indigo-400 mb-4">{p.icon}</div>
              <h3 className="font-medium text-lg text-white">{p.title}</h3>
              <p className="mt-2 text-sm text-gray-300">{p.desc}</p>
              <p className="mt-3 text-xs text-gray-400">{p.stack}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ResumeSection() {
  useEffect(() => {
    gsap.from('#resume .section-title', { y: 20, opacity: 0, duration: 0.6 })
    gsap.from('#resume a', { y: 10, opacity: 0, duration: 0.6, delay: 0.12 })
  }, [])

  return (
    <section id="resume" className="py-20">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="section-title text-3xl font-semibold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-indigo-600">Resume</h2>
        <p className="text-gray-400 mb-6">Download my detailed resume showcasing enterprise-level full-stack experience and impactful projects.</p>
        <a href="/resume.pdf" download className="px-6 py-3 bg-indigo-600 rounded-md shadow">Download Resume</a>
      </div>
    </section>
  )
}

function Contact() {
  useEffect(() => {
    gsap.from('#contact h3', { y: 20, opacity: 0, duration: 0.6 })
    gsap.from('#contact a', { scale: 0.95, opacity: 0, duration: 0.6, delay: 0.12 })
  }, [])

  return (
    <section id="contact" className="py-20 text-center">
      <h3 className="text-2xl font-semibold mb-2">Let’s Build Something Together</h3>
      <p className="text-gray-400 mb-4">Open to freelance, contract, and long-term roles. I make complex systems simple.</p>
      <a href="mailto:faisalafridi574@gmail.com" className="px-6 py-3 bg-indigo-600 rounded-md">Email Me</a>
    </section>
  )
}

function Footer() {
  useEffect(() => {
    gsap.from('footer', { opacity: 0, y: 10, duration: 0.8 })
  }, [])

  return (
    <footer className="py-8 text-center text-sm text-gray-400 flex flex-col items-center gap-4">
      <div className="flex gap-6 text-gray-400">
        <a href="https://linkedin.com/in/faisalkhan23" target="_blank" rel="noreferrer" className="hover:text-indigo-300"><Linkedin size={20} /></a>
        <a href="https://github.com/Faisal356" target="_blank" rel="noreferrer" className="hover:text-indigo-300"><Github size={20} /></a>
        <a href="mailto:faisalafridi574@gmail.com" className="hover:text-indigo-300"><Mail size={20} /></a>
      </div>
      <div>© {new Date().getFullYear()} Faisal Khan — Built with Next.js, Tailwind, Three.js & GSAP</div>
    </footer>
  )
}
