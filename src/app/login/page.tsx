import React from 'react';

export default function LoginPage() {
  return (
    <main className="main-wrapper">
      <section className="section-platform-overview-hero" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="page-padding">
          <div className="container-small" style={{ maxWidth: '460px', margin: '0 auto', textAlign: 'center' }}>
            <div style={{
              background: '#FFFFFF',
              border: '1px solid #E5E7EB',
              borderRadius: '20px',
              padding: '48px 36px',
              boxShadow: '0 20px 40px -15px rgba(0, 0, 0, 0.07)'
            }}>
              <div style={{ marginBottom: '28px', display: 'flex', justifyContent: 'center' }}>
                <img width="48" height="48" alt="Breno Logo" src="https://nnse8g4vrxaritke.public.blob.vercel-storage.com/images/favicon.png" style={{ objectFit: 'contain' }} />
              </div>
              <h1 style={{ fontSize: '2rem', fontWeight: 600, letterSpacing: '-0.02em', color: '#111827', marginBottom: '8px' }}>
                Sign in to Breno
              </h1>
              <p style={{ fontSize: '0.9375rem', color: '#6B7280', marginBottom: '32px', lineHeight: 1.5 }}>
                Access your intelligence workspace, knowledge graph, and autonomous agents.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <a
                  href="https://app.breno.io"
                  className="button-24 is-nav-primary"
                  style={{ width: '100%', justifyContent: 'center', padding: '12px 20px', borderRadius: '10px', fontSize: '0.9375rem' }}
                >
                  Continue with SSO
                </a>
                <a
                  href="https://app.breno.io/login"
                  className="button-24 is-secondary"
                  style={{ width: '100%', justifyContent: 'center', padding: '12px 20px', borderRadius: '10px', fontSize: '0.9375rem', border: '1px solid #E5E7EB' }}
                >
                  Continue with Google
                </a>
                <a
                  href="https://app.breno.io/login"
                  className="button-24 is-secondary"
                  style={{ width: '100%', justifyContent: 'center', padding: '12px 20px', borderRadius: '10px', fontSize: '0.9375rem', border: '1px solid #E5E7EB' }}
                >
                  Sign in with Email
                </a>
              </div>

              <div style={{ marginTop: '28px', paddingTop: '24px', borderTop: '1px solid #F3F4F6' }}>
                <p style={{ fontSize: '0.8125rem', color: '#9CA3AF' }}>
                  Don&apos;t have an enterprise workspace?{' '}
                  <a href="/get-a-demo" style={{ color: '#343CED', textDecoration: 'none', fontWeight: 500 }}>
                    Request a demo
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
