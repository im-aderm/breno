'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function EnterpriseWaitlistSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@') || !email.includes('.')) {
      setError('Please enter a valid work email address');
      return;
    }
    setError('');
    setLoading(true);
    // Smooth simulation of instant registration
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <section id="enterprise-waitlist" className="section_enterprise_waitlist">
      <div className="page-padding">
        <div className="container-large is-bordered-inline">
          <div className="enterprise-waitlist_card">
            {/* Ambient Radial Spotlight */}
            <div className="enterprise-waitlist_spotlight" aria-hidden="true" />

            <div className="enterprise-waitlist_grid">
              {/* Left Column: Messaging, Form & Trust */}
              <div className="enterprise-waitlist_content">
                {/* Meta Badge */}
                <div className="enterprise-waitlist_badge">
                  <span className="enterprise-waitlist_badge-dot" />
                  <span className="enterprise-waitlist_badge-title">Breno Enterprises</span>
                  <span className="enterprise-waitlist_badge-sep">•</span>
                  <span className="enterprise-waitlist_badge-status">Private Alpha Cohort</span>
                </div>

                {/* Primary Heading */}
                <h2 className="enterprise-waitlist_heading">
                  Autonomous intelligence, architected for the modern enterprise.
                </h2>

                {/* Body Narrative */}
                <p className="enterprise-waitlist_description">
                  Unify institutional knowledge across your fragmented stack, eliminate repetitive manual workflows,
                  and empower teams with verified, human-approved AI execution.
                </p>

                {/* Interactive Waitlist Form / Confirmation */}
                <div className="enterprise-waitlist_action-wrap">
                  {!submitted ? (
                    <form onSubmit={handleSubmit} className="enterprise-waitlist_form">
                      <div className="enterprise-waitlist_input-group">
                        <div className="enterprise-waitlist_input-wrapper">
                          <svg
                            className="enterprise-waitlist_mail-icon"
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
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
                            placeholder="Enter your work email..."
                            className="enterprise-waitlist_input"
                            required
                            disabled={loading}
                          />
                        </div>
                        <button
                          type="submit"
                          disabled={loading}
                          className="enterprise-waitlist_submit-btn"
                        >
                          {loading ? (
                            <span className="enterprise-waitlist_loading-spinner" />
                          ) : (
                            <>
                              <span>Request Priority Access</span>
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 16 16"
                                fill="none"
                                className="enterprise-waitlist_arrow-icon"
                              >
                                <path
                                  d="M3.3335 8H12.6668M12.6668 8L8.66683 4M12.6668 8L8.66683 12"
                                  stroke="currentColor"
                                  strokeWidth="1.8"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </>
                          )}
                        </button>
                      </div>
                      {error && <p className="enterprise-waitlist_error-msg">{error}</p>}
                    </form>
                  ) : (
                    <div className="enterprise-waitlist_success-box">
                      <div className="enterprise-waitlist_success-header">
                        <div className="enterprise-waitlist_success-icon">
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </div>
                        <div>
                          <div className="enterprise-waitlist_success-title">
                            Priority Reservation Confirmed
                          </div>
                          <div className="enterprise-waitlist_success-queue">
                            Spot reserved: <strong>#418 in queue</strong> (Cohort 1)
                          </div>
                        </div>
                      </div>
                      <p className="enterprise-waitlist_success-desc">
                        We have reserved early enterprise access for <strong>{email}</strong>. Our enterprise team will reach out with onboarding credentials before the cohort opens.
                      </p>
                      <div className="enterprise-waitlist_success-actions">
                        <Link href="/get-a-demo" className="enterprise-waitlist_demo-link">
                          Need immediate custom onboarding? Talk to Enterprise Sales →
                        </Link>
                      </div>
                    </div>
                  )}
                </div>

                {/* Enterprise Highlights / Pillars */}
                <div className="enterprise-waitlist_pillars">
                  <div className="enterprise-waitlist_pillar-item">
                    <div className="enterprise-waitlist_pillar-icon">🔒</div>
                    <div>
                      <h3 className="enterprise-waitlist_pillar-title">Zero Data Retention</h3>
                      <p className="enterprise-waitlist_pillar-desc">
                        Strict isolation, SOC 2 Type II compliant &amp; VPC deployable.
                      </p>
                    </div>
                  </div>

                  <div className="enterprise-waitlist_pillar-item">
                    <div className="enterprise-waitlist_pillar-icon">⚡</div>
                    <div>
                      <h3 className="enterprise-waitlist_pillar-title">Autonomous Action</h3>
                      <p className="enterprise-waitlist_pillar-desc">
                        Multi-step workflows with granular human authorization.
                      </p>
                    </div>
                  </div>

                  <div className="enterprise-waitlist_pillar-item">
                    <div className="enterprise-waitlist_pillar-icon">🛡️</div>
                    <div>
                      <h3 className="enterprise-waitlist_pillar-title">Universal Connectors</h3>
                      <p className="enterprise-waitlist_pillar-desc">
                        Syncs instantly with Slack, Notion, GitHub, and Jira.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Social Proof */}
                <div className="enterprise-waitlist_proof">
                  <div className="enterprise-waitlist_avatar-stack">
                    <span className="enterprise-waitlist_avatar" style={{ backgroundColor: '#2E3038' }}>JD</span>
                    <span className="enterprise-waitlist_avatar" style={{ backgroundColor: '#1E2538' }}>SK</span>
                    <span className="enterprise-waitlist_avatar" style={{ backgroundColor: '#282333' }}>AL</span>
                    <span className="enterprise-waitlist_avatar" style={{ backgroundColor: '#2B2B2B' }}>+1.4k</span>
                  </div>
                  <span className="enterprise-waitlist_proof-text">
                    Joined by <strong>1,420+ enterprise engineering &amp; operations leaders</strong>
                  </span>
                </div>
              </div>

              {/* Right Column: Visual Stage with Monolith & Glass Telemetry */}
              <div className="enterprise-waitlist_visual">
                <div className="enterprise-waitlist_image-wrapper">
                  <Image
                    src="/images/homepage/breno_enterprise_monolith.jpg"
                    alt="Breno Enterprises Monolith"
                    width={1120}
                    height={700}
                    className="enterprise-waitlist_image"
                    priority
                  />

                  {/* Glassmorphic Telemetry Card */}
                  <div className="enterprise-waitlist_telemetry">
                    <div className="enterprise-waitlist_telemetry-header">
                      <div className="enterprise-waitlist_telemetry-status">
                        <span className="enterprise-waitlist_pulse-ring" />
                        <span className="enterprise-waitlist_status-dot" />
                        <span>Live Cohort Status</span>
                      </div>
                      <span className="enterprise-waitlist_telemetry-cohort">Cohort 01</span>
                    </div>

                    <div className="enterprise-waitlist_telemetry-body">
                      <div className="enterprise-waitlist_telemetry-metric">
                        <span className="enterprise-waitlist_metric-label">Alpha Allocation</span>
                        <div className="enterprise-waitlist_progress-bar">
                          <div className="enterprise-waitlist_progress-fill" style={{ width: '74.6%' }} />
                        </div>
                        <div className="enterprise-waitlist_metric-footer">
                          <span>112 seats claimed</span>
                          <strong>38 seats remaining</strong>
                        </div>
                      </div>

                      <div className="enterprise-waitlist_telemetry-stats">
                        <div className="enterprise-waitlist_stat-box">
                          <span className="enterprise-waitlist_stat-label">Security Protocol</span>
                          <span className="enterprise-waitlist_stat-val">SOC 2 / ISO27001</span>
                        </div>
                        <div className="enterprise-waitlist_stat-box">
                          <span className="enterprise-waitlist_stat-label">Deployment</span>
                          <span className="enterprise-waitlist_stat-val">Hybrid / Cloud VPC</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
