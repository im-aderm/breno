import React from 'react';

export default function KnowledgePage() {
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
                        <div className="product-eyebrow-text">Breno Knowledge Portability</div>
                      </div>
                      <h1 className="pf-heading">
                        <span className="text-style-italic text-color-606483">Your second brain, </span>
                        portable across 35+ models and tools.
                      </h1>
                      <p className="product-body-weight-slim-new" style={{ marginTop: '20px', maxWidth: '680px' }}>
                        Zero vendor lock-in. Breno decouples your institutional memory and personal context from proprietary LLM providers, allowing you to carry your intelligence anywhere.
                      </p>
                    </div>
                  </div>
                  <div className="pf-hero-cta_wrap">
                    <a href="/get-a-demo" className="button-24 is-green w-button">Get a demo</a>
                    <a href="/platform/model-hub" className="button-24 is-secondary w-button">View Model Hub</a>
                  </div>
                </div>

                <div className="padding-section-value-props" style={{ marginTop: '60px' }}>
                  <div className="value-prop-card-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
                    <div className="value-proposition_card" style={{ background: '#FFFFFF', padding: '36px', borderRadius: '16px', border: '1px solid #E5E7EB' }}>
                      <h3 className="product-value-heading" style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '12px' }}>
                        Instant Model Switching
                      </h3>
                      <p className="product-value-subheading" style={{ color: '#6B7280', lineHeight: 1.6 }}>
                        Hot-swap between OpenAI, Anthropic, GLM, Llama, and Mistral without re-indexing your documents or rebuilding your memory stores.
                      </p>
                    </div>

                    <div className="value-proposition_card" style={{ background: '#FFFFFF', padding: '36px', borderRadius: '16px', border: '1px solid #E5E7EB' }}>
                      <h3 className="product-value-heading" style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '12px' }}>
                        Open Standards &amp; Export
                      </h3>
                      <p className="product-value-subheading" style={{ color: '#6B7280', lineHeight: 1.6 }}>
                        Export your full knowledge graph, cards, audio notes, and citations as open JSON-LD, Markdown, or SQLite bundles whenever you want.
                      </p>
                    </div>

                    <div className="value-proposition_card" style={{ background: '#FFFFFF', padding: '36px', borderRadius: '16px', border: '1px solid #E5E7EB' }}>
                      <h3 className="product-value-heading" style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '12px' }}>
                        Universal MCP &amp; Tool Context
                      </h3>
                      <p className="product-value-subheading" style={{ color: '#6B7280', lineHeight: 1.6 }}>
                        Expose your context directly into IDEs, command-line tools, and browser sessions via the Model Context Protocol (MCP).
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
