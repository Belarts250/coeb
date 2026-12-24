"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SOCIAL_CHANNELS, SocialFeedItem, SocialPlatform } from "@/lib/socials";

const PLATFORM_ORDER: SocialPlatform[] = [
  "youtube",
  "x",
  "instagram",
  "facebook",
  "linkedin",
];

export function SocialUpdatesSection() {
  const [videos, setVideos] = useState<SocialFeedItem[]>([]);
  const [loading, setLoading] = useState(true);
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
        // Keep section resilient if offline
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const previewVideos = videos.slice(0, 4);

  return (
    <section className="content-section pale social-section" id="social-updates">
      <div className="social-header">
        <div>
          <span className="eyebrow green">CONNECT &amp; WATCH</span>
          <h2>CoEB on YouTube</h2>
        </div>

        <Link className="social-view-more" href="/socials">
          View More Videos <span aria-hidden="true">→</span>
        </Link>
      </div>

      {!loading && previewVideos.length > 0 && (
        <div className="social-grid social-grid-home">
          {previewVideos.map((item) => {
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
      )}

      {!loading && previewVideos.length === 0 && (
        <div className="social-empty-card">
          <span className="social-platform-tag is-youtube">YOUTUBE · @coebrwanda9492</span>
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

      {/* <div className="social-quick-bar">
        <span>Official CoEB Socials:</span>
        {PLATFORM_ORDER.map((platform) => (
          <a
            key={platform}
            href={SOCIAL_CHANNELS[platform].url}
            target="_blank"
            rel="noreferrer"
          >
            {SOCIAL_CHANNELS[platform].label}
          </a>
        ))}
      </div> */}
    </section>
  );
}
