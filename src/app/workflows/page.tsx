import React from 'react';

export default function WorkflowsPage() {
  return (
    <main className="main-wrapper">
      <section className="section-platform-overview-hero">
        <div className="page-padding">
          <div className="margin-top-new-body-2">
            <div className="container-large">
              <div className="platform-overview_wrap">
                <div className="pf-hero-top">
                  <div className="pf-hero-heading_wrap">
                    <div className="max-width-pf-heading">
                      <div className="product-eyebrow" style={{ marginBottom: '16px' }}>
                        <div className="product-eyebrow-text">Breno Workflows</div>
                      </div>
                      <h1 className="pf-heading">
                        <span className="text-style-italic text-color-606483">Multi-step visual automation </span>
                        powered by autonomous agents.
                      </h1>
                      <p className="product-body-weight-slim-new" style={{ marginTop: '20px', maxWidth: '680px' }}>
                        Build, orchestrate, and deploy robust multi-agent flows with visual branching, trigger conditions, human-in-the-loop checkpoints, and verified tool execution.
                      </p>
                    </div>
                  </div>
                  <div className="pf-hero-cta_wrap">
                    <a href="/get-a-demo" className="button-24 is-green w-button">Get a demo</a>
                    <a href="/ai-agents" className="button-24 is-secondary w-button">Explore Agents</a>
                  </div>
                </div>

                <div className="padding-section-value-props" style={{ marginTop: '60px' }}>
                  <div className="value-prop-card-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
                    <div className="value-proposition_card" style={{ background: '#FFFFFF', padding: '36px', borderRadius: '16px', border: '1px solid #E5E7EB' }}>
                      <h3 className="product-value-heading" style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '12px' }}>
                        Visual Drag-and-Drop Canvas
                      </h3>
                      <p className="product-value-subheading" style={{ color: '#6B7280', lineHeight: 1.6 }}>
                        Chain together ingestion triggers, context-retrieval steps, LLM reasoning steps, and external API actions without complex boilerplate code.
                      </p>
                    </div>

                    <div className="value-proposition_card" style={{ background: '#FFFFFF', padding: '36px', borderRadius: '16px', border: '1px solid #E5E7EB' }}>
                      <h3 className="product-value-heading" style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '12px' }}>
                        Human-in-the-Loop Approvals
                      </h3>
                      <p className="product-value-subheading" style={{ color: '#6B7280', lineHeight: 1.6 }}>
                        Maintain full operational control. Set safety gates that pause execution for human verification before sensitive actions like sending emails or updating records occur.
                      </p>
                    </div>

                    <div className="value-proposition_card" style={{ background: '#FFFFFF', padding: '36px', borderRadius: '16px', border: '1px solid #E5E7EB' }}>
                      <h3 className="product-value-heading" style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '12px' }}>
                        Deterministic Runtime Reliability
                      </h3>
                      <p className="product-value-subheading" style={{ color: '#6B7280', lineHeight: 1.6 }}>
                        Built with automatic retries, fallback routing across 35+ model providers, and transactional rollbacks to ensure your critical pipelines never silently fail.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
