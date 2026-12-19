import { compare, faqs, plans, process, services, solutions, stack, why } from "@/lib/data";

function Head({ tag, title, text }: { tag: string; title: string; text: string }) {
  return (
    <div className="head">
      <div>
        <span className="mono">/ {tag}</span>
        <h2>{title}</h2>
      </div>
      <p>{text}</p>
    </div>
  );
}

export function Values() {
  const items = [
    ["Remote-first delivery", "Teams that overlap your working hours."],
    ["Security from day one", "Built into the architecture, not bolted on."],
    ["Made to scale", "Clean foundations that grow with your users."],
    ["Plain communication", "Weekly demos, clear scope, no surprises."],
  ];
  return (
    <section className="values">
      <div className="wrap">
        {items.map(([b, s]) => (
          <div key={b}><b>{b}</b><span>{s}</span></div>
        ))}
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section className="sec" id="services">
      <div className="wrap">
        <Head tag="Services" title="Nine ways we ship for you" text="Pick one service or hand us the whole product. The same team covers strategy, design, engineering and growth." />
        <div className="grid3">
          {services.map((s, i) => (
            <article className="cell" key={s.title}>
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul className="tags">{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Solutions() {
  return (
    <section className="sec alt" id="solutions">
      <div className="wrap">
        <Head tag="Solutions" title="Ready-to-adapt solutions" text="Starting from a proven structure saves weeks. We customise each one to your process, data and brand." />
        <div className="sol">
          {solutions.map(([b, s]) => (
            <a href="#contact" key={b}><b>{b}</b><span>{s}</span></a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="sec" id="process">
      <div className="wrap">
        <Head tag="Process" title="Six steps from idea to launch" text="The same path every time, so you always know what happens next and what it needs from you." />
        <div className="grid3 proc">
          {process.map(([h, p], i) => (
            <div className="cell" key={h}>
              <span className="big">{String(i + 1).padStart(2, "0")}</span>
              <h3>{h}</h3>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Pricing() {
  return (
    <section className="sec alt" id="pricing">
      <div className="wrap">
        <Head tag="Engagement" title="Engagements that fit your stage" text="Three ways to work with us. Final cost depends on scope, and we quote in writing before you commit." />
        <div className="price">
          {plans.map((p) => (
            <div className={`plan${p.popular ? " pop" : ""}`} key={p.name}>
              {p.popular && <span className="badge">Most requested</span>}
              <h3>{p.name}</h3>
              <p className="sub">{p.blurb}</p>
              <div className="amt">{p.price}<small>{p.unit}</small></div>
              <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
              <a className={`btn${p.popular ? " blue" : ""}`} href="#contact">{p.cta}</a>
            </div>
          ))}
        </div>
        <p className="fine">Sample starting prices for this draft. Replace them with your own rates before launch.</p>
      </div>
    </section>
  );
}

export function Why() {
  return (
    <section className="sec" id="why">
      <div className="wrap">
        <Head tag="Why Trovexo" title="Why teams pick Trovexo" text="You get the range of an agency with the focus of a product team." />
        <div className="why">
          {why.map(([h, p]) => (
            <div key={h}><h3>{h}</h3><p>{p}</p></div>
          ))}
        </div>
        <div className="cmp">
          <table>
            <thead>
              <tr>{compare.head.map((h, i) => <th key={h} className={i === 1 ? "us" : undefined}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {compare.rows.map((r) => (
                <tr key={r[0]}>{r.map((c, i) => <td key={i} className={i === 1 ? "us" : undefined}>{c}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function Stack() {
  return (
    <section className="sec alt" id="stack">
      <div className="wrap">
        <Head tag="Tech stack" title="Tools we build with" text="Mature, well-supported technology chosen for your product, not for our habits." />
        {stack.map(([g, items]) => (
          <div className="sg" key={g}>
            <h3>{g}</h3>
            <div className="chips">{items.map((i) => <span key={i}>{i}</span>)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="sec" id="faq">
      <div className="wrap">
        <Head tag="FAQ" title="Questions we hear first" text="Can't see yours? Send it through the form below." />
        <div className="faq">
          {faqs.map(([q, a], i) => (
            <details key={q} open={i === 0}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
