"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

export type NavigationItem = {
  label: string;
  href: string;
  matchPrefix?: string;
  children?: NavigationItem[];
};

export const navigation: NavigationItem[] = [
  { label: "HOME", href: "/" },
  {
    label: "ABOUT US",
    href: "/#about",
    children: [
      { label: "WELCOME MESSAGE BY DIRECTOR", href: "/#director-message" },
      { label: "BACKGROUND", href: "/background" },
      { label: "GOAL, MISSION & OBJECTIVES", href: "/#mission" },
      { label: "OUR TEAM", href: "/#about" },
    ],
  },
  {
    label: "PUBLICATIONS",
    href: "/publications",
    matchPrefix: "/publications",
    children: [
      { label: "PEER REVIEWED PUBLICATIONS", href: "/publications/peer-reviewed-publications" },
      { label: "NEWSLETTERS", href: "/publications/newsletters" },
      {
        label: "REPORTS",
        href: "/publications#reports",
        children: [
          {
            label: "Biodiversity from Remant Forests of the Eastern Rwanda",
            href: "/publications/biodiversity-remnant-forests-eastern-rwanda",
          },
          {
            label: "Biodiversity from Nyandungu Ecological Park, Kigali City",
            href: "/publications/biodiversity-nyandungu-ecological-park-kigali",
          },
          {
            label: "Biodiversity from the Sites restored under COMBIO Project in Eastern Rwanda",
            href: "/publications/biodiversity-sites-restored-combio-eastern-rwanda",
          },
          {
            label: "Biodiversity from Kanyegenyege and Gishanda Marshlands, Eastern Rwanda",
            href: "/publications/biodiversity-kanyegenyege-gishanda-marshlands-eastern-rwanda",
          },
          {
            label: "Biodiversity from Mukura Forest Reserve, Western Rwanda",
            href: "/publications/biodiversity-mukura-forest-reserve-western-rwanda",
          },
        ],
      },
      { label: "POLICY BRIEFS", href: "/publications/policy-briefs" },
    ],
  },
  {
    label: "OUR PROJECTS",
    href: "/#research",
    children: [
      { label: "Community Based Biodiversity Conservation Project (COMBIO)", href: "/#research" },
      { label: "Biodiversity Beers and Bags of Crisps (5Bs) Project", href: "/#research" },
      { label: "Legacy Tree Project", href: "/#research" },
      { label: "Promoting Climate Smart Agriculture", href: "/#research" },
      { label: "Diversity of Pollinating Diptera", href: "/#research" },
      { label: "Right Tree in the Right Place for the Right Purpose (RTRP)", href: "/#research" },
    ],
  },
];

const currentYear = 2026;

export function SiteLoader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setFading(true), 320);
    const hideTimer = window.setTimeout(() => setVisible(false), 700);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`site-loader ${fading ? "is-fading" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading CoEB website"
    >
      <div className="site-loader-inner">
        <div className="site-loader-ring" aria-hidden="true" />
        <Image
          src="/logo/CoEB-logo-white.png"
          alt="CoEB"
          width={110}
          height={80}
          className="site-loader-logo"
          priority
        />
      </div>
      <span className="site-loader-text">Center of Excellence in Biodiversity</span>
    </div>
  );
}

export function UtilityBar() {
  return (
    <div className="utility-bar">
      <div className="utility-inner">
        <div className="utility-links">
          <Link href="/#research">NATIONAL HERBARIUM OF RWANDA</Link>
          <Link href="/#research">RWANDA BIODIVERSITY INFORMATION SYSTEM</Link>
          <Link href="/#research">NATIONAL ZOOLOGICAL COLLECTION</Link>
        </div>
      </div>
    </div>
  );
}

export function Navigation() {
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
              <Link
                href={item.href}
                onClick={() => {
                  setOpenMenu(null);
                  setMobileOpen(false);
                }}
              >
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
          width={260}
          height={110}
          priority
        />
        <Image
          className="header-logo-coeb"
          src="/logo/CoEB-logo-white.png"
          alt="Center of Excellence in Biodiversity and Natural Resource Management"
          width={150}
          height={110}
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
        <span />
        <span />
        <span />
      </button>
      <nav className="site-nav" aria-label="Main navigation">
        {renderItems(navigation)}
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer id="footer">
      <div className="footer-about">
        <strong>CoEB — Biodiversity &amp; Natural Resources</strong>
        <p>
          A UNESCO Category 2 Centre advancing science, capacity and policy for biodiversity conservation and sustainable natural resource management.
        </p>
      </div>
      <div>
        <b>Quick Links</b>
        <Link href="/#director-message">About CoEB</Link>
        <Link href="/#research">Research</Link>
        <Link href="/#news">News &amp; Events</Link>
        <Link href="/publications">Publications</Link>
      </div>
      <div>
        <b>Network</b>
        <Link href="/#partners">CoEB Nodes</Link>
        <Link href="/#partners">Partners</Link>
        <a href="https://www.unesco.org/" target="_blank" rel="noreferrer">
          UNESCO
        </a>
        <a href="https://www.ur.ac.rw/" target="_blank" rel="noreferrer">
          University of Rwanda
        </a>
      </div>
      <div>
        <b>Address & Contact</b>
        <span>P.O. Box 117, Huye, Rwanda</span>
        {/* <span>+250 788 769 652</span> */}
        <a href="mailto:coeb@ur.ac.rw">coeb@ur.ac.rw</a>
        <div className="footer-socials" aria-label="Social media links">
          <a href="https://www.facebook.com/profile.php?id=100010450780302" target="_blank" rel="noreferrer" aria-label="CoEB on Facebook">
            f
          </a>
          <a href="https://www.instagram.com/coebrwanda/" target="_blank" rel="noreferrer" aria-label="CoEB on Instagram">
            ◎
          </a>
          <a href="https://x.com/CoEBrwanda" target="_blank" rel="noreferrer" aria-label="CoEB on X">
            𝕏
          </a>
          <a href="https://www.linkedin.com/company/coeb-rwanda/" target="_blank" rel="noreferrer" aria-label="CoEB on LinkedIn">
            in
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        © {currentYear} Center of Excellence in Biodiversity and Natural Resource Management, University of Rwanda.
      </div>
    </footer>
  );
}
