'use client';

import React, { useState, useEffect } from 'react';

export default function HeroWaitlistForm({ source = 'hero-inline' }: { source?: string }) {
  const [email, setEmail] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [alreadyExists, setAlreadyExists] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(false);

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowModal(false);
    };
    if (showModal) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [showModal]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@') || !email.includes('.')) {
      setError('Please enter a valid work email');
      return;
    }
    const currentEmail = email.trim().toLowerCase();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: currentEmail, source }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit');
      }
      setAlreadyExists(Boolean(data.alreadyExists));
      setSubmittedEmail(currentEmail);
      setShowModal(true);
      setEmail('');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Something went wrong. Please try again.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="hero-waitlist-form" style={{ width: '100%', maxWidth: '520px', marginTop: '8px' }}>
        <div
          className="hero-waitlist-input-box"
          style={{
            display: 'flex',
            alignItems: 'center',
            background: '#ffffff',
            border: error
              ? '1.5px solid #EF4444'
              : focused
              ? '1.5px solid #2457D6'
              : '1px solid rgba(36, 87, 214, 0.18)',
            borderRadius: '12px',
            padding: '5px 6px 5px 16px',
            boxShadow: focused
              ? '0 0 0 3px rgba(75, 123, 255, 0.15), 0 4px 20px -2px rgba(10, 16, 32, 0.08)'
              : '0 4px 20px -2px rgba(10, 16, 32, 0.06)',
            transition: 'border-color 0.2s, box-shadow 0.2s',
          }}
        >
          <div className="hero-waitlist-input-wrap" style={{ display: 'flex', alignItems: 'center', flex: 1, minWidth: 0 }}>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke={focused ? '#2457D6' : '#596273'}
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ marginRight: '10px', flexShrink: 0, transition: 'stroke 0.2s' }}
            >
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder="you.com" aria-label="Work email" autoComplete="email" inputMode="email"
              required
              disabled={loading}
              style={{
                width: '100%',
                border: 'none',
                outline: 'none',
                background: 'transparent',
                color: '#0D1320',
                fontSize: '15px',
                lineHeight: 1.4,
                minWidth: 0,
              }}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="button-24 is-black w-button hero-waitlist-btn"
            style={{
              margin: 0,
              padding: '10px 20px',
              fontSize: '14px',
              borderRadius: '8px',
              whiteSpace: 'nowrap',
              cursor: loading ? 'not-allowed' : 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: '#2457D6',
              boxShadow: '0 2px 8px rgba(36, 87, 214, 0.22)',
              transition: 'all 0.2s ease',
              flexShrink: 0,
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                e.currentTarget.style.backgroundColor = '#2457D6';
                e.currentTarget.style.boxShadow = '0 4px 16px rgba(75, 123, 255, 0.32)';
              }
            }}
            onMouseLeave={(e) => {
              if (!loading) {
                e.currentTarget.style.backgroundColor = '#2457D6';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(36, 87, 214, 0.18)';
              }
            }}
          >
            {loading ? (
              <span>Submitting...</span>
            ) : (
              <>
                <span>Request alpha access</span>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <path d="M3.3335 8H12.6668M12.6668 8L8.66683 4M12.6668 8L8.66683 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </>
            )}
          </button>
        </div>
        {error && (
          <p role="alert" aria-live="polite" style={{ color: '#EF4444', fontSize: '12px', marginTop: '6px', textAlign: 'left' }}>
            {error}
          </p>
        )}
        <div className="hero-waitlist-batch-note" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '10px' }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#2457D6', display: 'inline-block' }} />
          <span style={{ fontSize: '12px', fontWeight: 600, color: '#000000' }}>
            Request private-alpha updates. Submitting the form does not confirm access.
          </span>
        </div>

        <style dangerouslySetInnerHTML={{ __html: `
          @media (max-width: 640px) {
            .hero-waitlist-form {
              width: 100% !important;
              max-width: 100% !important;
              margin-left: auto !important;
              margin-right: auto !important;
            }
            .hero-waitlist-input-box {
              flex-direction: column !important;
              background: transparent !important;
              border: none !important;
              box-shadow: none !important;
              padding: 0 !important;
              gap: 10px !important;
              width: 100% !important;
            }
            .hero-waitlist-input-wrap {
              width: 100% !important;
              background: #ffffff !important;
              border-radius: 12px !important;
              padding: 13px 16px !important;
              border: 1px solid rgba(226, 231, 239, 0.95) !important;
              box-shadow: 0 4px 16px -2px rgba(10, 16, 32, 0.06) !important;
              box-sizing: border-box !important;
            }
            .hero-waitlist-btn {
              width: 100% !important;
              justify-content: center !important;
              padding: 14px 20px !important;
              font-size: 15px !important;
              border-radius: 12px !important;
              box-sizing: border-box !important;
            }
            .hero-waitlist-batch-note {
              justify-content: center !important;
              text-align: center !important;
            }
          }
          @media (min-width: 641px) and (max-width: 768px) {
            .hero-waitlist-form {
              width: 100% !important;
              max-width: 520px !important;
              margin-left: auto !important;
              margin-right: auto !important;
            }
            .hero-waitlist-batch-note {
              justify-content: center !important;
              text-align: center !important;
            }
          }
          @keyframes brenoFadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes brenoScaleUp {
            from { opacity: 0; transform: scale(0.95) translateY(8px); }
            to { opacity: 1; transform: scale(1) translateY(0); }
          }
        ` }} />
      </form>

      {/* ================= SUCCESS / ALREADY REGISTERED MODAL POPUP (LIGHT BG) ================= */}
      {showModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="waitlist-popup-title"
          onClick={() => setShowModal(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            backgroundColor: 'rgba(0, 0, 0, 0.45)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            animation: 'brenoFadeIn 0.2s ease-out',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: '#FFFFFF',
              color: '#0D1320',
              borderRadius: '20px',
              border: '1px solid rgba(10, 16, 32, 0.08)',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.18), 0 0 0 1px rgba(10, 16, 32, 0.04)',
              padding: '36px 32px',
              maxWidth: '440px',
              width: '100%',
              textAlign: 'center',
              position: 'relative',
              animation: 'brenoScaleUp 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Close Button */}
            <button
              onClick={() => setShowModal(false)}
              aria-label="Close"
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                background: 'rgba(10, 16, 32, 0.04)',
                border: 'none',
                color: '#596273',
                borderRadius: '50%',
                width: '32px',
                height: '32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                fontSize: '16px',
                transition: 'all 0.15s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#0D1320';
                e.currentTarget.style.background = 'rgba(10, 16, 32, 0.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#596273';
                e.currentTarget.style.background = 'rgba(10, 16, 32, 0.04)';
              }}
            >
              ✕
            </button>

            {/* Status Icon Circle */}
            {alreadyExists ? (
              <div
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(75, 123, 255, 0.12)',
                  border: '1.5px solid rgba(75, 123, 255, 0.35)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 20px auto',
                  color: '#2457D6',
                }}
              >
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              </div>
            ) : (
              <div
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  backgroundColor: '#ECFDF5',
                  border: '1.5px solid #A7F3D0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 20px auto',
                  color: '#059669',
                  boxShadow: '0 4px 12px rgba(16, 185, 129, 0.15)',
                }}
              >
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
            )}

            {/* Popup Title */}
            <h3
              id="waitlist-popup-title"
              style={{
                fontSize: '1.45rem',
                fontWeight: 700,
                color: '#0D1320',
                margin: '0 0 10px 0',
                letterSpacing: '-0.025em',
              }}
            >
              {alreadyExists ? 'Request already received' : 'Request received'}
            </h3>

            {/* Popup Description */}
            <p
              style={{
                color: '#596273',
                fontSize: '0.95rem',
                lineHeight: 1.6,
                margin: '0 0 26px 0',
              }}
            >
              {alreadyExists ? (
                <>
                  A request from <strong style={{ color: '#0D1320' }}>{submittedEmail}</strong> is already on the early-access list. Access is not confirmed; Brainers Labs will share updates as the alpha develops.
                </>
              ) : (
                <>
                  We received your early-access request for <strong style={{ color: '#0D1320' }}>{submittedEmail}</strong>. Brainers Labs will share updates as the private alpha develops. Submitting a request does not confirm access.
                </>
              )}
            </p>

            {/* Dismiss Button */}
            <button
              onClick={() => setShowModal(false)}
              style={{
                width: '100%',
                padding: '13px 20px',
                borderRadius: '10px',
                backgroundColor: '#2457D6',
                color: '#FFFFFF',
                fontSize: '14px',
                fontWeight: 600,
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#2457D6';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#2457D6';
                e.currentTarget.style.transform = 'none';
              }}
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
}
