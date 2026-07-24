import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight, Sparkles, Check, Menu, X, Mail, MapPin, Phone
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  NAVBAR                                                              */
/* ------------------------------------------------------------------ */
function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Servicios', href: '#servicios' },
    { label: 'Resultados', href: '#resultados' },
    { label: 'Casos', href: '#casos' },
    { label: 'Contacto', href: '#contacto' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-ink/80 backdrop-blur-xl border-b border-white/5 py-3 shadow-2xl shadow-black/20'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-gold to-gold-deep flex items-center justify-center shadow-lg shadow-gold/20 group-hover:shadow-gold/40 transition-shadow">
            <Sparkles className="h-4 w-4 text-ink" strokeWidth={2.5} />
          </div>
          <span className="font-serif text-xl font-semibold text-ivory tracking-tight">Baja <span className="text-gold">Ads</span></span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-stone hover:text-ivory transition-colors relative group"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a
            href="#contacto"
            className="text-sm font-semibold bg-ivory text-ink px-5 py-2.5 rounded-full hover:bg-gold hover:text-ink transition-colors shadow-[0_0_20px_rgba(201,168,76,0.15)] hover:shadow-[0_0_30px_rgba(201,168,76,0.3)]"
          >
            Empezar
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-ivory p-2"
          aria-label="Menú"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden overflow-hidden bg-ink/95 backdrop-blur-2xl border-t border-white/5"
        >
          <div className="flex flex-col gap-1 px-6 py-6">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-stone hover:text-ivory py-2 text-base font-medium transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contacto"
              onClick={() => setOpen(false)}
              className="mt-3 text-center text-sm font-semibold bg-ivory text-ink px-5 py-3 rounded-full"
            >
              Empezar
            </a>
          </div>
        </motion.div>
      )}
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/*  HERO                                                                */
/* ------------------------------------------------------------------ */
function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-ink-soft" />
      <img src="/images/hero-abstract.jpg" alt="" className="absolute inset-0 w-full h-full object-cover opacity-[0.12] mix-blend-overlay pointer-events-none select-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(201,168,76,0.08),transparent_60%),radial-gradient(circle_at_70%_80%,rgba(201,168,76,0.05),transparent_50%)]" />
      <div className="absolute top-0 right-0 w-[70vw] h-[70vw] rounded-full bg-gold/[0.03] blur-[120px] -translate-y-1/3 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-[50vw] h-[50vw] rounded-full bg-gold/[0.04] blur-[100px] translate-y-1/3 -translate-x-1/4" />

      <div className="relative mx-auto max-w-6xl px-6 pt-32 pb-20 w-full">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            <p className="text-gold text-sm md:text-base tracking-[0.35em] uppercase font-sans font-medium mb-6">
              Meta Ads · Facebook · Instagram · Google Reviews
            </p>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: 'easeOut' }}
            className="font-serif text-5xl sm:text-6xl md:text-8xl lg:text-[7.5rem] leading-[0.95] tracking-tight text-ivory mb-8"
          >
            Haz crecer tu negocio
            <br />
            con publicidad
            <br />
            <span className="text-shimmer">que sí funciona</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.25, ease: 'easeOut' }}
            className="text-stone text-lg md:text-xl max-w-xl leading-relaxed mb-12"
          >
            Llega a miles de clientes potenciales en Facebook e Instagram con campañas diseñadas para generar ventas, incluyendo inversión publicitaria y herramientas para potenciar tu reputación en Google.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
            className="flex items-center gap-4"
          >
            <a
              href="#contacto"
              className="inline-flex items-center gap-2.5 bg-ivory text-ink px-7 py-3.5 rounded-full text-sm font-bold tracking-tight hover:bg-gold hover:shadow-[0_0_40px_rgba(201,168,76,0.3)] transition-all duration-300"
            >
              Consultar proyecto <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#servicios"
              className="inline-flex items-center gap-2.5 border border-white/15 text-ivory px-7 py-3.5 rounded-full text-sm font-medium hover:border-gold/50 hover:text-gold transition-all duration-300"
            >
              Descubrir servicios
            </a>
          </motion.div>
        </div>

        {/* Decorative number */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.03 }}
          transition={{ duration: 1.5 }}
          className="absolute right-6 md:right-16 bottom-10 md:bottom-20 pointer-events-none select-none font-serif text-[12rem] md:text-[18rem] leading-none text-ivory/50"
        >
          BA
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SERVICES                                                           */
/* ------------------------------------------------------------------ */
function Services() {
  return (
    <section id="servicios" className="relative bg-ink-soft py-28 md:py-36 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16 md:mb-20 max-w-2xl">
          <h2 className="font-serif text-4xl md:text-6xl text-ivory leading-[1.05] mb-6">
            Planes de <span className="italic text-gold">inversión</span> con resultados
          </h2>
          <p className="text-stone text-base md:text-lg leading-relaxed">
            El precio mensual incluye una cantidad destinada a inversión publicitaria y otra correspondiente a los honorarios de gestión. Comprometidos con tu crecimiento.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {/* Plan de Crecimiento */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="relative rounded-3xl border border-white/[0.06] bg-ink-muted/40 p-8 md:p-10 backdrop-blur-sm flex flex-col"
          >
            <span className="text-[10px] uppercase tracking-widest text-gold font-bold mb-3">Plan de Crecimiento</span>
            <h3 className="font-serif text-3xl md:text-4xl text-ivory mb-1">$5,999 MXN<span className="text-lg text-stone font-sans font-normal">/mes</span></h3>
            <p className="text-sm text-muted mb-6">Inversión publicitaria incluida</p>
            <ul className="space-y-3 mb-8 text-sm text-stone flex-1">
              <li className="flex gap-3"><Check className="h-4 w-4 text-gold shrink-0" strokeWidth={2.5} />$1,000 MXN de inversión publicitaria en campañas de Facebook e Instagram, ya incluidos en el precio mensual que pagas</li>
              <li className="flex gap-3"><Check className="h-4 w-4 text-gold shrink-0" strokeWidth={2.5} />Configuración y optimización de campañas de Meta Ads</li>
              <li className="flex gap-3"><Check className="h-4 w-4 text-gold shrink-0" strokeWidth={2.5} />Segmentación por intereses, ubicación y comportamiento</li>
              <li className="flex gap-3"><Check className="h-4 w-4 text-gold shrink-0" strokeWidth={2.5} />Creativos adaptados para Stories</li>
              <li className="flex gap-3"><Check className="h-4 w-4 text-gold shrink-0" strokeWidth={2.5} />Monitoreo y ajustes mensuales</li>
              <li className="flex gap-3"><Check className="h-4 w-4 text-gold shrink-0" strokeWidth={2.5} />Reporte de resultados</li>
              <li className="flex gap-3"><Check className="h-4 w-4 text-gold shrink-0" strokeWidth={2.5} />Soporte por WhatsApp</li>
              <li className="flex gap-3"><Check className="h-4 w-4 text-gold shrink-0" strokeWidth={2.5} />QR que dirigen a las reseñas de Google</li>
            </ul>
            <a href="#contacto" className="w-full text-center bg-ivory text-ink rounded-xl py-3.5 text-sm font-bold hover:bg-gold transition-all">Empezar Plan de Crecimiento</a>
          </motion.div>

          {/* Plan Elite */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative rounded-3xl border border-gold/30 bg-gradient-to-b from-ink-muted/60 to-ink-muted/20 p-8 md:p-10 backdrop-blur-sm flex flex-col"
          >
            <div className="absolute -top-3 left-8 bg-gold text-ink text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full">Recomendado</div>
            <span className="text-[10px] uppercase tracking-widest text-gold font-bold mb-3">Plan Elite</span>
            <h3 className="font-serif text-3xl md:text-4xl text-ivory mb-1">$16,500 MXN<span className="text-lg text-stone font-sans font-normal">/mes</span></h3>
            <p className="text-sm text-muted mb-6">Inversión publicitaria incluida</p>
            <ul className="space-y-3 mb-8 text-sm text-stone flex-1">
              <li className="flex gap-3"><Check className="h-4 w-4 text-gold shrink-0" strokeWidth={2.5} />$3,000 MXN de inversión publicitaria en campañas de Facebook e Instagram, ya incluidos en el precio mensual que pagas</li>
              <li className="flex gap-3"><Check className="h-4 w-4 text-gold shrink-0" strokeWidth={2.5} />Incluye todo lo del Plan de Crecimiento: Meta Ads y QR para reseñas de Google</li>
              <li className="flex gap-3"><Check className="h-4 w-4 text-gold shrink-0" strokeWidth={2.5} />Página web especial hecha a tu gusto</li>
              <li className="flex gap-3"><Check className="h-4 w-4 text-gold shrink-0" strokeWidth={2.5} />Dominio personalizado: el nombre del enlace de tu página con el nombre de tu empresa, incluido por 1 año</li>
            </ul>
            <a href="#contacto" className="w-full text-center bg-gold text-ink rounded-xl py-3.5 text-sm font-bold hover:bg-ivory transition-all shadow-[0_0_30px_rgba(201,168,76,0.25)]">Empezar Plan Elite</a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  RESULTS / STATS                                                    */
/* ------------------------------------------------------------------ */
function Results() {
  const stats = [
    { value: '100%', label: 'Tasa de satisfacción' },
    { value: '120+', label: 'Campañas gestionadas' },
    { value: '1.8M+', label: 'Impresiones generadas' },
    { value: '500K+', label: 'Leads alcanzados' },
    { value: '12+', label: 'Nichos trabajados' },
    { value: '24/7', label: 'Optimización constante' },
  ];

  return (
    <section id="resultados" className="relative py-28 md:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-ink-soft/30" />
      <div className="mx-auto max-w-6xl px-6 relative">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div>
            <h2 className="font-serif text-4xl md:text-6xl text-ivory leading-[1.05] mb-6">
              <span className="italic text-gold">Crecimiento</span> medible desde el inicio
            </h2>
            <p className="text-stone text-base md:text-lg leading-relaxed mb-8">
              Empezamos con objetivos claros, una inversión controlada y datos reales para tomar mejores decisiones y hacer crecer tu negocio paso a paso.
            </p>
            <ul className="space-y-4">
              {[
                'Seguimiento claro de cada peso invertido',
                'Optimización continua de tus campañas',
                'Reportes sencillos para medir el avance',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-stone text-sm md:text-base">
                  <span className="h-5 w-5 rounded-full bg-gold/20 flex items-center justify-center shrink-0">
                    <Check className="h-3 w-3 text-gold" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-5">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-white/[0.06] bg-ink-muted/30 p-6 md:p-8 backdrop-blur-sm"
              >
                <p className="font-serif text-3xl md:text-5xl text-ivory mb-2">{s.value}</p>
                <p className="text-stone text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  CASES                                                              */
/* ------------------------------------------------------------------ */
function Cases() {
  const cases = [
    {
      title: 'Restaurante en La Paz',
      tag: 'Meta Ads + Google Reviews',
      result: '+340% reservas en 60 días',
      desc: 'Campaña de Facebook e Instagram con segmentación por intereses y ubicación. Se lograron 5 estrellas en Google con más de 200 reseñas auténticas.',
    },
    {
      title: 'Tienda de moda local',
      tag: 'Meta Ads',
      result: '3.8x ROAS',
      desc: 'Creativos de video para Stories y Reels enfocados en audiencia femenina de 25 a 40 años. Aumento constante de clientes nuevos cada mes.',
    },
    {
      title: 'Clínica dental',
      tag: 'Google Reviews',
      result: '+180% llamadas',
      desc: 'Servicio de gestión de reseñas que elevó la puntuación de 3.2 a 5 estrellas en Google. La confianza generada multiplicó las citas.',
    },
  ];

  return (
    <section id="casos" className="relative bg-ink py-28 md:py-36 overflow-hidden">
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] rounded-full bg-gold/[0.04] blur-[120px] -translate-y-1/2 translate-x-1/4" />
      <div className="mx-auto max-w-6xl px-6 relative">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-16">
          <div className="max-w-2xl">
            <h2 className="font-serif text-4xl md:text-6xl text-ivory leading-[1.05] mb-4">
              Casos que <span className="italic text-gold">hablan</span> por sí mismos
            </h2>
            <p className="text-stone text-base md:text-lg">Resultados reales de campañas reales para marcas reales.</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5 md:gap-6">
          {cases.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative rounded-3xl border border-white/[0.06] bg-gradient-to-b from-ink-muted/40 to-ink-muted/10 p-7 md:p-8 backdrop-blur-sm hover:border-gold/20 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center gap-2 mb-6">
                <span className="text-[10px] uppercase tracking-wider text-muted font-semibold border border-white/10 px-2.5 py-0.5 rounded-full">
                  {c.tag}
                </span>
                <span className="text-[10px] uppercase tracking-wider font-semibold text-gold border border-gold/20 px-2.5 py-0.5 rounded-full">
                  {c.result}
                </span>
              </div>
              <h3 className="font-serif text-xl md:text-2xl text-ivory mb-3">{c.title}</h3>
              <p className="text-stone text-sm leading-relaxed">{c.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  TESTIMONIALS                                                       */
/* ------------------------------------------------------------------ */
function Testimonials() {
  const quotes = [
    {
      name: 'Roberto Méndez',
      role: 'Dueño, Restaurante El Mar',
      text: 'Con Meta Ads de Baja Ads pasamos de 20 a 90 reservas por semana. Además lograron que nuestra página en Google tuviera 5 estrellas con reseñas reales.',
    },
    {
      name: 'Sofía Herrera',
      role: 'Propietaria, Moda Herrera',
      text: 'Las campañas de Facebook e Instagram me trajeron clientes todos los días y recuperamos nuestra inversión con ventas directas.',
    },
    {
      name: 'Dr. Carlos Vega',
      role: 'Director, Clínica Vega',
      text: 'La reputación en Google pasó de 3.2 a 5 estrellas. Eso cambió todo: más confianza, más llamadas y más pacientes.',
    },
  ];

  return (
    <section className="relative py-28 md:py-36 overflow-hidden bg-ink-soft">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="font-serif text-4xl md:text-6xl text-ivory leading-[1.05] mb-14 md:mb-16">
          Lo que dicen <span className="italic text-gold">nuestros clientes</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {quotes.map((q, i) => (
            <motion.blockquote
              key={q.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-3xl border border-white/[0.06] bg-ink-muted/30 p-8 md:p-10 backdrop-blur-sm"
            >
              <p className="font-serif text-xl md:text-2xl text-ivory leading-relaxed mb-8">"{q.text}"</p>
              <footer className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-gradient-to-br from-gold/20 to-gold-deep/30 flex items-center justify-center text-gold font-serif text-sm font-bold">
                  {q.name[0]}
                </div>
                <div>
                  <p className="text-ivory text-sm font-semibold">{q.name}</p>
                  <p className="text-muted text-xs">{q.role}</p>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  CONTACT                                                            */
/* ------------------------------------------------------------------ */
function Contact() {
  return (
    <section id="contacto" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-ink-soft via-ink to-ink-soft" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[60vh] rounded-full bg-gold/[0.05] blur-[120px]" />

      <div className="mx-auto max-w-6xl px-6 py-28 md:py-36 relative">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div>
            <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl text-ivory leading-[1.05] mb-8">
              Atrae más <span className="italic text-gold">clientes</span>
            </h2>
            <p className="text-stone text-base md:text-lg leading-relaxed mb-10 max-w-md">
              Especialistas en Meta Ads para Facebook e Instagram, y servicio de puntuación en Google para llegar a 5 estrellas. Administramos tu presupuesto con total transparencia.
            </p>
            <div className="space-y-5">
              <a href="mailto:bajaadsofficial@gmail.com" className="flex items-center gap-4 text-ivory hover:text-gold transition-colors group">
                <span className="h-11 w-11 rounded-full bg-white/[0.05] border border-white/[0.08] flex items-center justify-center group-hover:border-gold/30 transition-colors">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted">Correo</p>
                  <p className="text-sm font-medium">bajaadsofficial@gmail.com</p>
                </div>
              </a>
              <a href="https://wa.me/526122010545" className="flex items-center gap-4 text-ivory hover:text-gold transition-colors group">
                <span className="h-11 w-11 rounded-full bg-white/[0.05] border border-white/[0.08] flex items-center justify-center group-hover:border-gold/30 transition-colors">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted">WhatsApp / Teléfono</p>
                  <p className="text-sm font-medium">+52 612 201 0545</p>
                </div>
              </a>
              <div className="flex items-center gap-4 text-ivory">
                <span className="h-11 w-11 rounded-full bg-white/[0.05] border border-white/[0.08] flex items-center justify-center">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted">Oficina</p>
                  <p className="text-sm font-medium">La Paz, Baja California Sur</p>
                </div>
              </div>
            </div>
          </div>

          <form
            action="https://formsubmit.co/bajaadsofficial@gmail.com"
            method="POST"
            className="rounded-3xl border border-white/[0.06] bg-ink-muted/30 p-8 md:p-10 backdrop-blur-sm space-y-6"
          >
            <h3 className="font-serif text-2xl md:text-3xl text-ivory">Formulario de inicio</h3>
            <p className="text-stone text-sm">El precio mensual incluye inversión publicitaria + honorarios de gestión. Comprometidos con tu crecimiento.</p>
            <input type="hidden" name="_subject" value="Nueva solicitud de Baja Ads - bajaadsofficial@gmail.com" />
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_next" value="https://bajaads.mxarena.site/" />

            <div className="border-t border-white/[0.08] pt-5 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input name="Nombre" type="text" placeholder="Nombre" required className="w-full rounded-xl bg-ink text-ivory border border-white/[0.08] px-4 py-3 text-sm focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20 transition-all placeholder:text-muted/50" />
                <input name="Negocio" type="text" placeholder="Negocio" required className="w-full rounded-xl bg-ink text-ivory border border-white/[0.08] px-4 py-3 text-sm focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20 transition-all placeholder:text-muted/50" />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <input name="Email" type="email" placeholder="Email" required className="w-full rounded-xl bg-ink text-ivory border border-white/[0.08] px-4 py-3 text-sm focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20 transition-all placeholder:text-muted/50" />
                <input name="Número telefónico" type="tel" placeholder="Número telefónico" required className="w-full rounded-xl bg-ink text-ivory border border-white/[0.08] px-4 py-3 text-sm focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20 transition-all placeholder:text-muted/50" />
              </div>
              <textarea name="Cuéntanos brevemente" placeholder="Cuéntanos brevemente sobre tu negocio y lo que necesitas..." rows={5} required className="w-full rounded-xl bg-ink text-ivory border border-white/[0.08] px-4 py-3 text-sm focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20 transition-all resize-none placeholder:text-muted/50" />
            </div>

            <button
              type="submit"
              className="w-full bg-ivory text-ink rounded-xl py-4 text-sm font-bold hover:bg-gold hover:shadow-[0_0_40px_rgba(201,168,76,0.3)] transition-all duration-300"
            >
              Enviar solicitud — Empecemos a crecer
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  FOOTER                                                              */
/* ------------------------------------------------------------------ */
function Footer() {
  return (
    <footer className="relative bg-ink border-t border-white/[0.05] py-10 md:py-14">
      <div className="mx-auto max-w-6xl px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-gold to-gold-deep flex items-center justify-center shadow-lg shadow-gold/15">
            <Sparkles className="h-3.5 w-3.5 text-ink" strokeWidth={2.5} />
          </div>
          <span className="font-serif text-lg font-semibold text-ivory tracking-tight">Baja <span className="text-gold">Ads</span></span>
        </div>
        <p className="text-muted text-sm text-center">© {new Date().getFullYear()} Baja Ads. Agencia de publicidad digital.</p>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  APP                                                                 */
/* ------------------------------------------------------------------ */
export default function App() {
  return (
    <div className="min-h-screen bg-ink text-ivory font-sans selection:bg-gold/20 selection:text-ivory">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Results />
        <Cases />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
