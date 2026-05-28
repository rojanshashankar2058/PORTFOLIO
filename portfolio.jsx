import { useState, useEffect, useRef } from "react";

const projects = [
  {
    id: 1,
    title: "Mountain Wedding",
    category: "Wedding",
    duration: "4:32",
    year: "2025",
    thumbnail: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
    desc: "A cinematic wedding film shot in the Himalayas.",
  },
  {
    id: 2,
    title: "Brand Story — Himalayan Tea",
    category: "Commercial",
    duration: "2:15",
    year: "2025",
    thumbnail: "https://images.unsplash.com/photo-1556742393-d75f468bfcb0?w=800&q=80",
    desc: "Commercial brand video for a local tea company.",
  },
  {
    id: 3,
    title: "Kathmandu Streets",
    category: "Documentary",
    duration: "8:47",
    year: "2024",
    thumbnail: "https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=800&q=80",
    desc: "A documentary capturing daily life in Kathmandu.",
  },
  {
    id: 4,
    title: "Corporate Event — Tech Summit",
    category: "Corporate",
    duration: "3:20",
    year: "2024",
    thumbnail: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
    desc: "Full event coverage and highlight reel.",
  },
  {
    id: 5,
    title: "Music Video — Nepali Indie",
    category: "Music Video",
    duration: "3:55",
    year: "2025",
    thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80",
    desc: "Cinematic music video for an emerging Nepali artist.",
  },
  {
    id: 6,
    title: "Travel Film — Mustang",
    category: "Travel",
    duration: "6:10",
    year: "2024",
    thumbnail: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80",
    desc: "An aerial and ground-level journey through Upper Mustang.",
  },
];

const categories = ["All", ...new Set(projects.map((p) => p.category))];

