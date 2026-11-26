"use client";

import { useEffect, useRef } from "react";

const artwork = "/invitation/hero-artwork.svg";
const sceneWidth = 1080;
const sceneHeight = 928;

const branding = [
  { name: "raad", x: 46, y: 51, width: 68, height: 50, delay: 70 },
  { name: "headline", x: 220, y: 138, width: 640, height: 119, delay: 115 },
  { name: "subheading", x: 223, y: 275, width: 635, height: 46, delay: 230 },
  { name: "event-mark", x: 504, y: 845, width: 72, height: 73, delay: 640 },
];

const figures = [
  { name: "walker", x: 67, y: 480, width: 178, height: 310, delay: 305, tilt: -0.35 },
  { name: "guide-dog", x: 249, y: 411, width: 247, height: 320, delay: 375, tilt: 0.35 },
  { name: "waving", x: 491, y: 379, width: 144, height: 321, delay: 445, tilt: -0.55 },
  { name: "wheelchair", x: 619, y: 447, width: 221, height: 280, delay: 515, tilt: 0.3 },
  { name: "child", x: 840, y: 522, width: 175, height: 246, delay: 585, tilt: -0.6 },
];

const skySparks = [
  { name: "spark-top-left", x: 186, y: 389, width: 70, height: 89, delay: 480 },
  { name: "spark-small-left", x: 179, y: 480, width: 42, height: 52, delay: 665 },
  { name: "spark-middle", x: 428, y: 481, width: 52, height: 66, delay: 570 },
  { name: "spark-top-right", x: 798, y: 396, width: 68, height: 90, delay: 700 },
];

const groundSparks = [
  { name: "spark-bottom-left", x: 18, y: 756, width: 50, height: 67, delay: 760 },
  { name: "spark-bottom-right", x: 986, y: 732, width: 67, height: 90, delay: 615 },
];

function ArtworkPiece({ name, x, y, width, height, className }) {
  return (
    <use
      href={`${artwork}#${name}`}
      x={x}
      y={y}
      width={width}
      height={height}
      className={className}
    />
  );
}

function Sparkles({ sparks }) {
  return sparks.map((spark) => (
    <g key={spark.name} className="hero-arrival" style={{ "--hero-delay": `${spark.delay}ms` }}>
      <ArtworkPiece {...spark} className="hero-spark" />
    </g>
  ));
}

export default function InvitationHero() {
  const stageRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    function updateParallax() {
      frame = 0;
      const width = stage.clientWidth;
      if (!width || reducedMotion.matches) return;

      const scroll = Math.max(0, Math.min(window.scrollY, stage.clientHeight));
      const offset = scroll * 0.24 * sceneWidth / width;
      stage.style.setProperty("--hero-depth-offset", `${offset}px`);
    }

    function scheduleUpdate() {
      if (!frame && !reducedMotion.matches) frame = window.requestAnimationFrame(updateParallax);
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    reducedMotion.addEventListener("change", scheduleUpdate);
    scheduleUpdate();

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      reducedMotion.removeEventListener("change", scheduleUpdate);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className="hero">
      <div className="hero-inner">
        <h1 className="visually-hidden">قصه‌ی من در شهر</h1>
        <p className="visually-hidden">روایت‌هایی از تجربه زیستن با معلولیت در جامعه</p>
        <div ref={stageRef} className="hero-stage">
          <svg
            className="hero-art"
            viewBox={`0 0 ${sceneWidth} ${sceneHeight}`}
            width={sceneWidth}
            height={sceneHeight}
            role="img"
            aria-label="تصویرسازی رویداد رعد با حضور افراد دارای معلولیت"
          >
            <defs>
              <radialGradient id="hero-backlight">
                <stop stopColor="#86e9d8" stopOpacity="0.16" />
                <stop offset="1" stopColor="#86e9d8" stopOpacity="0" />
              </radialGradient>
            </defs>

            <g className="hero-depth">
              <ellipse cx="540" cy="470" rx="540" ry="365" fill="url(#hero-backlight)" />
              <Sparkles sparks={skySparks} />
            </g>

            <path
              className="hero-ground"
              d="M0 812.3 C90 764.2 180 736 270 718.3 C360 700.5 450 693.2 540 693.2 C630 693.2 720 700.6 810 718.8 C900 737.1 990 766.2 1080 816.1 V928H0Z"
            />

            {figures.map((figure) => (
              <g
                key={figure.name}
                className="hero-arrival hero-arrival-figure"
                style={{ "--hero-delay": `${figure.delay}ms`, "--hero-tilt": `${figure.tilt}deg` }}
              >
                <ArtworkPiece {...figure} className="hero-figure" />
              </g>
            ))}

            <Sparkles sparks={groundSparks} />

            {branding.map((piece) => (
              <g key={piece.name} className="hero-arrival" style={{ "--hero-delay": `${piece.delay}ms` }}>
                <ArtworkPiece {...piece} />
              </g>
            ))}
          </svg>
        </div>
        <a className="hero-rsvp" href="#rsvp">اعلام حضور</a>
      </div>
    </header>
  );
}
