import { Link } from "react-router-dom";
import { services, engagementPhases, faq } from "../data/services";
import { clients } from "../data/clients";

const companyFor = (slug: string) => clients.find((c) => c.slug === slug);

const ServicesPage = () => (
  <>
    <header className="page-head">
      <div className="wrap">
        <h1>Identity architecture, designed and delivered</h1>
        <p className="lede">
          I work with security, identity and platform teams to design the
          governance capability and then build it. Below is how I usually
          engage. If nothing fits exactly, get in touch and we'll shape
          something around what you need.
        </p>
        <div className="actions">
          <Link to="/contact" className="btn">
            Send a brief
          </Link>
          <a href="#how-i-work" className="btn btn--ghost">
            How engagements run
          </a>
        </div>
      </div>
    </header>

    <section className="section" aria-labelledby="services-heading">
      <div className="wrap">
        <h2 id="services-heading" className="visually-hidden">
          Services
        </h2>
        <div className="services-grid">
          {services.map((s) => (
            <article key={s.slug} id={s.slug} className="service">
              <div>
                <h3>{s.title}</h3>
                <p className="service__tagline">{s.tagline}</p>
              </div>
              <div className="service__body">
                <p>{s.description}</p>
                <p className="service__label">What you get</p>
                <ul>
                  {s.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                <p className="service__meta">
                  <strong>Typical stack:</strong> {s.stack.join(", ")}
                </p>
                {s.proof.length > 0 && (
                  <p className="service__meta">
                    <strong>Delivered for:</strong>{" "}
                    {s.proof.map((slug, i) => {
                      const c = companyFor(slug);
                      if (!c) return null;
                      return (
                        <span key={slug}>
                          {i > 0 && ", "}
                          <Link to={`/clients#${slug}`}>{c.company}</Link>
                        </span>
                      );
                    })}
                  </p>
                )}
                <p className="service__more">
                  <Link to={`/contact?topic=${s.slug}`} className="arrow-link">
                    Send a brief about this
                    <span className="visually-hidden">: {s.title}</span>
                  </Link>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section
      className="section section--alt"
      id="how-i-work"
      aria-labelledby="phases-heading"
    >
      <div className="wrap">
        <div className="section-head">
          <h2 id="phases-heading">How engagements run</h2>
          <p>
            From a two-week proof of concept to a twelve-month programme, the
            same four phases. Only the length changes.
          </p>
        </div>
        <ol className="phases">
          {engagementPhases.map((p) => (
            <li key={p.number}>
              <h3>{p.title}</h3>
              <p className="muted" style={{ marginBottom: "0.5rem" }}>
                {p.duration}
              </p>
              <p>{p.description}</p>
              <ul>
                {p.outcomes.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section className="section" aria-labelledby="faq-heading">
      <div className="wrap">
        <div className="section-head">
          <h2 id="faq-heading">Common questions</h2>
        </div>
        <div className="faq">
          {faq.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>

    <section className="section section--alt" aria-labelledby="cta-heading">
      <div className="wrap cta">
        <div>
          <h2 id="cta-heading">Ready to scope something?</h2>
          <p>
            The brief takes a couple of minutes and gives me enough context to
            make the first call useful. Everything you send is treated as
            commercial in confidence.
          </p>
        </div>
        <div className="actions">
          <Link to="/contact" className="btn">
            Send a brief
          </Link>
          <Link to="/pricing" className="btn btn--ghost">
            Get the pricing guide
          </Link>
        </div>
      </div>
    </section>
  </>
);

export default ServicesPage;
