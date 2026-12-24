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
    let pointer: { x: number; y: number } | null = null;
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
      const dx = (pointer?.x ?? WIDTH / 2) - x;
      const dy = (pointer?.y ?? window.innerHeight - HEIGHT / 2) - y;
      const distance = Math.hypot(dx, dy);
      if (Math.abs(dx) > 6) facing = Math.sign(dx);

      // Leave room around the pointer and tolerate small movements at rest.
      const stopDistance = pointer ? (running ? 40 : 55) : 0;
      if (distance <= stopDistance) {
        if (!pointer) facing = 1;
        running = false;
        frame = 0;
        sit();
        return;
      }

      running = true;
      const step = Math.min(SPEED * dt, distance - (pointer ? 39 : 0)) / distance;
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

    function start() {
      if (frame) return;
      clearTimeout(wagTimer);
      lastTime = performance.now();
      frame = requestAnimationFrame(chase);
    }

    function goHome() {
      pointer = null;
      if (!motion.matches) return hide();
      start();
    }

    function follow(event: PointerEvent) {
      if (!motion.matches || event.pointerType !== "mouse") return;
      pointer = { x: event.clientX, y: event.clientY };
      if (Math.hypot(pointer.x - x, pointer.y - y) > 55) start();
    }

    function resize() {
      x = Math.min(x, window.innerWidth - WIDTH / 2);
      y = Math.min(y, window.innerHeight - HEIGHT / 2);
      if (!pointer) goHome();
    }

    goHome();
    motion.addEventListener("change", goHome);
    window.addEventListener("pointermove", follow);
    window.addEventListener("resize", resize);
    window.addEventListener("blur", goHome);
    document.documentElement.addEventListener("pointerleave", goHome);
    return () => {
      hide();
      motion.removeEventListener("change", goHome);
      window.removeEventListener("pointermove", follow);
      window.removeEventListener("resize", resize);
      window.removeEventListener("blur", goHome);
      document.documentElement.removeEventListener("pointerleave", goHome);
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
