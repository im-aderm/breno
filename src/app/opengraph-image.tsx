import { ImageResponse } from 'next/og';

export const alt = 'Breno: Voice-First Context Preservation & Knowledge Portability';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#090A0F',
          padding: '64px 72px',
          fontFamily: 'sans-serif',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Subtle Ambient Radial Glows */}
        <div
          style={{
            position: 'absolute',
            top: '-15%',
            right: '-10%',
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(107, 101, 86, 0.28) 0%, rgba(107, 101, 86, 0.05) 50%, transparent 70%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '-25%',
            left: '-10%',
            width: '700px',
            height: '700px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255, 255, 255, 0.04) 0%, transparent 60%)',
          }}
        />

        {/* Top Bar: Brand & Alpha Badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            position: 'relative',
            zIndex: 2,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span
              style={{
                fontSize: '40px',
                fontWeight: 800,
                letterSpacing: '-0.04em',
                color: '#FFFFFF',
              }}
            >
              breno
            </span>
            <span
              style={{
                fontSize: '15px',
                color: '#8A8F98',
                letterSpacing: '0.02em',
                paddingLeft: '6px',
                borderLeft: '1px solid rgba(255, 255, 255, 0.15)',
              }}
            >
              by Brainers Labs
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 18px',
              borderRadius: '999px',
              backgroundColor: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
            }}
          >
            <div
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: '#10B981',
              }}
            />
            <span
              style={{
                fontSize: '13px',
                fontWeight: 600,
                color: '#E5E7EB',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
            >
              Private Alpha • Cohort 01
            </span>
          </div>
        </div>

        {/* Center: Main Headline & Description */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            maxWidth: '1000px',
            position: 'relative',
            zIndex: 2,
            marginTop: 'auto',
            marginBottom: 'auto',
          }}
        >
          <div
            style={{
              fontSize: '14px',
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: '#8C8573',
            }}
          >
            VOICE-FIRST CONTEXT PRESERVATION &amp; PORTABILITY
          </div>

          <h1
            style={{
              fontSize: '56px',
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: '-0.035em',
              color: '#FFFFFF',
              margin: 0,
            }}
          >
            Breno preserves the knowledge that matters and makes it available anywhere, anytime.
          </h1>

          <p
            style={{
              fontSize: '21px',
              lineHeight: 1.45,
              color: '#9CA3AF',
              margin: 0,
              maxWidth: '880px',
            }}
          >
            Speak naturally in your native language. Connect Slack, GitHub, Jira, and Drive into a living memory layer that executes with your approval.
          </p>
        </div>

        {/* Bottom Bar: Trust Pillars & Connectors */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '24px',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            position: 'relative',
            zIndex: 2,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
            <span style={{ fontSize: '14px', color: '#D1D5DB', display: 'flex', alignItems: 'center', gap: '8px' }}>
              🔒 Zero Data Training Guarantee
            </span>
            <span style={{ fontSize: '14px', color: '#D1D5DB', display: 'flex', alignItems: 'center', gap: '8px' }}>
              ⚡ Model Context Protocol (MCP)
            </span>
            <span style={{ fontSize: '14px', color: '#D1D5DB', display: 'flex', alignItems: 'center', gap: '8px' }}>
              🛡️ Human-in-the-Loop Signoff
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span
              style={{
                fontSize: '15px',
                fontWeight: 600,
                color: '#FAFAFA',
                letterSpacing: '-0.01em',
              }}
            >
              breno.ai
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
