'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Problem', href: '#problem-statement' },
    { label: 'Platform', href: '#solution' },
    { label: 'Capabilities', href: '#platform' },
    { label: 'Security', href: '#security' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        backgroundColor: isScrolled ? 'rgba(245, 247, 250, 0.97)' : 'rgba(245, 247, 250, 0.94)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: isScrolled ? '1px solid var(--breno-border)' : '1px solid rgba(226, 231, 239, 0.72)',
        transition: 'all 0.25s ease',
      }}
    >
      <div className="page-padding">
        <div
          className="container-large"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '72px',
          }}
        >
          {/* Brand Logo */}
          <Link
            href="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              textDecoration: 'none',
              gap: '10px',
            }}
          >
            <img
              src="/brand/header-logo.png"
              alt="Breno Logo"
              width="132"
              height="32"
              style={{
                height: '30px',
                width: 'auto',
                objectFit: 'contain',
                display: 'block',
              }}
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Main Navigation"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '32px',
            }}
            className="hide-mobile-tablet"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                style={{
                  color: 'var(--breno-text-secondary)',
                  fontSize: '14px',
                  fontWeight: 500,
                  textDecoration: 'none',
                  letterSpacing: '-0.01em',
                  transition: 'color 0.18s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#2457D6')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--breno-text-secondary)')}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
            }}
          >
            {/* Status Pill */}
            <div
              className="hide-mobile-tablet"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 12px',
                borderRadius: '9999px',
                backgroundColor: 'var(--breno-surface-soft)',
                border: '1px solid var(--breno-border)',
                fontSize: '12px',
                fontWeight: 500,
                color: 'var(--breno-text-secondary)',
                userSelect: 'none',
              }}
            >
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  backgroundColor: '#4B7BFF',
                  boxShadow: '0 0 8px rgba(75, 123, 255, 0.28)',
                }}
              />
              Private Alpha
            </div>

            {/* Primary CTA */}
            <a
              href="#waitlist"
              className="header-request-access-btn"
              style={{
                margin: 0,
                padding: '9px 18px',
                fontSize: '13.5px',
                fontWeight: 600,
                borderRadius: '8px',
                whiteSpace: 'nowrap',
                alignItems: 'center',
                gap: '6px',
                backgroundColor: '#2457D6',
                color: '#FFFFFF',
                boxShadow: '0 2px 8px rgba(36, 87, 214, 0.22)',
                transition: 'all 0.2s ease',
                textDecoration: 'none',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#2457D6';
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.boxShadow = '0 4px 16px rgba(75, 123, 255, 0.28)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#2457D6';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(36, 87, 214, 0.22)';
              }}
            >
              Join the private alpha
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" style={{ marginLeft: '2px' }}>
                <path d="M3.3335 8H12.6668M12.6668 8L8.66683 4M12.6668 8L8.66683 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="mobile-menu-toggle"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
              style={{
                background: 'none',
                border: '1px solid rgba(36, 87, 214, 0.22)',
                borderRadius: '8px',
                padding: '8px',
                cursor: 'pointer',
                color: 'var(--breno-text)',
              }}
            >
              {mobileMenuOpen ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div
            style={{
              padding: '16px 0 24px 0',
              borderTop: '1px solid var(--breno-border)',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
            className="mobile-dropdown-menu"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  color: 'var(--breno-text)',
                  fontSize: '16px',
                  fontWeight: 500,
                  textDecoration: 'none',
                  padding: '8px 4px',
                }}
              >
                {link.label}
              </a>
            ))}
            <div style={{ paddingTop: '8px' }}>
              <a
                href="#waitlist"
                onClick={() => setMobileMenuOpen(false)}
                className="button-24 is-black w-button"
                style={{
                  width: '100%',
                  textAlign: 'center',
                  padding: '12px',
                  backgroundColor: '#2457D6',
                  color: '#FFFFFF',
                  borderRadius: '8px',
                  display: 'block',
                  textDecoration: 'none',
                  fontWeight: 600,
                }}
              >
                Request Access →
              </a>
            </div>
          </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .mobile-menu-toggle {
          display: none;
        }
        .header-request-access-btn {
          display: inline-flex;
        }
        @media screen and (max-width: 840px) {
          .hide-mobile-tablet,
          header .hide-mobile-tablet {
            display: none !important;
          }
          .header-request-access-btn,
          a.header-request-access-btn,
          header .header-request-access-btn,
          .button-24.header-request-access-btn,
          .button-24:not(.is-link):not(.is-secondary).header-request-access-btn {
            display: none !important;
          }
          .mobile-menu-toggle {
            display: inline-flex !important;
            align-items: center;
            justify-content: center;
          }
        }
      ` }} />
    </header>
  );
}
