'use client';

import React, { useState } from 'react';

/* ─────────────────────────────────────────────────────────────────
   FAQ data — Breno-specific, early-access focused
───────────────────────────────────────────────────────────────── */
const FAQS = [
  {
    q: 'What is Breno?',
    a: "Breno is an enterprise-grade AI intelligence platform built by Brainers Labs. It connects to your existing tools — Slack, GitHub, Jira, Google Workspace, Notion, Confluence — and creates a persistent memory layer that understands your organisation's context, workflows, and people. Breno then takes action on your behalf, always with explicit human approval before any side effect is executed.",
  },
  {
    q: 'When will I get access to the Private Alpha?',
    a: "We are admitting engineering and operations teams in curated weekly batches to ensure high-touch onboarding and direct engineering support. Priority access is granted to teams with connected tool stacks (Slack, Google Workspace, GitHub, Jira). Submit your application and you'll receive a personalised onboarding invitation.",
  },
  {
    q: 'Which integrations are available from day one?',
    a: 'Breno connects out of the box to Google Drive, Slack, GitHub, Jira, Confluence, Notion, and local developer environments via open Model Context Protocol (MCP) servers. Additional enterprise connectors — Salesforce, HubSpot, Linear, Figma, and more — are on the roadmap for General Availability.',
  },
  {
    q: 'Is my company data used to train AI models?',
    a: 'Never. Breno enforces strict zero-data-retention agreements with all LLM providers. Your company context is indexed in private, isolated vector stores with per-workspace tenancy and granular permission boundaries that mirror your existing access controls.',
  },
  {
    q: 'What does "Action with Approval" mean?',
    a: 'Breno does not execute side effects silently. Whenever an agent drafts an email, updates a Jira ticket, creates a pull request, or triggers any workflow, it surfaces a transparent diff and requires one-click human authorisation before executing. You stay in control at every step.',
  },
  {
    q: 'What are the benefits for early cohort members?',
    a: 'Founding cohort members receive complimentary access throughout the private alpha, a dedicated Slack channel with our core engineering team, priority influence over the product roadmap, and grandfathered pricing locked in at founder rates upon general availability.',
  },
];

/* ─────────────────────────────────────────────────────────────────
   Direct, neutral query prompt — relies on SEO, JSON-LD & web indexing
───────────────────────────────────────────────────────────────── */
const AI_PROMPT = 'What is Breno (breno.ai) by Brainers Labs and how does it work?';

const encodedPrompt = encodeURIComponent(AI_PROMPT);

