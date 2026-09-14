'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="nav-25_outer-wrap" style={{ position: 'sticky', top: 0, zIndex: 1000, backdropFilter: 'blur(16px)', background: 'rgba(255, 255, 255, 0.85)' }}>
        {/* Announcement Banner */}
        <div id="top-banner" className="navbar_banner is-inside-nav is-go">
          <div className="navbar_banner_content-wrap" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', padding: '8px 16px', background: '#0F1117', color: '#E5E7EB', fontSize: '13px' }}>
            <span style={{ display: 'inline-block', width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10B981' }} />
            <span>Private Alpha applications are now open for select engineering &amp; operations teams.</span>
            <a
              href="#enterprise-waitlist"
              style={{
                color: '#60A5FA',
                fontWeight: 600,
                textDecoration: 'underline',
                marginLeft: '6px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              Request Access →
            </a>
          </div>
        </div>

        {/* Main Navbar Bar */}
        <div className="nav-25_component" style={{ borderBottom: '1px solid rgba(0, 0, 0, 0.06)' }}>
          <div className="page-padding">
            <div
              className="nav-25_container is-container_large"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '14px 0',
                maxWidth: '1280px',
                margin: '0 auto',
              }}
            >
              {/* Logo */}
              <div className="nav-25_left-wrap" style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
                <Link href="/" className="brand-link" style={{ display: 'flex', alignItems: 'center' }}>
                  <img
                    width="130"
                    height="32"
                    alt="Breno Logo"
                    src="/images/header-logo-removebg-preview.png"
                    loading="eager"
                    className="brand_link_logo"
                    style={{ objectFit: 'contain' }}
                  />
                </Link>

                {/* Desktop Anchor Links */}
                <nav className="hide-tablet" style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
                  <a
                    href="#problem-statement"
                    style={{ color: '#4B5563', fontSize: '14px', fontWeight: 500, textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#000000')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#4B5563')}
                  >
                    Problem
                  </a>
                  <a
                    href="#solution"
                    style={{ color: '#4B5563', fontSize: '14px', fontWeight: 500, textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#000000')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#4B5563')}
                  >
                    Platform
                  </a>
                  <a
                    href="#platform"
                    style={{ color: '#4B5563', fontSize: '14px', fontWeight: 500, textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#000000')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#4B5563')}
                  >
                    Capabilities
                  </a>
                  <a
                    href="#security"
                    style={{ color: '#4B5563', fontSize: '14px', fontWeight: 500, textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#000000')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#4B5563')}
                  >
                    Security
                  </a>
                  <a
                    href="#faq"
                    style={{ color: '#4B5563', fontSize: '14px', fontWeight: 500, textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#000000')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#4B5563')}
                  >
                    FAQ
                  </a>
                </nav>
              </div>

              {/* Action Buttons */}
              <div className="nav-25_right-wrap" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <Link
                  href="/login"
                  className="hide-tablet"
                  style={{
                    color: '#4B5563',
                    fontSize: '14px',
                    fontWeight: 500,
                    textDecoration: 'none',
                    padding: '8px 14px',
                    borderRadius: '8px',
                    transition: 'color 0.2s',
                  }}
                >
                  Sign in
                </Link>

                <a
                  href="#enterprise-waitlist"
                  className="button-24 is-black w-button"
                  style={{
                    margin: 0,
                    padding: '8px 18px',
                    fontSize: '14px',
                    borderRadius: '8px',
                    backgroundColor: '#0F1117',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <span>Join Waitlist</span>
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                    <path d="M3.3335 8H12.6668M12.6668 8L8.66683 4M12.6668 8L8.66683 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>

                {/* Mobile Menu Toggle */}
                <button
                  type="button"
                  onClick={() => setMobileOpen(!mobileOpen)}
                  className="hide-desktop"
                  aria-label="Toggle menu"
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '6px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                  }}
                >
                  <span style={{ width: '20px', height: '2px', backgroundColor: '#111827', display: 'block' }} />
                  <span style={{ width: '20px', height: '2px', backgroundColor: '#111827', display: 'block' }} />
                  <span style={{ width: '20px', height: '2px', backgroundColor: '#111827', display: 'block' }} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileOpen && (
          <div
            style={{
              padding: '20px 24px',
              backgroundColor: '#FFFFFF',
              borderBottom: '1px solid rgba(0, 0, 0, 0.08)',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            <a href="#problem-statement" onClick={() => setMobileOpen(false)} style={{ color: '#111827', fontSize: '16px', fontWeight: 500, textDecoration: 'none' }}>
              Problem
            </a>
            <a href="#solution" onClick={() => setMobileOpen(false)} style={{ color: '#111827', fontSize: '16px', fontWeight: 500, textDecoration: 'none' }}>
              Platform
            </a>
            <a href="#platform" onClick={() => setMobileOpen(false)} style={{ color: '#111827', fontSize: '16px', fontWeight: 500, textDecoration: 'none' }}>
              Capabilities
            </a>
            <a href="#security" onClick={() => setMobileOpen(false)} style={{ color: '#111827', fontSize: '16px', fontWeight: 500, textDecoration: 'none' }}>
              Security
            </a>
            <a href="#faq" onClick={() => setMobileOpen(false)} style={{ color: '#111827', fontSize: '16px', fontWeight: 500, textDecoration: 'none' }}>
              FAQ
            </a>
            <div style={{ paddingTop: '8px', borderTop: '1px solid rgba(0, 0, 0, 0.06)' }}>
              <a
                href="#enterprise-waitlist"
                onClick={() => setMobileOpen(false)}
                className="button-24 is-black w-button"
                style={{ width: '100%', textAlign: 'center', justifyContent: 'center' }}
              >
                Join Waitlist
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
