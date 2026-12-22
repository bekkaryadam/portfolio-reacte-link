import { useEffect, useRef } from "react";

const rand = (a, b) => a + Math.random() * (b - a);

export default function SpaceBackground() {
  const solar = useRef(null), sky = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 800px)").matches;
    const g = sky.current.getContext("2d"), pointer = { x: 0, y: 0 }, meteors = [];
    let space, frame = 0, last = 0, next = 1, dead = false;

    function shooting(dt) {
      const w = window.innerWidth, h = window.innerHeight;
      g.clearRect(0, 0, w, h);
      if ((next -= dt) <= 0) {
        const big = Math.random() < .12, dir = Math.random() < .5 ? 1 : -1, a = rand(.3, .8), v = big ? rand(280, 420) : rand(500, 900);
        meteors.push({ x: rand(0, w), y: rand(-40, h * .5), vx: Math.cos(a) * v * dir, vy: Math.sin(a) * v,
          age: 0, life: big ? rand(1.8, 2.6) : rand(.7, 1.4), tail: big ? .55 : rand(.12, .25), size: big ? 3 : rand(.8, 1.8) });
        next = rand(.8, mobile ? 6 : 3.5);
      }
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        if ((m.age += dt) > m.life) { meteors.splice(i, 1); continue; }
        m.x += m.vx * dt; m.y += m.vy * dt;
        const tx = m.x - m.vx * m.tail, ty = m.y - m.vy * m.tail, line = g.createLinearGradient(m.x, m.y, tx, ty);
        line.addColorStop(0, "#fff"); line.addColorStop(.2, "#71e7f2aa"); line.addColorStop(1, "#9b8cff00");
        g.globalAlpha = Math.sin(Math.PI * m.age / m.life);
        g.strokeStyle = line; g.lineWidth = m.size; g.lineCap = "round";
        g.beginPath(); g.moveTo(m.x, m.y); g.lineTo(tx, ty); g.stroke();
      }
      g.globalAlpha = 1;
    }
    const still = () => space?.render(0, pointer);
    function loop(now) {
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      space?.render(dt, pointer); shooting(dt);
      frame = requestAnimationFrame(loop);
    }
    function start() {
      cancelAnimationFrame(frame);
      g.clearRect(0, 0, window.innerWidth, window.innerHeight);
      if (document.hidden) return;
      if (reduced.matches) return still();
      last = performance.now(); frame = requestAnimationFrame(loop);
    }
    function resize() {
      sky.current.width = window.innerWidth; sky.current.height = window.innerHeight;
      space?.resize(); if (reduced.matches) still();
    }
    const move = e => { pointer.x = e.clientX / window.innerWidth * 2 - 1; pointer.y = e.clientY / window.innerHeight * 2 - 1; };
    const scroll = () => { solar.current.style.opacity = window.scrollY > window.innerHeight * .6 ? (mobile ? .4 : .55) : ""; if (reduced.matches) still(); };

    resize(); start();
    // Three.js loads after the page content, so text appears immediately.
    import("./solarSystem.js").then(({ createSpace }) => {
      if (dead) return;
      space = createSpace(solar.current, mobile);
      document.documentElement.classList.add("has-webgl");
      resize(); start();
    }).catch(err => console.warn("3D background unavailable:", err));

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("visibilitychange", start);
    reduced.addEventListener("change", start);
    return () => {
      dead = true; cancelAnimationFrame(frame); space?.dispose();
      document.documentElement.classList.remove("has-webgl");
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("visibilitychange", start);
      reduced.removeEventListener("change", start);
    };
  }, []);

  return (
    <div className="space-bg" aria-hidden="true">
      <div className="nebula" />
      <canvas ref={solar} style={{ transition: "opacity .8s" }} />
      <canvas ref={sky} />
    </div>
  );
}
