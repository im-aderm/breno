'use client';

import React from 'react';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="footer"
      className="footer-24"
      style={{
        backgroundColor: '#0A1020',
        color: 'rgba(255, 255, 255, 0.70)',
        padding: 0,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="page-padding" style={{ position: 'relative', zIndex: 2 }}>
        <div
          className="container-large footer-container-box"
          style={{
            maxWidth: '86rem',
            margin: '0 auto',
            position: 'relative',
            borderLeft: '1px solid rgba(255, 255, 255, 0.08)',
            borderRight: '1px solid rgba(255, 255, 255, 0.08)',
          }}
        >
          {/* Top Crossing Horizontal Line: -|------|- */}
          <div
            className="footer-divider-line"
            style={{
              position: 'relative',
              height: '1px',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              margin: '0 -48px',
            }}
          >
            {/* Left Crosshair Intersection */}
            <span
              className="footer-crosshair"
              style={{
                position: 'absolute',
                left: '48px',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                color: 'rgba(255, 255, 255, 0.35)',
                fontSize: '12px',
                lineHeight: 1,
                userSelect: 'none',
                pointerEvents: 'none',
              }}
            >
              +
            </span>
            {/* Right Crosshair Intersection */}
            <span
              className="footer-crosshair"
              style={{
                position: 'absolute',
                right: '48px',
                top: '50%',
                transform: 'translate(50%, -50%)',
                color: 'rgba(255, 255, 255, 0.35)',
                fontSize: '12px',
                lineHeight: 1,
                userSelect: 'none',
                pointerEvents: 'none',
              }}
            >
              +
            </span>
          </div>

          {/* Main Footer Grid */}
          <div
            className="footer-main-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '48px',
              padding: '64px 32px',
            }}
          >
            {/* Column 1: Brand & Mission */}
            <div className="footer-brand-col" style={{ gridColumn: 'span 2' }}>
              <Link href="/" className="brand-link" style={{ display: 'inline-block', marginBottom: '16px' }}>
                <img
                  width="140"
                  height="34"
                  alt="Breno Logo"
                  src="/brand/footer-logo.png"
                  loading="lazy"
                  style={{ objectFit: 'contain' }}
                />
              </Link>
              <p style={{ color: 'rgba(255, 255, 255, 0.70)', fontSize: '14px', lineHeight: 1.65, maxWidth: '380px', margin: '0 0 20px 0' }}>
                Autonomous intelligence for high-velocity teams. Understands institutional context, preserves commitments, and moves work forward with strict human sign-off.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#4B7BFF', display: 'inline-block', boxShadow: '0 0 8px rgba(75, 123, 255, 0.28)' }} />
                <span style={{ fontSize: '13px', color: 'rgba(255, 255, 255, 0.85)' }}>
                  Private Alpha Cohort 01 Active
                </span>
              </div>
            </div>

            {/* Column 2: Navigation */}
            <div>
              <h4 style={{ color: '#FFFFFF', fontSize: '14px', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '16px' }}>
                Product
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px' }}>
                <li>
                  <a href="#problem-statement" style={{ color: 'rgba(255, 255, 255, 0.70)', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')} onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.70)')}>
                    The Problem
                  </a>
                </li>
                <li>
                  <a href="#solution" style={{ color: 'rgba(255, 255, 255, 0.70)', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')} onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.70)')}>
                    Intelligence Platform
                  </a>
                </li>
                <li>
                  <a href="#platform" style={{ color: 'rgba(255, 255, 255, 0.70)', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')} onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.70)')}>
                    Core Capabilities
                  </a>
                </li>
                <li>
                  <a href="#security" style={{ color: 'rgba(255, 255, 255, 0.70)', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')} onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.70)')}>
                    Security &amp; Architecture
                  </a>
                </li>
                <li>
                  <a href="#faq" style={{ color: 'rgba(255, 255, 255, 0.70)', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')} onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.70)')}>
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#waitlist" style={{ color: '#4B7BFF', textDecoration: 'none', fontWeight: 600 }}>
                    Join Waitlist →
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Trust & Protocols */}
            <div>
              <h4 style={{ color: '#FFFFFF', fontSize: '14px', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '16px' }}>
                Architecture
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px' }}>
                <li>
                  <Link href="/trust" style={{ color: 'rgba(255, 255, 255, 0.70)', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')} onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.70)')}>
                    Trust &amp; Verification
                  </Link>
                </li>
                <li>
                  <Link href="/security" style={{ color: 'rgba(255, 255, 255, 0.70)', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')} onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.70)')}>
                    Zero-Training Policy
                  </Link>
                </li>
                <li>
                  <Link href="/breno-for-desktop" style={{ color: 'rgba(255, 255, 255, 0.70)', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')} onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.70)')}>
                    Desktop Client
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Community & Direct Contact */}
            <div>
              <h4 style={{ color: '#FFFFFF', fontSize: '14px', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '16px' }}>
                Company
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px' }}>
                <li>
                  <a href="https://brainerslabs.com" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255, 255, 255, 0.70)', textDecoration: 'none', transition: 'color 0.2s', display: 'inline-flex', alignItems: 'center', gap: '4px' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')} onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.70)')}>
                    Brainers Labs ↗
                  </a>
                </li>
                <li>
                  <a href="https://github.com/im-aderm/breno" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255, 255, 255, 0.70)', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')} onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.70)')}>
                    GitHub
                  </a>
                </li>
                <li>
                  <a href="mailto:founders@breno.ai" style={{ color: 'rgba(255, 255, 255, 0.70)', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')} onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.70)')}>
                    founders@breno.ai
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Middle Crossing Horizontal Line: -|------|- */}
          <div
            className="footer-divider-line"
            style={{
              position: 'relative',
              height: '1px',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              margin: '0 -48px',
            }}
          >
            {/* Left Crosshair Intersection */}
            <span
              className="footer-crosshair"
              style={{
                position: 'absolute',
                left: '48px',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                color: 'rgba(255, 255, 255, 0.35)',
                fontSize: '12px',
                lineHeight: 1,
                userSelect: 'none',
                pointerEvents: 'none',
              }}
            >
              +
            </span>
            {/* Right Crosshair Intersection */}
            <span
              className="footer-crosshair"
              style={{
                position: 'absolute',
                right: '48px',
                top: '50%',
                transform: 'translate(50%, -50%)',
                color: 'rgba(255, 255, 255, 0.35)',
                fontSize: '12px',
                lineHeight: 1,
                userSelect: 'none',
                pointerEvents: 'none',
              }}
            >
              +
            </span>
          </div>

          {/* Bottom Bar */}
          <div
            className="footer-bottom-bar"
            style={{
              padding: '32px 32px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
              fontSize: '13px',
              color: 'rgba(255, 255, 255, 0.70)',
            }}
          >
            <div>
              © {currentYear} Breno Technologies, Inc. A product of{' '}
              <a
                href="https://brainerslabs.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'rgba(255, 255, 255, 0.85)', textDecoration: 'underline', transition: 'color 0.2s' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.85)')}
              >
                Brainers Labs
              </a>
              . All rights reserved.
            </div>
            <div style={{ display: 'flex', gap: '24px' }}>
              <Link href="/privacy" style={{ color: 'rgba(255, 255, 255, 0.70)', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.85)')} onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.70)')}>
                Privacy Policy
              </Link>
              <Link href="/website-terms" style={{ color: 'rgba(255, 255, 255, 0.70)', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.85)')} onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.70)')}>
                Terms of Service
              </Link>
            </div>
          </div>

          {/* Bottom Crossing Horizontal Line: -|------|- */}
          <div
            className="footer-divider-line"
            style={{
              position: 'relative',
              height: '1px',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              margin: '0 -48px',
            }}
          >
            {/* Left Crosshair Intersection */}
            <span
              className="footer-crosshair"
              style={{
                position: 'absolute',
                left: '48px',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                color: 'rgba(255, 255, 255, 0.35)',
                fontSize: '12px',
                lineHeight: 1,
                userSelect: 'none',
                pointerEvents: 'none',
              }}
            >
              +
            </span>
            {/* Right Crosshair Intersection */}
            <span
              className="footer-crosshair"
              style={{
                position: 'absolute',
                right: '48px',
                top: '50%',
                transform: 'translate(50%, -50%)',
                color: 'rgba(255, 255, 255, 0.35)',
                fontSize: '12px',
                lineHeight: 1,
                userSelect: 'none',
                pointerEvents: 'none',
              }}
            >
              +
            </span>
          </div>
        </div>
      </div>

      {/* ── Native Section Ambient Gradient (Blends Entire Footer Section) ── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          width: '100%',
          height: '100%',
          background: 'radial-gradient(ellipse 90% 60% at 50% 100%, rgba(75, 123, 255, 0.22) 0%, rgba(75, 123, 255, 0.06) 45%, transparent 75%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* ── Full-Width Footer Logo Shadow Watermark (Touching Bottom, Aspect-Ratio Preserved) ── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-end',
          pointerEvents: 'none',
          userSelect: 'none',
          zIndex: 1,
          overflow: 'hidden',
          lineHeight: 0,
          margin: 0,
          padding: 0,
        }}
      >
        <img
          src="/brand/footer-overlay.png"
          alt=""
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            margin: 0,
            padding: 0,
            verticalAlign: 'bottom',
            objectFit: 'contain',
            objectPosition: 'bottom center',
            opacity: 0.16,
            filter: 'grayscale(100%) contrast(1.1) brightness(0.9)',
            maskImage: 'linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.2) 30%, rgba(0, 0, 0, 0.6) 70%, rgba(0, 0, 0, 0.95) 100%)',
            WebkitMaskImage: 'linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.2) 30%, rgba(0, 0, 0, 0.6) 70%, rgba(0, 0, 0, 0.95) 100%)',
          }}
        />
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .footer-container-box {
            border-left: none !important;
            border-right: none !important;
            width: 100% !important;
          }
          .footer-divider-line {
            margin: 0 !important;
            width: 100% !important;
          }
          .footer-crosshair {
            display: none !important;
          }
          .footer-main-grid {
            display: flex !important;
            flex-direction: column !important;
            padding: 40px 0 !important;
            gap: 36px !important;
            width: 100% !important;
          }
          .footer-brand-col {
            grid-column: auto !important;
            max-width: 100% !important;
          }
          .footer-bottom-bar {
            padding: 24px 0 !important;
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 16px !important;
            width: 100% !important;
          }
        }
      `}</style>
    </footer>
  );
}
