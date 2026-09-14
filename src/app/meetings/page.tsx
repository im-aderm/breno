import React from 'react';

export default function MeetingsPage() {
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
                        <div className="product-eyebrow-text">Breno Meetings &amp; Audio</div>
                      </div>
                      <h1 className="pf-heading">
                        <span className="text-style-italic text-color-606483">Turn spoken discussions </span>
                        into actionable intelligence.
                      </h1>
                      <p className="product-body-weight-slim-new" style={{ marginTop: '20px', maxWidth: '680px' }}>
                        Direct Zoom and calendar integration. Automatically ingest transcripts, extract commitments and decisions, and connect action items to your company knowledge graph.
                      </p>
                    </div>
                  </div>
                  <div className="pf-hero-cta_wrap">
                    <a href="/get-a-demo" className="button-24 is-green w-button">Get a demo</a>
                    <a href="/ai-assistant" className="button-24 is-secondary w-button">Explore AI Assistant</a>
                  </div>
                </div>

                <div className="padding-section-value-props" style={{ marginTop: '60px' }}>
                  <div className="value-prop-card-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
                    <div className="value-proposition_card" style={{ background: '#FFFFFF', padding: '36px', borderRadius: '16px', border: '1px solid #E5E7EB' }}>
                      <h3 className="product-value-heading" style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '12px' }}>
                        Real-time Zoom &amp; Audio Sync
                      </h3>
                      <p className="product-value-subheading" style={{ color: '#6B7280', lineHeight: 1.6 }}>
                        Seamlessly records and transcribes meetings with speaker diarization. Encrypted at rest and governed by organizational retention policies.
                      </p>
                    </div>

                    <div className="value-proposition_card" style={{ background: '#FFFFFF', padding: '36px', borderRadius: '16px', border: '1px solid #E5E7EB' }}>
                      <h3 className="product-value-heading" style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '12px' }}>
                        Automated Decision &amp; Action Extraction
                      </h3>
                      <p className="product-value-subheading" style={{ color: '#6B7280', lineHeight: 1.6 }}>
                        Discussions don&apos;t evaporate. Breno detects promises, deadlines, and project owners, staging them directly into Jira, Linear, or Asana.
                      </p>
                    </div>

                    <div className="value-proposition_card" style={{ background: '#FFFFFF', padding: '36px', borderRadius: '16px', border: '1px solid #E5E7EB' }}>
                      <h3 className="product-value-heading" style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '12px' }}>
                        Cross-Meeting Recall
                      </h3>
                      <p className="product-value-subheading" style={{ color: '#6B7280', lineHeight: 1.6 }}>
                        Ask &quot;What did the design team decide about auth tokens two weeks ago?&quot; and receive the exact audio timestamp and transcript citation.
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
