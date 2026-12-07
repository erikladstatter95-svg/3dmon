import React, { useState, useEffect } from 'react'
import './App.css'
import Hero from './components/Hero'
import ServicesTeaser from './components/ServicesTeaser'
import Gallery from './components/Gallery'
import FunnelHighlights from './components/FunnelHighlights'
import ImageComparison from './components/ImageComparison'
import WhatsAppWidget from './components/WhatsAppWidget'
import { applyTheme, initGlobalTracking, THEME_STORAGE_KEY } from './js/analytics'

const FEATURED_GUIDES = [
  { href: '/blog/impresion-3d-san-juan/', tag: 'Local', title: 'Impresión 3D en San Juan', desc: 'Retiro en Capital, asesoramiento directo y entregas rápidas.' },
  { href: '/blog/precio-presupuesto-impresion-3d/', tag: 'Precios', title: 'Cómo se Calcula tu Presupuesto', desc: 'Cotización gratuita en 24-48 hs y descuentos por cantidad.' },
  { href: '/blog/impresion-3d-mercado-libre/', tag: 'Ahorro', title: 'Compra Directa vs Mercado Libre', desc: 'Ahorrá entre un 20% y 35% evitando comisiones de plataforma.' },
  { href: '/blog/regalos-navidad-personalizados-3d/', tag: 'Navidad', title: 'Regalos de Navidad en 3D', desc: 'Lámparas con foto, llaveros Spotify/NFC, combos gamer y kits.' },
  { href: '/blog/adornos-regalos-navidad-3d/', tag: 'Navidad', title: 'Adornos Navideños con Nombre', desc: 'Esferas personalizadas, arbolitos geométricos y pesebres.' },
  { href: '/blog/llaveros-3d-personalizados-mayor/', tag: 'Mayorista', title: 'Llaveros Personalizados por Mayor', desc: 'Lotes con logo en relieve para marcas, clubes y eventos.' },
  { href: '/blog/llaveros-nfc-chip-3d/', tag: 'Tendencia', title: 'Llaveros Inteligentes con Chip NFC', desc: 'Abren tu Instagram, menú, WiFi o Spotify al acercar el celular.' },
  { href: '/blog/souvenirs-impresos-en-3d/', tag: 'Eventos', title: 'Souvenirs para 15 Años y Fiestas', desc: 'Recuerdos útiles y personalizados con nombre y fecha.' },
  { href: '/blog/repuestos-impresos-en-3d/', tag: 'Repuestos', title: 'Repuestos de Autos y Hogar', desc: 'Reemplazamos piezas rotas o discontinuadas en PETG resistente.' },
  { href: '/blog/cortantes-galletitas-3d-medida/', tag: 'Pastelería', title: 'Cortantes de Galletitas a Medida', desc: 'Diseños propios, logos y combos navideños para cookies.' },
  { href: '/blog/impresion-3d-prototipos-pymes/', tag: 'Empresas', title: 'Prototipado Rápido para PyMEs', desc: 'Carcasas, plantillas y series cortas sin pagar matrices.' },
  { href: '/blog/impresion-maquetas-arquitectura-3d/', tag: 'Arquitectura', title: 'Maquetas de Arquitectura 3D', desc: 'Modelos a escala limpios desde SketchUp, Revit o Rhino.' },
]

