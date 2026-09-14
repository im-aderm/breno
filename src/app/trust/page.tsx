import React from 'react';

export default function TrustPage() {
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
                        <div className="product-eyebrow-text">Breno Trust Layer</div>
                      </div>
                      <h1 className="pf-heading">
                        <span className="text-style-italic text-color-606483">Zero hallucinations. </span>
                        Complete reasoning provenance.
                      </h1>
                      <p className="product-body-weight-slim-new" style={{ marginTop: '20px', maxWidth: '680px' }}>
                        Breno&apos;s proprietary Trust Layer scores hallucination risks in real time, surfaces conflicting organizational knowledge, and guarantees that every answer cites verified primary sources.
                      </p>
                    </div>
                  </div>
                  <div className="pf-hero-cta_wrap">
                    <a href="/get-a-demo" className="button-24 is-green w-button">Get a demo</a>
                    <a href="/security" className="button-24 is-secondary w-button">View Security Whitepaper</a>
                  </div>
                </div>

                <div className="padding-section-value-props" style={{ marginTop: '60px' }}>
                  <div className="value-prop-card-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
                    <div className="value-proposition_card" style={{ background: '#FFFFFF', padding: '36px', borderRadius: '16px', border: '1px solid #E5E7EB' }}>
                      <h3 className="product-value-heading" style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '12px' }}>
                        Real-time Hallucination Scoring
                      </h3>
                      <p className="product-value-subheading" style={{ color: '#6B7280', lineHeight: 1.6 }}>
                        Every generated claim is matched against verified node embeddings. Output scores below certainty thresholds are automatically flagged or blocked from autonomous workflows.
                      </p>
                    </div>

                    <div className="value-proposition_card" style={{ background: '#FFFFFF', padding: '36px', borderRadius: '16px', border: '1px solid #E5E7EB' }}>
                      <h3 className="product-value-heading" style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '12px' }}>
                        Knowledge Conflict Detection
                      </h3>
                      <p className="product-value-subheading" style={{ color: '#6B7280', lineHeight: 1.6 }}>
                        When two departments document opposing policies or stale specs, Breno detects the divergence and prompts knowledge owners for resolution before errors propagate.
                      </p>
                    </div>

                    <div className="value-proposition_card" style={{ background: '#FFFFFF', padding: '36px', borderRadius: '16px', border: '1px solid #E5E7EB' }}>
                      <h3 className="product-value-heading" style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '12px' }}>
                        Evidence Provenance &amp; Citations
                      </h3>
                      <p className="product-value-subheading" style={{ color: '#6B7280', lineHeight: 1.6 }}>
                        No black-box answers. Inspect exact sentence-level citations across Slack threads, Jira tickets, Zoom transcripts, and Notion documents with a single click.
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