const services = [
  { icon: "🎬", title: "Wedding Films", desc: "Cinematic, emotional storytelling for your special day." },
  { icon: "📺", title: "Commercial Videos", desc: "Brand stories that convert viewers into customers." },
  { icon: "🎵", title: "Music Videos", desc: "Visually stunning videos that match your sound." },
  { icon: "🏢", title: "Corporate & Events", desc: "Professional coverage for your business moments." },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredId, setHoveredId] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filtered = activeCategory === "All" ? projects : projects.filter((p) => p.category === activeCategory);

  return (
    <div style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", background: "#0a0a0a", color: "#f0ece4", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Montserrat:wght@300;400;500&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: #0a0a0a; }
        ::-webkit-scrollbar-thumb { background: #c9a84c; }
        html { scroll-behavior: smooth; }
        .nav-link { color: #f0ece4; text-decoration: none; font-family: 'Montserrat', sans-serif; font-size: 11px; letter-spacing: 3px; text-transform: uppercase; opacity: 0.7; transition: opacity 0.3s; }
        .nav-link:hover { opacity: 1; }
        .gold { color: #c9a84c; }
        .card-img { width: 100%; height: 260px; object-fit: cover; transition: transform 0.7s ease; }
        .card:hover .card-img { transform: scale(1.05); }
        .cat-btn { background: none; border: 1px solid rgba(201,168,76,0.3); color: #f0ece4; padding: 8px 20px; cursor: pointer; font-family: 'Montserrat', sans-serif; font-size: 10px; letter-spacing: 2px; text-transform: uppercase; transition: all 0.3s; }
        .cat-btn:hover, .cat-btn.active { background: #c9a84c; border-color: #c9a84c; color: #0a0a0a; }
        .contact-input { width: 100%; background: rgba(255,255,255,0.05); border: none; border-bottom: 1px solid rgba(201,168,76,0.4); color: #f0ece4; padding: 14px 0; font-family: 'Cormorant Garamond', serif; font-size: 16px; outline: none; transition: border-color 0.3s; }
        .contact-input:focus { border-color: #c9a84c; }
        .contact-input::placeholder { color: rgba(240,236,228,0.4); }
        .submit-btn { background: transparent; border: 1px solid #c9a84c; color: #c9a84c; padding: 14px 48px; font-family: 'Montserrat', sans-serif; font-size: 11px; letter-spacing: 3px; text-transform: uppercase; cursor: pointer; transition: all 0.3s; margin-top: 32px; }
        .submit-btn:hover { background: #c9a84c; color: #0a0a0a; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
        .fade-up { animation: fadeUp 1s ease forwards; }
        .fade-up-2 { animation: fadeUp 1s ease 0.2s forwards; opacity: 0; }
        .fade-up-3 { animation: fadeUp 1s ease 0.4s forwards; opacity: 0; }
        @keyframes lineGrow { from { width: 0; } to { width: 60px; } }
        .line-grow { animation: lineGrow 1s ease 0.6s forwards; width: 0; }
      `}</style>

      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, padding: "24px 48px", display: "flex", justifyContent: "space-between", alignItems: "center", background: scrollY > 80 ? "rgba(10,10,10,0.95)" : "transparent", transition: "background 0.5s", backdropFilter: scrollY > 80 ? "blur(10px)" : "none" }}>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "20px", fontWeight: 300, letterSpacing: "4px", textTransform: "uppercase" }}>
          <span className="gold">●</span> Visuals
        </div>
        <div style={{ display: "flex", gap: "40px" }}>
          {["Work", "Services", "About", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="nav-link">{item}</a>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section ref={heroRef} id="hero" style={{ height: "100vh", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 48px 80px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, #0a0a0a 0%, #1a1208 50%, #0a0a0a 100%)" }} />
        <div style={{ position: "absolute", top: "20%", right: "10%", width: "400px", height: "400px", borderRadius: "50%", background: "radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%)" }} />
        <div style={{ position: "absolute", bottom: "30%", left: "5%", width: "200px", height: "200px", borderRadius: "50%", background: "radial-gradient(circle, rgba(201,168,76,0.05) 0%, transparent 70%)" }} />

        {/* Film grain overlay */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E\")", opacity: 0.4 }} />

        <div style={{ position: "relative", zIndex: 1 }}>
          <p className="fade-up" style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "11px", letterSpacing: "5px", textTransform: "uppercase", color: "#c9a84c", marginBottom: "24px" }}>
            Cinematographer & Videographer — Kathmandu, Nepal
          </p>
          <h1 className="fade-up-2" style={{ fontSize: "clamp(52px, 10vw, 120px)", fontWeight: 300, lineHeight: 0.9, letterSpacing: "-2px", marginBottom: "40px" }}>
            Stories<br />
            <em style={{ fontStyle: "italic", color: "#c9a84c" }}>told</em><br />
            in frames.
          </h1>
          <div style={{ display: "flex", alignItems: "center", gap: "24px" }} className="fade-up-3">
            <div className="line-grow" style={{ height: "1px", background: "#c9a84c", display: "inline-block" }} />
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "12px", letterSpacing: "2px", opacity: 0.6, textTransform: "uppercase" }}>
              Scroll to explore
            </p>
          </div>
        </div>

        {/* Vertical text */}
        <div style={{ position: "absolute", right: "48px", top: "50%", transform: "translateY(-50%) rotate(90deg)", fontFamily: "'Montserrat', sans-serif", fontSize: "10px", letterSpacing: "4px", opacity: 0.3, textTransform: "uppercase" }}>
          Cinematography · Color Grading · Storytelling
        </div>
      </section>

      {/* WORK */}
      <section id="work" style={{ padding: "120px 48px" }}>
        <div style={{ marginBottom: "64px" }}>
          <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", letterSpacing: "4px", color: "#c9a84c", textTransform: "uppercase", marginBottom: "16px" }}>— Selected Work</p>
          <h2 style={{ fontSize: "52px", fontWeight: 300, letterSpacing: "-1px" }}>Portfolio</h2>
        </div>

        {/* Category Filter */}
        <div style={{ display: "flex", gap: "12px", marginBottom: "48px", flexWrap: "wrap" }}>
          {categories.map((cat) => (
            <button key={cat} className={`cat-btn ${activeCategory === cat ? "active" : ""}`} onClick={() => setActiveCategory(cat)}>
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "2px" }}>
          {filtered.map((project, i) => (
            <div key={project.id} className="card" style={{ position: "relative", overflow: "hidden", cursor: "pointer", background: "#111" }} onMouseEnter={() => setHoveredId(project.id)} onMouseLeave={() => setHoveredId(null)}>
              <img src={project.thumbnail} alt={project.title} className="card-img" />
              <div style={{ position: "absolute", inset: 0, background: hoveredId === project.id ? "rgba(10,10,10,0.85)" : "rgba(10,10,10,0.3)", transition: "background 0.4s", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "28px" }}>
                <div style={{ transform: hoveredId === project.id ? "translateY(0)" : "translateY(10px)", transition: "transform 0.4s", opacity: hoveredId === project.id ? 1 : 0.8 }}>
                  <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", letterSpacing: "3px", color: "#c9a84c", textTransform: "uppercase", marginBottom: "8px" }}>{project.category} · {project.year}</p>
                  <h3 style={{ fontSize: "22px", fontWeight: 300, marginBottom: "8px" }}>{project.title}</h3>
                  {hoveredId === project.id && (
                    <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "12px", opacity: 0.7, lineHeight: 1.6 }}>{project.desc}</p>
                  )}
                </div>
                <div style={{ position: "absolute", top: "20px", right: "20px", fontFamily: "'Montserrat', sans-serif", fontSize: "11px", opacity: 0.6 }}>▶ {project.duration}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={{ padding: "120px 48px", background: "#0d0d0d" }}>
        <div style={{ marginBottom: "64px" }}>
          <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", letterSpacing: "4px", color: "#c9a84c", textTransform: "uppercase", marginBottom: "16px" }}>— What I Do</p>
          <h2 style={{ fontSize: "52px", fontWeight: 300, letterSpacing: "-1px" }}>Services</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "2px" }}>
          {services.map((s, i) => (
            <div key={i} style={{ padding: "48px 36px", border: "1px solid rgba(201,168,76,0.1)", transition: "border-color 0.3s, background 0.3s", cursor: "default" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.5)"; e.currentTarget.style.background = "rgba(201,168,76,0.03)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.1)"; e.currentTarget.style.background = "transparent"; }}>
              <div style={{ fontSize: "32px", marginBottom: "24px" }}>{s.icon}</div>
              <h3 style={{ fontSize: "22px", fontWeight: 300, marginBottom: "16px" }}>{s.title}</h3>
              <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "13px", lineHeight: 1.8, opacity: 0.6 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding: "120px 48px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>
        <div>
          <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", letterSpacing: "4px", color: "#c9a84c", textTransform: "uppercase", marginBottom: "16px" }}>— About Me</p>
          <h2 style={{ fontSize: "52px", fontWeight: 300, letterSpacing: "-1px", marginBottom: "32px", lineHeight: 1.1 }}>Crafting visual <em style={{ fontStyle: "italic", color: "#c9a84c" }}>stories</em></h2>
          <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "14px", lineHeight: 2, opacity: 0.7, marginBottom: "24px" }}>
            Based in Kathmandu, Nepal, I specialize in cinematic videography that captures authentic emotion and compelling narratives. Every frame is intentional, every cut is purposeful.
          </p>
          <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "14px", lineHeight: 2, opacity: 0.7 }}>
            From intimate weddings in the Himalayas to commercial brand stories, I bring a filmmaker's eye to every project.
          </p>
          <div style={{ display: "flex", gap: "48px", marginTop: "48px" }}>
            {[["50+", "Projects"], ["5+", "Years"], ["100%", "Passion"]].map(([num, label]) => (
              <div key={label}>
                <div style={{ fontSize: "40px", fontWeight: 300, color: "#c9a84c" }}>{num}</div>
                <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", letterSpacing: "3px", opacity: 0.5, textTransform: "uppercase" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ position: "relative" }}>
          <div style={{ width: "100%", paddingBottom: "120%", background: "linear-gradient(135deg, #1a1208, #2a1f0a)", position: "relative", overflow: "hidden" }}>
            <img src="https://images.unsplash.com/photo-1601506521793-dc748fc80b67?w=600&q=80" alt="Videographer" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.7 }} />
            <div style={{ position: "absolute", bottom: "-20px", right: "-20px", width: "120px", height: "120px", border: "1px solid rgba(201,168,76,0.4)" }} />
          </div>
          <div style={{ position: "absolute", top: "-20px", left: "-20px", width: "80px", height: "80px", border: "1px solid rgba(201,168,76,0.2)" }} />
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "120px 48px", background: "#0d0d0d" }}>
        <div style={{ maxWidth: "600px" }}>
          <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", letterSpacing: "4px", color: "#c9a84c", textTransform: "uppercase", marginBottom: "16px" }}>— Get In Touch</p>
          <h2 style={{ fontSize: "52px", fontWeight: 300, letterSpacing: "-1px", marginBottom: "16px" }}>Let's create something <em style={{ fontStyle: "italic", color: "#c9a84c" }}>together</em></h2>
          <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "14px", opacity: 0.6, marginBottom: "64px", lineHeight: 1.8 }}>Have a project in mind? I'd love to hear about it.</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
            <input className="contact-input" placeholder="Your Name" />
            <input className="contact-input" placeholder="Email Address" type="email" />
            <input className="contact-input" placeholder="Project Type (Wedding, Commercial, etc.)" />
            <textarea className="contact-input" placeholder="Tell me about your project..." rows={4} style={{ resize: "none" }} />
          </div>
          <button className="submit-btn">Send Message</button>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: "40px 48px", borderTop: "1px solid rgba(201,168,76,0.15)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "16px", fontWeight: 300, letterSpacing: "4px" }}>
          <span className="gold">●</span> Visuals
        </div>
        <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "11px", opacity: 0.4, letterSpacing: "2px" }}>
          © 2026 · Kathmandu, Nepal
        </p>
        <div style={{ display: "flex", gap: "24px" }}>
          {["Instagram", "YouTube", "Vimeo"].map((s) => (
            <a key={s} href="#" className="nav-link">{s}</a>
          ))}
        </div>
      </footer>
    </div>
  );
}
