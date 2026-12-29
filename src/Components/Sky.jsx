import { useEffect, useRef } from "react";

// Render only while the introduction is visible. The pointer gently lifts
// the strands beneath it and shifts the portrait's outer orbit in depth.
export function Sky({ motion }) {
  const canvas = useRef(null);
  useEffect(() => {
    const sky = canvas.current;
    const context = sky.getContext("2d");
    if (!context) return;
    const home = sky.closest("#home");
    let width, height, gradient, frame, stars;
    let visible = false;
    let last = 0;
    let time = 0;
    let x = .5, y = .5, targetX = .5, targetY = .5;

    function paint() {
      context.clearRect(0, 0, width, height);
      context.fillStyle = "#9fbcff";
      for (const star of stars) {
        context.globalAlpha = .48 + .28 * Math.sin(time * 1.4 + star.x);
        context.beginPath();
        context.arc(star.x + x * star.r * 12, star.y + y * star.r * 12, star.r, 0, 2 * Math.PI);
        context.fill();
      }

      // A single short meteor moves through the sky between the text and portrait.
      const progress = (time % 10) / 1.8;
      if (motion && progress > 0 && progress < 1) {
        const distance = Math.min(260, width * .28);
        const headX = width * .60 - distance * progress;
        const headY = height * .03 + distance * .52 * progress;
        const tailX = headX + distance * .34;
        const tailY = headY - distance * .18;
        const trail = context.createLinearGradient(headX, headY, tailX, tailY);
        trail.addColorStop(0, "#9fdcff");
        trail.addColorStop(1, "#947dff00");
        context.globalAlpha = Math.sin(Math.PI * progress) * .85;
        context.beginPath();
        context.moveTo(headX, headY);
        context.lineTo(tailX, tailY);
        context.lineWidth = 1.5;
        context.strokeStyle = trail;
        context.stroke();
        context.fillStyle = "#d6f4ff";
        context.beginPath();
        context.arc(headX, headY, 2, 0, 2 * Math.PI);
        context.fill();
      }

      context.lineWidth = .8;
      context.strokeStyle = gradient;
      const amplitude = Math.min(width < 760 ? 58 : 130, height * .19);
      for (let strand = 0; strand < 24; strand++) {
        const phase = strand / 23;
        context.beginPath();
        context.globalAlpha = .12 + .22 * (1 - phase);
        for (let px = 0; px <= width + 8; px += 8) {
          const t = px / width;
          const ripple = Math.sin(8 * t + phase * 2 + time * .29) * .37
            + Math.sin(11 * t - phase * 2 - time * .19) * .25;
          const bend = (y - .5) * Math.exp(-24 * (t - x) ** 2);
          const py = height - amplitude * (.95 - phase * .67 + ripple + t * .56 - bend);
          context.lineTo(px, py);
        }
        context.stroke();
      }
    }

    function resize() {
      const scale = Math.min(window.devicePixelRatio || 1, 1.75);
      width = sky.clientWidth;
      height = sky.clientHeight;
      sky.width = Math.round(width * scale);
      sky.height = Math.round(height * scale);
      context.scale(scale, scale);
      gradient = context.createLinearGradient(0, 0, width, 0);
      gradient.addColorStop(0, "#6655ff");
      gradient.addColorStop(.19, "#575ae11a");
      gradient.addColorStop(.37, "#627eff22");
      gradient.addColorStop(.72, "#8583ff");
      gradient.addColorStop(1, "#3ea3f8");
      // A stable arrangement prevents the stars from jumping on resize.
      stars = Array.from({ length: Math.round(width / 8) }, (_, i) => ({
        x: width * ((.618034 * i) % 1), y: height * ((.754878 * i) % 1),
        r: .4 + (i % 7) * .13,
      }));
      paint();
    }

    function tick(now) {
      frame = requestAnimationFrame(tick);
      if (now - last < 1000 / 30) return;
      time += Math.min(65, now - last) / 1000;
      last = now;
      x += (targetX - x) * .13;
      y += (targetY - y) * .13;
      paint();
    }

    function sync() {
      cancelAnimationFrame(frame);
      const run = motion && visible && !document.hidden;
      home.classList.toggle("resting", !run);
      if (run) frame = requestAnimationFrame(tick);
    }
    function point(event) {
      if (event.pointerType === "touch") return;
      const box = sky.getBoundingClientRect();
      targetX = (event.clientX - box.left) / width;
      targetY = (event.clientY - box.top) / height;
      home.style.setProperty("--dx", (targetX - .5) * 32 + "px");
      home.style.setProperty("--dy", (targetY - .5) * 26 + "px");
    }
    function reset() {
      targetX = targetY = .5;
      home.style.removeProperty("--dx");
      home.style.removeProperty("--dy");
    }

    const size = new ResizeObserver(resize);
    size.observe(sky);
    // Discount the part of the intro hidden under the sticky navigation.
    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .01;
      sync();
    }, { rootMargin: "-78px 0px 0px", threshold: .01 });
    viewport.observe(home);
    if (motion) {
      document.addEventListener("visibilitychange", sync);
      home.addEventListener("pointermove", point);
      home.addEventListener("pointerleave", reset);
    }
    return () => {
      size.disconnect();
      viewport.disconnect();
      document.removeEventListener("visibilitychange", sync);
      home.removeEventListener("pointermove", point);
      home.removeEventListener("pointerleave", reset);
      cancelAnimationFrame(frame);
      reset();
    };
  }, [motion]);

  return <canvas ref={canvas} className="sky" aria-hidden="true" />;
}
