import { useState, useEffect } from 'react'

const HERO_BG = 'https://images.unsplash.com/photo-1764942687858-2ca9e5b29d97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxmb3Jlc3QlMjBjYWJpbiUyMHJldHJlYXQlMjBldmVuaW5nJTIwd2FybSUyMGxpZ2h0c3xlbnwxfHx8fDE3ODY4OTA2NjB8MA&ixlib=rb-4.1.0&q=80&w=1920'
const ESTATE_IMG = 'https://images.unsplash.com/photo-1759711896972-5d441aadec06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxEdXRjaCUyMGZhcm1ob3VzZSUyMGdhcmRlbiUyMGdyZWVuJTIwdHJlZXMlMjBwYXRofGVufDF8fHx8MTc4Njg5MDY2N3ww&ixlib=rb-4.1.0&q=80&w=1080'
const ROOM1_IMG = 'https://images.unsplash.com/photo-1625047219089-7ea63447fd42?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxEdXRjaCUyMGNvdW50cnlzaWRlJTIwZXN0YXRlJTIwZmFybWhvdXNlJTIwYWVyaWFsfGVufDF8fHx8MTc4Njg5MDY2MHww&ixlib=rb-4.1.0&q=80&w=800'
const ROOM2_IMG = 'https://images.unsplash.com/photo-1762857995839-62cf8587f542?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBsb2RnZSUyMHdvb2RlbiUyMGNhYmluJTIwb3V0ZG9vciUyMHRlcnJhY2V8ZW58MXx8fHwxNzg2ODkwNjY1fDA&ixlib=rb-4.1.0&q=80&w=800'
const ROOM3_IMG = 'https://images.unsplash.com/photo-1590490359854-dfba19688d70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjB3ZWxsbmVzcyUyMGhvdGVsJTIwcm9vbSUyMHN1aXRlfGVufDF8fHx8MTc4Njg5MDY2MXww&ixlib=rb-4.1.0&q=80&w=800'
const THERAPIST_IMG = 'https://images.unsplash.com/photo-1616286608358-0e1b143f7d2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxvbGRlciUyMHdvbWFuJTIwdGhlcmFwaXN0JTIwcHJvZmVzc2lvbmFsJTIwcG9ydHJhaXQlMjBzbWlsZXxlbnwxfHx8fDE3ODY4OTA2NjZ8MA&ixlib=rb-4.1.0&q=80&w=800'

function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 transition-all duration-300 ${scrolled ? 'bg-[#1E1509]/95 backdrop-blur-sm shadow-lg py-3' : 'bg-transparent py-5'}`}>
      <a href="#" className="flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-full bg-[#C8941A]/20 border border-[#C8941A]/40 flex items-center justify-center">
          <span style={{ fontFamily: 'Cormorant Garant, serif' }} className="text-[#C8941A] font-semibold text-sm">Z</span>
        </div>
        <span style={{ fontFamily: 'Cormorant Garant, serif' }} className="text-white font-medium text-lg tracking-wide">Zon in je Leven</span>
      </a>
      <div className="hidden md:flex items-center gap-8">
        {['HOME', 'THERAPIE', 'LANDGOED', 'VERBLIJF', 'CONTACT'].map(item => (
          <a key={item} href={`#${item.toLowerCase()}`} className="text-white/80 hover:text-white text-xs tracking-widest font-medium transition-colors">{item}</a>
        ))}
      </div>
      <a href="#contact" className="hidden md:block bg-white/10 hover:bg-white/20 border border-white/30 text-white text-xs tracking-widest font-semibold px-5 py-2.5 transition-colors">
        MAAK AFSPRAAK
      </a>
      <button className="md:hidden text-white" onClick={() => setOpen(!open)}>
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
      </button>
      {open && (
        <div className="absolute top-full left-0 right-0 bg-[#1E1509]/95 flex flex-col py-4 px-6 gap-4 md:hidden">
          {['HOME', 'THERAPIE', 'LANDGOED', 'VERBLIJF', 'CONTACT'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-white/80 text-sm tracking-widest" onClick={() => setOpen(false)}>{item}</a>
          ))}
        </div>
      )}
    </nav>
  )
}

