
"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  Code2,
  Cpu,
  Layers3,
  Database,
  GraduationCap,
  Sparkles,
  Terminal,
} from "lucide-react";

const projects = [
  {
    number: "01",
    name: "AssetTrack",
    category: "Web Application · Frontend",
    description:
      "Sistem informasi manajemen aset tetap berbasis web yang dikembangkan selama kerja praktik di PT Indofarma Tbk. Memiliki fitur dashboard, pengelolaan data aset, stock opname, depresiasi, dan pemeliharaan aset.",
    tags: ["Next.js", "React", "Prisma", "PostgreSQL"],
    image: "/projects/assettrack.png",
    color: "violet",
    status: "Project Kerja Praktik",
  },
  {
    number: "02",
    name: "Haniforge",
    category: "Web Development",
    description:
      "Proyek pengembangan web personal sebagai wadah eksplorasi desain antarmuka, pengembangan fitur, dan pengalaman pengguna dalam membangun sebuah produk digital.",
    tags: ["HTML", "CSS", "JavaScript", "Web Development"],
    image: "/projects/haniforge.png",
    color: "cyan",
    status: "Personal Project",
  },
  {
    number: "03",
    name: "Roblox Experience",
    category: "Game Development · Scripting",
    description:
      "Pengembangan sistem dan fitur interaktif pada Roblox, termasuk nametag, role, VIP, leaderboard donasi, aura, carry system, DataStore, dan berbagai mekanisme gameplay.",
    tags: ["Roblox Studio", "Lua", "DataStore", "RemoteEvents"],
    image: "/projects/roblox.png",
    color: "pink",
    status: "Ongoing Project",
  },
  {
    number: "04",
    name: "Library API",
    category: "Backend · Database",
    description:
      "Proyek eksplorasi backend untuk pengelolaan data perpustakaan melalui API dan operasi CRUD, dengan integrasi Prisma ORM serta database PostgreSQL.",
    tags: ["Express.js", "Prisma", "Neon", "PostgreSQL"],
    image: "/projects/library-api.png",
    color: "amber",
    status: "Learning Project",
  },
];

const skills = [
  {
    title: "Frontend Development",
    items: "HTML, CSS, JavaScript, React, Next.js",
    icon: Code2,
  },
  {
    title: "Backend & Database",
    items: "Node.js, Express.js, Prisma, PostgreSQL",
    icon: Database,
  },
  {
    title: "Programming & Scripting",
    items: "JavaScript, Lua, dasar Verilog",
    icon: Terminal,
  },
  {
    title: "Tools & Platform",
    items: "Git, GitHub, VS Code, Roblox Studio",
    icon: Cpu,
  },
];

const experiences = [
  {
    year: "2026",
    title: "Kerja Praktik — AssetTrack",
    place: "PT Indofarma Tbk",
    text:
      "Berfokus pada perancangan dan implementasi frontend sistem informasi manajemen aset tetap berbasis web.",
  },
  {
    year: "2024",
    title: "Mahasiswa Teknik Komputer",
    place: "Universitas Diponegoro",
    text:
      "Mempelajari komputasi, jaringan komputer, sistem digital, pemrograman, dan pengembangan aplikasi.",
  },
];

