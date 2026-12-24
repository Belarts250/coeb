"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "coeb_announcement_dismissed_v1";

export function AnnouncementPopup() {
  const [mounted, setMounted] = useState(false);
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    try {
      const wasDismissed = window.sessionStorage.getItem(STORAGE_KEY) === "1";
      if (wasDismissed) return;
    } catch {
      // Ignore storage access errors in restricted environments
    }

    const timer = window.setTimeout(() => {
      setDismissed(false);
      setMounted(true);
    }, 900);

    return () => window.clearTimeout(timer);
  }, []);

  function handleClose() {
    setMounted(false);
    window.setTimeout(() => setDismissed(true), 280);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage access errors
    }
  }

  if (dismissed) return null;

  return (
    <aside
      className={`announcement-popup ${mounted ? "is-open" : ""}`}
      role="dialog"
      aria-label="CoEB Application Announcement"
    >
      <button
        type="button"
        className="announcement-close"
        onClick={handleClose}
        aria-label="Dismiss announcement"
      >
        ×
      </button>

      <div className="announcement-badge">
        <span className="announcement-dot" aria-hidden="true" />
        <span>ANNOUNCEMENT · APPLICATIONS OPEN</span>
      </div>

      <h3>Call for Applications: CoEB Biodiversity Fellowship 2026</h3>
      <p>
        Researchers, postgraduate students, and conservation practitioners are invited to apply for CoEB&apos;s upcoming biodiversity and natural resource management program.
      </p>

      <div className="announcement-actions">
        <a
          className="announcement-cta"
          href="mailto:coeb@ur.ac.rw?subject=Application%20-%20CoEB%20Biodiversity%20Fellowship%202026"
        >
          Apply Now <span aria-hidden="true">→</span>
        </a>
        <button type="button" className="announcement-later" onClick={handleClose}>
          Maybe later
        </button>
      </div>
    </aside>
  );
}
