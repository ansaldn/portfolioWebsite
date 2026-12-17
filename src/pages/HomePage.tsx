import { Link } from "react-router-dom";
import LogoWall from "../components/LogoWall";
import { programmes } from "../data/programmes";
import { skillGroups, valueProps } from "../data/skills";
import {
  clearance,
  currentCertifications,
  education,
  previousCertifications,
} from "../data/credentials";
import { LINKEDIN_URL } from "../data/site";

const HomePage = () => (
  <>
    <section className="intro">
      <div className="wrap">
        <h1>I design and build identity governance for regulated organisations.</h1>
        <p className="intro__text">
          I'm <strong>David Ansa</strong>, an identity and access management
          architect based in London. For the last five years I've worked on
          identity estates of 3,000 to 30,000+ people: SailPoint, Okta and
          Microsoft Entra, privileged access, and the audit work that comes
          with SOX, SOC 2 and FedRAMP. I do the architecture and I build it,
          so the plan is one that can actually be delivered.
        </p>
        <div className="actions">
          <Link to="/engage" className="btn">
            Book a call
          </Link>
          <Link to="/clients" className="btn btn--ghost">
            See client work
          </Link>
        </div>

        <dl className="facts">
          <div>
            <dt>Working on</dt>
            <dd>IGA, access management, privileged access</dd>
          </div>
          <div>
            <dt>Platforms</dt>
            <dd>SailPoint ISC, Okta, Microsoft Entra</dd>
          </div>
          <div>
            <dt>Available for</dt>
            <dd>Consulting and contract work, and permanent Head of IAM roles</dd>
          </div>
        </dl>
      </div>
    </section>

    <section className="section" aria-labelledby="work-heading">
      <div className="wrap">
        <div className="section-head">
          <h2 id="work-heading">Selected work</h2>
          <p>
            Four programmes, with the problem, the design decision and the
            judgement behind it.
          </p>
        </div>

        <ul className="work-list">
          {programmes.map((p) => (
            <li key={p.slug} className="work-item">
              <div>
                <h3>{p.title}</h3>
                <p className="work-item__context">{p.context}</p>
                {p.clientSlug && (
                  <Link to={`/clients#${p.clientSlug}`} className="arrow-link">
                    Read the engagement<span className="visually-hidden">: {p.title}</span>
                  </Link>
                )}
              </div>
              <div className="work-item__body">
                <p>{p.description}</p>
                <ul>
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <p className="work-item__stack">{p.tags.join(" · ")}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="section section--alt" aria-labelledby="clients-heading">
      <div className="wrap">
        <div className="section-head section-head--split">
          <div>
            <h2 id="clients-heading">Clients</h2>
            <p>
              Gaming, fintech and insurance, industry, healthcare, edtech,
              retail and SaaS.
            </p>
          </div>
          <Link to="/clients" className="arrow-link">
            All engagements in detail
          </Link>
        </div>
        <LogoWall />
      </div>
    </section>

    <section className="section" aria-labelledby="skills-heading">
      <div className="wrap">
        <div className="section-head">
          <h2 id="skills-heading">What I work on</h2>
        </div>
        <div className="columns">
          {valueProps.map((v) => (
            <div key={v.headline}>
              <h3>{v.headline}</h3>
              <p>{v.detail}</p>
            </div>
          ))}
        </div>

        <div className="platforms">
          {skillGroups.map((g) => (
            <div key={g.title}>
              <h3>{g.title}</h3>
              <p>{g.skills.join(", ")}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section section--alt" aria-labelledby="background-heading">
      <div className="wrap">
        <div className="section-head">
          <h2 id="background-heading">Background</h2>
        </div>
        <div className="background-grid">
          <div>
            <h3>Education</h3>
            <ul>
              {education.map((e) => (
                <li key={e.qualification}>
                  {e.qualification}
                  {e.grade ? `, ${e.grade}` : ""}
                  <span className="muted">
                    {e.institution}, {e.period}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Clearance</h3>
            <ul>
              <li>
                {clearance.name}
                <span className="muted">{clearance.detail}</span>
              </li>
            </ul>
          </div>
          <div>
            <h3>Certifications</h3>
            <ul>
              {currentCertifications.map((c) => (
                <li key={c.name}>
                  {c.name}
                  <span className="muted">{c.held}</span>
                </li>
              ))}
            </ul>
            <p className="muted" style={{ fontSize: "0.9375rem" }}>
              Previously held:{" "}
              {previousCertifications
                .map((c) => `${c.name} (${c.held})`)
                .join("; ")}
              .
            </p>
          </div>
        </div>
      </div>
    </section>

    <section className="section" aria-labelledby="cta-heading">
      <div className="wrap cta">
        <div>
          <h2 id="cta-heading">Building or fixing an identity programme?</h2>
          <p>
            I take on IGA programmes, privileged access, identity
            modernisation, M&amp;A integration and regulated delivery, as a
            consultant or on contract. I'm also open to conversations about
            permanent Head of IAM roles.
          </p>
        </div>
        <div className="actions">
          <Link to="/engage" className="btn">
            Book a call
          </Link>
          <a
            href={LINKEDIN_URL}
            className="btn btn--ghost"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn<span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  </>
);

export default HomePage;