const HOME_FAQS = [
  {
    q: '¿Cómo pido un presupuesto de impresión 3D en 3DMON?',
    a: 'Envianos por WhatsApp tu archivo STL, un link de MakerWorld o redes sociales, o fotos con medidas aproximadas. Cotizamos gratis en 24 a 48 horas hábiles.',
  },
  {
    q: '¿Hay un mínimo de compra para encargar piezas en 3D?',
    a: 'No exigimos cantidad mínima. Imprimimos desde un único repuesto o regalo personalizado hasta lotes mayoristas de llaveros, souvenirs o cortantes.',
  },
  {
    q: '¿Necesito tener el archivo 3D listo para mandar a imprimir?',
    a: 'No hace falta. Si no tenés el archivo STL, podés mandarnos el link de un video o fotos de tu pieza rota junto a una regla y nosotros buscamos o diseñamos el modelo.',
  },
  {
    q: '¿Hacen envíos a todo el país o solo trabajan en San Juan?',
    a: 'Atendemos con retiro coordinado en San Juan Capital y enviamos pedidos protegidos a domicilio o sucursal a todas las provincias de Argentina.',
  },
  {
    q: '¿Por qué conviene encargar directo en 3DMON en lugar de Mercado Libre?',
    a: 'Al comprar directo al taller evitás entre un 20% y un 35% de comisiones de plataforma, elegís colores y materiales resistentes como PETG o TPU, y consolidás todo en un único envío.',
  },
  {
    q: '¿Cuánto tiempo demora la entrega de un pedido?',
    a: 'Los pedidos habituales se producen en 2 a 5 días hábiles según complejidad y cantidad; en lotes grandes o maquetas te confirmamos la fecha exacta al presupuestar.',
  },
]

