"use client";

import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    // Lock background scroll during loader
    document.body.style.overflow = "hidden";

    // Auto-transition into main website after the full reveal + pause
    const exitTimer = setTimeout(() => {
      dismissLoader();
    }, 2900);

    return () => {
      clearTimeout(exitTimer);
      document.body.style.overflow = "";
    };
  }, []);

  const dismissLoader = () => {
    setIsLeaving(true);
    setTimeout(() => {
      setIsVisible(false);
      document.body.style.overflow = "";
    }, 750);
  };

  if (!isVisible) return null;

  return (
    <div
      onClick={dismissLoader}
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#ffffff] select-none cursor-pointer transition-all duration-[750ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isLeaving ? "opacity-0 scale-[1.03] pointer-events-none" : "opacity-100 scale-100 pointer-events-auto"
      }`}
      style={{
        // @ts-expect-error custom css variable
        "--fs": "min(18vh, 12vw)",
      }}
    >
      <style jsx>{`
        /* Root & Background */
        .wild-loader-bg {
          animation: bgFade 2.1s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }

        @keyframes bgFade {
          0%, 45% {
            background-color: #ffffff;
          }
          78%, 100% {
            background-color: #f5efe4;
          }
        }

        /* Paper SVG lines fade */
        .paper-lines {
          opacity: 0;
          animation: linesFade 2.1s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }

        @keyframes linesFade {
          0%, 45% {
            opacity: 0;
          }
          78%, 100% {
            opacity: 0.7;
          }
        }

        /* Center Row & Typography */
        .hero-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: calc(var(--fs) * 0.02);
          animation: wordGap 2.1s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }

        @keyframes wordGap {
          0%, 14% {
            gap: calc(var(--fs) * 0.02);
          }
          58% {
            gap: calc(var(--fs) * 0.038);
          }
          100% {
            gap: calc(var(--fs) * 0.06);
          }
        }

        .hero-text {
          font-family: var(--font-sans), system-ui, -apple-system, sans-serif;
          font-size: var(--fs);
          font-weight: 800;
          line-height: 0.8;
          letter-spacing: -0.045em;
          color: #1d1d1d;
          user-select: none;
        }

        /* Sleek & Refined Stadium Pill */
        .pill-container {
          position: relative;
          height: calc(var(--fs) * 1.25);
          border-radius: 9999px;
          overflow: hidden;
          background-color: #d8d3cf;
          flex-shrink: 0;
          width: calc(var(--fs) * 0.012);
          clip-path: inset(50% 0);
          animation: pillReveal 2.1s cubic-bezier(0.4, 0, 0.2, 1) forwards;
          box-shadow: 0 10px 30px -8px rgba(0, 0, 0, 0.15);
        }

        @keyframes pillReveal {
          0% {
            width: calc(var(--fs) * 0.012);
            clip-path: inset(50% 0);
          }
          14% {
            width: calc(var(--fs) * 0.012);
            clip-path: inset(0% 0);
          }
          30% {
            width: calc(var(--fs) * 0.12);
            clip-path: inset(0% 0);
          }
          58% {
            width: calc(var(--fs) * 1.25);
            clip-path: inset(0% 0);
          }
          100% {
            width: calc(var(--fs) * 2.5);
            clip-path: inset(0% 0);
          }
        }

        /* Hairline grey overlay that fades out as pill opens */
        .hairline-overlay {
          position: absolute;
          inset: 0;
          background-color: #b9b9b9;
          z-index: 2;
          animation: hairlineFade 2.1s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }

        @keyframes hairlineFade {
          0%, 14% {
            opacity: 1;
          }
          30%, 100% {
            opacity: 0;
            pointer-events: none;
          }
        }

        /* Mobile layout (<= 720px) */
        @media (max-width: 720px) {
          :global(:root) {
            --fs: min(28vw, 14vh);
          }

          .hero-row {
            flex-direction: column;
            gap: calc(var(--fs) * 0.03);
            animation: wordGapPhone 2.1s cubic-bezier(0.4, 0, 0.2, 1) forwards;
          }

          @keyframes wordGapPhone {
            0%, 14% {
              gap: calc(var(--fs) * 0.03);
            }
            100% {
              gap: calc(var(--fs) * 0.08);
            }
          }

          .pill-container {
            width: min(calc(100vw - 64px), 250px);
            height: 1.5px;
            clip-path: inset(0 50%);
            animation: pillRevealPhone 2.1s cubic-bezier(0.4, 0, 0.2, 1) forwards;
          }

          @keyframes pillRevealPhone {
            0% {
              height: 1.5px;
              clip-path: inset(0 50%);
            }
            14% {
              height: 1.5px;
              clip-path: inset(0 0%);
            }
            30% {
              height: calc(min(calc(100vw - 64px), 250px) / 2 * 0.1);
              clip-path: inset(0 0%);
            }
            58% {
              height: calc(min(calc(100vw - 64px), 250px) / 2 * 0.55);
              clip-path: inset(0 0%);
            }
            100% {
              height: calc(min(calc(100vw - 64px), 250px) / 2);
              clip-path: inset(0 0%);
            }
          }
        }
      `}</style>

      {/* 1. Paper Background with Flowing White S-curves */}
      <div className="paper-lines absolute inset-0 pointer-events-none overflow-hidden z-0">
        <svg
          className="w-full h-full"
          viewBox="0 0 1440 900"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          {/* 15 soft S-curves sweeping up and right */}
          <path d="M-100 850 C300 800, 700 450, 1500 200" stroke="#ffffff" strokeWidth="2.5" opacity="0.65" />
          <path d="M-50 920 C350 820, 750 480, 1550 250" stroke="#ffffff" strokeWidth="1.8" opacity="0.75" />
          <path d="M-150 780 C250 720, 680 390, 1450 150" stroke="#ffffff" strokeWidth="3.2" opacity="0.6" />
          <path d="M0 700 C400 650, 800 320, 1600 100" stroke="#ffffff" strokeWidth="2.1" opacity="0.7" />
          <path d="M-80 620 C320 580, 720 280, 1480 60" stroke="#ffffff" strokeWidth="1.6" opacity="0.8" />
          <path d="M50 540 C450 500, 850 220, 1550 30" stroke="#ffffff" strokeWidth="2.8" opacity="0.65" />
          <path d="M-20 480 C380 430, 780 180, 1520 -10" stroke="#ffffff" strokeWidth="1.4" opacity="0.85" />
          <path d="M100 420 C500 380, 900 140, 1600 -40" stroke="#ffffff" strokeWidth="3.5" opacity="0.55" />
          <path d="M-60 360 C340 320, 740 90, 1460 -70" stroke="#ffffff" strokeWidth="1.9" opacity="0.75" />
          <path d="M40 300 C440 260, 840 50, 1540 -100" stroke="#ffffff" strokeWidth="2.4" opacity="0.7" />
          <path d="M-120 950 C280 880, 700 520, 1500 300" stroke="#ffffff" strokeWidth="2.2" opacity="0.65" />
          <path d="M-30 890 C370 810, 790 440, 1580 220" stroke="#ffffff" strokeWidth="1.5" opacity="0.8" />
          <path d="M80 650 C480 600, 880 290, 1620 80" stroke="#ffffff" strokeWidth="3.9" opacity="0.58" />
          <path d="M-100 510 C300 460, 710 190, 1490 10" stroke="#ffffff" strokeWidth="1.7" opacity="0.78" />
          <path d="M20 740 C420 680, 820 360, 1560 140" stroke="#ffffff" strokeWidth="2.6" opacity="0.7" />
        </svg>
      </div>

      {/* 2. Pure Center Hero: NA · Pill · MAH */}
      <div className="relative z-10 flex flex-col justify-center items-center px-4">
        <div className="hero-row">
          {/* Left Word Half: NA */}
          <span className="hero-text">NA</span>

          {/* Sleek Stadium-shaped Animated Pill */}
          <div className="pill-container">
            {/* Hairline Overlay */}
            <div className="hairline-overlay" />

            {/* Floating Island Waterfall Video Loop */}
            <video
              className="w-full h-full object-cover object-[center_top] pointer-events-none select-none"
              src="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/175fbbcd-e50a-480c-bab2-ca16d4678322.mp4"
              poster="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/726b168c-da47-4682-a255-cc3e02f89bae.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            />

            {/* Subtle white line icons on each end inside pill */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-between px-2.5 sm:px-3 text-white/80 text-xs">
              {/* Left breeze icon */}
              <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 drop-shadow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" />
              </svg>

              {/* Right speaker icon */}
              <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 drop-shadow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              </svg>
            </div>
          </div>

          {/* Right Word Half: MAH */}
          <span className="hero-text">MAH</span>
        </div>
      </div>
    </div>
  );
}
