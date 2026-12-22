"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Item = { label: string; href: string; children?: Item[] };
const nav: Item[] = [
  { label: "HOME", href: "/" },
  { label: "ABOUT US", href: "/#about", children: [
    { label: "WELCOME MESSAGE BY DIRECTOR", href: "/#about" }, { label: "BACKGROUND", href: "/#about" },
    { label: "GOAL, MISSION & OBJECTIVES", href: "/#mission" }, { label: "OUR TEAM", href: "/#about" },
  ] },
  { label: "OUR WORK", href: "/#research", children: [
    { label: "NATIONAL HERBARIUM OF RWANDA", href: "/#research" }, { label: "RWANDA BIODIVERSITY INFORMATION SYSTEM", href: "/#nodes" },
    { label: "NATIONAL ZOOLOGICAL COLLECTION", href: "/#research" }, { label: "COMMUNITY OUTREACH", href: "/#research" },
  ] },
  { label: "PUBLICATIONS", href: "/#publications", children: [
    { label: "PEER REVIEWED PUBLICATIONS", href: "/#publications" }, { label: "NEWSLETTERS", href: "/#news" },
    { label: "REPORTS", href: "/#publications", children: [
      { label: "Biodiversity from Remant Forests of the Eastern Rwanda", href: "/#publications" },
      { label: "Biodiversity from Nyandungu Ecological Park, Kigali City", href: "/#publications" },
      { label: "Biodiversity from the Sites restored under COMBIO Project in Eastern Rwanda", href: "/#publications" },
      { label: "Biodiversity from Kanyegenyege and Gishanda Marshlands, Eastern Rwanda", href: "/#publications" },
      { label: "Biodiversity from Mukura Forest Reserve, Western Rwanda", href: "/#publications" },
    ] }, { label: "POLICY BRIEFS", href: "/#publications" },
  ] },
  { label: "EVENTS", href: "/#events", children: [ { label: "CoEB WEEKLY SEMINAR SERIES", href: "/#events" }, { label: "CoEB UPDATES", href: "/#events" } ] },
  { label: "OUR PARTNERS", href: "/#nodes" },
  { label: "OUR PROJECTS", href: "/#projects", children: [
    { label: "Community Based Biodiversity Conservation Project (COMBIO)", href: "/#projects" },
    { label: "Biodiversity Beers and Bags of Crisps (5Bs) Project", href: "/#projects" }, { label: "Legacy Tree Project", href: "/#projects" },
    { label: "Promoting Climate Smart Agriculture", href: "/#projects" }, { label: "Diversity of Pollinating Diptera", href: "/#projects" },
    { label: "Right Tree in the Right Place for the Right Purpose (RTRP)", href: "/#projects" },
  ] },
];

function Navigation() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const close = (event: MouseEvent) => { if (!(event.target as HTMLElement).closest(".nav-item")) setOpen(null); };
    document.addEventListener("click", close); return () => document.removeEventListener("click", close);
  }, []);
  const list = (items: Item[], nested = false) => <ul className={nested ? "dropdown nested" : "nav-list"}>{items.map((item) => <li className={`nav-item ${item.children ? "has-menu" : ""}`} key={item.label}>
    <div className="nav-line"><Link href={item.href} onClick={() => { setOpen(null); setMobile(false); }}>{item.label}</Link>{item.children && <button aria-label={`Toggle ${item.label} menu`} aria-expanded={open === item.label} onClick={() => setOpen(open === item.label ? null : item.label)}>▾</button>}</div>
    {item.children && <div className={`menu-wrap ${open === item.label ? "menu-open" : ""}`}>{list(item.children, true)}</div>}
  </li>)}</ul>;
  return <><header className="brand-row"><Link href="/" className="ur-logo" aria-label="University of Rwanda home"><span>UR</span><b>UNIVERSITY of<br/>RWANDA</b></Link><div className="brand-title">Center of Excellence in Biodiversity<br/> and Natural Resource Management<br/>(CoEB)</div><div className="coeb-logo">♧<small>CoEB</small></div><button className="hamburger" aria-expanded={mobile} onClick={() => setMobile(!mobile)}>☰ <span>Menu</span></button></header><nav className={`site-nav ${mobile ? "mobile-open" : ""}`} aria-label="Main navigation">{list(nav)}</nav></>;
}

const slides = [
  ["Research", "Protecting Rwanda's Albertine Rift", "CoEB scientists monitor species, forests and freshwater ecosystems across one of Africa's most biodiverse regions.", "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=1600&q=80"],
  ["Community", "Science that serves communities", "From citizen science to nature-based solutions, we work with local communities to restore ecosystems and livelihoods.", "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1600&q=80"],
  ["Data & Knowledge", "A national hub for biodiversity information", "The Rwanda Biodiversity Information System (RBIS) makes data accessible for researchers, policymakers and the public.", "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1600&q=80"],
];

