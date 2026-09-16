'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function EnterpriseWaitlistSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [queuePosition, setQueuePosition] = useState<number | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@') || !email.includes('.')) {
      setError('Please enter a valid work email address');
      return;
    }
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: 'waitlist-section' }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to join waitlist');
      }

      setQueuePosition(data.position || 142);
      setSubmitted(true);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Network error. Please try again.';
      setError(message);
    } finally {
      setLoading(false);
    }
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
                  <span className="enterprise-waitlist_badge-title">Breno Alpha</span>
                  <span className="enterprise-waitlist_badge-sep">•</span>
                  <span className="enterprise-waitlist_badge-status">Private Cohort Access</span>
                </div>

                {/* Primary Heading */}
                <h2 className="enterprise-waitlist_heading">
                  Autonomous intelligence, architected for high-velocity teams.
                </h2>

                {/* Body Narrative */}
                <p className="enterprise-waitlist_description">
                  Unify fragmented knowledge, retain institutional context effortlessly,
                  and let autonomous agents execute repetitive tasks with your explicit approval.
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
                            Early Access Spot Reserved
                          </div>
                          <div className="enterprise-waitlist_success-queue">
                            Position: <strong>#{queuePosition || 1} in queue</strong> (Cohort 01)
                          </div>
                        </div>
                      </div>
                      <p className="enterprise-waitlist_success-desc">
                        We have reserved early priority access for <strong>{email}</strong>. As an early cohort member, you will receive onboarding credentials directly from our founding engineering team.
                      </p>
                      <div className="enterprise-waitlist_success-actions">
                        <a href="mailto:founders@breno.ai" className="enterprise-waitlist_demo-link">
                          Want to become a core design partner? Message the founders directly →
                        </a>
                      </div>
                    </div>
                  )}
                </div>

                {/* Pillars */}
                <div className="enterprise-waitlist_pillars">
                  <div className="enterprise-waitlist_pillar-item">
                    <div className="enterprise-waitlist_pillar-icon">🔒</div>
                    <div>
                      <h3 className="enterprise-waitlist_pillar-title">Zero Data Retention</h3>
                      <p className="enterprise-waitlist_pillar-desc">
                        Your data is never used to train base models. Strict local or private VPC isolation.
                      </p>
                    </div>
                  </div>

                  <div className="enterprise-waitlist_pillar-item">
                    <div className="enterprise-waitlist_pillar-icon">⚡</div>
                    <div>
                      <h3 className="enterprise-waitlist_pillar-title">Autonomous Action</h3>
                      <p className="enterprise-waitlist_pillar-desc">
                        Deep context retrieval with human-in-the-loop sign-off before any action executes.
                      </p>
                    </div>
                  </div>

                  <div className="enterprise-waitlist_pillar-item">
                    <div className="enterprise-waitlist_pillar-icon">🛡️</div>
                    <div>
                      <h3 className="enterprise-waitlist_pillar-title">Universal Connectors</h3>
                      <p className="enterprise-waitlist_pillar-desc">
                        Native integrations for Slack, Google Workspace, GitHub, Jira, and Notion.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Early Cohort Assurance */}
                <div className="enterprise-waitlist_proof">
                  <div className="enterprise-waitlist_badge" style={{ margin: 0, padding: '6px 12px' }}>
                    <span className="enterprise-waitlist_badge-dot" style={{ backgroundColor: '#10B981' }} />
                    <span className="enterprise-waitlist_badge-title" style={{ fontSize: '13px' }}>
                      Rolling weekly onboarding • Cohort limited to initial design partners
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: Visual Stage with Monolith & Glass Telemetry */}
              <div className="enterprise-waitlist_visual">
                <div className="enterprise-waitlist_image-wrapper">
                  <Image
                    src="https://nnse8g4vrxaritke.public.blob.vercel-storage.com/images/homepage/breno_enterprise_monolith.jpg"
                    alt="Breno Platform Preview"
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
                        <span>Cohort Rollout</span>
                      </div>
                      <span className="enterprise-waitlist_telemetry-cohort">Cohort 01</span>
                    </div>

                    <div className="enterprise-waitlist_telemetry-body">
                      <div className="enterprise-waitlist_telemetry-metric">
                        <span className="enterprise-waitlist_metric-label">Batch 01 Capacity</span>
                        <div className="enterprise-waitlist_progress-bar">
                          <div className="enterprise-waitlist_progress-fill" style={{ width: '68%' }} />
                        </div>
                        <div className="enterprise-waitlist_metric-footer">
                          <span>Invitations active</span>
                          <strong>Limited batch</strong>
                        </div>
                      </div>

                      <div className="enterprise-waitlist_telemetry-stats">
                        <div className="enterprise-waitlist_stat-box">
                          <span className="enterprise-waitlist_stat-label">Privacy Model</span>
                          <span className="enterprise-waitlist_stat-val">Zero Retention</span>
                        </div>
                        <div className="enterprise-waitlist_stat-box">
                          <span className="enterprise-waitlist_stat-label">Access Type</span>
                          <span className="enterprise-waitlist_stat-val">Private Alpha</span>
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
