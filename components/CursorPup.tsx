"use client";

import { useEffect, useRef } from "react";

const SPEED = 115; // CSS pixels per second
const WIDTH = 80;
const HEIGHT = 64;

export default function CursorPup() {
  const sprite = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pup = sprite.current!;
    const motion = window.matchMedia(
      "(any-pointer: fine) and (prefers-reduced-motion: no-preference)"
    );
    let x = WIDTH / 2;
    let y = window.innerHeight - HEIGHT / 2;
    let mouseX = 0;
    let mouseY = 0;
    let facing = 1;
    let frame = 0;
    let wagTimer = 0;
    let lastTime = 0;
    let running = false;

    function draw(index: number) {
      const left = Math.max(0, Math.min(x - WIDTH / 2, window.innerWidth - WIDTH));
      const top = Math.max(0, Math.min(y - HEIGHT / 2, window.innerHeight - HEIGHT));
      pup.style.backgroundPositionX = `${-index * WIDTH}px`;
      pup.style.transform = `translate3d(${left}px, ${top}px, 0) scaleX(${facing})`;
      pup.style.visibility = "visible";
    }

    function sit(tick = 0) {
      // Repeat the wag, swapping in the closed-eye pose every fourth loop.
      const pose = tick % 8;
      draw(8 + (pose === 7 && tick % 32 !== 31 ? 5 : pose));
      wagTimer = window.setTimeout(() => sit(tick + 1), 95);
    }

    function chase(now: number) {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const dx = mouseX - x;
      const dy = mouseY - y;
      const distance = Math.hypot(dx, dy);
      if (Math.abs(dx) > 6) facing = Math.sign(dx);

      // Leave room around the pointer and tolerate small movements at rest.
      if (distance <= (running ? 40 : 55)) {
        running = false;
        frame = 0;
        sit();
        return;
      }

      running = true;
      const step = Math.min(SPEED * dt, distance - 39) / distance;
      x += dx * step;
      y += dy * step;
      draw(Math.floor(now / 70) % 8);
      frame = requestAnimationFrame(chase);
    }

    function hide() {
      cancelAnimationFrame(frame);
      clearTimeout(wagTimer);
      frame = 0;
      running = false;
      pup.style.visibility = "hidden";
    }

    function follow(event: PointerEvent) {
      if (!motion.matches || event.pointerType !== "mouse") return hide();
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (frame) return;
      if (pup.style.visibility === "visible" && Math.hypot(mouseX - x, mouseY - y) <= 55) return;
      clearTimeout(wagTimer);
      lastTime = performance.now();
      frame = requestAnimationFrame(chase);
    }

    function resize() {
      x = Math.min(x, window.innerWidth - WIDTH / 2);
      y = Math.min(y, window.innerHeight - HEIGHT / 2);
    }

    motion.addEventListener("change", hide);
    window.addEventListener("pointermove", follow);
    window.addEventListener("resize", resize);
    window.addEventListener("blur", hide);
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      hide();
      motion.removeEventListener("change", hide);
      window.removeEventListener("pointermove", follow);
      window.removeEventListener("resize", resize);
      window.removeEventListener("blur", hide);
      document.documentElement.removeEventListener("pointerleave", hide);
    };
  }, []);

  return (
    <div
      ref={sprite}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-40 select-none"
      style={{
        width: WIDTH,
        height: HEIGHT,
        visibility: "hidden",
        backgroundImage: "url(/moonpup.png)",
        backgroundSize: "auto 100%",
        imageRendering: "pixelated",
      }}
    />
  );
}