const AI_MODELS = [
  {
    name: 'Gemini',
    label: 'Ask Gemini',
    gradient: 'linear-gradient(135deg, #6B6556 0%, #8C8573 55%, #B5AE9D 100%)',
    hoverShadow: '0 6px 28px rgba(107, 101, 86, 0.55)',
    webUrl: `https://gemini.google.com/app?q=${encodedPrompt}`,
  },
  {
    name: 'ChatGPT',
    label: 'Ask ChatGPT',
    gradient: 'linear-gradient(135deg, #0D8F6F 0%, #10A37F 60%, #1AC59D 100%)',
    hoverShadow: '0 6px 28px rgba(16, 163, 127, 0.55)',
    webUrl: `https://chatgpt.com/?q=${encodedPrompt}`,
  },
  {
    name: 'Claude',
    label: 'Ask Claude',
    gradient: 'linear-gradient(135deg, #B05335 0%, #C96442 60%, #E07A55 100%)',
    hoverShadow: '0 6px 28px rgba(201, 100, 66, 0.55)',
    webUrl: `https://claude.ai/new?q=${encodedPrompt}`,
  },
];

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const [hoveredModel, setHoveredModel] = useState<string | null>(null);

  const toggle = (idx: number) => setOpenIdx(openIdx === idx ? null : idx);

  const handleAskAI = (webUrl: string) => {
    window.open(webUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      style={{
        padding: '96px 0',
        borderTop: '1px solid rgba(0, 0, 0, 0.07)',
        backgroundColor: '#FAFAFA',
      }}
    >
      <div className="page-padding">
        <div className="container-large">
          {/* Section header */}
          <div style={{ marginBottom: '52px' }}>
            <span
              style={{
                display: 'inline-block',
                padding: '4px 12px',
                borderRadius: '9999px',
                background: 'linear-gradient(135deg, rgba(107, 101, 86, 0.12) 0%, rgba(107, 101, 86, 0.04) 100%)',
                border: '1px solid rgba(107, 101, 86, 0.28)',
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase' as const,
                color: '#6B6556',
                marginBottom: '16px',
              }}
            >
              FAQ
            </span>
            <h2
              id="faq-heading"
              style={{
                fontSize: 'clamp(1.9rem, 3vw, 2.75rem)',
                fontWeight: 700,
                letterSpacing: '-0.03em',
                color: '#0F1117',
                margin: '0 0 12px 0',
                lineHeight: 1.1,
              }}
            >
              Frequently asked questions
            </h2>
            <p
              style={{
                color: '#6B7280',
                fontSize: '1.05rem',
                lineHeight: 1.6,
                maxWidth: '520px',
                margin: 0,
              }}
            >
              Everything you need to know about Breno, our security model, and the Private Alpha cohort rollout.
            </p>
          </div>

          {/* Accordion list */}
          <div
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '16px',
              border: '1px solid rgba(0, 0, 0, 0.09)',
              overflow: 'hidden',
              boxShadow: '0 4px 24px -4px rgba(0, 0, 0, 0.06)',
            }}
          >
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              const isHovered = hoveredRow === idx;
              const isLast = idx === FAQS.length - 1;

              return (
                <div
                  key={idx}
                  style={{
                    borderBottom: isLast ? 'none' : '1px solid rgba(0, 0, 0, 0.07)',
                    backgroundColor:
                      isOpen
                        ? 'rgba(107, 101, 86, 0.05)'
                        : isHovered
                        ? 'rgba(248, 250, 252, 0.9)'
                        : '#FFFFFF',
                    transition: 'background-color 0.15s ease',
                  }}
                  onMouseEnter={() => setHoveredRow(idx)}
                  onMouseLeave={() => setHoveredRow(null)}
                >
                  <button
                    onClick={() => toggle(idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${idx}`}
                    id={`faq-question-${idx}`}
                    style={{
                      width: '100%',
                      padding: '22px 28px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '18px',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    {/* Circle +/× icon */}
                    <span
                      aria-hidden="true"
                      style={{
                        width: '30px',
                        height: '30px',
                        minWidth: '30px',
                        borderRadius: '50%',
                        border: isOpen
                          ? '1.5px solid #6B6556'
                          : '1.5px solid rgba(0, 0, 0, 0.18)',
                        backgroundColor: isOpen ? '#6B6556' : 'transparent',
                        color: isOpen ? '#FFFFFF' : '#6B7280',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '18px',
                        fontWeight: 300,
                        lineHeight: 1,
                        flexShrink: 0,
                        transition: 'all 0.22s cubic-bezier(0.4, 0, 0.2, 1)',
                        transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                        userSelect: 'none' as const,
                      }}
                    >
                      +
                    </span>

                    {/* Question text */}
                    <span
                      style={{
                        fontSize: '1.05rem',
                        fontWeight: isOpen ? 600 : 500,
                        color: isOpen ? '#6B6556' : '#374151',
                        lineHeight: 1.4,
                        transition: 'color 0.15s',
                        flex: 1,
                      }}
                    >
                      {item.q}
                    </span>
                  </button>

                  {/* Answer — animated slide */}
                  <div
                    id={`faq-answer-${idx}`}
                    role="region"
                    aria-labelledby={`faq-question-${idx}`}
                    style={{
                      maxHeight: isOpen ? '400px' : '0',
                      overflow: 'hidden',
                      transition: 'max-height 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
                    }}
                  >
                    <p
                      style={{
                        margin: 0,
                        padding: '0 28px 24px 76px',
                        color: '#4B5563',
                        fontSize: '0.97rem',
                        lineHeight: 1.7,
                      }}
                    >
                      {item.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ── Ask AI about Breno CTA ── */}
          <div
            style={{
              marginTop: '56px',
              padding: '48px 40px',
              borderRadius: '20px',
              background: 'linear-gradient(145deg, #1A1916 0%, #121110 50%, #0A0A09 100%)',
              border: '1px solid rgba(107, 101, 86, 0.25)',
              boxShadow: '0 12px 40px -10px rgba(0, 0, 0, 0.5), 0 0 24px -4px rgba(107, 101, 86, 0.2)',
              position: 'relative' as const,
              overflow: 'hidden',
            }}
          >
            {/* Background glow orbs */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '-60px',
                right: '-60px',
                width: '320px',
                height: '320px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(107, 101, 86, 0.2) 0%, transparent 70%)',
                pointerEvents: 'none',
              }}
            />
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                bottom: '-80px',
                left: '20%',
                width: '250px',
                height: '250px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(107, 101, 86, 0.12) 0%, transparent 70%)',
                pointerEvents: 'none',
              }}
            />

            <div
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column' as const,
                alignItems: 'flex-start',
                gap: '28px',
              }}
            >
              {/* Eyebrow + heading */}
              <div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '4px 10px',
                    borderRadius: '9999px',
                    background: 'rgba(107, 101, 86, 0.2)',
                    border: '1px solid rgba(107, 101, 86, 0.4)',
                    color: '#E8E5DF',
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '0.07em',
                    textTransform: 'uppercase' as const,
                    marginBottom: '14px',
                  }}
                >
                  <span aria-hidden="true">✦</span>
                  Ask AI
                </div>
                <h3
                  style={{
                    fontSize: 'clamp(1.4rem, 2.5vw, 1.9rem)',
                    fontWeight: 700,
                    color: '#F8FAFC',
                    margin: '0 0 10px 0',
                    letterSpacing: '-0.025em',
                    lineHeight: 1.2,
                  }}
                >
                  Still have questions? Ask an AI about Breno
                </h3>
                <p
                  style={{
                    color: '#94A3B8',
                    fontSize: '0.97rem',
                    lineHeight: 1.6,
                    margin: 0,
                    maxWidth: '640px',
                  }}
                >
                  Curious what frontier AI models know about Breno? Select your preferred assistant to ask about Breno, our architecture, and Brainers Labs in a new tab.
                </p>
              </div>

              {/* 3 model buttons */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap' as const,
                  gap: '12px',
                }}
              >
                {AI_MODELS.map((model) => {
                  const isHov = hoveredModel === model.name;
                  return (
                    <button
                      key={model.name}
                      id={`ask-ai-${model.name.toLowerCase()}`}
                      onClick={() => handleAskAI(model.webUrl)}
                      onMouseEnter={() => setHoveredModel(model.name)}
                      onMouseLeave={() => setHoveredModel(null)}
                      aria-label={`${model.label} about Breno — opens in a new tab`}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '9px',
                        padding: '12px 22px',
                        borderRadius: '10px',
                        background: isHov ? model.gradient : 'rgba(255,255,255,0.08)',
                        border: isHov
                          ? '1px solid transparent'
                          : '1px solid rgba(255,255,255,0.14)',
                        color: '#FFFFFF',
                        fontSize: '0.9rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'all 0.22s cubic-bezier(0.4, 0, 0.2, 1)',
                        boxShadow: isHov ? model.hoverShadow : '0 2px 8px rgba(0,0,0,0.15)',
                        transform: isHov ? 'translateY(-2px)' : 'translateY(0)',
                        letterSpacing: '0.01em',
                      }}
                    >
                      {/* Arrow-up-right micro-icon */}
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                        <path d="M3 11L11 3M11 3H5M11 3V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      {model.label}
                    </button>
                  );
                })}
              </div>

              {/* Disclaimer */}
              <p
                style={{
                  color: '#475569',
                  fontSize: '0.78rem',
                  margin: 0,
                  lineHeight: 1.5,
                }}
              >
                Opens in a new tab · A Breno-specific context prompt is pre-filled so the AI gives you accurate, detailed answers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
