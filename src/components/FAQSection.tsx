'use client';

import React, { useState } from 'react';

/* ─────────────────────────────────────────────────────────────────
   FAQ data - Breno-specific, early-access focused
───────────────────────────────────────────────────────────────── */
const FAQS = [
  { q: 'What is Breno AI?', a: 'Breno AI is an intelligence platform being built by Brainers Labs. It is designed to help individuals and organizations preserve important knowledge, understand context over time, and carry that context across tools and AI workflows.' },
  { q: 'Who is Breno for?', a: 'Breno is currently focused on teams and organizations whose important knowledge is spread across conversations, documents, decisions, and people. The private alpha is helping shape the product for these workflows.' },
  { q: 'What stage is the product at?', a: 'Breno AI is currently in private alpha. Access is limited while the product is being developed and evaluated. Join the waitlist to contact Brainers Labs about access.' },
  { q: 'Which integrations are available?', a: 'Integrations with the tools organizations already use are part of the product direction and are in development. Contact Brainers Labs for current alpha capabilities; this site does not represent any named integration as generally available.' },
  { q: 'What can I use today?', a: 'Breno is in private alpha, with no generally available release. Visitors can request access updates on this site; alpha capabilities are limited and may change. Contact Brainers Labs for details on what is available to alpha participants.' },
  { q: 'How does Breno relate to Brainers Labs?', a: 'Brainers Labs is the company building Breno AI. Breno AI is a product by Brainers Labs.' },
];

/* ─────────────────────────────────────────────────────────────────
   Direct, neutral query prompt - relies on SEO, JSON-LD & web indexing
───────────────────────────────────────────────────────────────── */
const AI_PROMPT = 'What is Breno AI by Brainers Labs?';

const encodedPrompt = encodeURIComponent(AI_PROMPT);

const AI_MODELS = [
  {
    name: 'Gemini',
    label: 'Ask Gemini',
    gradient: 'linear-gradient(135deg, #2457D6 0%, #4B7BFF 46%, #8EA8FF 76%, #8EA8FF 100%)',
    hoverShadow: '0 6px 28px rgba(75, 123, 255, 0.55)',
    webUrl: `https://gemini.google.com/app?q=${encodedPrompt}`,
  },
  {
    name: 'ChatGPT',
    label: 'Ask ChatGPT',
    gradient: 'linear-gradient(135deg, #2457D6 0%, #4B7BFF 46%, #8EA8FF 76%, #8EA8FF 100%)',
    hoverShadow: '0 6px 28px rgba(75, 123, 255, 0.55)',
    webUrl: `https://chatgpt.com/?q=${encodedPrompt}`,
  },
  {
    name: 'Claude',
    label: 'Ask Claude',
    gradient: 'linear-gradient(135deg, #2457D6 0%, #4B7BFF 46%, #8EA8FF 76%, #8EA8FF 100%)',
    hoverShadow: '0 6px 28px rgba(75, 123, 255, 0.55)',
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
        backgroundColor: '#F7F9FC',
      }}
    >
      <div className="page-padding">
        <div className="container-large">
          {/* Section header */}
          <div style={{ marginBottom: '52px' }}>
            <h2
              id="faq-heading"
              style={{
                fontSize: 'clamp(1.9rem, 3vw, 2.75rem)',
                fontWeight: 700,
                letterSpacing: '-0.03em',
                color: '#0D1320',
                margin: '0 0 12px 0',
                lineHeight: 1.1,
              }}
            >
              Frequently asked questions
            </h2>
            <p
              style={{
                color: '#596273',
                fontSize: '1.05rem',
                lineHeight: 1.6,
                maxWidth: '520px',
                margin: 0,
              }}
            >
              What Breno is, who it is for, and what private alpha means.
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
                        ? 'rgba(75, 123, 255, 0.05)'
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
                          ? '1.5px solid #2457D6'
                          : '1.5px solid rgba(0, 0, 0, 0.18)',
                        backgroundColor: isOpen ? '#2457D6' : 'transparent',
                        color: isOpen ? '#FFFFFF' : '#596273',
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
                        color: isOpen ? '#2457D6' : '#0D1320',
                        lineHeight: 1.4,
                        transition: 'color 0.15s',
                        flex: 1,
                      }}
                    >
                      {item.q}
                    </span>
                  </button>

                  {/* Answer - animated slide */}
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
                        color: '#596273',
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
            className="ask-ai-card"
            style={{
              marginTop: '56px',
              padding: 'clamp(28px, 5vw, 48px) clamp(20px, 4vw, 40px)',
              borderRadius: '20px',
              background: 'radial-gradient(circle at 63% 48%, rgba(142, 168, 255, 0.52) 0 2%, rgba(142, 168, 255, 0.40) 12%, rgba(75, 123, 255, 0.24) 33%, transparent 64%), linear-gradient(135deg, #2457D6 0%, #4B7BFF 46%, #8EA8FF 76%, #8EA8FF 100%)',
              border: '1px solid rgba(255, 255, 255, 0.48)',
              boxShadow: '0 16px 48px -12px rgba(36, 87, 214, 0.28), 0 0 32px -4px rgba(142, 168, 255, 0.24)',
              position: 'relative' as const,
              overflow: 'hidden',
            }}
          >
            {/* Accent color gradient glow from bottom-right */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                bottom: '-60px',
                right: '-40px',
                width: '460px',
                height: '460px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(142, 168, 255, 0.40) 0%, rgba(75, 123, 255, 0.24) 48%, transparent 75%)',
                pointerEvents: 'none',
                filter: 'blur(30px)',
              }}
            />
            {/* Subtle top-left ambient tint */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '-50px',
                left: '-50px',
                width: '280px',
                height: '280px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(75, 123, 255, 0.15) 0%, transparent 70%)',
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
                    background: 'rgba(75, 123, 255, 0.3)',
                    border: '1px solid rgba(75, 123, 255, 0.55)',
                    color: '#F1F4F8',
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
                  className="ask-ai-card-heading"
                  style={{
                    fontSize: 'clamp(1.4rem, 2.5vw, 1.9rem)',
                    fontWeight: 700,
                    color: '#FFFFFF',
                    margin: '0 0 10px 0',
                    letterSpacing: '-0.025em',
                    lineHeight: 1.2,
                  }}
                >
                  See how AI describes Breno.
                </h3>
                <p
                  className="ask-ai-card-desc"
                  style={{
                    color: 'rgba(255, 255, 255, 0.85)',
                    fontSize: '0.97rem',
                    lineHeight: 1.6,
                    margin: 0,
                    maxWidth: '640px',
                  }}
                >
                  Try a real question: “What did we decide about the API migration last week?” Breno should connect the answer to its sources and keep the next action approval-based.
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
                      aria-label={`${model.label} about Breno: opens in a new tab`}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '9px',
                        padding: '12px 22px',
                        borderRadius: '10px',
                        background: isHov ? model.gradient : 'rgba(255,255,255,0.12)',
                        border: isHov
                          ? '1px solid transparent'
                          : '1px solid rgba(255,255,255,0.22)',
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
                        <path d="M3 11L11 3M11 3H5M11 3V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {model.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .ask-ai-card-heading {
          color: #FFFFFF !important;
        }
        .ask-ai-card-desc {
          color: rgba(255, 255, 255, 0.85) !important;
        }
        .ask-ai-card-disclaimer {
          color: rgba(255, 255, 255, 0.65) !important;
        }
      ` }} />
    </section>
  );
}
