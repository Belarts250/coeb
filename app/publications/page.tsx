"use client";

import Link from "next/link";
import { useState } from "react";
import { Footer, Navigation, UtilityBar } from "@/components/SiteChrome";
import { PublicationCategory, publicationsList } from "@/lib/publications";

const categories: ("All" | PublicationCategory)[] = [
  "All",
  "Peer Reviewed Publications",
  "Newsletters",
  "Reports",
  "Policy Briefs",
];

export default function PublicationsPage() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | PublicationCategory>("All");

  const filteredPublications =
    selectedCategory === "All"
      ? publicationsList
      : publicationsList.filter((item) => item.category === selectedCategory);

  return (
    <main className="page">
      <UtilityBar />
      <Navigation />

      <section className="subpage-banner">
        <div className="subpage-banner-inner">
          <span className="eyebrow">KNOWLEDGE &amp; RESOURCES</span>
          <h1>Publications &amp; Reports</h1>
          <p>
            Explore CoEB peer reviewed publications, newsletters, biodiversity assessment reports, and policy briefs advancing conservation science in Rwanda and the region.
          </p>
        </div>
      </section>

      <section className="content-section" id="reports">
        <div className="pub-filter-bar" role="tablist" aria-label="Filter publications by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              className={`pub-filter-btn ${selectedCategory === category ? "is-active" : ""}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="pub-grid">
          {filteredPublications.map((item) => (
            <Link className="pub-card" href={`/publications/${item.slug}`} key={item.slug}>
              <div className="pub-card-top">
                <span className="pub-card-category">{item.category}</span>
                <span className="pub-card-year">{item.year}</span>
              </div>
              <h2>{item.title}</h2>
              <p>{item.summary}</p>
              <div className="pub-card-footer">
                <span>{item.authors}</span>
                <span className="pub-card-link" aria-hidden="true">
                  Read Details →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
