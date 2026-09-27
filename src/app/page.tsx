import React from 'react';
import HeroTypingInitializer from '../components/HeroTypingInitializer';
import HeroWaitlistForm from '../components/HeroWaitlistForm';
import FAQSection from '../components/FAQSection';
import HeroDotMatrixAnimation from '../components/HeroDotMatrixAnimation';

export default function Home() {
  return (
    <>
      <main id="main" className="main-wrapper">
        {/* ================= HERO SECTION ================= */}
        <section className="section_homeexp_hero" style={{ position: 'relative', overflow: 'hidden' }}>
          <HeroDotMatrixAnimation />
          <div className="page-padding" style={{ position: 'relative', zIndex: 1 }}>
            <div className="container-large">
              <div className="margin-top-nav">
                <div className="padding-section-xslarge adjusted-padding">
                  <div className="homeexp_hero-completewrapper" style={{ alignItems: 'flex-start' }}>
                    <div className="container-xmedium" style={{ marginLeft: 0, width: '100%', maxWidth: '1120px' }}>
                      <div
                        className="homeexp_hero-wrapper"
                        style={{
                          alignItems: 'flex-start',
                          textAlign: 'left',
                          marginLeft: 0,
                          width: '100%',
                          maxWidth: '740px',
                        }}
                      >
                        <div
                          data-anim-on="load"
                          data-anim="fade-up"
                          className="hero-eyebrow-tag"
                          style={{
                            marginBottom: '16px',
                            fontSize: 'clamp(9.5px, 2.5vw, 11.5px)',
                            fontWeight: 700,
                            letterSpacing: '0.06em',
                            textTransform: 'uppercase',
                            color: '#2457D6',
                            userSelect: 'none',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          PERSISTENT INTELLIGENCE · PRIVATE ALPHA
                        </div>

                        <h1
                          data-anim-delay="0.12"
                          data-anim="fade-up"
                          data-anim-on="load"
                          className="homeexp-hero_heading"
                          style={{
                            textAlign: 'left',
                            fontSize: 'clamp(1.75rem, 3.8vw, 3.4rem)',
                            lineHeight: 1.15,
                            letterSpacing: '-0.035em',
                            margin: 0,
                          }}
                        >
                          <span>Persistent intelligence for people and teams.</span>
                        </h1>

                        <p
                          data-anim-delay="0.2"
                          data-anim="fade-up"
                          data-anim-on="load"
                          className="body-large-new hero-description-text"
                          style={{
                            marginTop: '16px',
                            maxWidth: '680px',
                            color: '#596273',
                            fontSize: 'clamp(1rem, 2vw, 1.15rem)',
                            lineHeight: 1.5,
                            textAlign: 'left',
                            marginLeft: 0,
                          }}
                        >
                          Breno AI is being built primarily for teams and organizations: to preserve important knowledge, understand context over time, and carry it across the tools they use.
                        </p>

                        <div
                          data-gap="2"
                          data-anim="fade-up"
                          data-anim-on="load"
                          data-anim-delay="0.26"
                          className="homehero_buttons-wrapper"
                          style={{
                            marginTop: '28px',
                            justifyContent: 'flex-start',
                            marginLeft: 0,
                          }}
                        >
                          <HeroWaitlistForm />
                        </div>
                      </div>
                    </div>

                    {/* Interactive Hero Stage */}
                    <div data-anim-duration="1.2" data-anim="fade-up" data-anim-on="load" data-anim-delay="0.18" className="homeexp_hero-image_wrapper">
                      <img className="homeexp_hero-image-bg" src="/landing/hero-org.png" width="1032" height="384" alt="Hero background" sizes="100vw" loading="eager" fetchPriority="high" />
                      <div className="homeexp_hero-search-wrapper">
                        <div className="homeexp_hero-glass">
                          <div className="homeexp_hero-card">
                            <div className="homeexp_hero-search">
                              <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 16 16" fill="none" className="homeexp_hero-plus">
                                <path fillRule="evenodd" clipRule="evenodd" d="M8 2.58301C8.41421 2.58301 8.75 2.91879 8.75 3.33301V12.6663C8.75 13.0806 8.41421 13.4163 8 13.4163C7.58579 13.4163 7.25 13.0806 7.25 12.6663V3.33301C7.25 2.91879 7.58579 2.58301 8 2.58301Z" fill="currentColor" />
                                <path fillRule="evenodd" clipRule="evenodd" d="M2.58301 8C2.58301 7.58579 2.91879 7.25 3.33301 7.25H12.6663C13.0806 7.25 13.4163 7.58579 13.4163 8C13.4163 8.41421 13.0806 8.75 12.6663 8.75H3.33301C2.91879 8.75 2.58301 8.41421 2.58301 8Z" fill="currentColor" />
                              </svg>
                              <div aria-hidden="true" className="homeexp_hero-viewport" suppressHydrationWarning={true}>
                                <div className="homeexp_hero-track" suppressHydrationWarning={true}>
                                  <span className="homeexp_hero-text" suppressHydrationWarning={true}></span>
                                  <span className="homeexp_hero-cursor" suppressHydrationWarning={true}></span>
                                </div>
                              </div>
                              <div className="homeexp_hero-actions">
                                <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 16 16" fill="none" className="homeexp_hero-btn">
                                  <path d="M1.75 3.25L3.62247 3.25M7.5 3.25H14.25M1.75 12.25H3.5M7.5 12.25H14.25M14.25 7.75H12.4483M8.58228 7.75H1.75M7 3.5C7 4.32843 6.32843 5 5.5 5C4.67157 5 4 4.32843 4 3.5C4 2.67157 4.67157 2 5.5 2C6.32843 2 7 2.67157 7 3.5ZM7 12.5C7 13.3284 6.32843 14 5.5 14C4.67157 14 4 13.3284 4 12.5C4 11.6716 4.67157 11 5.5 11C6.32843 11 7 11.6716 7 12.5ZM9 7.5C9 6.67157 9.67157 6 10.5 6C11.3284 6 12 6.67157 12 7.5C12 8.32843 11.3284 9 10.5 9C9.67157 9 9 8.32843 9 7.5Z" stroke="currentColor" strokeWidth="1.5" />
                                </svg>
                                <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 34 34" fill="none" className="homeexp_hero-btn homeexp_hero-btn-voice">
                                  <path d="M8.38464 15.2769V17.8615M11.8308 11.8307V21.3076M15.2769 9.24609V24.7538M18.7231 13.5538V19.5845M22.1692 10.9692V22.1691M25.6154 15.2769V17.8615" stroke="currentColor" strokeWidth="1.72307" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>

                            <div className="homeexp_hero-pills" aria-label="Illustrative concept; integrations are in development">
                              <p style={{ flexBasis: '100%', margin: '0 0 8px', color: '#596273', fontSize: '12px' }}>Illustrative concept. Named integrations are in development; ask Brainers Labs about current alpha availability.</p>
                              <div className="homeexp_hero-pill">
                                <img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/68db8e3409581eef79dba08d_slack-icon.svg" loading="lazy" width="24" height="24" alt="Slack" className="homeexp_hero_pill-logo"/>
                                <div className="homeexp_hero-pill is-text">Slack</div>
                              </div>
                              <div className="homeexp_hero-pill">
                                <img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69295396b34fd53464f7840f_7ab8dd51452b3aad6ded77b97cb9020e_gdrive.svg" loading="lazy" width="24" height="24" alt="Google Drive" className="homeexp_hero_pill-logo"/>
                                <div className="homeexp_hero-pill is-text">Google Drive</div>
                              </div>
                              <div className="homeexp_hero-pill">
                                <img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/6a0ddf04c93d13351f44017a_logo-gradient-blue-jira.svg" loading="lazy" width="24" height="24" alt="Jira" className="homeexp_hero_pill-logo"/>
                                <div className="homeexp_hero-pill is-text">Jira</div>
                              </div>
                              <div className="homeexp_hero-pill">
                                <img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69295396d02a1a7031f17f55_accd86c0616a0a7f67db0f5e018696ba_confluence.svg" loading="lazy" width="24" height="24" alt="Confluence" className="homeexp_hero_pill-logo"/>
                                <div className="homeexp_hero-pill is-text">Confluence</div>
                              </div>
                              <div className="homeexp_hero-pill">
                                <img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/6889dd796b9a0a6d2b189168_sharepoint.svg" loading="lazy" width="24" height="24" alt="SharePoint" className="homeexp_hero_pill-logo"/>
                                <div className="homeexp_hero-pill is-text">SharePoint</div>
                              </div>
                              <div className="homeexp_hero-pill">
                                <img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69295396db08c8b07c518f87_8c2e8ad08159df5b03d9925fd3b77249_github.svg" loading="lazy" width="24" height="24" alt="GitHub" className="homeexp_hero_pill-logo"/>
                                <div className="homeexp_hero-pill is-text">GitHub</div>
                              </div>
                              <div className="homeexp_hero-pill">
                                <img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/67d01b45c16b4549f2698c58_Salesforce.svg" loading="lazy" width="24" height="24" alt="Salesforce" className="homeexp_hero_pill-logo"/>
                                <div className="homeexp_hero-pill is-text">Salesforce</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <HeroTypingInitializer />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= PROBLEM STATEMENT ================= */}
        <section id="problem-statement" className="section_homeexp_whymattersnow">
          <div className="page-padding">
            <div className="container-large is-bordered-inline">
              <div className="padding-section-xslarge is-custom-runaway">
                <div className="container-xmedium">
                  <div className="homeexp_whymattersnow-wrapper">
                    <div id="w-node-f50111eb-33db-49ec-7568-fc014f5122b4-6dcb2ea3" className="homeexp_whymattersnow-leftcontainer">
                      <h2 data-anim-end="bottom 55%" data-anim="scrub-words" data-anim-to="#000000" data-anim-from="#727272" data-anim-stagger="0.4" data-anim-start="top 65%" className="homeexp_whyitmatters-heading is-muted">
                        Every AI session starts from zero. Every meeting leaves context behind.
                      </h2>
                      <p style={{ color: '#596273', fontSize: '1.05rem', lineHeight: 1.6, marginTop: '16px', maxWidth: '600px' }}>
                        Important knowledge is scattered across tools, conversations, documents, decisions, and people’s heads. When context is fragmented, teams and AI workflows have to reconstruct it from scratch. Breno is being built to preserve that context and make it useful over time.
                      </p>
                    </div>

                    <div data-anim-start="top 85%" data-anim="stagger" data-anim-stagger="0.12" className="w-layout-grid homeexp_whymattersnow-grid">
                      <div className="homeexp_whymattersnow-card">
                        <div className="homeexp_icon-middle w-embed">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M4 20V15H5V18.2923L8.6 14.6923L9.30775 15.4L5.70775 19H9V20H4ZM15 20V19H18.2923L14.6923 15.4L15.4 14.6923L19 18.2923V15H20V20H15ZM8.6 9.30775L5 5.70775V9H4V4H9V5H5.70775L9.30775 8.6L8.6 9.30775ZM15.4 9.30775L14.6923 8.6L18.2923 5H15V4H20V9H19V5.70775L15.4 9.30775ZM12 13.327C11.6295 13.327 11.3158 13.1984 11.0588 12.9412C10.8016 12.6842 10.673 12.3705 10.673 12C10.673 11.6295 10.8016 11.3157 11.0588 11.0587C11.3158 10.8016 11.6295 10.673 12 10.673C12.3705 10.673 12.6843 10.8016 12.9413 11.0587C13.1984 11.3157 13.327 11.6295 13.327 12C13.327 12.3705 13.1984 12.6842 12.9413 12.9412C12.6843 13.1984 12.3705 13.327 12 13.327Z" fill="black"/>
                          </svg>
                        </div>
                        <div className="homeexp_whymattersnow-card-itemwrap">
                          <div className="homeexp_whymattersnow-card-heading">
                            Continuous knowledge preservation. <span className="homeexp_whymattersnow-card-heading is-muted">Breno is being built to connect organizational knowledge and preserve project history, decisions, and context.</span>
                          </div>
                        </div>
                      </div>

                      <div className="homeexp_whymattersnow-card">
                        <div className="homeexp_icon-middle w-embed">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5.12628 18.8743C4.88845 18.6364 4.76953 18.3451 4.76953 18.0003C4.76953 17.6554 4.88845 17.3641 5.12628 17.1263C5.36411 16.8884 5.65545 16.7695 6.00028 16.7695C6.34511 16.7695 6.63645 16.8884 6.87428 17.1263C7.11211 17.3641 7.23103 17.6554 7.23103 18.0003C7.23103 18.3451 7.11211 18.6364 6.87428 18.8743C6.63645 19.1121 6.34511 19.231 6.00028 19.231C5.65545 19.231 5.36411 19.1121 5.12628 18.8743ZM11.1263 18.8743C10.8884 18.6364 10.7695 18.3451 10.7695 18.0003C10.7695 17.6554 10.8884 17.3641 11.1263 17.1263C11.3641 16.8884 11.6554 16.7695 12.0003 16.7695C12.3451 16.7695 12.6364 16.8884 12.8743 17.1263C13.1121 17.3641 13.231 17.6554 13.231 18.0003C13.231 18.3451 13.1121 18.6364 12.8743 18.8743C12.6364 19.1121 12.3451 19.231 12.0003 19.231C11.6554 19.231 11.3641 19.1121 11.1263 18.8743ZM17.1263 18.8743C16.8884 18.6364 16.7695 18.3451 16.7695 18.0003C16.7695 17.6554 16.8884 17.3641 17.1263 17.1263C17.3641 16.8884 17.6554 16.7695 18.0003 16.7695C18.3451 16.7695 18.6364 16.8884 18.8743 17.1263C19.1121 17.3641 19.231 17.6554 19.231 18.0003C19.231 18.3451 19.1121 18.6364 18.8743 18.8743C18.6364 19.1121 18.3451 19.231 18.0003 19.231C17.6554 19.231 17.3641 19.1121 17.1263 18.8743ZM5.12628 12.8743C4.88845 12.6364 4.76953 12.3451 4.76953 12.0003C4.76953 11.6554 4.88845 11.3641 5.12628 11.1263C5.36411 10.8884 5.65545 10.7695 6.00028 10.7695C6.34511 10.7695 6.63645 10.8884 6.87428 11.1263C7.11211 11.3641 7.23103 11.6554 7.23103 12.0003C7.23103 12.3451 7.11211 12.6364 6.87428 12.8743C6.63645 13.1121 6.34511 13.231 6.00028 13.231C5.65545 13.231 5.36411 13.1121 5.12628 12.8743ZM11.1263 12.8743C10.8884 12.6364 10.7695 12.3451 10.7695 12.0003C10.7695 11.6554 10.8884 11.3641 11.1263 11.1263C11.3641 10.8884 11.6554 10.7695 12.0003 10.7695C12.3451 10.7695 12.6364 10.8884 12.8743 11.1263C13.1121 11.3641 13.231 11.6554 13.231 12.0003C13.231 12.3451 13.1121 12.6364 12.8743 12.8743C12.6364 13.1121 12.3451 13.231 12.0003 13.231C11.6554 13.231 11.3641 13.1121 11.1263 12.8743ZM17.1263 12.8743C16.8884 12.6364 16.7695 12.3451 16.7695 12.0003C16.7695 11.6554 16.8884 11.3641 17.1263 11.1263C17.3641 10.8884 17.6554 10.7695 18.0003 10.7695C18.3451 10.7695 18.6364 10.8884 18.8743 11.1263C19.1121 11.3641 19.231 11.6554 19.231 12.0003C19.231 12.3451 19.1121 12.6364 18.8743 12.8743C18.6364 13.1121 18.3451 13.231 18.0003 13.231C17.6554 13.231 17.3641 13.1121 17.1263 12.8743ZM5.12628 6.87428C4.88845 6.63645 4.76953 6.34511 4.76953 6.00028C4.76953 5.65545 4.88845 5.36411 5.12628 5.12628C5.36411 4.88845 5.65545 4.76953 6.00028 4.76953C6.34511 4.76953 6.63645 4.88845 6.87428 5.12628C7.11211 5.36411 7.23103 5.65545 7.23103 6.00028C7.23103 6.34511 7.11211 6.63645 6.87428 6.87428C6.63645 7.11211 6.34511 7.23103 6.00028 7.23103C5.65545 7.23103 5.36411 7.11211 5.12628 6.87428ZM11.1263 6.87428C10.8884 6.63645 10.7695 6.34511 10.7695 6.00028C10.7695 5.65545 10.8884 5.36411 11.1263 5.12628C11.3641 4.88845 11.6554 4.76953 12.0003 4.76953C12.3451 4.76953 12.6364 4.88845 12.8743 5.12628C13.1121 5.36411 13.231 5.65545 13.231 6.00028C13.231 6.34511 13.1121 6.63645 12.8743 6.87428C12.6364 7.11211 12.3451 7.23103 12.0003 7.23103C11.6554 7.23103 11.3641 7.11211 11.1263 6.87428ZM17.1263 6.87428C16.8884 6.63645 16.7695 6.34511 16.7695 6.00028C16.7695 5.65545 16.8884 5.36411 17.1263 5.12628C17.3641 4.88845 17.6554 4.76953 18.0003 4.76953C18.3451 4.76953 18.6364 4.88845 18.8743 5.12628C19.1121 5.36411 19.231 5.65545 19.231 6.00028C19.231 6.34511 19.1121 6.63645 18.8743 6.87428C18.6364 7.11211 18.3451 7.23103 18.0003 7.23103C17.6554 7.23103 17.3641 7.11211 17.1263 6.87428Z" fill="black"/>
                          </svg>
                        </div>
                        <div className="homeexp_whymattersnow-card-itemwrap">
                          <div className="homeexp_whymattersnow-card-heading">
                            Voice-first in any language. <span className="homeexp_whymattersnow-card-heading is-muted">Voice interaction is part of the product direction; availability and supported languages will be shared as the alpha develops.</span>
                          </div>
                        </div>
                      </div>

                      <div className="homeexp_whymattersnow-card">
                        <div className="homeexp_icon-middle w-embed">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6.6155 21C6.168 21 5.78683 20.8427 5.472 20.528C5.15733 20.2132 5 19.832 5 19.3845V10.6155C5 10.168 5.15733 9.78683 5.472 9.472C5.78683 9.15733 6.168 9 6.6155 9H8V7C8 5.88583 8.38817 4.94067 9.1645 4.1645C9.94067 3.38817 10.8858 3 12 3C13.1142 3 14.0593 3.38817 14.8355 4.1645C15.6118 4.94067 16 5.88583 16 7V9H17.3845C17.832 9 18.2132 9.15733 18.528 9.472C18.8427 9.78683 19 10.168 19 10.6155V19.3845C19 19.832 18.8427 20.2132 18.528 20.528C18.2132 20.8427 17.832 21 17.3845 21H6.6155ZM6.6155 20H17.3845C17.564 20 17.7115 19.9423 17.827 19.827C17.9423 19.7115 18 19.564 18 19.3845V10.6155C18 10.436 17.9423 10.2885 17.827 10.173C17.7115 10.0577 17.564 10 17.3845 10H6.6155C6.436 10 6.2885 10.0577 6.173 10.173C6.05767 10.2885 6 10.436 6 10.6155V19.3845C6 19.564 6.05767 19.7115 6.173 19.827C6.2885 19.9423 6.436 20 6.6155 20ZM13.0663 16.0663C13.3554 15.7773 13.5 15.4218 13.5 15C13.5 14.5782 13.3554 14.2228 13.0663 13.9338C12.7773 13.6446 12.4218 13.5 12 13.5C11.5782 13.5 11.2228 13.6446 10.9338 13.9338C10.6446 14.2228 10.5 14.5782 10.5 15C10.5 15.4218 10.6446 15.7773 10.9338 16.0663C11.2228 16.3554 11.5782 16.5 12 16.5C12.4218 16.5 12.7773 16.3554 13.0663 16.0663ZM9 9H15V7C15 6.16667 14.7083 5.45833 14.125 4.875C13.5417 4.29167 12.8333 4 12 4C11.1667 4 10.4583 4.29167 9.875 4.875C9.29167 5.45833 9 6.16667 9 7V9Z" fill="black"/>
                          </svg>
                        </div>
                        <div className="homeexp_whymattersnow-card-itemwrap">
                          <div className="homeexp_whymattersnow-card-heading">
                            Portable context across tools (in development). <span className="homeexp_whymattersnow-card-heading is-muted">Portable context across connected tools and AI workflows is in development.</span>
                          </div>
                        </div>
                      </div>

                      <div className="homeexp_whymattersnow-card">
                        <div className="homeexp_icon-middle w-embed">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10.5505 18.2004L15.7255 12.0004H11.7255L12.4505 6.32541L7.82555 13.0004H11.3005L10.5505 18.2004ZM9.1543 20.8849L10.1543 14.0004H5.9043L13.385 3.21191H13.8468L12.866 11.0004H17.866L9.61605 20.8849H9.1543Z" fill="black"/>
                          </svg>
                        </div>
                        <div className="homeexp_whymattersnow-card-itemwrap">
                          <div className="homeexp_whymattersnow-card-heading">
                            Human-controlled actions (in development). <span className="homeexp_whymattersnow-card-heading is-muted">Human-controlled actions are part of the product direction; workflow actions are not generally available.</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SOLUTION / PLATFORM ================= */}
        <section id="solution" className="section_homeexp_whyitmatters">
          <div className="page-padding">
            <div className="container-large is-bordered-inline is-relative">
              <img className="homeexp_bfe-middle-gleem" src="/landing/platform.png" alt="Breno Intelligence Platform" data-anim-distance="-16" sizes="(max-width: 1376px) 100vw, 1376px" data-anim="parallax" data-anim-smoothing="1.5" loading="lazy" />
              <div className="homeexp_bfe-divider"></div>
              <div className="padding-section-medium">
                <div className="homeexp_whyitmatters-wrapper">
                  <div id="w-node-f50111eb-33db-49ec-7568-fc014f5122e1-6dcb2ea3" className="homeexp_whyitmatter-leftcontainer">
                    <div className="homeexp_bfe-leftcontainer-line"></div>
                    <h2 data-anim-end="bottom 65%" data-anim="scrub-words" data-anim-to="#000000" data-anim-from="#727272" data-anim-stagger="0.4" data-anim-start="top 75%" className="homeexp_whyitmatters-heading is-muted">
                      A living memory for work, designed to connect knowledge over time.
                    </h2>
                  </div>

                  <div data-anim-start="top 85%" data-anim="stagger" data-anim-stagger="0.18" className="w-layout-grid homeexp_bfe-grid-gradient">
                    <div className="homeexp_bfe_gradient-card-container">
                      <div className="homeexp_bfe_gradient-card">
                        <div className="homeexp_icon-middle w-embed">
                          <svg width="13" height="19" viewBox="0 0 13 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5.299 17.6913C4.95867 17.3829 4.75642 16.9987 4.69225 16.5385H8.30775C8.24358 16.9987 8.04133 17.3829 7.701 17.6913C7.36067 17.9996 6.96033 18.1538 6.5 18.1538C6.03967 18.1538 5.63933 17.9996 5.299 17.6913ZM3 14.7693V13.7693H10V14.7693H3ZM3.05775 12C2.11292 11.3808 1.36708 10.5956 0.82025 9.64425C0.273417 8.69292 0 7.64483 0 6.5C0 4.68583 0.629833 3.149 1.8895 1.8895C3.149 0.629834 4.68583 0 6.5 0C8.31417 0 9.851 0.629834 11.1105 1.8895C12.3702 3.149 13 4.68583 13 6.5C13 7.64483 12.7266 8.69292 12.1798 9.64425C11.6329 10.5956 10.8871 11.3808 9.94225 12H3.05775ZM3.35 11H9.65C10.4 10.4667 10.9792 9.80833 11.3875 9.025C11.7958 8.24167 12 7.4 12 6.5C12 4.96667 11.4667 3.66667 10.4 2.6C9.33333 1.53333 8.03333 1 6.5 1C4.96667 1 3.66667 1.53333 2.6 2.6C1.53333 3.66667 1 4.96667 1 6.5C1 7.4 1.20417 8.24167 1.6125 9.025C2.02083 9.80833 2.6 10.4667 3.35 11Z" fill="#1F1F1F"/>
                          </svg>
                        </div>
                        <div className="homeexp_bfe_gradient-card-itemwrap">
                          <div className="homeexp_bfe_gradient-card-num">01</div>
                          <div className="homeexp_bfe-card-heading">Living context &amp; memory. <span className="homeexp_bfe-card-heading is-muted">Designed to preserve important knowledge and its context.</span></div>
                        </div>
                      </div>
                    </div>

                    <div className="homeexp_bfe_gradient-card-container">
                      <div className="homeexp_bfe_gradient-card">
                        <div className="homeexp_icon-middle w-embed">
                          <svg width="20" height="14" viewBox="0 0 20 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8.0365 11.9635C6.67883 10.6058 6 8.95133 6 7C6 5.04867 6.67883 3.39417 8.0365 2.0365C9.39417 0.678834 11.0487 0 13 0C14.9513 0 16.6058 0.678834 17.9635 2.0365C19.3212 3.39417 20 5.04867 20 7C20 8.95133 19.3212 10.6058 17.9635 11.9635C16.6058 13.3212 14.9513 14 13 14C11.0487 14 9.39417 13.3212 8.0365 11.9635ZM5 13.7115C3.48967 13.309 2.27875 12.484 1.36725 11.2365C0.45575 9.98917 0 8.577 0 7C0 5.423 0.45575 4.01083 1.36725 2.7635C2.27875 1.516 3.48967 0.690999 5 0.288499V1.35C3.8 1.76667 2.83333 2.49167 2.1 3.525C1.36667 4.55833 1 5.71667 1 7C1 8.28333 1.36667 9.44167 2.1 10.475C2.83333 11.5083 3.8 12.2333 5 12.65V13.7115ZM17.25 11.25C18.4167 10.0833 19 8.66667 19 7C19 5.33333 18.4167 3.91667 17.25 2.75C16.0833 1.58333 14.6667 1 13 1C11.3333 1 9.91667 1.58333 8.75 2.75C7.58333 3.91667 7 5.33333 7 7C7 8.66667 7.58333 10.0833 8.75 11.25C9.91667 12.4167 11.3333 13 13 13C14.6667 13 16.0833 12.4167 17.25 11.25Z" fill="#1F1F1F"/>
                          </svg>
                        </div>
                        <div className="homeexp_bfe_gradient-card-itemwrap">
                          <div className="homeexp_bfe_gradient-card-num">02</div>
                          <div className="homeexp_bfe-card-heading">Voice-first in your language. <span className="homeexp_bfe-card-heading is-muted">Voice interaction is in development.</span></div>
                        </div>
                      </div>
                    </div>

                    <div className="homeexp_bfe_gradient-card-container">
                      <div className="homeexp_bfe_gradient-card">
                        <div className="homeexp_icon-middle w-embed">
                          <svg width="18" height="10" viewBox="0 0 18 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M13 10V9H16.3307L10.3038 3.0615L6.30375 7.0615L0 0.707501L0.70775 0L6.30375 5.596L10.3038 1.596L17 8.29225V5H18V10H13Z" fill="#1F1F1F"/>
                          </svg>
                        </div>
                        <div className="homeexp_bfe_gradient-card-itemwrap">
                          <div className="homeexp_bfe_gradient-card-num">03</div>
                          <div className="homeexp_bfe-card-heading">Portable across all tools. <span className="homeexp_bfe-card-heading is-muted">Portable context across AI workflows is in development.</span></div>
                        </div>
                      </div>
                    </div>

                    <div className="homeexp_bfe_gradient-card-container">
                      <div className="homeexp_bfe_gradient-card">
                        <div className="homeexp_icon-middle w-embed">
                          <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6.63951 16.9635C4.73397 16.398 3.151 15.2437 1.8906 13.5005C0.630201 11.7573 0 9.79376 0 7.60983V2.48057L6.63951 0L13.279 2.48057V7.60983C13.279 7.6767 13.2781 7.74357 13.2762 7.81044C13.2744 7.87731 13.2718 7.94418 13.2681 8.01105C13.1502 7.9916 13.0341 7.97706 12.9198 7.96742C12.8053 7.95761 12.688 7.95271 12.5677 7.95271C12.5243 7.95271 12.483 7.95453 12.4436 7.95817C12.4043 7.9618 12.3629 7.96726 12.3196 7.97453C12.3233 7.91383 12.3259 7.85454 12.3277 7.79669C12.3296 7.73899 12.3305 7.6767 12.3305 7.60983V3.12816L6.63951 1.01229L0.948502 3.12816V7.60983C0.948502 9.52264 1.48599 11.2616 2.56096 12.8266C3.63592 14.3916 4.99544 15.435 6.63951 15.9566C6.84597 15.8933 7.04745 15.8163 7.24395 15.7257C7.44044 15.6353 7.63418 15.5359 7.82514 15.4276V16.5075C7.6375 16.6088 7.44487 16.6975 7.24727 16.7735C7.04966 16.8496 6.84708 16.9129 6.63951 16.9635ZM10.7838 17C10.5624 17 10.3667 16.9149 10.1964 16.7446C10.0261 16.5744 9.94101 16.3786 9.94101 16.1573V13.5015C9.94101 13.2801 10.0261 13.0904 10.1964 12.9324C10.3667 12.7743 10.5624 12.6952 10.7838 12.6952H10.8895V11.7467C10.8895 11.2737 11.0509 10.8758 11.3737 10.553C11.6967 10.2301 12.0947 10.0686 12.5677 10.0686C13.0406 10.0686 13.4386 10.2301 13.7616 10.553C14.0844 10.8758 14.2458 11.2737 14.2458 11.7467V12.6952H14.3515C14.5779 12.6952 14.7719 12.7743 14.9335 12.9324C15.0952 13.0904 15.176 13.2801 15.176 13.5015V16.1573C15.176 16.3786 15.0952 16.5744 14.9335 16.7446C14.7719 16.9149 14.5779 17 14.3515 17H10.7838ZM11.6191 12.6952H13.5162V11.7467C13.5162 11.478 13.4253 11.2527 13.2435 11.0709C13.0617 10.8891 12.8364 10.7982 12.5677 10.7982C12.2989 10.7982 12.0736 10.8891 11.8918 11.0709C11.71 11.2527 11.6191 11.478 11.6191 11.7467V12.6952Z" fill="#1F1F1F"/>
                          </svg>
                        </div>
                        <div className="homeexp_bfe_gradient-card-itemwrap">
                          <div className="homeexp_bfe_gradient-card-num">04</div>
                          <div className="homeexp_bfe-card-heading">Security is part of the product design. <span className="homeexp_bfe-card-heading is-muted">Specific data handling and security details will be shared as the alpha develops.</span></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CAPABILITIES / PLATFORM ================= */}
        <section id="platform" className="section_homeexp_products">
          <div className="page-padding">
            <div className="container-large is-bordered-tablet">
              <div className="padding-section-xslarge">
                <div className="homeexp_products-wrapper">
                  <div className="container-xmedium">
                    <div className="homeexp_product-topcontainer">
                      <h2 data-anim-smoothing="0.8" data-anim="scrub-words" data-anim-to="#000000" data-anim-from="#727272" data-anim-stagger="0.15" data-anim-start="top 80%" data-anim-end="bottom 70%" className="homeexp_whyitmatters-heading is-muted is-max-width-sm">
                        Connect knowledge across tools. Preserve what matters. Carry context forward.
                      </h2>
                    </div>
                  </div>

                  <div data-anim-start="top 80%" data-anim="stagger" data-anim-stagger="0.18" className="w-layout-grid homeexp_products-grid">
                    <div id="w-node-f50111eb-33db-49ec-7568-fc014f5125b8-6dcb2ea3" className="homeexp_products-card is-large product-card-contrast">
                      <div className="homeexp_products-card-heading">
                        Planned integrations. <span className="homeexp_products-card-heading is-muted">Breno is being built to connect knowledge across the tools organizations already use.</span>
                      </div>
                      <img src="/landing/search-org.png" loading="lazy" width="684" alt="Connect knowledge" className="homeexp_product-card-bg" style={{ objectFit: 'cover' }}/>
                    </div>

                    <div id="w-node-f50111eb-33db-49ec-7568-fc014f5125bf-6dcb2ea3" className="homeexp_products-card">
                      <div className="homeexp_products-card-heading">
                        Remember decisions. <span className="homeexp_products-card-heading is-muted">The product is designed to preserve decisions and context over time.</span>
                      </div>
                      <img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/6a0cc508a20e0d09cd94efa0_e00e9a548ce63527b1c6c6352e9b47b8_Product-agrnts-bg.webp" loading="lazy" width="336" alt="Take action" className="homeexp_product-card-bg is-lower"/>
                    </div>

                    <div id="w-node-f50111eb-33db-49ec-7568-fc014f5125c6-6dcb2ea3" className="homeexp_products-card">
                      <div className="homeexp_products-card-heading">
                        Retrieve anywhere. <span className="homeexp_products-card-heading is-muted">Portable context across AI workflows is in development.</span>
                      </div>
                      <img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/6a0d934fb80b0109b840c74d_Product-search-bg.webp" loading="lazy" width="336" alt="Understand context" className="homeexp_product-card-bg"/>
                    </div>

                    <div id="w-node-f50111eb-33db-49ec-7568-fc014f5125cd-6dcb2ea3" className="homeexp_products-card is-large product-card-contrast">
                      <div className="homeexp_products-card-heading">
                        Act with approval. <span className="homeexp_products-card-heading is-muted">Human-controlled workflow actions are in development.</span>
                      </div>
                      <img src="/landing/fragmented.png" loading="lazy" width="682.5" alt="Work everywhere" className="homeexp_product-card-bg" style={{ objectFit: 'cover' }}/>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECURITY & TRANSPARENCY ================= */}
        <section id="security" className="section_homeexp_bfe">
          <div className="page-padding">
            <div className="container-large is-bordered-inline is-relative">
              <img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/6a09ed883fa1c100b0bf239d_Letter%20Dot%20Grid%20-%205%20dpi.webp" loading="lazy" alt="" className="homeexp_middle-dotgrid is-right"/>
              <div className="homeexp_bfe-divider"></div>
              <div className="padding-section-large is-mobile-low">
                <div className="container-xmedium">
                  <div className="homeexp_bfe-wrapper">
                    <div data-anim-start="top 85%" data-anim="stagger" data-anim-stagger="0.18" className="homeexp_bfe-cards-stack" style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%' }}>
                      <div className="homeexp_bfe-card" style={{ width: '100%' }}>
                        <div className="homeexp_icon-middle w-embed">
                          <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6.63951 16.9635C4.73397 16.398 3.151 15.2437 1.8906 13.5005C0.630201 11.7573 0 9.79376 0 7.60983V2.48057L6.63951 0L13.279 2.48057V7.60983C13.279 7.6767 13.2781 7.74357 13.2762 7.81044C13.2744 7.87731 13.2718 7.94418 13.2681 8.01105C13.1502 7.9916 13.0341 7.97706 12.9198 7.96742C12.8053 7.95761 12.688 7.95271 12.5677 7.95271C12.5243 7.95271 12.483 7.95453 12.4436 7.95817C12.4043 7.9618 12.3629 7.96726 12.3196 7.97453C12.3233 7.91383 12.3259 7.85454 12.3277 7.79669C12.3296 7.73899 12.3305 7.6767 12.3305 7.60983V3.12816L6.63951 1.01229L0.948502 3.12816V7.60983C0.948502 9.52264 1.48599 11.2616 2.56096 12.8266C3.63592 14.3916 4.99544 15.435 6.63951 15.9566C6.84597 15.8933 7.04745 15.8163 7.24395 15.7257C7.44044 15.6353 7.63418 15.5359 7.82514 15.4276V16.5075C7.6375 16.6088 7.44487 16.6975 7.24727 16.7735C7.04966 16.8496 6.84708 16.9129 6.63951 16.9635ZM10.7838 17C10.5624 17 10.3667 16.9149 10.1964 16.7446C10.0261 16.5744 9.94101 16.3786 9.94101 16.1573V13.5015C9.94101 13.2801 10.0261 13.0904 10.1964 12.9324C10.3667 12.7743 10.5624 12.6952 10.7838 12.6952H10.8895V11.7467C10.8895 11.2737 11.0509 10.8758 11.3737 10.553C11.6967 10.2301 12.0947 10.0686 12.5677 10.0686C13.0406 10.0686 13.4386 10.2301 13.7616 10.553C14.0844 10.8758 14.2458 11.2737 14.2458 11.7467V12.6952H14.3515C14.5779 12.6952 14.7719 12.7743 14.9335 12.9324C15.0952 13.0904 15.176 13.2801 15.176 13.5015V16.1573C15.176 16.3786 15.0952 16.5744 14.9335 16.7446C14.7719 16.9149 14.5779 17 14.3515 17H10.7838ZM11.6191 12.6952H13.5162V11.7467C13.5162 11.478 13.4253 11.2527 13.2435 11.0709C13.0617 10.8891 12.8364 10.7982 12.5677 10.7982C12.2989 10.7982 12.0736 10.8891 11.8918 11.0709C11.71 11.2527 11.6191 11.478 11.6191 11.7467V12.6952Z" fill="#1F1F1F"/>
                          </svg>
                        </div>
                        <div className="homeexp_bfe-card-heading">
                          Data handling details are being established during private alpha <span className="homeexp_bfe-card-heading is-muted">Contact Brainers Labs for current alpha data handling information.</span>
                        </div>
                      </div>

                      <div className="homeexp_bfe-card" style={{ width: '100%' }}>
                        <div className="homeexp_icon-middle w-embed">
                          <svg width="20" height="13" viewBox="0 0 20 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12.5143 9.08675C13.2226 8.37542 13.5768 7.51167 13.5768 6.4955C13.5768 5.47933 13.2211 4.61708 12.5097 3.90875C11.7984 3.20042 10.9347 2.84625 9.9185 2.84625C8.90233 2.84625 8.04008 3.20192 7.33175 3.91325C6.62342 4.62458 6.26925 5.48833 6.26925 6.5045C6.26925 7.52067 6.62492 8.38292 7.33625 9.09125C8.04758 9.79958 8.91133 10.1538 9.9275 10.1538C10.9437 10.1538 11.8059 9.79808 12.5143 9.08675ZM8.0105 8.4125C7.4855 7.8875 7.223 7.25 7.223 6.5C7.223 5.75 7.4855 5.1125 8.0105 4.5875C8.5355 4.0625 9.173 3.8 9.923 3.8C10.673 3.8 11.3105 4.0625 11.8355 4.5875C12.3605 5.1125 12.623 5.75 12.623 6.5C12.623 7.25 12.3605 7.8875 11.8355 8.4125C11.3105 8.9375 10.673 9.2 9.923 9.2C9.173 9.2 8.5355 8.9375 8.0105 8.4125ZM4.00375 11.2317C2.22175 10.0529 0.887167 8.47567 0 6.5C0.887167 4.52433 2.22083 2.94708 4.001 1.76825C5.78117 0.589416 7.75425 0 9.92025 0C12.0863 0 14.0603 0.589416 15.8422 1.76825C17.6243 2.94708 18.9588 4.52433 19.846 6.5C18.9588 8.47567 17.6252 10.0529 15.845 11.2317C14.0648 12.4106 12.0918 13 9.92575 13C7.75975 13 5.78575 12.4106 4.00375 11.2317ZM15.1105 10.5125C16.6855 9.52083 17.8897 8.18333 18.723 6.5C17.8897 4.81667 16.6855 3.47917 15.1105 2.4875C13.5355 1.49583 11.8063 1 9.923 1C8.03967 1 6.3105 1.49583 4.7355 2.4875C3.1605 3.47917 1.95633 4.81667 1.123 6.5C1.95633 8.18333 3.1605 9.52083 4.7355 10.5125C6.3105 11.5042 8.03967 12 9.923 12C11.8063 12 13.5355 11.5042 15.1105 10.5125Z" fill="#1F1F1F"/>
                          </svg>
                        </div>
                        <div className="homeexp_bfe-card-heading">
                          Human-in-the-loop control <span className="homeexp_bfe-card-heading is-muted is-left-2px">Human-controlled actions are a product design goal.</span>
                        </div>
                      </div>

                      <div className="homeexp_bfe-card is-last" style={{ width: '100%' }}>
                        <div className="homeexp_icon-middle w-embed">
                          <svg width="14" height="19" viewBox="0 0 14 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5.577 8.423C5.19233 8.0385 5 7.56417 5 7C5 6.43583 5.19233 5.9615 5.577 5.577C5.9615 5.19233 6.43583 5 7 5C7.56417 5 8.0385 5.19233 8.423 5.577C8.80767 5.9615 9 6.43583 9 7C9 7.56417 8.80767 8.0385 8.423 8.423C8.0385 8.80767 7.56417 9 7 9C6.43583 9 5.9615 8.80767 5.577 8.423ZM2 18.4615V11.8713C1.36667 11.2481 0.875 10.5186 0.525 9.68275C0.175 8.84675 0 7.9525 0 7C0 5.04867 0.678833 3.39417 2.0365 2.0365C3.39417 0.678834 5.04867 0 7 0C8.95133 0 10.6058 0.678834 11.9635 2.0365C13.3212 3.39417 14 5.04867 14 7C14 7.9525 13.825 8.84675 13.475 9.68275C13.125 10.5186 12.6333 11.2481 12 11.8713V18.4615L7 16.9615L2 18.4615ZM11.25 11.25C12.4167 10.0833 13 8.66667 13 7C13 5.33333 12.4167 3.91667 11.25 2.75C10.0833 1.58333 8.66667 1 7 1C5.33333 1 3.91667 1.58333 2.75 2.75C1.58333 3.91667 1 5.33333 1 7C1 8.66667 1.58333 10.0833 2.75 11.25C3.91667 12.4167 11.25 11.25ZM3 17.0443L7 15.923L11 17.0443V12.7135C10.4423 13.1237 9.82275 13.4407 9.14125 13.6645C8.45992 13.8882 7.74617 14 7 14C6.25383 14 5.54008 13.8882 4.85875 13.6645C4.17725 13.4407 3.55767 13.1237 3 12.7135V17.0443Z" fill="#1F1F1F"/>
                          </svg>
                        </div>
                        <div className="homeexp_bfe-card-heading">
                          Total transparency &amp; citations <span className="homeexp_bfe-card-heading is-muted">Source context and transparent actions are being developed.</span>
                        </div>
                      </div>
                    </div>

                    <div id="w-node-f50111eb-33db-49ec-7568-fc014f512326-6dcb2ea3" className="homeexp_bfe-leftcontainer">
                      <h2 data-anim-end="bottom 55%" data-anim="scrub-words" data-anim-to="#000000" data-anim-from="#727272" data-anim-stagger="0.4" data-anim-start="top 65%" className="homeexp_whyitmatters-heading is-muted">
                        Breno is being built with a focus on useful context and human control. Specific product and security capabilities are being validated during private alpha.
                      </h2>
                      <a href="#waitlist" className="button-24 is-black w-button">
                        Request alpha access
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Architectural Principles Strip */}
              <div className="container-large is-bordered-inline architectural-principles-strip" style={{ padding: '24px 0', borderTop: '1px solid rgba(10, 16, 32, 0.08)' }}>
                <div className="architectural-principles-container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '32px', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#596273', fontSize: '13px', fontWeight: 500 }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10B981' }} />
                    Integrations in development
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#596273', fontSize: '13px', fontWeight: 500 }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10B981' }} />
                    Data handling details available on request
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#596273', fontSize: '13px', fontWeight: 500 }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10B981' }} />
                    Deployment options under evaluation
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#596273', fontSize: '13px', fontWeight: 500 }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10B981' }} />
                    Human control is a design goal
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#596273', fontSize: '13px', fontWeight: 500 }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10B981' }} />
                    MCP support under evaluation
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= FAQ SECTION ================= */}
        <FAQSection />

        {/* ================= CLOSING CTA / WAITLIST SECTION ================= */}
        <section id="waitlist" className="section_homeexp_cta">
          <div className="page-padding">
            <div className="container-large is-bordered-inline">
              <div
                className="homeexp_cta-wrapper"
                style={{
                  backgroundColor: '#FFFFFF',
                  backgroundImage: 'linear-gradient(90deg, #FFFFFF 0%, #FFFFFF 48%, rgba(255, 255, 255, 0) 72%), url(/landing/cta-og.png)',
                  backgroundPosition: 'right bottom',
                  backgroundRepeat: 'no-repeat',
                  backgroundSize: 'contain',
                  position: 'relative',
                  overflow: 'hidden',
                  padding: '80px 48px',
                  minHeight: '360px',
                  display: 'flex',
                  alignItems: 'center',
                  borderRadius: '16px',
                  border: '1px solid rgba(10, 16, 32, 0.08)',
                  boxShadow: '0 20px 48px -12px rgba(10, 16, 32, 0.06)',
                }}
              >
                <div className="container-xmedium" style={{ width: '100%' }}>
                  <div className="homeexp_cta_heading-wrapper" style={{ width: '100%', alignItems: 'center' }}>
                    <h2
                      className="homeexp_resources-heading"
                      style={{
                        fontSize: 'clamp(1.75rem, 2.2vw, 2.25rem)',
                        lineHeight: 1.1,
                        margin: 0,
                        minWidth: '260px',
                        flexShrink: 0,
                        color: '#0D1320',
                      }}
                    >
                      <span style={{ whiteSpace: 'nowrap' }}>Join the</span>
                      <span style={{ display: 'block', whiteSpace: 'nowrap' }}>private alpha</span>
                    </h2>
                    <p
                      style={{
                        color: '#596273',
                        fontSize: '1.15rem',
                        lineHeight: 1.5,
                        width: '100%',
                        maxWidth: '520px',
                        flex: '0 1 600px',
                        margin: '8px 0 20px 0',
                      }}
                    >
                      Breno AI is in private alpha for teams and organizations. Request updates while integrations and product capabilities are being developed. Built by Brainers Labs.
                    </p>
                    <HeroWaitlistForm source="final-cta" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <style dangerouslySetInnerHTML={{ __html: `
          @media (max-width: 768px) {
            .homeexp_hero-wrapper {
              align-items: center !important;
              text-align: center !important;
            }
            .homeexp-hero_heading {
              font-size: 1.7rem !important;
              line-height: 1.2 !important;
              text-align: center !important;
            }
            .hero-eyebrow-tag {
              margin-left: auto !important;
              margin-right: auto !important;
              text-align: center !important;
            }
            .hero-description-text {
              text-align: center !important;
              margin-left: auto !important;
              margin-right: auto !important;
            }
            .homehero_buttons-wrapper {
              justify-content: center !important;
              width: 100% !important;
            }
            .architectural-principles-container {
              justify-content: flex-start !important;
              padding-left: 12px !important;
              padding-right: 12px !important;
              gap: 16px !important;
            }
            .homeexp_cta-wrapper {
              background-image: linear-gradient(180deg, rgba(255, 255, 255, 0.38) 0%, rgba(255, 255, 255, 0.22) 52%, rgba(255, 255, 255, 0.42) 100%), url(/landing/cta-og.png) !important;
              background-size: 145% auto !important;
              background-position: 78% center !important;
              padding: 48px 20px !important;
            }
            .homeexp_cta_heading-wrapper {
              width: 100% !important;
              max-width: 100% !important;
              padding-left: 0 !important;
              padding-right: 0 !important;
              align-items: center !important;
              text-align: center !important;
            }
          }
        ` }} />
      </main>

      {/* ================= SLICK SIDENAV RAIL ================= */}
      <div data-sidenav="rail" role="navigation" aria-label="Section navigation" className="sidenav_rail">
        <div className="w-embed">
          <style dangerouslySetInnerHTML={{ __html: `
            @media (max-width: 1199px) {
              .sidenav_rail { display: none; }
            }
          ` }} />
        </div>
        <div data-sidenav="list" className="sidenav_list">
          <a href="#problem-statement" className="sidenav_item w-inline-block">
            <div data-sidenav="icon" className="sidenav_icon is-active">
              <div className="sidenav_icon-svg w-embed">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2.05029 11.7962V13.5892C2.05029 13.697 2.08445 13.7823 2.15088 13.849C2.21752 13.9155 2.30277 13.9495 2.41064 13.9495H4.20361V14.7171H2.41064C2.09148 14.7171 1.82238 14.6092 1.60693 14.3939C1.39144 14.1784 1.28369 13.9085 1.28369 13.5892V11.7962H2.05029ZM14.7173 11.7962V13.5892C14.7173 13.9085 14.6095 14.1784 14.394 14.3939C14.1785 14.6094 13.9087 14.7171 13.5894 14.7171H11.7964V13.9495H13.5894C13.6972 13.9495 13.7825 13.9155 13.8491 13.849C13.9157 13.7823 13.9497 13.697 13.9497 13.5892V11.7962H14.7173ZM8.3833 11.2318V11.9984H7.6167V11.2318H8.3833ZM8.3833 4.0013V9.43489H7.6167V4.0013H8.3833ZM4.20361 1.28352V2.05013H2.41064C2.30279 2.05013 2.21752 2.08418 2.15088 2.15071C2.08435 2.21735 2.05029 2.30262 2.05029 2.41048V4.20345H1.28369V2.41048C1.28369 2.09115 1.39144 1.82226 1.60693 1.60677C1.82243 1.39127 2.09132 1.28352 2.41064 1.28352H4.20361ZM13.5894 1.28352C13.9087 1.28352 14.1785 1.39127 14.394 1.60677C14.6093 1.82221 14.7173 2.09131 14.7173 2.41048V4.20345H13.9497V2.41048C13.9497 2.30261 13.9157 2.21736 13.8491 2.15071C13.7825 2.08428 13.6971 2.05013 13.5894 2.05013H11.7964V1.28352H13.5894Z" fill="currentColor" stroke="currentColor" strokeWidth="0.1"/>
                </svg>
              </div>
            </div>
            <div data-sidenav="label" className="sidenav_label is-active">Problem</div>
          </a>

          <a href="#solution" className="sidenav_item w-inline-block">
            <div data-sidenav="icon" className="sidenav_icon">
              <div className="sidenav_icon-svg w-embed">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7.77413 13.2116C7.4385 13.2116 7.15263 13.0936 6.9165 12.8574C6.6805 12.6214 6.5625 12.3356 6.5625 12V10.5433C5.91725 10.1231 5.41219 9.57975 5.04731 8.91338C4.68244 8.24713 4.5 7.53081 4.5 6.76444C4.5 5.51344 4.93725 4.44831 5.81175 3.56906C6.68625 2.68969 7.749 2.25 9 2.25C10.251 2.25 11.3137 2.68725 12.1883 3.56175C13.0627 4.43625 13.5 5.499 13.5 6.75C13.5 7.526 13.3176 8.24644 12.9527 8.91131C12.5878 9.57619 12.0828 10.1202 11.4375 10.5433V12C11.4375 12.3356 11.3195 12.6214 11.0835 12.8574C10.8474 13.0936 10.5615 13.2116 10.2259 13.2116H7.77413ZM7.77413 12.4616H10.2259C10.3605 12.4616 10.4711 12.4183 10.5578 12.3317C10.6443 12.2452 10.6875 12.1346 10.6875 12V10.1452L11.1375 9.825C11.6404 9.46538 12.0349 9.01613 12.321 8.47725C12.607 7.93825 12.75 7.3625 12.75 6.75C12.75 5.7125 12.3844 4.82812 11.6531 4.09688C10.9219 3.36563 10.0375 3 9 3C7.9625 3 7.07812 3.36563 6.34688 4.09688C5.61563 4.82812 5.25 5.7125 5.25 6.75C5.25 7.3625 5.393 7.93825 5.679 8.47725C5.96513 9.01613 6.35963 9.46538 6.8625 9.825L7.3125 10.1452V12C7.3125 12.1346 7.35575 12.2452 7.44225 12.3317C7.52888 12.4183 7.6395 12.4616 7.77413 12.4616ZM7.62975 15.75C7.523 15.75 7.43381 15.7142 7.36219 15.6426C7.29056 15.5709 7.25475 15.4818 7.25475 15.375V15H10.7453V15.375C10.7453 15.4818 10.7094 15.5709 10.6378 15.6426C10.5662 15.7142 10.477 15.75 10.3703 15.75H7.62975Z" fill="currentColor"/>
                </svg>
              </div>
            </div>
            <div data-sidenav="label" className="sidenav_label">Platform</div>
          </a>

          <a href="#platform" className="sidenav_item w-inline-block">
            <div data-sidenav="icon" className="sidenav_icon">
              <div className="sidenav_icon-svg w-embed">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9.00021 10.0384L1.51465 6.14419L9.00021 2.25L16.5002 6.14419L9.00021 10.0384ZM9.00021 12.8942L1.9459 9.22931L2.72759 8.79956L9.00021 12.039L15.2873 8.79956L16.069 9.22931L9.00021 12.8942ZM9.00021 15.75L1.9459 12.0851L2.72759 11.6554L9.00021 14.8946L15.2873 11.6554L16.069 12.0851L9.00021 15.75ZM9.00021 9.18319L14.9411 6.14419L9.00021 3.10537L3.07371 6.14419L9.00021 9.18319Z" fill="currentColor"/>
                </svg>
              </div>
            </div>
            <div data-sidenav="label" className="sidenav_label">Capabilities</div>
          </a>

          <a href="#security" className="sidenav_item w-inline-block">
            <div data-sidenav="icon" className="sidenav_icon">
              <div className="sidenav_icon-svg w-embed">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 15.7211C7.49325 15.274 6.24156 14.3613 5.24494 12.9829C4.24831 11.6045 3.75 10.0519 3.75 8.325V4.26919L9 2.30775L14.25 4.26919V8.325C14.25 8.37788 14.2493 8.43075 14.2478 8.48363C14.2464 8.5365 14.2443 8.58938 14.2414 8.64225C14.1481 8.62688 14.0563 8.61538 13.9659 8.60775C13.8754 8.6 13.7826 8.59613 13.6875 8.59613C13.6533 8.59613 13.6206 8.59756 13.5894 8.60044C13.5583 8.60331 13.5256 8.60763 13.4914 8.61338C13.4943 8.56538 13.4964 8.5185 13.4978 8.47275C13.4993 8.42713 13.5 8.37788 13.5 8.325V4.78125L9 3.10819L4.5 4.78125V8.325C4.5 9.8375 4.925 11.2125 5.775 12.45C6.625 13.6875 7.7 14.5125 9 14.925C9.16325 14.8749 9.32256 14.814 9.47794 14.7424C9.63331 14.6709 9.7865 14.5923 9.9375 14.5067V15.3606C9.78913 15.4407 9.63681 15.5108 9.48056 15.5709C9.32431 15.6311 9.16413 15.6811 9 15.7211ZM12.2769 15.75C12.1019 15.75 11.9471 15.6827 11.8125 15.5481C11.6779 15.4134 11.6106 15.2586 11.6106 15.0836V12.9836C11.6106 12.8086 11.6779 12.6586 11.8125 12.5336C11.9471 12.4086 12.1019 12.3461 12.2769 12.3461H12.3606V11.5961C12.3606 11.2221 12.4882 10.9075 12.7434 10.6523C12.9988 10.3969 13.3135 10.2692 13.6875 10.2692C14.0615 10.2692 14.3762 10.3969 14.6316 10.6523C14.8868 10.9075 15.0144 11.2221 15.0144 11.5961V12.3461H15.0981C15.2771 12.3461 15.4304 12.4086 15.5582 12.5336C15.6861 12.6586 15.75 12.8086 15.75 12.9836V15.0836C15.75 15.2586 15.6861 15.4134 15.5582 15.5481C15.4304 15.6827 15.2771 15.75 15.0981 15.75H12.2769ZM12.9375 12.3461H14.4375V11.5961C14.4375 11.3836 14.3656 11.2055 14.2219 11.0618C14.0781 10.918 13.9 10.8461 13.6875 10.8461C13.475 10.8461 13.2969 10.918 13.1531 11.0618C13.0094 11.2055 12.9375 11.3836 12.9375 11.5961V12.3461Z" fill="currentColor"/>
                </svg>
              </div>
            </div>
            <div data-sidenav="label" className="sidenav_label">Security</div>
          </a>

          <a href="#faq" className="sidenav_item w-inline-block">
            <div data-sidenav="icon" className="sidenav_icon">
              <div className="sidenav_icon-svg w-embed">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                  <line x1="12" y1="17" x2="12.01" y2="17"></line>
                </svg>
              </div>
            </div>
            <div data-sidenav="label" className="sidenav_label">FAQ</div>
          </a>

          <a href="#waitlist" className="sidenav_item w-inline-block">
            <div data-sidenav="icon" className="sidenav_icon">
              <div className="sidenav_icon-svg w-embed">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <line x1="19" y1="8" x2="19" y2="14"></line>
                  <line x1="22" y1="11" x2="16" y2="11"></line>
                </svg>
              </div>
            </div>
            <div data-sidenav="label" className="sidenav_label">Early Access</div>
          </a>
        </div>
      </div>
    </>
  );
}
