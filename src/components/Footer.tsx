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
        backgroundColor: '#0F0F10',
        color: '#9CA3AF',
        padding: '0 0 60px 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="page-padding">
        <div
          className="container-large"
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
            style={{
              position: 'relative',
              height: '1px',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              margin: '0 -48px',
            }}
          >
            {/* Left Crosshair Intersection */}
            <span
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
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '48px',
              padding: '64px 32px',
            }}
          >
            {/* Column 1: Brand & Mission */}
            <div style={{ gridColumn: 'span 2' }}>
              <Link href="/" className="brand-link" style={{ display: 'inline-block', marginBottom: '16px' }}>
                <img
                  width="140"
                  height="34"
                  alt="Breno Logo"
                  src="/images/footer-logo.png"
                  loading="lazy"
                  style={{ objectFit: 'contain' }}
                />
              </Link>
              <p style={{ color: '#9CA3AF', fontSize: '14px', lineHeight: 1.65, maxWidth: '380px', margin: '0 0 20px 0' }}>
                Autonomous intelligence for high-velocity teams. Understands institutional context, preserves commitments, and moves work forward with strict human sign-off.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10B981', display: 'inline-block', boxShadow: '0 0 8px #10B981' }} />
                <span style={{ fontSize: '13px', color: '#D1D5DB' }}>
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
                  <a href="#problem-statement" style={{ color: '#9CA3AF', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')} onMouseLeave={(e) => (e.currentTarget.style.color = '#9CA3AF')}>
                    The Problem
                  </a>
                </li>
                <li>
                  <a href="#solution" style={{ color: '#9CA3AF', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')} onMouseLeave={(e) => (e.currentTarget.style.color = '#9CA3AF')}>
                    Intelligence Platform
                  </a>
                </li>
                <li>
                  <a href="#platform" style={{ color: '#9CA3AF', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')} onMouseLeave={(e) => (e.currentTarget.style.color = '#9CA3AF')}>
                    Core Capabilities
                  </a>
                </li>
                <li>
                  <a href="#security" style={{ color: '#9CA3AF', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')} onMouseLeave={(e) => (e.currentTarget.style.color = '#9CA3AF')}>
                    Security &amp; Architecture
                  </a>
                </li>
                <li>
                  <a href="#faq" style={{ color: '#9CA3AF', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')} onMouseLeave={(e) => (e.currentTarget.style.color = '#9CA3AF')}>
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#waitlist" style={{ color: '#F4F4F5', textDecoration: 'none', fontWeight: 600 }}>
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
                  <Link href="/trust" style={{ color: '#9CA3AF', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')} onMouseLeave={(e) => (e.currentTarget.style.color = '#9CA3AF')}>
                    Trust &amp; Verification
                  </Link>
                </li>
                <li>
                  <Link href="/security" style={{ color: '#9CA3AF', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')} onMouseLeave={(e) => (e.currentTarget.style.color = '#9CA3AF')}>
                    Zero-Training Policy
                  </Link>
                </li>
                <li>
                  <Link href="/breno-for-desktop" style={{ color: '#9CA3AF', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')} onMouseLeave={(e) => (e.currentTarget.style.color = '#9CA3AF')}>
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
                  <a href="https://brainerslabs.com" target="_blank" rel="noopener noreferrer" style={{ color: '#9CA3AF', textDecoration: 'none', transition: 'color 0.2s', display: 'inline-flex', alignItems: 'center', gap: '4px' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')} onMouseLeave={(e) => (e.currentTarget.style.color = '#9CA3AF')}>
                    Brainers Labs ↗
                  </a>
                </li>
                <li>
                  <a href="https://github.com/im-aderm/breno" target="_blank" rel="noopener noreferrer" style={{ color: '#9CA3AF', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')} onMouseLeave={(e) => (e.currentTarget.style.color = '#9CA3AF')}>
                    GitHub
                  </a>
                </li>
                <li>
                  <a href="mailto:founders@breno.ai" style={{ color: '#9CA3AF', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')} onMouseLeave={(e) => (e.currentTarget.style.color = '#9CA3AF')}>
                    founders@breno.ai
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Middle Crossing Horizontal Line: -|------|- */}
          <div
            style={{
              position: 'relative',
              height: '1px',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              margin: '0 -48px',
            }}
          >
            {/* Left Crosshair Intersection */}
            <span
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
            style={{
              padding: '32px 32px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
              fontSize: '13px',
              color: '#6B7280',
            }}
          >
            <div>
              © {currentYear} Breno Technologies, Inc. A product of{' '}
              <a
                href="https://brainerslabs.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#D1D5DB', textDecoration: 'underline', transition: 'color 0.2s' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#D1D5DB')}
              >
                Brainers Labs
              </a>
              . All rights reserved.
            </div>
            <div style={{ display: 'flex', gap: '24px' }}>
              <Link href="/privacy" style={{ color: '#6B7280', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#D1D5DB')} onMouseLeave={(e) => (e.currentTarget.style.color = '#6B7280')}>
                Privacy Policy
              </Link>
              <Link href="/website-terms" style={{ color: '#6B7280', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => (e.currentTarget.style.color = '#D1D5DB')} onMouseLeave={(e) => (e.currentTarget.style.color = '#6B7280')}>
                Terms of Service
              </Link>
            </div>
          </div>

          {/* Bottom Crossing Horizontal Line: -|------|- */}
          <div
            style={{
              position: 'relative',
              height: '1px',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              margin: '0 -48px',
            }}
          >
            {/* Left Crosshair Intersection */}
            <span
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

      {/* ── Majestic Full-Width Breno Display with Bottom-Right Light Gradient ── */}
      <div
        style={{
          width: '100%',
          position: 'relative',
          overflow: 'hidden',
          marginTop: '32px',
          paddingTop: '32px',
          paddingBottom: '0',
          background: 'radial-gradient(ellipse 75% 100% at 100% 100%, rgba(255, 255, 255, 0.16) 0%, rgba(220, 220, 230, 0.05) 40%, transparent 72%)',
        }}
      >
        {/* Architectural 3D Sculpture Silhouette from Reference Image */}
        <img
          src="/images/cta.png"
          alt=""
          aria-hidden="true"
          style={{
            position: 'absolute',
            right: '-2%',
            bottom: '-12%',
            width: '50%',
            maxWidth: '720px',
            height: 'auto',
            objectFit: 'contain',
            objectPosition: 'right bottom',
            opacity: 0.28,
            mixBlendMode: 'screen',
            pointerEvents: 'none',
            userSelect: 'none',
            filter: 'contrast(1.2) brightness(0.92)',
          }}
        />

        {/* Ambient bottom-right specular light beam */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            right: 0,
            bottom: 0,
            width: '400px',
            height: '400px',
            borderRadius: '50%',
            background: 'radial-gradient(circle at 100% 100%, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0.04) 50%, transparent 80%)',
            pointerEvents: 'none',
          }}
        />

        {/* Massive Full-Width Breno Wordmark */}
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-end',
            overflow: 'hidden',
            lineHeight: 0.78,
          }}
        >
          <span
            style={{
              fontSize: 'clamp(5.5rem, 21vw, 20rem)',
              fontWeight: 900,
              letterSpacing: '-0.05em',
              lineHeight: 0.78,
              margin: '0',
              textAlign: 'center',
              whiteSpace: 'nowrap',
              userSelect: 'none',
              pointerEvents: 'none',
              background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.38) 0%, rgba(255, 255, 255, 0.14) 65%, rgba(255, 255, 255, 0.02) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontFamily: 'var(--font-family-base)',
              display: 'block',
              transform: 'translateY(6%)',
            }}
          >
            Breno
          </span>
        </div>
      </div>
    </footer>
  );
}
