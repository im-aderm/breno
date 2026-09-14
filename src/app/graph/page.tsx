import React from 'react';

export default function GraphPage() {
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
                        <div className="product-eyebrow-text">Breno Knowledge Graph</div>
                      </div>
                      <h1 className="pf-heading">
                        <span className="text-style-italic text-color-606483">The unified relationship map </span>
                        for your personal and team knowledge.
                      </h1>
                      <p className="product-body-weight-slim-new" style={{ marginTop: '20px', maxWidth: '680px' }}>
                        Move beyond keyword search. Breno constructs a dynamic, explainable Knowledge Graph connecting People, Decisions, Repositories, Customers, and Documents into an interactive web of context.
                      </p>
                    </div>
                  </div>
                  <div className="pf-hero-cta_wrap">
                    <a href="/get-a-demo" className="button-24 is-green w-button">Get a demo</a>
                    <a href="/enterprise-context" className="button-24 is-secondary w-button">Explore System of Context</a>
                  </div>
                </div>

                <div className="padding-section-value-props" style={{ marginTop: '60px' }}>
                  <div className="value-prop-card-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
                    <div className="value-proposition_card" style={{ background: '#FFFFFF', padding: '36px', borderRadius: '16px', border: '1px solid #E5E7EB' }}>
                      <h3 className="product-value-heading" style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '12px' }}>
                        Autonomous Entity Extraction
                      </h3>
                      <p className="product-value-subheading" style={{ color: '#6B7280', lineHeight: 1.6 }}>
                        Breno continuously parses conversations, tickets, pull requests, and slide decks to extract key entities and understand who owns which decisions and systems.
                      </p>
                    </div>

                    <div className="value-proposition_card" style={{ background: '#FFFFFF', padding: '36px', borderRadius: '16px', border: '1px solid #E5E7EB' }}>
                      <h3 className="product-value-heading" style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '12px' }}>
                        Semantic Clustering &amp; Traversal
                      </h3>
                      <p className="product-value-subheading" style={{ color: '#6B7280', lineHeight: 1.6 }}>
                        Navigate across high-dimensional concept clusters. Trace the history of an architectural decision from the initial Slack thread to the final deployment.
                      </p>
                    </div>

                    <div className="value-proposition_card" style={{ background: '#FFFFFF', padding: '36px', borderRadius: '16px', border: '1px solid #E5E7EB' }}>
                      <h3 className="product-value-heading" style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '12px' }}>
                        Interactive Personal &amp; Team Views
                      </h3>
                      <p className="product-value-subheading" style={{ color: '#6B7280', lineHeight: 1.6 }}>
                        Switch effortlessly between your private second brain map and the organization-wide enterprise graph with strict permissions and row-level security.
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
