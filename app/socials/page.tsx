"use client";

import { useEffect, useState } from "react";
import { Footer, Navigation, UtilityBar } from "@/components/SiteChrome";
import { SOCIAL_CHANNELS, SocialFeedItem } from "@/lib/socials";

const ITEMS_PER_PAGE = 8;

export default function SocialsPage() {
  const [videos, setVideos] = useState<SocialFeedItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/socials")
      .then((res) => (res.ok ? res.json() : { items: [] }))
      .then((data: { items?: SocialFeedItem[] }) => {
        if (active && Array.isArray(data.items)) {
          setVideos(data.items.filter((item) => item.platform === "youtube"));
        }
      })
      .catch(() => {
        // Resilient fallback
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const totalPages = Math.max(1, Math.ceil(videos.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedVideos = videos.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <main className="page">
      <UtilityBar />
      <Navigation />

      <section className="subpage-banner">
        <div className="subpage-banner-inner">
          <span className="eyebrow">CONNECT &amp; WATCH</span>
          <h1>CoEB on YouTube</h1>
          <p>
            Watch the latest videos and conservation highlights from CoEB&apos;s official YouTube channel ({SOCIAL_CHANNELS.youtube.handle}).
          </p>
        </div>
      </section>

      <section className="content-section">
        {loading && (
          <p className="lead" aria-live="polite">
            Loading YouTube videos…
          </p>
        )}

        {!loading && paginatedVideos.length > 0 && (
          <>
            <div className="social-grid">
              {paginatedVideos.map((item) => {
                const isPlaying = playingVideoId === item.videoId;
                return (
                  <article className="social-card social-card-video" key={item.id}>
                    <div className="video-facade">
                      {isPlaying && item.videoId ? (
                        <iframe
                          src={`https://www.youtube-nocookie.com/embed/${item.videoId}?autoplay=1`}
                          title={item.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      ) : (
                        <button
                          type="button"
                          className="video-facade-trigger"
                          onClick={() => item.videoId && setPlayingVideoId(item.videoId)}
                          aria-label={`Play video: ${item.title}`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.thumbnail}
                            alt={item.title}
                            loading="lazy"
                            className="social-raw-img"
                          />
                          <span className="video-play-btn" aria-hidden="true">
                            ▶
                          </span>
                        </button>
                      )}
                    </div>
                    <div className="social-card-body">
                      <div className="social-card-meta">
                        <span className="social-platform-tag is-youtube">
                          {item.platformLabel}
                        </span>
                        {item.date && <span>{item.date}</span>}
                      </div>
                      <h3>{item.title}</h3>
                      <a
                        className="social-card-link"
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Watch on YouTube <span aria-hidden="true">→</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>

            {totalPages > 1 && (
              <nav className="pagination" aria-label="YouTube videos pagination">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                >
                  ← Previous
                </button>
                <div className="pagination-pages">
                  {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
                    <button
                      key={page}
                      type="button"
                      className={safePage === page ? "is-active" : undefined}
                      aria-current={safePage === page ? "page" : undefined}
                      onClick={() => setCurrentPage(page)}
                    >
                      {page}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                >
                  Next →
                </button>
              </nav>
            )}
          </>
        )}

        {!loading && paginatedVideos.length === 0 && (
          <div className="social-empty-card">
            <span className="social-platform-tag is-youtube">
              YOUTUBE · {SOCIAL_CHANNELS.youtube.handle}
            </span>
            <h3>Watch CoEB Rwanda on YouTube</h3>
            <a
              className="social-card-link"
              href={SOCIAL_CHANNELS.youtube.url}
              target="_blank"
              rel="noreferrer"
            >
              Open YouTube Channel <span aria-hidden="true">→</span>
            </a>
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}
