import { useEffect, useRef } from "react";

export default function VfxEngine() {
  const canvasRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: width / 2, y: height / 2, active: false };
    const particleCount = window.innerWidth < 768 ? 38 : 75;

    const particles = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55 - 0.15,
      size: Math.random() * 2.2 + 0.7,
      primary: i % 3 !== 0,
      alpha: Math.random() * 0.55 + 0.25,
    }));

    let fxPrimary = "255, 92, 40";
    let fxSecondary = "245, 232, 208";
    let fxGlow = "176, 28, 62";

    const syncThemeColors = () => {
      const styles = getComputedStyle(document.documentElement);
      fxPrimary = styles.getPropertyValue("--fx-rgb").trim() || "255, 92, 40";
      fxSecondary =
        styles.getPropertyValue("--fx-rgb-2").trim() || "245, 232, 208";
      fxGlow = styles.getPropertyValue("--fx-glow-rgb").trim() || "176, 28, 62";
    };

    syncThemeColors();

    const themeObserver = new MutationObserver(syncThemeColors);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const drawParticles = () => {
      ctx.clearRect(0, 0, width, height);

      if (mouse.active && !isTouch) {
        const grad = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          280
        );
        grad.addColorStop(0, `rgba(${fxPrimary}, 0.13)`);
        grad.addColorStop(0.5, `rgba(${fxGlow}, 0.06)`);
        grad.addColorStop(1, "transparent");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        if (mouse.active && !isTouch) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 160 && dist > 1) {
            p.x -= (dx / dist) * 0.9;
            p.y -= (dy / dist) * 0.9;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.primary
          ? `rgba(${fxPrimary}, ${p.alpha})`
          : `rgba(${fxSecondary}, ${p.alpha * 0.7})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 125) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            const lineAlpha = (1 - dist / 125) * 0.18;
            ctx.strokeStyle = `rgba(${fxPrimary}, ${lineAlpha})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(drawParticles);
    };

    drawParticles();

    let ringX = width / 2;
    let ringY = height / 2;
    let cursorAnimId;

    const backWord = document.querySelector(".hero-word-back");
    const frontWord = document.querySelector(".hero-word-front");
    const portrait = document.querySelector(".portrait-slot");
    const floatTags = document.querySelector(".hero-float-tags");

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;

      if (dotRef.current && !isTouch) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }

      if (!isTouch) {
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;

        if (backWord) {
          backWord.style.transform = `translate3d(${nx * -14}px, ${ny * -10}px, 0)`;
        }
        if (portrait) {
          portrait.style.transform = `translate3d(${nx * 18}px, ${ny * 14}px, 0)`;
        }
        if (frontWord) {
          frontWord.style.transform = `translate3d(${nx * 28}px, ${ny * 20}px, 0)`;
        }
        if (floatTags) {
          floatTags.style.transform = `translate3d(${nx * -22}px, ${ny * -16}px, 0)`;
        }
      }
    };

    const animateRing = () => {
      if (ringRef.current && !isTouch) {
        ringX += (mouse.x - ringX) * 0.14;
        ringY += (mouse.y - ringY) * 0.14;
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      cursorAnimId = requestAnimationFrame(animateRing);
    };
    animateRing();

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${pct})`;
      }
    };

    const cleanups = [];
    if (!isTouch) {
      const tiltCards = document.querySelectorAll(
        ".project-card, .exp-card, .skill-col, .panel-box, .contact-card-right, .intro-banner-box"
      );

      tiltCards.forEach((card) => {
        const onMove = (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const rx = (y / rect.height - 0.5) * -9;
          const ry = (x / rect.width - 0.5) * 9;

          card.style.setProperty("--mx", `${x}px`);
          card.style.setProperty("--my", `${y}px`);
          card.style.transform = `perspective(950px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
        };

        const onLeave = () => {
          card.style.transform =
            "perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0)";
        };

        card.addEventListener("mousemove", onMove);
        card.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          card.removeEventListener("mousemove", onMove);
          card.removeEventListener("mouseleave", onLeave);
        });
      });

      const interactiveEls = document.querySelectorAll(
        "a, button, .pill-btn, .project-card"
      );
      interactiveEls.forEach((el) => {
        const onEnter = () => ringRef.current?.classList.add("is-hovering");
        const onLeave = () => ringRef.current?.classList.remove("is-hovering");
        el.addEventListener("mouseenter", onEnter);
        el.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          el.removeEventListener("mouseenter", onEnter);
          el.removeEventListener("mouseleave", onLeave);
        });
      });

      const pills = document.querySelectorAll(".pill-btn");
      pills.forEach((btn) => {
        const onMove = (e) => {
          const rect = btn.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
          const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.28;
          btn.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
        };
        const onLeave = () => {
          btn.style.transform = "translate3d(0, 0, 0)";
        };
        btn.addEventListener("mousemove", onMove);
        btn.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          btn.removeEventListener("mousemove", onMove);
          btn.removeEventListener("mouseleave", onLeave);
        });
      });
    }

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      cancelAnimationFrame(animId);
      cancelAnimationFrame(cursorAnimId);
      themeObserver.disconnect();
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <>
      <div className="vfx-scroll-beam" ref={progressRef} aria-hidden="true" />
      <div className="vfx-light-leaks" aria-hidden="true">
        <span className="leak leak-1" />
        <span className="leak leak-2" />
        <span className="leak leak-3" />
      </div>
      <canvas ref={canvasRef} className="vfx-canvas" aria-hidden="true" />
      <div className="vfx-film-grain" aria-hidden="true" />
      <div ref={dotRef} className="vfx-cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="vfx-cursor-ring" aria-hidden="true" />
    </>
  );
}