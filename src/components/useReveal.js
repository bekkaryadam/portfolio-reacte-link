import { useEffect } from "react";

const TARGETS = ".section-kicker, .about-grid > *, .skills-heading, .skill-card, .tech-strip, .projects-title, .project-row, .contact-section > .eyebrow, .contact-section h2, .contact-copy, .contact-btn";

// Plays an entrance animation the first time each block scrolls into view.
export default function useReveal() {
  useEffect(() => {
    const seen = new IntersectionObserver(entries => {
      entries.filter(e => e.isIntersecting).forEach((e, i) => {
        e.target.style.animationDelay = `${i * .12}s`;
        e.target.classList.add("in");
        seen.unobserve(e.target);
      });
    }, { threshold: .15 });
    document.querySelectorAll(TARGETS).forEach(el => { el.classList.add("reveal"); seen.observe(el); });
    // 3D tilt: each card leans toward the mouse.
    const tilt = e => {
      const card = e.currentTarget, r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.setProperty("--ry", `${(x - .5) * 18}deg`);
      card.style.setProperty("--rx", `${(.5 - y) * 14}deg`);
      card.style.setProperty("--mx", `${x * 100}%`);
      card.style.setProperty("--my", `${y * 100}%`);
    };
    const reset = e => ["--rx", "--ry"].forEach(v => e.currentTarget.style.removeProperty(v));
    const cards = document.querySelectorAll(".skill-card, .project-row");
    cards.forEach(c => { c.addEventListener("pointermove", tilt); c.addEventListener("pointerleave", reset); });

    // "Work from another world": replay the 3D entrance on every visit.
    const work = document.querySelector(".projects-title .title3d");
    work?.classList.add("armed");
    const replay = new IntersectionObserver(([e]) => {
      if (e.intersectionRatio >= .6) work.classList.add("play");
      else if (!e.isIntersecting) work.classList.remove("play");
    }, { threshold: [0, .6] });
    if (work) replay.observe(work);

    return () => {
      replay.disconnect();
      seen.disconnect();
      cards.forEach(c => { c.removeEventListener("pointermove", tilt); c.removeEventListener("pointerleave", reset); });
    };
  }, []);
}
