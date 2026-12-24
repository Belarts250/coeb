"use client";

import { useEffect } from "react";
import gsap from "gsap";

export function ArticleAnimations() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ delay: 0.2 });
        tl.from(".article-back, .article-kicker", {
          y: 16,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: "power3.out",
        })
          .from(
            ".article-page h1, .article-date",
            {
              y: 22,
              opacity: 0,
              duration: 0.65,
              stagger: 0.1,
              ease: "power3.out",
            },
            "-=0.3"
          )
          .from(
            ".article-feature-image",
            {
              y: 28,
              scale: 0.97,
              opacity: 0,
              duration: 0.8,
              ease: "power3.out",
              clearProps: "transform",
            },
            "-=0.35"
          )
          .from(
            ".article-content p, .article-publisher",
            {
              y: 20,
              opacity: 0,
              duration: 0.6,
              stagger: 0.12,
              ease: "power3.out",
            },
            "-=0.4"
          );
      });

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return null;
}
