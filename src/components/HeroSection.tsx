import { Link } from "react-router-dom";
import "./HeroSection.css";

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="container-narrow hero__inner">
        <div className="hero__copy">
          <span className="eyebrow">IGA · ACCESS MANAGEMENT · PRIVILEGED ACCESS</span>
          <h1 className="hero__title">
            Identity governance,{" "}
            <span className="hero__title-accent">architected and built.</span>
          </h1>
          <p className="hero__lede">
            I'm <strong>David Ansa</strong> — an Identity &amp; Access
            Management architect who designs the governance capability and then
            delivers it. Five years specialising in identity across estates of{" "}
            <strong>3,000 to 30,000+ users</strong>, in regulated and
            nationally significant environments: UK critical national
            infrastructure, the Lloyd's of London market, US federally
            accredited health data, and NYSE-listed gaming. Equally comfortable
            briefing a CISO on identity posture and debugging a SCIM payload
            the same afternoon.
          </p>
          <div className="hero__cta">
            <Link to="/clients" className="btn btn-primary btn-lg">
              View my client work
            </Link>
            <Link to="/engage" className="btn btn-outline-primary btn-lg">
              Book a call
            </Link>
          </div>
          <div className="hero__stats">
            <div className="hero__stat">
              <span className="hero__stat-value">30,000+</span>
              <span className="hero__stat-label">identities under governance</span>
            </div>
            <div className="hero__stat">
              <span className="hero__stat-value">5 yrs</span>
              <span className="hero__stat-label">identity specialism</span>
            </div>
            <div className="hero__stat">
              <span className="hero__stat-value">SOX · SOC 2 · FedRAMP</span>
              <span className="hero__stat-label">regulated delivery</span>
            </div>
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="hero__terminal surface-card">
            <div className="hero__terminal-bar">
              <span className="hero__dot" style={{ background: "#FB7185" }} />
              <span className="hero__dot" style={{ background: "#FBBF24" }} />
              <span className="hero__dot" style={{ background: "#4ADE80" }} />
              <span className="hero__terminal-title">~/davidansa/identity</span>
            </div>
            <pre className="hero__terminal-body">
{`$ whoami
david.ansa@identity ~ % iam.profile

  role       : Head of IAM · IAM Architect
  focus      : IGA · Access Mgmt · Privileged Access
  platforms  : SailPoint ISC · Okta · Entra ID
  regulated  : SOX ITGC · SOC 2 · FedRAMP
  scale      : 3,000 – 30,000+ identities
  open_to    : architecture + head of IAM roles

$ _`}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
