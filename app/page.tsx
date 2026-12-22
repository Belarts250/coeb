"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { newsArticles } from "@/lib/news";

type NavigationItem = {
  label: string;
  href: string;
  children?: NavigationItem[];
};

const navigation: NavigationItem[] = [
  { label: "HOME", href: "/" },
  {
    label: "ABOUT US",
    href: "/#about",
    children: [
      { label: "WELCOME MESSAGE BY DIRECTOR", href: "/#about" },
      { label: "BACKGROUND", href: "/#about" },
      { label: "GOAL, MISSION & OBJECTIVES", href: "/#mission" },
      { label: "OUR TEAM", href: "/#about" },
    ],
  },
  {
    label: "PUBLICATIONS",
    href: "/#publications",
    children: [
      { label: "PEER REVIEWED PUBLICATIONS", href: "/#publications" },
      { label: "NEWSLETTERS", href: "/#news" },
      {
        label: "REPORTS",
        href: "/#publications",
        children: [
          { label: "Biodiversity from Remant Forests of the Eastern Rwanda", href: "/#publications" },
          { label: "Biodiversity from Nyandungu Ecological Park, Kigali City", href: "/#publications" },
          { label: "Biodiversity from the Sites restored under COMBIO Project in Eastern Rwanda", href: "/#publications" },
          { label: "Biodiversity from Kanyegenyege and Gishanda Marshlands, Eastern Rwanda", href: "/#publications" },
          { label: "Biodiversity from Mukura Forest Reserve, Western Rwanda", href: "/#publications" },
        ],
      },
      { label: "POLICY BRIEFS", href: "/#publications" },
    ],
  },
  {
    label: "OUR PROJECTS",
    href: "/#projects",
    children: [
      { label: "Community Based Biodiversity Conservation Project (COMBIO)", href: "/#projects" },
      { label: "Biodiversity Beers and Bags of Crisps (5Bs) Project", href: "/#projects" },
      { label: "Legacy Tree Project", href: "/#projects" },
      { label: "Promoting Climate Smart Agriculture", href: "/#projects" },
      { label: "Diversity of Pollinating Diptera", href: "/#projects" },
      { label: "Right Tree in the Right Place for the Right Purpose (RTRP)", href: "/#projects" },
    ],
  },
];

const slides = [
  {
    label: "Research",
    image: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=1600&q=80",
  },
  {
    label: "Community",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1600&q=80",
  },
  {
    label: "Data & Knowledge",
    image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1600&q=80",
  },
] as const;

const focusAreas = [
  ["Biodiversity Conservation", "Monitoring species, ecosystems and genetic diversity across Rwanda's protected areas and beyond."],
  ["Natural Resource Management", "Advancing sustainable use of wetlands, forests, water and soil for resilient livelihoods."],
  ["Climate Change & Resilience", "Nature-based solutions, ecosystem-based adaptation and climate-smart agriculture."],
  ["Biodiversity Informatics", "Building the Rwanda Biodiversity Information System (RBIS) — a national data repository for policy and research."],
  ["Science–Policy Linkages", "Translating research into actionable guidance for national biodiversity strategies and action plans."],
  ["Community & Capacity Building", "Training conservation leaders, engaging citizen scientists and empowering local communities."],
] as const;

const partners = [
  { name: "African Parks", image: "/AP Logo web_0.png", width: 220, height: 220 },
  { name: "UNESCO", image: "/f4b7ae96f638eddc6425b5bdf4782c26.png", width: 604, height: 270 },
  { name: "Botanic Gardens Conservation International", image: "/https___www.bgci.org_wp_wp-content_uploads_2021_03_bgci2cmyk-01.webp", width: 1920, height: 1080 },
  { name: "International Union for Conservation of Nature", image: "/images.jfif", width: 225, height: 225 },
  { name: "University of Rwanda", image: "/InsImg.gif", width: 1574, height: 651 },
  { name: "Rwanda Ministry of Environment", image: "/Screenshot-2568-09-12-at-3-43-20-PM.png", width: 1280, height: 456 },
  { name: "Rwanda National Commission for UNESCO", image: "/Screenshot-2568-09-12-at-3-46-53-PM.png", width: 752, height: 755 },
] as const;
const currentYear = 2026;

function UtilityBar() {
  return (
    <div className="utility-bar">
      <div className="utility-inner">
        <div className="utility-links">
          <a href="#research">NATIONAL HERBARIUM OF RWANDA</a>
          <a href="#nodes">RWANDA BIODIVERSITY INFORMATION SYSTEM</a>
          <a href="#research">NATIONAL ZOOLOGICAL COLLECTION</a>
        </div>
      </div>
    </div>
  );
}