function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={HERO_BG} alt="Retreat" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
      </div>
      <Nav />
      <div className="relative z-10 text-center px-6 max-w-2xl mx-auto pt-20">
        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="text-[#C8941A] text-xs">✦</span>
          <span className="text-white/70 text-xs tracking-[0.25em] font-medium">RETREAT</span>
          <span className="text-[#C8941A] text-xs">✦</span>
        </div>
        <h1 style={{ fontFamily: 'Cormorant Garant, serif' }} className="text-white text-6xl md:text-8xl font-light leading-tight mb-2">
          Zon in
        </h1>
        <h1 style={{ fontFamily: 'Cormorant Garant, serif' }} className="text-[#C8941A] text-6xl md:text-8xl font-light italic leading-tight mb-8">
          je Leven
        </h1>
        <div className="flex justify-center mb-8">
          <div className="w-px h-8 bg-[#C8941A]/60" />
        </div>
        <p className="text-white/80 text-sm md:text-base leading-relaxed mb-3">
          Ontdek innerlijke rust, balans en persoonlijke groei op ons exclusieve landgoed.
        </p>
        <p className="text-white/60 text-sm md:text-base leading-relaxed mb-10">
          Waar natuur, luxe therapie en welzijn naadloos samenkomen.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <a href="#therapie" className="border border-white/50 text-white text-xs tracking-widest font-semibold px-7 py-3.5 hover:bg-white/10 transition-colors">
            BEKIJK THERAPIEËN →
          </a>
          <a href="#verblijf" className="border border-white/50 text-white text-xs tracking-widest font-semibold px-7 py-3.5 hover:bg-white/10 transition-colors">
            VERBLIJF OP HET LANDGOED →
          </a>
        </div>
        <div className="flex justify-center gap-12 md:gap-16">
          {[['15+', 'JAAR ERVARING'], ['50+', 'TEVREDEN GASTEN'], ['★ 5.0', 'EXCELLENCE RATING']].map(([num, label]) => (
            <div key={label} className="text-center">
              <div style={{ fontFamily: 'Cormorant Garant, serif' }} className="text-white text-3xl md:text-4xl font-light">{num}</div>
              <div className="text-white/50 text-[10px] tracking-widest mt-1">{label}</div>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col items-center gap-1.5">
          <span className="text-white/40 text-[10px] tracking-widest">SCROLL</span>
          <div className="w-5 h-8 rounded-full border border-white/30 flex items-start justify-center pt-1.5">
            <div className="w-0.5 h-2 bg-white/50 rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  )
}

function TherapieSection() {
  const cards = [
    {
      tag: 'PERSOONLIJKE BEGELEIDING',
      icon: <HeartIcon />,
      title: 'Individuele\nTherapie',
      desc: 'Een-op-een sessies afgestemd op jouw unieke behoeften. In een veilige, luxe omgeving werken we samen aan jouw persoonlijke groei en welzijn.',
      bullets: ['Gepersonaliseerde behandelplannen van topkwaliteit', 'Privé suites met uitzicht op de natuur', 'Geavanceerde therapeutische methodes', 'Flexibele sessietijden op maat gemaakt'],
      cta: null,
      highlight: true,
    },
    {
      tag: 'SAMEN STERKER',
      icon: <GroupIcon />,
      title: 'Groeps\nProgramma',
      desc: 'Verbind met anderen in exclusieve groepssessies. Deel ervaringen en leer van elkaar in een warme, ondersteunende omgeving.',
      bullets: ['Kleine, intieme groepen (max. 8 personen)', 'Begeleid door award-winning therapeuten', 'Wekelijkse bijeenkomsten in premium setting', "Ondersteunende community voor langdurige groei"],
      cta: "BEKIJK PROGRAMMA'S →",
    },
    {
      tag: 'GROEI & DEVELOPMENT',
      icon: <GlobalIcon />,
      title: 'Coaching &\nWorkshops',
      desc: 'Praktische workshops en coachingsessies gericht op persoonlijke ontwikkeling, stressmanagement en levensbalans.',
      bullets: ['Interactieve workshops in state-of-the-art faciliteiten', 'Praktische tools en bewezen technieken', "Exclusieve weekend- en dagprogramma's", 'Hybride opties (online & premium on-site)'],
      cta: 'BEKIJK AGENDA →',
    },
  ]

  return (
    <section id="therapie" className="py-24 md:py-32" style={{ backgroundColor: '#FAF6F0' }}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-4 mb-5">
            <div className="h-px w-10 bg-[#C8941A]" />
            <span className="text-[#C8941A] text-[10px] tracking-[0.3em] font-semibold">ONZE AANBOD</span>
            <div className="h-px w-10 bg-[#C8941A]" />
          </div>
          <h2 style={{ fontFamily: 'Cormorant Garant, serif' }} className="text-[#1a1309] text-5xl md:text-6xl font-light leading-tight mb-2">
            Therapie voor elke fase
          </h2>
          <h2 style={{ fontFamily: 'Cormorant Garant, serif' }} className="text-[#C8941A] text-5xl md:text-6xl font-light italic leading-tight">
            van je leven
          </h2>
          <div className="flex justify-center mt-6 mb-8">
            <span className="text-[#C8941A] text-xl">✦</span>
          </div>
          <p className="text-[#5a4a35] text-base leading-relaxed max-w-xl mx-auto">
            Of je nu zoekt naar diepgaande therapie, groepsverbinding of praktische coaching — wij bieden de juiste ondersteuning op jouw pad naar welzijn.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((card) => (
            <div key={card.tag} className={`rounded-2xl p-7 flex flex-col ${card.highlight ? 'bg-white border-2 border-[#C8941A]/30 shadow-lg' : 'bg-white border border-gray-100 shadow-sm'}`}>
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#FAF0DC] flex items-center justify-center flex-shrink-0 text-[#C8941A]">
                  {card.icon}
                </div>
                <div>
                  <div className="text-[#C8941A] text-[9px] tracking-[0.2em] font-semibold mb-0.5">{card.tag}</div>
                  <h3 style={{ fontFamily: 'Cormorant Garant, serif' }} className="text-[#1a1309] text-2xl font-medium leading-tight whitespace-pre-line">{card.title}</h3>
                </div>
              </div>
              <p className="text-[#6b5640] text-sm leading-relaxed mb-5">{card.desc}</p>
              <ul className="space-y-2.5 mb-6 flex-1">
                {card.bullets.map(b => (
                  <li key={b} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C8941A] mt-1.5 flex-shrink-0" />
                    <span className="text-[#4a3a28] text-sm leading-snug">{b}</span>
                  </li>
                ))}
              </ul>
              {card.cta && (
                <button className="w-full bg-[#1a1309] text-white text-[10px] tracking-widest font-semibold py-3.5 hover:bg-[#2c1d0a] transition-colors">
                  {card.cta}
                </button>
              )}
              {card.highlight && (
                <div className="h-1.5 bg-[#C8941A] -mx-7 -mb-7 mt-6 rounded-b-2xl" />
              )}
            </div>
          ))}
        </div>

        <div className="mt-14 bg-white rounded-2xl p-8 flex flex-col md:flex-row items-center gap-6 border border-gray-100 shadow-sm">
          <div className="w-12 h-12 rounded-full bg-[#FAF0DC] flex items-center justify-center text-[#C8941A] flex-shrink-0">
            <span className="text-xl">✦</span>
          </div>
          <div className="flex-1 text-center md:text-left">
            <h3 style={{ fontFamily: 'Cormorant Garant, serif' }} className="text-[#1a1309] text-2xl font-medium mb-1">Niet zeker welke therapie bij je past?</h3>
            <p className="text-[#6b5640] text-sm">Plan een vrijblijvend intakegesprek met onze experts.</p>
          </div>
          <a href="#contact" className="flex-shrink-0 bg-[#C8941A] text-white text-[10px] tracking-widest font-semibold px-8 py-3.5 hover:bg-[#b07d10] transition-colors">
            PLAN GESPREK →
          </a>
        </div>
      </div>
    </section>
  )
}

