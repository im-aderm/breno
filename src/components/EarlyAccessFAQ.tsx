'use client';

import React, { useState } from 'react';

const FAQS = [
  {
    question: 'When will I receive access to the Private Alpha?',
    answer:
      'We are admitting teams in curated weekly batches to ensure high-touch onboarding and direct engineering support. Priority access is granted to active teams with connected tool stacks (Slack, Google Workspace, GitHub, Jira).',
  },
  {
    question: 'What integrations are available on day one?',
    answer:
      'Breno connects seamlessly to Google Drive, Slack, GitHub, Jira, Confluence, Notion, and local developer environments via open Model Context Protocol (MCP) servers.',
  },
  {
    question: 'Is my data used to train AI models?',
    answer:
      'Never. We enforce strict zero-data-retention agreements with LLM providers. Your company context is indexed in private vector stores with isolated tenancy and granular permission boundaries.',
  },
  {
    question: 'What does "Action with Approval" mean?',
    answer:
      'Breno does not execute side effects silently. Whenever an agent drafts an email, updates a Jira ticket, or commits a workflow change, it surfaces a transparent diff and requires one-click human authorization before executing.',
  },
  {
    question: 'What are the benefits for early cohort members?',
    answer:
      'Initial cohort members receive complimentary access throughout the private alpha, direct Slack/Discord access to our core engineering team, and grandfathered pricing upon general availability.',
  },
];

export default function EarlyAccessFAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="section_early_faq" style={{ padding: '96px 0', borderTop: '1px solid rgba(0, 0, 0, 0.08)' }}>
      <div className="page-padding">
        <div className="container-large is-bordered-inline" style={{ maxWidth: '960px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span
              style={{
                display: 'inline-block',
                padding: '4px 12px',
                borderRadius: '9999px',
                backgroundColor: 'rgba(0, 0, 0, 0.05)',
                fontSize: '12px',
                fontWeight: 600,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                color: '#4B5563',
                marginBottom: '12px',
              }}
            >
              Early Access Details
            </span>
            <h2
              style={{
                fontSize: '2.5rem',
                fontWeight: 600,
                letterSpacing: '-0.025em',
                color: '#0F1117',
                margin: 0,
              }}
            >
              Frequently Asked Questions
            </h2>
            <p style={{ color: '#6B7280', fontSize: '1.1rem', marginTop: '12px', maxWidth: '560px', margin: '12px auto 0' }}>
              Everything you need to know about the Breno Private Alpha, security model, and cohort rollouts.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={idx}
                  style={{
                    borderRadius: '16px',
                    border: '1px solid rgba(0, 0, 0, 0.08)',
                    backgroundColor: isOpen ? '#FFFFFF' : '#FAFAFA',
                    boxShadow: isOpen ? '0 10px 30px -10px rgba(0, 0, 0, 0.06)' : 'none',
                    transition: 'all 0.2s ease',
                    overflow: 'hidden',
                  }}
                >
                  <button
                    onClick={() => toggle(idx)}
                    style={{
                      width: '100%',
                      padding: '24px 28px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <span style={{ fontSize: '1.1rem', fontWeight: 600, color: '#111827', paddingRight: '20px' }}>
                      {item.question}
                    </span>
                    <span
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        backgroundColor: isOpen ? '#111827' : 'rgba(0, 0, 0, 0.06)',
                        color: isOpen ? '#FFFFFF' : '#4B5563',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '16px',
                        flexShrink: 0,
                        transition: 'all 0.2s',
                        transform: isOpen ? 'rotate(45deg)' : 'none',
                      }}
                    >
                      +
                    </span>
                  </button>
                  {isOpen && (
                    <div style={{ padding: '0 28px 24px 28px', color: '#4B5563', fontSize: '1rem', lineHeight: 1.65 }}>
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