function getInitialTheme() {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY)
    if (stored === 'light' || stored === 'dark') return stored
  } catch {
    // localStorage bloqueado
  }
  return 'dark'
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    applyTheme(theme)
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // localStorage bloqueado
    }
  }, [theme])

  useEffect(() => {
    initGlobalTracking()
    const onStorage = (event) => {
      if (event.key === THEME_STORAGE_KEY && (event.newValue === 'light' || event.newValue === 'dark')) {
        setTheme(event.newValue)
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div className="app-container">
      <header className="main-header">
        <a href="/" className="header-brand" aria-label="3DMON Inicio">
          <img src="/logo-solo.png" alt="3DMON Logo" className="header-logo" />
        </a>

        <nav className="main-nav" aria-label="Navegación principal">
          <a href="#servicios" className="nav-anchor-link">Cómo Trabajamos</a>
          <a href="#proyectos" className="nav-anchor-link">Portafolio</a>
          <a href="/blog/" className="nav-blog-link">Blog</a>
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-pressed={theme === 'light'}
            aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
          >
            {theme === 'dark' ? (
              <>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="4"></circle>
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
                </svg>
                <span>Modo Claro</span>
              </>
            ) : (
              <>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
                </svg>
                <span>Modo Oscuro</span>
              </>
            )}
          </button>
          <button
            type="button"
            className="nav-cta"
            data-wa-msg="Hola 3DMON, vengo de la página principal y quiero pedir un presupuesto de impresión 3D."
          >
            Pedí tu Presupuesto
          </button>
        </nav>
      </header>

      <main>
        <Hero />
        <ServicesTeaser />
        <FunnelHighlights />

        <section className="image-comparison-section" style={{ padding: '0 10% 40px', background: 'var(--bg-primary)' }}>
          <div className="section-head" style={{ marginBottom: '40px' }}>
            <h2 className="section-title">DE LA IDEA A LA REALIDAD</h2>
            <p className="section-intro">Deslizá para ver cómo materializamos tus modelos.</p>
          </div>
          <ImageComparison
            beforeImage="/portfolio/before-llavero.jpg"
            afterImage="/portfolio/after-llavero.jpg"
            beforeLabel="Idea Inicial"
            afterLabel="Producto Final"
          />
        </section>

        <Gallery />

        <section className="home-guides-section" id="servicios-catalogo" aria-labelledby="catalogo-heading">
          <div className="home-guides-inner">
            <div className="section-head">
              <h2 id="catalogo-heading" className="section-title">SERVICIOS Y GUÍAS <span className="highlight">MÁS PEDIDAS</span></h2>
              <p className="section-intro">Elegí lo que necesitás fabricar o consultá cómo encargar sin tener impresora ni archivo STL.</p>
            </div>
            <div className="home-guides-grid">
              {FEATURED_GUIDES.map((g) => (
                <a key={g.href} href={g.href} className="home-guide-card">
                  <span className="home-guide-tag">{g.tag}</span>
                  <h3>{g.title}</h3>
                  <p>{g.desc}</p>
                  <span className="home-guide-more">Ver detalles</span>
                </a>
              ))}
            </div>
            <div className="home-guides-footer">
              <a href="/blog/" className="cta-button-outline">EXPLORAR LAS 65 GUÍAS DEL BLOG</a>
            </div>
          </div>
        </section>

        <section className="home-faq-section" id="preguntas-frecuentes" aria-labelledby="home-faq-heading">
          <div className="home-faq-inner">
            <div className="section-head">
              <h2 id="home-faq-heading" className="section-title">PREGUNTAS <span className="highlight">FRECUENTES</span></h2>
              <p className="section-intro">Respuestas rápidas sobre presupuestos, materiales, archivos y envíos a toda Argentina.</p>
            </div>
            <div className="home-faq-list">
              {HOME_FAQS.map((item, i) => (
                <details key={i} className="home-faq-item">
                  <summary>{item.q}</summary>
                  <div className="home-faq-answer"><p>{item.a}</p></div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="seo-text-block">
          <div className="seo-container">
            <h2>Especialistas en Impresiones 3D en San Juan y Argentina</h2>
            <p>
              En <strong>3DMON</strong> transformamos tus ideas, links de redes o piezas rotas en objetos reales con precisión y materiales pensados para durar. Somos un laboratorio de <strong>impresiones 3D a medida en San Juan Capital</strong> con envíos protegidos a todo el país en <strong>PLA, PLA+, PETG y TPU</strong>.
            </p>
            <p>
              Fabricamos desde una única pieza personalizada hasta lotes mayoristas de llaveros, souvenirs, cortantes, repuestos y prototipos. Conocé cómo trabajamos en todo el país en nuestro <a href="/blog/servicio-impresion-3d-argentina/" style={{ color: 'var(--accent-gold-dark)', fontWeight: 700 }}>Servicio de Impresión 3D en Argentina</a> o mirá <a href="/blog/encargar-impresion-3d-redes/" style={{ color: 'var(--accent-gold-dark)', fontWeight: 700 }}>cómo encargar algo que viste en redes o MakerWorld</a>.
            </p>
          </div>
        </section>
      </main>

      <footer className="main-footer">
        <div className="footer-grid">
          <div className="footer-col">
            <img src="/logo-solo.png" alt="3DMON" style={{ height: '40px', marginBottom: '15px' }} />
            <p>Micropyme de Impresión 3D</p>
            <p>San Juan, Capital</p>
            <p>Envíos a todo el país</p>
          </div>
          <div className="footer-col">
            <h4>SERVICIOS</h4>
            <a href="/blog/precio-presupuesto-impresion-3d/" className="social-link">Presupuestos Gratis</a>
            <a href="/blog/repuestos-impresos-en-3d/" className="social-link">Repuestos a Medida</a>
            <a href="/blog/llaveros-3d-personalizados-mayor/" className="social-link">Llaveros y Souvenirs</a>
          </div>
          <div className="footer-col">
            <h4>GUÍAS Y BLOG</h4>
            <a href="/blog/" className="social-link">Blog y Catálogo 3D</a>
            <a href="/blog/?eje=principiantes" className="social-link">Comprador y Redes</a>
            <a href="/blog/?eje=tecnico" className="social-link">Materiales y Soluciones</a>
            <a href="/blog/?eje=comercial" className="social-link">Precios y Servicios</a>
          </div>
          <div className="footer-col" id="contacto">
            <h4>SEGUINOS</h4>
            <div className="social-links-footer">
              <a href="https://www.instagram.com/3d.mon_/" target="_blank" rel="noopener noreferrer" className="social-link">Instagram</a>
              <a href="https://wa.me/542644113760" target="_blank" rel="noopener noreferrer" className="social-link">WhatsApp</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 3DMON - Laboratorio de Impresión. Todos los derechos reservados.</p>
          <div className="footer-credit">
            <a
              href="https://erikwebsite.com/"
              target="_blank"
              rel="noopener"
              title="Diseño y desarrollo web de alta velocidad - Erik Website"
              className="erik-badge"
            >
              <span className="erik-dot"></span>
              Desarrollo web por <strong>Erik Website</strong>
            </a>
          </div>
        </div>
      </footer>

      <WhatsAppWidget />
    </div>
  )
}

export default App