export default function Home() {
 const [slide, setSlide] = useState(0); const current = slides[slide];
 return <><div className="topline"/><main className="page"><Navigation/><h1 className="site-heading">Center of Excellence in Biodiversity and Natural Resource Management</h1>
 <section className="hero" id="about" style={{backgroundImage:`linear-gradient(90deg,rgba(0,0,0,.66),rgba(0,0,0,.13)),url('${current[3]}')`}}><div className="hero-copy"><span className="eyebrow">UNESCO Category 2 Centre</span><h2>Science for Biodiversity.<br/>Action for Rwanda&apos;s Future.</h2><p>The Center of Excellence in Biodiversity and Natural Resource Management (CoEB) is a national and regional hub advancing conservation science, building capacity and connecting biodiversity knowledge to policy and practice.</p><a className="action" href="#research">Explore Research</a></div><div className="slide-controls"><button aria-label="Previous highlight" onClick={()=>setSlide((slide+2)%3)}>‹</button><span>{current[0]} · 0{slide+1}/03</span><button aria-label="Next highlight" onClick={()=>setSlide((slide+1)%3)}>›</button></div></section>
 <section className="stats"><div><b>2017</b><span>Established</span></div><div><b>8</b><span>National Nodes</span></div><div><b>1st</b><span>National Biodiversity System</span></div><div><b>1000+</b><span>Students Reached</span></div></section>
 <section className="intro" id="mission"><span className="eyebrow green">OUR MISSION</span><h2>“To enhance the knowledge of biodiversity and natural resource management for sustainable development.”</h2><p>CoEB acts as a clearing house for biodiversity data and information, promotes the understanding and monitoring of ecosystems, and strengthens science–policy linkages in Rwanda and the region.</p></section>
 <section className="content-section" id="research"><span className="eyebrow green">WHAT WE DO</span><h2>Research &amp; Focus Areas</h2><p className="lead">CoEB works at the intersection of science, policy and community action — generating knowledge that protects Rwanda&apos;s ecosystems and supports sustainable development.</p><div className="cards">{[["Biodiversity Conservation","Monitoring species, ecosystems and genetic diversity across Rwanda's protected areas and beyond."],["Natural Resource Management","Advancing sustainable use of wetlands, forests, water and soil for resilient livelihoods."],["Climate Change & Resilience","Nature-based solutions, ecosystem-based adaptation and climate-smart agriculture."],["Biodiversity Informatics","Building the Rwanda Biodiversity Information System (RBIS) — a national data repository for policy and research."],["Science–Policy Linkages","Translating research into actionable guidance for national biodiversity strategies and action plans."],["Community & Capacity Building","Training conservation leaders, engaging citizen scientists and empowering local communities."]].map(([title, desc])=><article className="card" key={title}><span className="card-mark">✳</span><h3>{title}</h3><p>{desc}</p></article>)}</div></section>
 <section className="content-section pale" id="news"><span className="eyebrow green">NEWSROOM</span><h2>Latest from CoEB</h2><div className="news-grid">{[["August 2025","CoEB Newsletter: Rwanda Biodiversity Chronicle","Read the latest edition covering national conservation plans, zoological collections and international collaborations."],["2025","Workshop to Validate Rwanda's Biodiversity Records","Scientists gathered to review and standardise biodiversity data for the Rwanda Biodiversity Information System (RBIS)."],["2025","Biodiversity Assessment of Mukura Forest Reserve","A comprehensive survey of plants, birds, mammals and aquatic life in one of Rwanda's key Albertine Rift hotspots."]].map(([date,title,desc])=><article className="news-item" key={title}><span>{date}</span><h3>{title}</h3><p>{desc}</p></article>)}</div></section>
 <section className="content-section" id="nodes"><span className="eyebrow green">A NATIONAL NETWORK</span><h2>CoEB Nodes &amp; Partners</h2><p className="lead">A consortium of eight Rwandan institutions — research bodies, higher learning institutions and government agencies — coordinated by the CoEB hub at the University of Rwanda.</p><div className="partners">{["NIRDA","RAB","CST — University of Rwanda","CE — University of Rwanda","CAVM — University of Rwanda","KRC","IGCP"].map(x=><span key={x}>{x}</span>)}</div></section>
 <section className="cta" id="projects"><div><span className="eyebrow">GET INVOLVED</span><h2>Partner with CoEB</h2><p>We collaborate with researchers, government agencies, NGOs and communities to advance biodiversity conservation in Rwanda and the region.</p></div><a className="action" href="mailto:info@coebiodiversity.ur.ac.rw">Contact Us</a></section><footer id="events"><span>Center of Excellence in Biodiversity and Natural Resource Management</span><a href="mailto:info@coebiodiversity.ur.ac.rw">info@coebiodiversity.ur.ac.rw</a><span>University of Rwanda · Huye Campus</span></footer></main></>;
}
