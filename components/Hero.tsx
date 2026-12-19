export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div>
          <div className="cats mono">
            <span>Software</span>
            <span>AI</span>
            <span>Automation</span>
            <span>Growth</span>
          </div>
          <h1>
            We build technology that moves <em>your business forward</em>
          </h1>
          <p className="lead">
            Trovexo is an end-to-end software and digital agency. We design and build scalable SaaS platforms, custom
            software, web and mobile apps, ERP systems and AI automation that help you launch faster and scale with
            confidence.
          </p>
          <div className="cta">
            <a className="btn blue" href="#contact">Book a free consultation →</a>
            <a className="btn" href="#services">Explore our services</a>
          </div>
          <p className="hint">Clear strategy. Transparent delivery. Technology built around your goals.</p>
          <div className="stats">
            <div><b>9</b><span>Service lines</span></div>
            <div><b>6</b><span>Step process</span></div>
            <div><b>NDA</b><span>On request</span></div>
          </div>
        </div>

        <aside className="mock" aria-label="Example project dashboard">
          <div className="mock-bar">
            <i /><i /><i />
            <code>trovexo.app / project</code>
            <span className="live">LIVE</span>
          </div>
          <div className="mock-body">
            <span className="mono">Sample project</span>
            <h3>Web application</h3>
            <div className="steps">
              <div className="step">Discover<small>Goals, users</small></div>
              <div className="step">Design<small>Prototype</small></div>
              <div className="step on">Build<small>Sprint 3</small></div>
              <div className="step">Launch<small>Deploy</small></div>
            </div>
            <div className="run">
              <small>Now running</small>
              <p>Sprint 3: payments and admin panel</p>
              <div className="track"><i /></div>
            </div>
          </div>
          <p className="mock-note">Illustration only. Every client gets a live view like this.</p>
        </aside>
      </div>
    </section>
  );
}
