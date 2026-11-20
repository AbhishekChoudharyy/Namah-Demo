"use client";

import React from "react";
import "./meadow-footer.css";

export default function Footer() {
  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePlanClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent("open-plan-modal"));
  };

  const handleSectionClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="meadow-footer" id="footer">
      {/* 1. Stage: Blue-hour Meadow Video with Fireflies & Twilight Sky */}
      <div className="meadow-footer__stage" aria-hidden="true">
        <video
          className="meadow-footer__video"
          src="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/4d01c727-d9c5-47c8-a778-35a451ffd39f.mp4"
          poster="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261014_121838_c97d0940-f430-4304-8573-4f47ee44f447.png"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
      </div>

      {/* 2. Giant Frosted-Glass Wordmark sinking into fog at bottom */}
      <p className="meadow-footer__wordmark" aria-hidden="true">
        namah
      </p>

      {/* 3. Lavender Mist Fog Layer */}
      <div className="meadow-footer__fog" aria-hidden="true" />

      {/* 4. Structured Content Grid */}
      <div className="meadow-footer__content">
        {/* Brand Block */}
        <div className="brand">
          <a
            href="#"
            onClick={scrollToTop}
            className="brand__logo"
            aria-label="Namah home"
          >
            <span className="brand__mark">
              <img
                src="/img/logo/namah-light.png"
                alt="Namah"
                className="brand__mark-img"
              />
            </span>
            <span>Namah</span>
          </a>

          <h2 className="brand__title">Your yatra. Our care.</h2>

          <p className="brand__text">
            Thoughtfully curated bespoke pilgrimages, sacred temple darshans, and
            privileged family care across India. Devotion over logistics.
          </p>

          <a href="#plan" onClick={handlePlanClick} className="brand__cta">
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="brand__cta-icon"
            >
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>
            <span>Plan My Journey</span>
          </a>

          <p className="brand__copy">
            © 2026 Namah Experiences Pvt Ltd. · Made for Sacred Yatras.
          </p>

          <p className="brand__by">
            <span>Curated with</span>
            <span className="brand__heart" aria-label="devotion">
              🪔
            </span>
            <span>by</span>
            <span className="brand__author">
              <span className="brand__avatar" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <rect width="24" height="24" fill="#e6e6e3" />
                  <circle cx="12" cy="9.2" r="4.4" fill="#E85D26" />
                  <path d="M3 25c0-6 4-9.4 9-9.4S21 19 21 25Z" fill="#1b1b1b" />
                </svg>
              </span>
              <span>Namah Concierge</span>
            </span>
          </p>

          <ul className="brand__status" aria-label="Namah concierge status">
            <li className="chip">
              <span className="chip__dot" aria-hidden="true" />
              <span>2,400+ Yatris Blessed</span>
            </li>
            <li className="chip">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
              <span>Priority VIP Darshan</span>
            </li>
            <li className="chip">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-2.9-5.4 2.9 1.1-6L3.2 9.4l6.1-.8Z" />
              </svg>
              <span>Rated 4.9 by Families</span>
            </li>
          </ul>
        </div>

        {/* Column 1: Sacred Yatras */}
        <nav className="col col--menu" aria-label="Sacred Yatras">
          <h3 className="col__title">Sacred Yatras</h3>
          <ul className="col__list">
            <li>
              <a
                href="#depth-gallery"
                onClick={(e) => handleSectionClick(e, "#depth-gallery")}
              >
                Char Dham Odyssey
              </a>
            </li>
            <li>
              <a
                href="#depth-gallery"
                onClick={(e) => handleSectionClick(e, "#depth-gallery")}
              >
                Kashi Vishwanath
              </a>
            </li>
            <li>
              <a
                href="#depth-gallery"
                onClick={(e) => handleSectionClick(e, "#depth-gallery")}
              >
                Ayodhya Ram Mandir
              </a>
            </li>
            <li>
              <a
                href="#depth-gallery"
                onClick={(e) => handleSectionClick(e, "#depth-gallery")}
              >
                Tirupati Balaji
              </a>
            </li>
            <li>
              <a
                href="#depth-gallery"
                onClick={(e) => handleSectionClick(e, "#depth-gallery")}
              >
                Vaishno Devi VIP
              </a>
            </li>
          </ul>
        </nav>

        {/* Column 2: The Experience */}
        <nav className="col" aria-label="The Experience">
          <h3 className="col__title">The Experience</h3>
          <ul className="col__list">
            <li>
              <a
                href="#philosophy"
                onClick={(e) => handleSectionClick(e, "#philosophy")}
              >
                Bespoke Pilgrimage
              </a>
            </li>
            <li>
              <a
                href="#philosophy"
                onClick={(e) => handleSectionClick(e, "#philosophy")}
              >
                Private Aviation
              </a>
            </li>
            <li>
              <a
                href="#journey"
                onClick={(e) => handleSectionClick(e, "#journey")}
              >
                Elder Care Team
              </a>
            </li>
            <li>
              <a
                href="#carousel"
                onClick={(e) => handleSectionClick(e, "#carousel")}
              >
                Evening Aarti
              </a>
            </li>
            <li>
              <a
                href="#philosophy"
                onClick={(e) => handleSectionClick(e, "#philosophy")}
              >
                Heritage Stays
              </a>
            </li>
          </ul>
        </nav>

        {/* Column 3: Direct Concierge */}
        <nav className="col" aria-label="Direct Concierge">
          <h3 className="col__title">Direct Concierge</h3>
          <ul className="col__list">
            <li>
              <a href="tel:+910000000000">+91 00000 00000</a>
            </li>
            <li>
              <a href="mailto:concierge@namah.travel">concierge@namah.travel</a>
            </li>
            <li>
              <a href="#">WhatsApp Private Line</a>
            </li>
            <li>
              <a href="#">New Delhi · Mumbai · Dehradun</a>
            </li>
            <li>
              <a href="#">24/7 Ground Assistance</a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
