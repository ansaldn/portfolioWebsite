import { Link } from "react-router-dom";
import { engagementModels, assurances, workingTerms } from "../data/business";
import { LINKEDIN_URL } from "../data/site";

const BusinessPage = () => (
  <>
    <header className="page-head">
      <div className="wrap">
        <h1>Working together</h1>
        <p className="lede">
          I work with companies through my own UK limited company, so
          engagements fit however your business already buys: a day-rate
          contract, a fixed-scope statement of work, a retained advisory
          arrangement, or through a supplier you already use.
        </p>
        <div className="actions">
          <Link to="/pricing" className="btn">
            Get the pricing guide
          </Link>
          <Link to="/engage" className="btn btn--ghost">
            Book a call
          </Link>
        </div>
      </div>
    </header>

    <section className="section" aria-labelledby="models-heading">
      <div className="wrap">
        <div className="section-head">
          <h2 id="models-heading">Ways to contract</h2>
          <p>
            The same senior delivery in each case. Pricing depends on scope
            and length, so it isn't listed here:{" "}
            <Link to="/pricing">request the pricing guide</Link> and it will
            be emailed to you.
          </p>
        </div>
        <div className="models">
          {engagementModels.map((m) => (
            <div key={m.slug}>
              <h3>{m.title}</h3>
              <p>{m.summary}</p>
              <p className="muted">Best for: {m.bestFor}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section section--alt" aria-labelledby="assurance-heading">
      <div className="wrap">
        <div className="section-head">
          <h2 id="assurance-heading">What procurement usually asks</h2>
        </div>
        <div className="assurances">
          {assurances.map((a) => (
            <div key={a.label}>
              <h3>{a.label}</h3>
              <p>{a.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section" aria-labelledby="terms-heading">
      <div className="wrap">
        <div className="section-head">
          <h2 id="terms-heading">At a glance</h2>
        </div>
        <dl className="terms">
          {workingTerms.map((t) => (
            <div key={t.label}>
              <dt>{t.label}</dt>
              <dd>{t.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>

    <section className="section section--alt" aria-labelledby="cta-heading">
      <div className="wrap cta">
        <div>
          <h2 id="cta-heading">Ready to set something up?</h2>
          <p>
            Share a little about the company and the problem, pass a quick
            human check and book a slot. The first call starts already briefed.
          </p>
          <p className="cta__aside">
            Prefer LinkedIn?{" "}
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
              Message me there<span className="visually-hidden"> (opens in a new tab)</span>
            </a>
            .
          </p>
        </div>
        <div className="actions">
          <Link to="/engage" className="btn">
            Book a call
          </Link>
          <Link to="/contact" className="btn btn--ghost">
            Send a brief instead
          </Link>
        </div>
      </div>
    </section>
  </>
);

export default BusinessPage;
