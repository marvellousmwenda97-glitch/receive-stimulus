const steps = [
  {
    number: '01',
    symbol: 'search',
    title: 'Click CHECK NOW!',
    description: 'Start exploring relief programs using the button above.',
  },
  {
    number: '02',
    symbol: '✓',
    title: 'Complete the form',
    description: 'Provide your basic details through the program’s secure application process.',
  },
  {
    number: '03',
    symbol: '→',
    title: 'Check your eligibility',
    description: 'Review program requirements to learn whether you may qualify for assistance.',
  },
]

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <span>SC</span>
    </span>
  )
}

export function StimulusLanding() {
  return (
    <main>
      <section className="hero-section" aria-labelledby="hero-title">
        <header className="site-header">
          <a className="brand" href="https://wetcj.site/28JHMQ8P/8KRTR28" target="_blank" rel="noreferrer" aria-label="Stimulus Check" id="top">
            <BrandMark />
            <span>Stimulus <strong>Check</strong></span>
          </a>
          <a className="nav-link" href="https://wetcj.site/28JHMQ8P/8KRTR28" target="_blank" rel="noreferrer">How it works</a>
        </header>

        <div className="hero-content">
          <p className="eyebrow">RELIEF PROGRAM GUIDE</p>
          <h1 id="hero-title">Claim Your Stimulus Check</h1>
          <p className="hero-copy">
            Find out if you may qualify for available stimulus assistance with a quick, secure eligibility check.
          </p>
          <a className="cta-button" href="https://wetcj.site/28JHMQ8P/8KRTR28" target="_blank" rel="noreferrer">
            CHECK NOW <span aria-hidden="true">→</span>
          </a>
          <p className="trust-note">
            <span className="shield-icon" aria-hidden="true">✓</span>
            Explore programs. Eligibility varies.
          </p>
        </div>
      </section>

      <section className="steps-section" id="how-it-works" aria-labelledby="steps-title">
        <div className="section-heading">
          <p className="eyebrow">A CLEARER NEXT STEP</p>
          <h2 id="steps-title">How it works</h2>
          <p>Three simple steps to check your eligibility and learn what may be available.</p>
        </div>

        <div className="steps-grid">
          {steps.map((step) => (
            <article className="step-card" key={step.number}>
              <span className="step-number">{step.number}</span>
              <span className="step-icon" aria-hidden="true">
                {step.symbol === 'search' ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <circle cx="10.8" cy="10.8" r="6.3" />
                    <path d="m15.5 15.5 4.2 4.2" strokeLinecap="round" />
                  </svg>
                ) : step.symbol}
              </span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <p className="footer-lead">Explore relief programs and eligibility.</p>
        <p>Learn about possible benefits and next steps.</p>
        <p className="disclaimer">Not affiliated with any government agency. Eligibility and available assistance vary by program.</p>
        <p className="copyright">© 2026 Stimulus Check</p>
      </footer>
    </main>
  )
}