function Navigation() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    function closeOnOutsideClick(event: MouseEvent) {
      if (!(event.target as HTMLElement).closest(".site-header")) {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }

    document.addEventListener("click", closeOnOutsideClick);
    return () => document.removeEventListener("click", closeOnOutsideClick);
  }, []);

  function renderItems(items: NavigationItem[], nested = false) {
    return (
      <ul className={nested ? "dropdown" : "nav-list"}>
        {items.map((item) => (
          <li className={`nav-item ${item.children ? "has-menu" : ""}`} key={item.label}>
            <div className="nav-line">
              <Link href={item.href} onClick={() => { setOpenMenu(null); setMobileOpen(false); }}>
                {item.label}
              </Link>
              {item.children && (
                <button
                  type="button"
                  aria-label={`Toggle ${item.label} menu`}
                  aria-expanded={openMenu === item.label}
                  onClick={() => setOpenMenu(openMenu === item.label ? null : item.label)}
                >
                  ▾
                </button>
              )}
            </div>
            {item.children && (
              <div className={`menu-wrap ${openMenu === item.label ? "menu-open" : ""}`}>
                {renderItems(item.children, true)}
              </div>
            )}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <header className={`site-header ${mobileOpen ? "mobile-open" : ""}`}>
      <Link href="/" className="header-brand" aria-label="CoEB home">
        <Image
          className="header-logo-university"
          src="/logo/UR-logo-white.png"
          alt="University of Rwanda"
          width={220}
          height={100}
          priority
        />
        <Image
          className="header-logo-coeb"
          src="/logo/CoEB-logo-white.png"
          alt="Center of Excellence in Biodiversity and Natural Resource Management"
          width={130}
          height={100}
          priority
        />
      </Link>
      <button
        className="hamburger"
        type="button"
        aria-expanded={mobileOpen}
        aria-label="Toggle navigation"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        <span /><span /><span />
      </button>
      <nav className="site-nav" aria-label="Main navigation">{renderItems(navigation)}</nav>
    </header>
  );
}

function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const activeLabel = slides[activeSlide].label;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="hero" id="about">
      <div className="hero-backgrounds" aria-hidden="true">
        {slides.map((slide, index) => (
          <div
            className={`hero-background ${index === activeSlide ? "active" : ""}`}
            key={slide.label}
            style={{ backgroundImage: `url('${slide.image}')` }}
          />
        ))}
      </div>
      <div className="hero-copy">
        <span className="eyebrow"><span className="hero-globe" aria-hidden="true">◎</span> WELCOME TO CoEB</span>
        <h2>BIODIVERSITY<br />FOR RWANDA&apos;S FUTURE</h2>
        <p className="hero-subtitle">Center of Excellence in Biodiversity and Natural Resource Management</p>
        <p>Advancing conservation science, building capacity and connecting biodiversity knowledge to policy and practice.</p>
        <div className="hero-actions">
          <a className="action" href="#research">Explore Our Work <span aria-hidden="true">→</span></a>
          <a className="action secondary" href="#contact">Partner With Us</a>
        </div>
        <div className="hero-metrics">
          <div><b>2017</b><span>Established</span></div>
          <div><b>8</b><span>National Nodes</span></div>
          <div><b>1,000+</b><span>Students Reached</span></div>
          <div><b>UNESCO</b><span>Category 2 Centre</span></div>
        </div>
      </div>
      <div className="slide-controls" aria-label={`Featured image: ${activeLabel}`}>
        <span>{activeLabel}</span>
        {slides.map((slide, index) => (
          <button
            className={`slide-dot ${activeSlide === index ? "selected" : ""}`}
            key={slide.label}
            type="button"
            aria-label={`Show ${slide.label} image`}
            aria-pressed={activeSlide === index}
            onClick={() => setActiveSlide(index)}
          />
        ))}
      </div>
    </section>
  );
}

function PartnersCarousel() {
  return (
    <section className="partners-section" id="partners" aria-label="CoEB partners">
      <div className="partners-heading">
        <span className="eyebrow green">OUR NETWORK</span>
        <h2>Partners &amp; Nodes</h2>
      </div>
      <div className="partner-carousel">
        <div className="partner-track">
          {[0, 1].map((copy) => (
            <div className="partner-group" key={copy} aria-hidden={copy === 1}>
              {partners.map((partner) => (
                <div className="partner-slide" key={partner.name}>
                  <Image
                    className="partner-logo"
                    src={partner.image}
                    alt={copy === 0 ? partner.name : ""}
                    width={partner.width}
                    height={partner.height}
                    aria-hidden={copy === 1}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function NewsCards() {
  return (
    <div className="article-grid">
      {newsArticles.map((article) => (
        <Link className="article-card" href={`/news/${article.slug}`} key={article.slug}>
          <div className="article-card-image">
            <Image src={article.image} alt={article.imageAlt} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" />
            <span className="article-card-category">ARTICLE · {article.category}</span>
            <h3>{article.title}</h3>
          </div>
          <div className="article-card-body">
            <p>{article.excerpt}</p>
            <div className="article-card-meta">
              <span><strong>CoEB</strong><small>PUBLISHER</small></span>
              <span><strong>{article.date}</strong><small>DATE</small></span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main className="page">
      <UtilityBar />
      <Navigation />
      <h1 className="site-heading">Center of Excellence in Biodiversity and Natural Resource Management</h1>
      <Hero />

      <section className="intro" id="mission">
        <span className="eyebrow green">OUR MISSION</span>
        <h2>“To enhance the knowledge of biodiversity and natural resource management for sustainable development.”</h2>
        <p>CoEB acts as a clearing house for biodiversity data and information, promotes the understanding and monitoring of ecosystems, and strengthens science–policy linkages in Rwanda and the region.</p>
        <a className="text-link" href="#about">Read the Director&apos;s Message →</a>
      </section>

      <section className="content-section" id="research">
        <span className="eyebrow green">WHAT WE DO</span>
        <h2>Research &amp; Focus Areas</h2>
        <p className="lead">CoEB works at the intersection of science, policy and community action — generating knowledge that protects Rwanda&apos;s ecosystems and supports sustainable development.</p>
        <div className="cards">
          {focusAreas.map(([title, description]) => (
            <article className="card" key={title}>
              <span className="card-mark" aria-hidden="true">✳</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section pale" id="news">
        <span className="eyebrow green">NEWSROOM</span>
        <h2>Latest from CoEB</h2>
        <NewsCards />
      </section>

      <section className="content-section" id="publications">
        <span className="eyebrow green">KNOWLEDGE &amp; RESOURCES</span>
        <h2>Publications &amp; Reports</h2>
        <p className="lead">Explore CoEB publications, newsletters, biodiversity reports and policy briefs.</p>
        <div className="report-list">
          {[
            "Peer Reviewed Publications",
            "Newsletters",
            "Biodiversity from Remant Forests of the Eastern Rwanda",
            "Biodiversity from Nyandungu Ecological Park, Kigali City",
            "Biodiversity from the Sites restored under COMBIO Project in Eastern Rwanda",
            "Biodiversity from Kanyegenyege and Gishanda Marshlands, Eastern Rwanda",
            "Biodiversity from Mukura Forest Reserve, Western Rwanda",
            "Policy Briefs",
          ].map((title) => (
            <a href="#publications" key={title}><span>{title}</span><span aria-hidden="true">→</span></a>
          ))}
        </div>
      </section>

      <section className="content-section pale" id="nodes">
        <span className="eyebrow green">A NATIONAL NETWORK</span>
        <h2>CoEB Nodes</h2>
        <p className="lead">A consortium of eight Rwandan institutions — research bodies, higher learning institutions and government agencies — coordinated by the CoEB hub at the University of Rwanda.</p>
        <div className="partners">
          {partners.map((partner) => <span key={partner.name}>{partner.name}</span>)}
        </div>
      </section>

      <section className="cta" id="projects">
        <div>
          <span className="eyebrow">GET INVOLVED</span>
          <h2>Partner with CoEB</h2>
          <p>We collaborate with researchers, government agencies, NGOs and communities to advance biodiversity conservation in Rwanda and the region.</p>
        </div>
        <a className="action" id="contact" href="mailto:info@coebiodiversity.ur.ac.rw">Contact Us</a>
      </section>

      <PartnersCarousel />

      <footer id="footer">
        <div className="footer-about">
          <strong>CoEB — Biodiversity &amp; Natural Resources</strong>
          <p>A UNESCO Category 2 Centre advancing science, capacity and policy for biodiversity conservation and sustainable natural resource management.</p>
        </div>
        <div>
          <b>Quick Links</b>
          <a href="#about">About CoEB</a>
          <a href="#research">Research</a>
          <a href="#news">News &amp; Events</a>
          <a href="#nodes">RBIS</a>
        </div>
        <div>
          <b>Network</b>
          <a href="#nodes">CoEB Nodes</a>
          <a href="#partners">Partners</a>
          <a href="https://www.unesco.org/" target="_blank" rel="noreferrer">UNESCO</a>
          <a href="https://www.ur.ac.rw/" target="_blank" rel="noreferrer">University of Rwanda</a>
        </div>
        <div>
          <b>Contact</b>
          <span>P.O. Box 117, Huye, Rwanda</span>
          <span>+250 788 769 652</span>
          <a href="mailto:info@coebiodiversity.ur.ac.rw">info@coebiodiversity.ur.ac.rw</a>
          <div className="footer-socials" aria-label="Social media links">
            <a href="https://www.facebook.com/CoebRwanda/" target="_blank" rel="noreferrer" aria-label="CoEB on Facebook">f</a>
            <a href="https://www.instagram.com/coebrwanda/" target="_blank" rel="noreferrer" aria-label="CoEB on Instagram">◎</a>
            <a href="https://x.com/CoEBRwanda" target="_blank" rel="noreferrer" aria-label="CoEB on X">𝕏</a>
            <a href="https://rw.linkedin.com/company/coeb-rwanda" target="_blank" rel="noreferrer" aria-label="CoEB on LinkedIn">in</a>
          </div>
        </div>
        <div className="footer-bottom">
          © {currentYear} Center of Excellence in Biodiversity and Natural Resource Management, University of Rwanda.
        </div>
      </footer>
    </main>
  );
}
