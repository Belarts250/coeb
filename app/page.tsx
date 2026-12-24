"use client";

import Link from "next/link";
import Image from "next/image";
import { CSSProperties, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { newsArticles } from "@/lib/news";
import { Footer, Navigation, UtilityBar } from "@/components/SiteChrome";
import { SocialUpdatesSection } from "@/components/SocialUpdatesSection";

gsap.registerPlugin(ScrollTrigger);

function renderAnimatedLetters(text: string) {
  return text.split(" ").map((word, wordIndex, words) => (
    <span className="hero-word" key={`${word}-${wordIndex}`}>
      {word.split("").map((char, charIndex) => (
        <span className="hero-letter" aria-hidden="true" key={`${char}-${charIndex}`}>
          {char}
        </span>
      ))}
      {wordIndex < words.length - 1 ? " " : ""}
    </span>
  ));
}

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
  {
    label: "Field work",
    image: "/images/field.jpeg",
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
  { name: "African Parks", image: "/apLogo.png", width: 220, height: 220 },
  { name: "UNESCO", image: "/unescoLogo.png", width: 604, height: 270 },
  { name: "Botanic Gardens Conservation International", image: "/bgciLogo.webp", width: 1920, height: 1080 },
  { name: "University of Rwanda", image: "/urLogo.gif", width: 1574, height: 651 },
  { name: "Rwanda Ministry of Environment", image: "/minemaLogo.png", width: 1280, height: 456 },
  { name: "Rwanda National Commission for UNESCO", image: "/unescoComissionLogo.png", width: 752, height: 755 },
] as const;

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
        <span className="eyebrow"><span className="hero-globe" aria-hidden="true">◎</span> WELCOME TO </span>
        <h2 aria-label="CENTER OF EXCELLENCE IN BIODIVERSITY AND NATURAL RESOURCES MANAGEMENT">
          {renderAnimatedLetters("CENTER OF EXCELLENCE")}
          <br />
          {renderAnimatedLetters("IN BIODIVERSITY AND NATURAL RESOURCES MANAGEMENT")}
        </h2>
        <p className="hero-desc">A UNESCO Category 2 Centre advancing science and policy for biodiversity conservation and sustainable natural resource management.</p>
        <div className="hero-actions">
          <a className="action" href="#research">Explore Our Work <span aria-hidden="true">→</span></a>
          <a className="action secondary" href="#footer">Partner With Us</a>
        </div>
        <div className="hero-metrics">
          <div><b>2017</b><span>Established</span></div>
          <div><b>8</b><span>National Nodes</span></div>
          <div><b>10,000+</b><span>Students Reached</span></div>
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
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const total = newsArticles.length;
  const extendedArticles = [...newsArticles, ...newsArticles];

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % total);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  function handlePrev() {
    setActiveIndex((current) => (current - 1 + total) % total);
  }

  function handleNext() {
    setActiveIndex((current) => (current + 1) % total);
  }

  return (
    <div
      className="news-slider"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="news-slider-header">
        <div className="news-slider-controls" aria-label="News carousel controls">
          <button type="button" onClick={handlePrev} aria-label="Previous news article">
            &lt;
          </button>
          <button type="button" onClick={handleNext} aria-label="Next news article">
            &gt;
          </button>
        </div>
      </div>

      <div className="news-slider-viewport">
        <div
          className="news-slider-track"
          style={{ "--news-index": activeIndex } as CSSProperties}
        >
          {extendedArticles.map((article, idx) => (
            <Link
              className="article-card"
              href={`/news/${article.slug}`}
              key={`${article.slug}-${idx}`}
              aria-hidden={idx >= total}
              tabIndex={idx >= total ? -1 : undefined}
            >
              <div className="article-card-image">
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  fill
                  sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                />
                <span className="article-card-category">ARTICLE · {article.category}</span>
                <h3>{article.title}</h3>
              </div>
              <div className="article-card-body">
                <p>{article.excerpt}</p>
                <div className="article-card-meta">
                  <span>
                    <strong>CoEB</strong>
                    <small>PUBLISHER</small>
                  </span>
                  <span>
                    <strong>{article.date}</strong>
                    <small>DATE</small>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        // Hero entrance + letter-by-letter title animation
        const heroTl = gsap.timeline({ delay: 0.45 });
        heroTl
          .from(".hero .eyebrow", {
            y: 18,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
          })
          .from(
            ".hero-letter",
            {
              opacity: 0,
              y: 18,
              duration: 0.45,
              stagger: 0.015,
              ease: "power3.out",
            },
            "-=0.35"
          )
          .from(
            ".hero-desc",
            {
              y: 20,
              opacity: 0,
              duration: 0.65,
              ease: "power3.out",
            },
            "-=0.45"
          )
          .from(
            ".hero-actions .action",
            {
              y: 16,
              opacity: 0,
              duration: 0.5,
              stagger: 0.1,
              ease: "power3.out",
            },
            "-=0.4"
          )
          .from(
            ".hero-metrics > div",
            {
              y: 20,
              opacity: 0,
              duration: 0.55,
              stagger: 0.08,
              ease: "power3.out",
            },
            "-=0.35"
          );

        // Goal, Mission & Objectives
        gsap.from("#mission .gmo-card", {
          y: 32,
          opacity: 0,
          duration: 0.75,
          stagger: 0.14,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: "#mission .gmo-grid",
            start: "top 85%",
            end: "bottom 12%",
            toggleActions: "play reverse play reverse",
          },
        });

        gsap.from("#mission .gmo-list li", {
          y: 20,
          opacity: 0,
          duration: 0.55,
          stagger: 0.1,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: "#mission .gmo-list",
            start: "top 88%",
            end: "bottom 12%",
            toggleActions: "play reverse play reverse",
          },
        });

        // Director Message Image: Slides right 582px, 1009ms, ease-out (cubic-bezier(0.49, 1, 0.89, 1) / power3.out)
        gsap.from(".director-media", {
          x: -582,
          opacity: 0,
          duration: 1.009,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: "#director-message",
            start: "top 82%",
            end: "bottom 12%",
            toggleActions: "play reverse play reverse",
          },
        });

        gsap.from("#director-message .editorial-body p", {
          x: 28,
          opacity: 0,
          duration: 0.8,
          stagger: 0.14,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: "#director-message",
            start: "top 82%",
            end: "bottom 12%",
            toggleActions: "play reverse play reverse",
          },
        });

        // Research & Focus Areas cards
        gsap.from("#research .card", {
          y: 28,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: "#research .cards",
            start: "top 85%",
            end: "bottom 12%",
            toggleActions: "play reverse play reverse",
          },
        });

        // Latest from CoEB & Partners
        gsap.from("#news .news-slider", {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: "#news",
            start: "top 85%",
            end: "bottom 12%",
            toggleActions: "play reverse play reverse",
          },
        });

        gsap.from("#partners .partners-heading, #partners .partner-carousel", {
          y: 24,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: "#partners",
            start: "top 88%",
            end: "bottom 10%",
            toggleActions: "play reverse play reverse",
          },
        });
      });

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <main className="page">
      <UtilityBar />
      <Navigation />
      <h1 className="site-heading">Center of Excellence in Biodiversity and Natural Resource Management</h1>
      <Hero />

      <section className="intro" id="mission">
        <span className="eyebrow green">GOAL, MISSION &amp; OBJECTIVES</span>
        <h2>“To enhance Biodiversity Conservation and natural resource management for sustainable development.”</h2>
        <p>CoEB acts as a clearing house for biodiversity data and information, promotes the understanding and monitoring of ecosystems, and strengthens science–policy linkages in Rwanda and the region.</p>
        <a className="text-link" href="#director-message">Read the Director&apos;s Message →</a>

        <div className="gmo-grid">
          <article className="gmo-card">
            <span className="gmo-badge">01 · GOAL</span>
            <h3>Goal</h3>
            <p>
              The goals of Center of Excellence in Biodiversity and Natural Resources Management (CoEB) as agreed by stakeholders in 2010 is: to encourage, enable and support stakeholders to generate and apply knowledge on biodiversity and natural resources for sustainable development.
            </p>
          </article>

          <article className="gmo-card">
            <span className="gmo-badge">02 · MISSION</span>
            <h3>Mission</h3>
            <p>
              The mission of CoEB is to enhance the knowledge of biodiversity and natural resource management for sustainable development.
            </p>
          </article>

          <article className="gmo-card gmo-card-wide">
            <span className="gmo-badge">03 · OBJECTIVES</span>
            <h3>Specific objectives of the CoEB:</h3>
            <ul className="gmo-list">
              <li>Enable stakeholders to generate knowledge through research and monitoring in biodiversity and natural resources.</li>
              <li>Contribute to valorization of biodiversity and natural resources for sustainable development in Rwanda.</li>
              <li>Enhance information sharing mechanisms in biodiversity and natural resources in Rwanda.</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="content-section pale editorial-section" id="director-message">
        <span className="eyebrow green">LEADERSHIP &amp; VISION</span>
        <h2>Welcome Message by Director</h2>
        <div className="editorial-layout">
          <figure className="editorial-media director-media">
            <div className="editorial-image-wrap">
              <Image
                src="/images/director.jpeg"
                alt="Associate Professor Venuste NSENGIMANA (PhD), Director of CoEB"
                fill
                sizes="(max-width: 900px) 100vw, 380px"
              />
            </div>
            <figcaption className="editorial-caption">
              <strong>Associate Professor Venuste NSENGIMANA (PhD)</strong>
              <span>Director, Centre of Excellence in Biodiversity and Natural Resource Management (CoEB)</span>
            </figcaption>
          </figure>

          <div className="editorial-body">
            <p>
              Thank you for your interest in the Center of Excellence in Biodiversity and Natural Resource Management (CoEB). The Center of Excellence in Biodiversity and Natural Resource Management (CoEB) was launched in 2017 as a research center at the University of Rwanda. The Center acts as a clearing house for data and information on biodiversity and natural resources and promotes the understanding, monitoring and cataloging of biodiversity, ecosystem functioning and services, climate change impacts and adaptation, and science-policy linkages in Rwanda and the region.
            </p>
            <p>
              The CoEB focuses on advancing science for biodiversity conservation and sustainable development in an interdisciplinary framework. Further, it acts as a hub for capacity building and knowledge generation on biodiversity conservation and natural resource management in the country in support of protected areas management, nature-based tourism, ecosystem restoration and nature-based solutions, gene-banking, water cycle management, climate smart agriculture, agrobiodiversity, ecosystem services including pollination, soil fertility, climate adaptation and resilience strategies, green growth strategies and carbon offsets and climate finance.
            </p>
            <p>
              The CoEB has recently been scaled up to the UNESCO Category II of Centers of Excellence. As a Category 2 Center (C2C) under the auspices of UNESCO, the CoEB supports Rwanda and the region to address impacts of climate change and natural hazards, management of natural resources, loss of biodiversity, ecosystem services, and environmentally sustainable economic development.
            </p>
          </div>
        </div>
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

      <PartnersCarousel />

      <SocialUpdatesSection />

      <Footer />
    </main>
  );
}
