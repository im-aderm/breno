'use client';

import React, { useState } from 'react';

export default function HeroWaitlistForm() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [position, setPosition] = useState<number | null>(null);
  const [focused, setFocused] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@') || !email.includes('.')) {
      setError('Please enter a valid work email');
      return;
    }
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: 'hero-inline' }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit');
      }
      setPosition(data.position || 1);
      setSubmitted(true);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Something went wrong. Please try again.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div
        className="hero-waitlist-success"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '12px 18px',
          borderRadius: '12px',
          background: 'rgba(16, 185, 129, 0.08)',
          border: '1px solid rgba(16, 185, 129, 0.25)',
          color: '#10B981',
          fontSize: '0.95rem',
          fontWeight: 500,
          marginTop: '12px',
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
        <span>Priority spot reserved! #{position || 1} in queue for Cohort 01.</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ width: '100%', maxWidth: '520px', marginTop: '8px' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          background: '#ffffff',
          border: error
            ? '1.5px solid #EF4444'
            : focused
            ? '1.5px solid #0F0F10'
            : '1px solid rgba(0, 0, 0, 0.12)',
          borderRadius: '12px',
          padding: '5px 6px 5px 16px',
          boxShadow: focused
            ? '0 0 0 3px rgba(15, 15, 16, 0.08), 0 4px 20px -2px rgba(0, 0, 0, 0.08)'
            : '0 4px 20px -2px rgba(0, 0, 0, 0.06)',
          transition: 'border-color 0.2s, box-shadow 0.2s',
        }}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke={focused ? '#0F0F10' : '#9CA3AF'}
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
          placeholder="Enter your work email..."
          required
          disabled={loading}
          style={{
            flex: 1,
            border: 'none',
            outline: 'none',
            background: 'transparent',
            color: '#111827',
            fontSize: '15px',
            lineHeight: 1.4,
            minWidth: 0,
          }}
        />
        <button
          type="submit"
          disabled={loading}
          className="button-24 is-black w-button"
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
            backgroundColor: '#0F1117',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.12)',
            transition: 'background-color 0.2s, box-shadow 0.2s',
          }}
          onMouseEnter={(e) => {
            if (!loading) {
              e.currentTarget.style.backgroundColor = '#000000';
              e.currentTarget.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.22)';
            }
          }}
          onMouseLeave={(e) => {
            if (!loading) {
              e.currentTarget.style.backgroundColor = '#0F1117';
              e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.12)';
            }
          }}
        >
          {loading ? (
            <span>Joining...</span>
          ) : (
            <>
              <span>Request Early Access</span>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path d="M3.3335 8H12.6668M12.6668 8L8.66683 4M12.6668 8L8.66683 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </>
          )}
        </button>
      </div>
      {error && (
        <p style={{ color: '#EF4444', fontSize: '12px', marginTop: '6px', textAlign: 'left' }}>
          {error}
        </p>
      )}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '10px' }}>
        <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10B981', display: 'inline-block' }} />
        <span style={{ fontSize: '12px', color: '#6B7280' }}>
          Private Alpha • Batch invitations onboarding weekly
        </span>
      </div>
    </form>
  );
}
