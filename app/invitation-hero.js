import Image from "next/image";

const width = 1080;
const height = 928;
const stars = [
  { x: 221, y: 433, radius: 48, duration: 8.2, delay: -1.2 },
  { x: 200, y: 506, radius: 27, duration: 7.4, delay: -4.1 },
  { x: 454, y: 515, radius: 34, duration: 8.8, delay: -2.5 },
  { x: 832, y: 439, radius: 48, duration: 8.6, delay: -5.4 },
  { x: 45, y: 790, radius: 37, duration: 7.8, delay: -1.9 },
  { x: 1019, y: 777, radius: 47, duration: 9.1, delay: -3.4 },
];

export default function InvitationHero() {
  return (
    <header className="hero">
      <div className="hero-inner">
        <div className="hero-stage">
          <div className="hero-heading">
            <h1>قصه‌ای متفاوت از تفاوت ها</h1>
            <p>میزبان این برنامه کارآموزان و افراد دارای معلولیت خواهند بود.</p>
          </div>
          <Image
            className="hero-art"
            src="/invitation/hero.webp"
            alt="تصویرسازی رویداد رعد با حضور افراد دارای معلولیت"
            width={width}
            height={height}
            preload
            unoptimized
          />
          <svg
            className="hero-star-glows"
            viewBox={`0 0 ${width} ${height}`}
            aria-hidden="true"
            focusable="false"
          >
            <defs>
              <radialGradient id="hero-star-light">
                <stop stopColor="#f9ffe8" stopOpacity="0.42" />
                <stop offset="0.48" stopColor="#f9ffe8" stopOpacity="0.16" />
                <stop offset="1" stopColor="#f9ffe8" stopOpacity="0" />
              </radialGradient>
            </defs>
            {stars.map(({ x, y, radius, duration, delay }) => (
              <circle
                key={x}
                className="hero-star-glow"
                cx={x}
                cy={y}
                r={radius}
                fill="url(#hero-star-light)"
                style={{ "--star-duration": `${duration}s`, "--star-delay": `${delay}s` }}
              />
            ))}
          </svg>
        </div>
        <a className="hero-rsvp" href="#rsvp">اعلام حضور</a>
      </div>
    </header>
  );
}