function LandgoedSection() {
  const features = [
    { icon: <BellIcon />, title: 'Natuurlijke Omgeving', desc: 'Omringd door bossen, weiden en rustgevende natuur' },
    { icon: <HomeIcon />, title: 'Historisch Landhuis', desc: 'Sfeervolle accommodatie met moderne comfort' },
    { icon: <PlantIcon />, title: 'Biologische Tuin', desc: 'Verse, seizoensgebonden ingrediënten uit eigen tuin' },
    { icon: <MountainIcon />, title: 'Wandelpaden', desc: 'Uitgestrekte routes voor bezinning en ontspanning' },
  ]

  return (
    <section id="landgoed" className="py-24 md:py-32" style={{ backgroundColor: '#FAF6F0' }}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-4 mb-5">
              <div className="h-px w-10 bg-[#C8941A]" />
              <span className="text-[#C8941A] text-[10px] tracking-[0.3em] font-semibold">HET LANDGOED</span>
            </div>
            <h2 style={{ fontFamily: 'Cormorant Garant, serif' }} className="text-[#1a1309] text-4xl md:text-5xl font-light leading-tight mb-2">
              Een plek waar de
            </h2>
            <h2 style={{ fontFamily: 'Cormorant Garant, serif' }} className="text-[#C8941A] text-4xl md:text-5xl font-light italic leading-tight mb-8">
              tijd stilstaat
            </h2>
            <p className="text-[#4a3a28] text-base leading-relaxed mb-4">
              Ons landgoed is meer dan een locatie — het is een exclusief toevluchtsoord midden in de Nederlandse natuur. Hier vind je de ruimte en stilte die nodig is voor echte transformatie en genezing.
            </p>
            <p className="text-[#7a6550] text-sm leading-relaxed mb-10">
              Met hectares aan privébossen, een biologische moestuin, en een historisch landhuis dat zowel sfeer als modern comfort biedt, is dit de ideale setting voor jouw herstelreis.
            </p>
            <div className="grid grid-cols-2 gap-3 mb-10">
              {features.map(f => (
                <div key={f.title} className="bg-white rounded-xl p-4 border border-gray-100">
                  <div className="text-[#C8941A] mb-2">{f.icon}</div>
                  <div className="text-[#1a1309] text-sm font-semibold mb-1">{f.title}</div>
                  <div className="text-[#7a6550] text-xs leading-snug">{f.desc}</div>
                </div>
              ))}
            </div>
            <a href="#verblijf" className="inline-block bg-[#2C1D0A] text-white text-[10px] tracking-widest font-semibold px-8 py-3.5 hover:bg-[#1a1309] transition-colors">
              ONTDEK HET LANDGOED →
            </a>
          </div>
          <div className="relative">
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-0.5 bg-[#C8941A]" />
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img src={ESTATE_IMG} alt="Het Landgoed" className="w-full h-[480px] object-cover" />
            </div>
            <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm rounded-xl px-4 py-3 flex items-center gap-3 shadow-lg">
              <div className="w-9 h-9 rounded-full bg-[#FAF0DC] flex items-center justify-center text-[#C8941A]">
                <BellIcon />
              </div>
              <div>
                <div className="text-[#1a1309] text-sm font-semibold">12 Hectare Natuur</div>
                <div className="text-[#7a6550] text-xs">Privé landgoed in Nederland</div>
              </div>
              <span className="ml-4 text-[#C8941A]">★</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function VerblijfSection() {
  const rooms = [
    {
      img: ROOM1_IMG,
      badge: 'MEEST GEBOEKT',
      price: '€145',
      title: 'Landkamer Deluxe',
      persons: '1-2 personen',
      loc: 'Landgoed',
      desc: 'Ruime en sfeervolle kamer met uitzicht op de prachtige tuin. Inclusief ontbijt en...',
      tags: ['Kingsize bed', 'Privé badkamer', 'Uitzicht tuin', 'Theekeuken'],
      highlight: true,
    },
    {
      img: ROOM2_IMG,
      price: '€195',
      title: 'Bos Lodge',
      persons: '2-4 personen',
      loc: 'Landgoed',
      desc: 'Zelfstandige luxe lodge midden in het bos. Volledig ingericht met maximale privacy en...',
      tags: ['Aparte lodge', 'Eigen keuken', 'Houtkachel', 'Bosrijk zicht'],
      cta: 'BOEK VERBLIJF →',
    },
    {
      img: ROOM3_IMG,
      price: '€225',
      title: 'Suite Wellness',
      persons: '1-2 personen',
      loc: 'Landgoed',
      desc: 'Ultieme luxe suite met eigen wellness faciliteiten. Inclusive van behandelingen en...',
      tags: ['Meditatieruimte', 'Bad/jacuzzi', 'Massage tafel', 'Premium'],
      cta: 'BOEK VERBLIJF →',
    },
  ]

  const manieren = [
    { icon: <CalIcon />, title: 'Retreat Weekenden', desc: "Exclusieve 3-daagse programma's rond thema's zoals stress, burn-out of persoonlijke groei." },
    { icon: <StarIcon2 />, title: 'Individueel Verblijf', desc: 'Flexibele verblijven met optionele therapiesessies volledig op maat ingedeeld.' },
    { icon: <CalIcon />, title: 'Langdurig Programma', desc: '2-4 weken intensief programma voor diepgaande transformatie en herstel.' },
    { icon: <ForkIcon />, title: 'Volpension Optie', desc: 'Alle maaltijden inclusief, bereid met verse ingrediënten uit onze eigen tuin.' },
    { icon: <WifiIcon />, title: 'Digital Detox', desc: 'Speciale verblijven zonder wifi, voor echte ontkoppeling en volledige aanwezigheid.' },
    { icon: <ClockIcon />, title: "Dagprogramma's", desc: 'Kom alleen voor de dag: workshops, therapie en maaltijden zonder overnachting.' },
  ]

  return (
    <section id="verblijf" className="py-24 md:py-32" style={{ backgroundColor: '#FAF6F0' }}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-4 mb-5">
            <div className="h-px w-10 bg-[#C8941A]" />
            <span className="text-[#C8941A] text-[10px] tracking-[0.3em] font-semibold">VERBLIJF & PARTICIPATIE</span>
            <div className="h-px w-10 bg-[#C8941A]" />
          </div>
          <h2 style={{ fontFamily: 'Cormorant Garant, serif' }} className="text-[#1a1309] text-5xl md:text-6xl font-light leading-tight">Tijd voor</h2>
          <h2 style={{ fontFamily: 'Cormorant Garant, serif' }} className="text-[#C8941A] text-5xl md:text-6xl font-light italic">jezelf</h2>
          <div className="flex justify-center mt-5 mb-7">
            <span className="text-[#C8941A] text-lg">☆</span>
          </div>
          <p className="text-[#5a4a35] text-base leading-relaxed max-w-lg mx-auto">
            Kies het verblijf dat bij jou past. Van luxe suites tot knusse lodges — allemaal ontworpen voor rust, comfort en herstel.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {rooms.map((room) => (
            <div key={room.title} className={`bg-white rounded-2xl overflow-hidden shadow-sm border ${room.highlight ? 'border-[#C8941A]/30 shadow-lg' : 'border-gray-100'}`}>
              <div className="relative">
                <img src={room.img} alt={room.title} className="w-full h-52 object-cover" />
                {room.badge && (
                  <div className="absolute top-3 left-3 bg-[#1a1309]/70 text-white text-[9px] tracking-widest font-semibold px-2.5 py-1 rounded">
                    {room.badge}
                  </div>
                )}
                <div className="absolute bottom-3 right-3 bg-[#1a1309]/80 text-white px-3 py-1.5 rounded text-center">
                  <div style={{ fontFamily: 'Cormorant Garant, serif' }} className="text-xl font-light">{room.price}</div>
                  <div className="text-[9px] tracking-widest text-white/70">PER NACHT</div>
                </div>
              </div>
              <div className="p-6">
                <h3 style={{ fontFamily: 'Cormorant Garant, serif' }} className="text-[#1a1309] text-2xl font-medium mb-1.5">{room.title}</h3>
                <div className="flex items-center gap-3 text-xs text-[#7a6550] mb-3">
                  <span className="flex items-center gap-1"><PersonIcon />{room.persons}</span>
                  <span className="w-1 h-1 rounded-full bg-[#C8941A]" />
                  <span className="flex items-center gap-1"><PinIcon />{room.loc}</span>
                </div>
                <p className="text-[#6b5640] text-sm leading-relaxed mb-4">{room.desc}</p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {room.tags.map(tag => (
                    <span key={tag} className="bg-[#FAF0DC] text-[#7a4a10] text-xs px-2.5 py-1 rounded">{tag}</span>
                  ))}
                </div>
                {room.cta && (
                  <button className="w-full bg-[#1a1309] text-white text-[10px] tracking-widest font-semibold py-3.5 hover:bg-[#2c1d0a] transition-colors">
                    {room.cta}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-10 border border-gray-100 shadow-sm">
          <h3 style={{ fontFamily: 'Cormorant Garant, serif' }} className="text-[#1a1309] text-3xl md:text-4xl font-light text-center mb-2">Manieren om deel te nemen</h3>
          <p className="text-[#7a6550] text-sm text-center mb-10">Elke optie is zorgvuldig samengesteld om jouw ervaring zo waardevol mogelijk te maken</p>
          <div className="grid md:grid-cols-3 gap-4">
            {manieren.map(m => (
              <div key={m.title} className="bg-[#FAF6F0] rounded-xl p-5 border border-gray-100">
                <div className="text-[#C8941A] mb-3">{m.icon}</div>
                <div className="text-[#1a1309] text-sm font-semibold mb-1.5">{m.title}</div>
                <div className="text-[#7a6550] text-xs leading-relaxed">{m.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section id="contact" className="py-24 md:py-32" style={{ backgroundColor: '#1E1509', backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-4 mb-5">
            <div className="h-px w-10 bg-[#C8941A]" />
            <span className="text-[#C8941A] text-[10px] tracking-[0.3em] font-semibold">CONTACT</span>
            <div className="h-px w-10 bg-[#C8941A]" />
          </div>
          <h2 style={{ fontFamily: 'Cormorant Garant, serif' }} className="text-white text-5xl md:text-6xl font-light leading-tight">
            Laten we <em className="text-[#C8941A] not-italic italic">samen</em> praten
          </h2>
          <div className="flex justify-center mt-5 mb-7">
            <span className="text-[#C8941A]/60 text-lg">♡</span>
          </div>
          <p className="text-white/60 text-base leading-relaxed max-w-lg mx-auto">
            Heb je vragen of wil je een afspraak maken? Neem vrijblijvend contact op en ontdek wat we voor je kunnen betekenen.
          </p>
        </div>

        <div className="grid md:grid-cols-[1fr_auto] gap-8 items-start">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
            <div className="grid md:grid-cols-2 gap-5 mb-5">
              <div>
                <label className="block text-white/60 text-[10px] tracking-widest mb-2">NAAM *</label>
                <input type="text" placeholder="Jouw naam" className="w-full bg-white/5 border border-white/15 rounded px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-[#C8941A]/50" />
              </div>
              <div>
                <label className="block text-white/60 text-[10px] tracking-widest mb-2">E-MAILADRES *</label>
                <input type="email" placeholder="naam@voorbeeld.nl" className="w-full bg-white/5 border border-white/15 rounded px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-[#C8941A]/50" />
              </div>
              <div>
                <label className="block text-white/60 text-[10px] tracking-widest mb-2">TELEFOONNUMMER</label>
                <input type="tel" placeholder="+31 6 12345678" className="w-full bg-white/5 border border-white/15 rounded px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-[#C8941A]/50" />
              </div>
              <div>
                <label className="block text-white/60 text-[10px] tracking-widest mb-2">IK BEN GEÏNTERESSEERD IN *</label>
                <select className="w-full bg-white/5 border border-white/15 rounded px-4 py-3 text-white text-sm focus:outline-none focus:border-[#C8941A]/50 appearance-none">
                  <option value="" style={{ background: '#2C1D0A' }}>Individuele Therapie</option>
                  <option value="" style={{ background: '#2C1D0A' }}>Groepsprogramma</option>
                  <option value="" style={{ background: '#2C1D0A' }}>Coaching & Workshops</option>
                  <option value="" style={{ background: '#2C1D0A' }}>Verblijf</option>
                </select>
              </div>
            </div>
            <div className="mb-6">
              <label className="block text-white/60 text-[10px] tracking-widest mb-2">JE BERICHT *</label>
              <textarea placeholder="Vertel ons waar je mee kunnen helpen..." rows={4} className="w-full bg-white/5 border border-white/15 rounded px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-[#C8941A]/50 resize-none" />
            </div>
            <button className="w-full bg-[#C8941A] hover:bg-[#b07d10] text-white text-[10px] tracking-widest font-semibold py-4 transition-colors">
              VERSTUUR BERICHT →
            </button>
            <p className="text-white/30 text-xs text-center mt-4">We reageren binnen 24 uur op werkdagen. Je gegevens zijn veilig bij ons.</p>
          </div>

          <div className="flex flex-col gap-4 w-full md:w-72">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-[#C8941A]">✦</span>
                <span style={{ fontFamily: 'Cormorant Garant, serif' }} className="text-white text-lg font-medium">Direct Contact</span>
              </div>
              {[
                { icon: <PhoneIcon />, bg: 'bg-orange-500/20', main: '+31 6 1234 5678', sub: 'Ma-Vr 9:00–17:00' },
                { icon: <MailIcon />, bg: 'bg-green-500/20', main: 'info@zoninjeleven.nl', sub: 'Binnen 24 uur reactie' },
                { icon: <PinIcon2 />, bg: 'bg-white/10', main: 'Landgoed Zon in je Leven', sub: 'Natuurlaan 12\n1234 AB Rustplaats\nNederland' },
                { icon: <ClockIcon />, bg: 'bg-amber-500/20', main: 'Openingstijden', sub: 'Maandag t/m Vrijdag: 9:00 – 17:00\nWeekend: Op afspraak' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 bg-white/5 rounded-xl p-3.5 mb-2 last:mb-0">
                  <div className={`w-9 h-9 rounded-full ${item.bg} flex items-center justify-center flex-shrink-0 text-[#C8941A]`}>
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-white text-sm font-medium">{item.main}</div>
                    <div className="text-white/50 text-xs mt-0.5 whitespace-pre-line">{item.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#C8941A] rounded-2xl p-5">
              <div className="flex items-center gap-1.5 mb-2">
                <span className="text-white text-sm">♡</span>
                <span style={{ fontFamily: 'Cormorant Garant, serif' }} className="text-white text-base font-medium">Liever direct bellen?</span>
              </div>
              <p className="text-white/80 text-xs leading-relaxed mb-4">Voor dringende vragen of een eerste kennismaking kun je ons direct bellen.</p>
              <button className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white text-xs font-semibold px-4 py-2.5 rounded transition-colors">
                <PhoneIcon /> Bel Nu
              </button>
            </div>

            <div className="rounded-2xl overflow-hidden relative">
              <img src={THERAPIST_IMG} alt="Maria de Vries" className="w-full h-52 object-cover object-top" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1E1509] to-transparent p-4">
                <div className="text-white font-medium text-sm">Maria de Vries</div>
                <div className="text-white/60 text-xs">Hoofdtherapeut & Oprichter</div>
                <div className="flex items-center gap-1 mt-1">
                  {[...Array(5)].map((_, i) => <span key={i} className="text-[#C8941A] text-xs">★</span>)}
                  <span className="text-white/50 text-xs ml-1">5.0 Rating</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer style={{ backgroundColor: '#2C1D0A' }} className="pt-16 pb-8">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-full bg-[#C8941A]/20 border border-[#C8941A]/40 flex items-center justify-center">
                <HeartIcon />
              </div>
              <span style={{ fontFamily: 'Cormorant Garant, serif' }} className="text-white font-medium text-lg">Zon in je Leven</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-5">Een exclusieve oase van rust en genezing midden in de Nederlandse natuur. Waar je kunt herstellen, groeien en weer stralen.</p>
            <div className="space-y-2 text-xs text-white/50 mb-6">
              {[
                { icon: <PinIcon2 />, text: 'Prachtig landgoed in Nederland' },
                { icon: <PhoneIcon />, text: '+31 (0) XX XXX XXXX' },
                { icon: <MailIcon />, text: 'info@zoninjeleven.nl' },
                { icon: <ClockIcon />, text: 'Ma-Vr: 9:00 - 18:00' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2">{item.icon}<span>{item.text}</span></div>
              ))}
            </div>
            <div className="flex gap-2">
              {[<InstagramIcon />, <FacebookIcon />, <MailIcon />].map((icon, i) => (
                <button key={i} className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:text-[#C8941A] hover:border-[#C8941A]/50 transition-colors">{icon}</button>
              ))}
            </div>
          </div>
          {[
            { heading: 'THERAPIE', links: ['Individuele Therapie', "Groepsprogramma's", 'Coaching & Workshops'] },
            { heading: 'VERBLIJF', links: ['Landkamer Deluxe', 'Bos Lodge', 'Suite Wellness'] },
            { heading: 'INFORMATIE', links: ['Over Ons', 'Het Landgoed', 'Contact'] },
          ].map(col => (
            <div key={col.heading}>
              <div className="text-[#C8941A] text-[10px] tracking-widest font-semibold mb-4">{col.heading}</div>
              <ul className="space-y-2.5">
                {col.links.map(link => (
                  <li key={link}><a href="#" className="text-white/50 text-sm hover:text-white/80 transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/30">
          <span>© 2026 Zon in je Leven. Alle rechten voorbehouden.</span>
          <div className="flex gap-6">
            {['Privacybeleid', 'Algemene voorwaarden', 'Cookies'].map(l => (
              <a key={l} href="#" className="hover:text-white/60 transition-colors">{l}</a>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-center gap-3 mt-8">
          <div className="h-px w-12 bg-white/10" />
          <span className="text-[#C8941A]/40 text-sm">♡</span>
          <div className="h-px w-12 bg-white/10" />
        </div>
      </div>
    </footer>
  )
}

// Icons
function HeartIcon() { return <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" /></svg> }
function GroupIcon() { return <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" /></svg> }
function GlobalIcon() { return <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" /></svg> }
function BellIcon() { return <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" /></svg> }
function HomeIcon() { return <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" /></svg> }
function PlantIcon() { return <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" /></svg> }
function MountainIcon() { return <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L3.75 13.5z" /></svg> }
function PersonIcon() { return <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" /></svg> }
function PinIcon() { return <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg> }
function PinIcon2() { return <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg> }
function CalIcon() { return <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg> }
function StarIcon2() { return <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" /></svg> }
function ForkIcon() { return <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.871c1.355 0 2.697.056 4.024.166C17.155 8.51 18 9.473 18 10.608v2.513M15 21v-3.5m-6 3.5v-3.5M3 17h18M6 21v-3.5m6 3.5v-3.5" /></svg> }
function WifiIcon() { return <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8.288 15.038a5.25 5.25 0 017.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 011.06 0z" /></svg> }
function ClockIcon() { return <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> }
function PhoneIcon() { return <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg> }
function MailIcon() { return <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg> }
function InstagramIcon() { return <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg> }
function FacebookIcon() { return <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" /></svg> }

export default function App() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <TherapieSection />
      <LandgoedSection />
      <VerblijfSection />
      <ContactSection />
      <Footer />
    </div>
  )
}