function SectionHeading({ eyebrow, title, desc }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {desc && <p>{desc}</p>}
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Beranda");

  const nav = [
    ["Beranda", "#home"],
    ["Tentang", "#about"],
    ["Keahlian", "#skills"],
    ["Proyek", "#projects"],
    ["Pengalaman", "#experience"],
    ["Kontak", "#contact"],
  ];

  const closeMenu = (label) => {
    setActive(label);
    setMenuOpen(false);
  };

  const gmailLink =
    "https://mail.google.com/mail/?view=cm&fs=1&to=Hanifzulfikar450@gmail.com";

  return (
    <main>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      {/* NAVBAR */}
      <header className="navbar">
        <a
          className="brand"
          href="#home"
          onClick={() => closeMenu("Beranda")}
        >
          <span className="brand-mark">
            H<span>.</span>
          </span>
          <span>
            Hanif Arifandi Zulfikar<span className="muted">.dev</span>
          </span>
        </a>

        <button
          className="mobile-toggle"
          aria-label="Buka navigasi"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map(([label, href]) => (
            <a
              key={label}
              className={active === label ? "active" : ""}
              href={href}
              onClick={() => closeMenu(label)}
            >
              {label}
            </a>
          ))}

          <a
            className="nav-cta"
            href="#contact"
            onClick={() => closeMenu("Kontak")}
          >
            Hubungi Saya <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="availability">
            <span className="pulse" />
            PORTOFOLIO PRIBADI
            <span className="availability-line" />
          </div>

          <p className="hello">Halo, saya</p>

          <h1>
            Hanif Arifandi
            <br />
            <span className="gradient-text">Zulfikar.</span>
          </h1>

          <h2 className="hero-role">
            Mahasiswa Teknik Komputer <span>·</span> Web Developer
          </h2>

          <p className="hero-description">
            Saya tertarik membangun produk digital melalui perpaduan
            teknologi, logika, dan desain. Saat ini saya terus belajar
            dan mengembangkan solusi berbasis web serta sistem interaktif.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Lihat Proyek <ArrowUpRight size={17} />
            </a>

            <a className="button button-ghost" href="#about">
              Kenali Saya <ArrowDown size={16} />
            </a>
          </div>

          <div className="social-row">
            <a
              href="https://github.com/HanifAzzz"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>

            <a
              href={gmailLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>

            <span className="social-caption">
              Terbuka untuk belajar dan berkolaborasi
            </span>
          </div>
        </div>

        {/* PROFILE CARD */}
        <div className="hero-visual">
          <div className="hero-grid" />
          <div className="orbit orbit-a" />
          <div className="orbit orbit-b" />

          <div className="profile-card">
            <div className="profile-top">
              <div className="window-dots">
                <i />
                <i />
                <i />
              </div>

              <span>hanif.profile</span>
              <span className="live-dot" />
            </div>

            <div className="code-art">
              <div className="code-avatar">
                <img
                  src="/profile.png"
                  alt="Foto Hanif Arifandi Zulfikar"
                />
                <i className="avatar-spark">✦</i>
              </div>

              <div className="code-line">
                <span className="code-purple">const</span>{" "}
                <span className="code-blue">developer</span> = {"{"}
              </div>

              <div className="code-line indent">
                name:{" "}
                <span className="code-green">
                  &quot;Hanif Arifandi Zulfikar&quot;
                </span>
                ,
              </div>

              <div className="code-line indent">
                role:{" "}
                <span className="code-yellow">
                  &quot;Computer Engineering&quot;
                </span>
                ,
              </div>

              <div className="code-line indent">
                passion:{" "}
                <span className="code-green">
                  &quot;Building Digital Things&quot;
                </span>
              </div>

              <div className="code-line">{"}"}</div>

              <div className="code-comment">
                {"// Always learning something new."}
              </div>
            </div>

            <div className="profile-bottom">
              <span>
                <span className="status-dot" />
                Currently learning & building
              </span>
              <span>INDONESIA</span>
            </div>
          </div>

          <div className="floating-chip chip-one">
            <Code2 size={16} /> Clean Code
          </div>

          <div className="floating-chip chip-two">
            <Sparkles size={16} /> Creative Mind
          </div>
        </div>

        <a className="scroll-indicator" href="#about">
          <span /> Scroll untuk menjelajah
        </a>
      </section>

      {/* ABOUT */}
      <section className="about section-wrap section-block" id="about">
        <SectionHeading
          eyebrow="01 / TENTANG SAYA"
          title={
            <>
              Mengenal saya{" "}
              <span className="gradient-text">lebih dekat.</span>
            </>
          }
          desc="Sedikit cerita tentang perjalanan dan hal yang sedang saya tekuni."
        />

        <div className="about-grid">
          <div className="about-main glass-card">
            <div className="about-icon">
              <GraduationCap size={25} />
            </div>

            <h3>Belajar, membangun, dan terus berkembang.</h3>

            <p>
              Saya Hanif Arifandi Zulfikar, mahasiswa Teknik Komputer
              Universitas Diponegoro. Saya memiliki ketertarikan pada
              pengembangan perangkat lunak, khususnya pembuatan aplikasi
              web dan sistem interaktif.
            </p>

            <p>
              Melalui perkuliahan, proyek mandiri, dan pengalaman kerja
              praktik, saya berusaha mengembangkan kemampuan teknis
              sekaligus memahami bagaimana teknologi dapat membantu
              menyelesaikan kebutuhan nyata.
            </p>

            <div className="about-tags">
              <span>Problem Solving</span>
              <span>Web Development</span>
              <span>Continuous Learning</span>
            </div>
          </div>

          <div className="about-side">
            <div className="mini-card glass-card">
              <span className="mini-label">PENDIDIKAN</span>
              <strong>Teknik Komputer</strong>
              <span>Universitas Diponegoro</span>
              <div className="mini-icon">
                <GraduationCap size={19} />
              </div>
            </div>

            <div className="mini-card glass-card">
              <span className="mini-label">FOKUS SAAT INI</span>
              <strong>Full-stack Development</strong>
              <span>Frontend, backend, dan database</span>
              <div className="mini-icon">
                <Layers3 size={19} />
              </div>
            </div>

            <div className="mini-card glass-card">
              <span className="mini-label">CARA KERJA</span>
              <strong>Explore. Build. Improve.</strong>
              <span>Belajar lewat eksperimen dan proyek</span>
              <div className="mini-icon">
                <Sparkles size={19} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section-wrap section-block" id="skills">
        <SectionHeading
          eyebrow="02 / KEAHLIAN"
          title={
            <>
              Teknologi yang saya{" "}
              <span className="gradient-text">gunakan.</span>
            </>
          }
          desc="Beberapa teknologi dan tools yang pernah saya pelajari maupun gunakan dalam proyek."
        />

        <div className="skills-grid">
          {skills.map((skill, i) => {
            const Icon = skill.icon;

            return (
              <div className="skill-card glass-card" key={skill.title}>
                <div className="skill-top">
                  <span className="skill-icon">
                    <Icon size={21} />
                  </span>
                  <span className="skill-index">0{i + 1}</span>
                </div>

                <h3>{skill.title}</h3>
                <p>{skill.items}</p>
              </div>
            );
          })}
        </div>

        <div className="tech-strip">
          <span>TOOLS & ECOSYSTEM</span>
          <div>
            {[
              "Next.js",
              "React",
              "JavaScript",
              "Node.js",
              "Prisma",
              "PostgreSQL",
              "Git",
              "Lua",
            ].map((t) => (
              <b key={t}>{t}</b>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section-wrap section-block" id="projects">
        <SectionHeading
          eyebrow="03 / PROYEK PILIHAN"
          title={
            <>
              Hal yang pernah saya{" "}
              <span className="gradient-text">bangun.</span>
            </>
          }
          desc="Kumpulan proyek yang menjadi bagian dari proses belajar dan eksplorasi saya."
        />

        <div className="projects-grid">
          {projects.map((project) => (
            <article
              className={`project-card glass-card ${project.color}`}
              key={project.number}
            >
              <div className="project-card-top">
                <span className="project-number">
                  {project.number} / PROJECT
                </span>

                <span className="project-status">
                  {project.status}
                </span>
              </div>

              <div className="project-image">
                <img
                  src={project.image}
                  alt={`Tampilan proyek ${project.name}`}
                  loading="lazy"
                />

                <div className="project-image-overlay" />

                <span className="project-visual-label">
                  SELECTED WORK
                </span>
              </div>

              <div className="project-content">
                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.name}</h3>
                <p>{project.description}</p>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>

              <div className="project-footer">
                <span>{project.status}</span>
                <ArrowUpRight size={18} />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="section-wrap section-block" id="experience">
        <SectionHeading
          eyebrow="04 / PERJALANAN"
          title={
            <>
              Pengalaman &{" "}
              <span className="gradient-text">pendidikan.</span>
            </>
          }
          desc="Beberapa langkah yang membentuk pengalaman akademik dan organisasi saya."
        />

        <div className="timeline">
          {experiences.map((item) => (
            <div className="timeline-item" key={item.title}>
              <div className="timeline-marker">
                <span />
              </div>

              <div className="timeline-year">{item.year}</div>

              <div className="timeline-card glass-card">
                <div>
                  <h3>{item.title}</h3>
                  <span className="timeline-place">{item.place}</span>
                </div>

                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section section-wrap" id="contact">
        <div className="contact-card">
          <div className="contact-glow" />

          <span className="eyebrow">05 / KONTAK</span>

          <h2>
            Punya ide menarik?
            <br />
            <span className="gradient-text">Mari terhubung.</span>
          </h2>

          <p>
            Saya terbuka untuk berdiskusi, belajar bersama, dan
            berkolaborasi dalam proyek yang menarik.
          </p>

          <a
            className="button button-primary contact-button"
            href={gmailLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            Kirim Email <Mail size={17} />
          </a>

          <div className="contact-note">
            <span className="status-dot" />
            Mari mulai percakapan baru
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer section-wrap">
        <a className="brand" href="#home">
          <span className="brand-mark">
            H<span>.</span>
          </span>

          <span>
            hanif<span className="muted">.dev</span>
          </span>
        </a>

        <span>
          © 2026 Hanif Arifandi Zulfikar. Dibuat dengan Next.js.
        </span>

        <a href="#home" className="back-top">
          Kembali ke atas ↑
        </a>
      </footer>
    </main>
  );
}
