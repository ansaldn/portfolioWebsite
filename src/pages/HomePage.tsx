import { Link } from "react-router-dom";
import HeroSection from "../components/HeroSection";
import CredentialsCarousel from "../components/CredentialsCarousel";
import IndustryShowcase from "../components/IndustryShowcase";
import ProgrammeStrip from "../components/ProgrammeStrip";
import SkillsStrip from "../components/SkillsStrip";
import { education } from "../data/credentials";
import "./HomePage.css";

const HomePage = () => {
  return (
    <main>
      <HeroSection />

      {/* 1. Proof first — where I've delivered */}
      <section className="section section--alt" id="clients">
        <div className="container-narrow">
          <div className="section-heading section-heading--row">
            <div>
              <span className="eyebrow">CLIENTS</span>
              <h2>Where I've delivered</h2>
              <p>
                Engagements across gaming, fintech, industry, healthcare,
                edtech, retail and SaaS. Hover an industry to spotlight the
                companies — or open the full page for the deep dives.
              </p>
            </div>
            <Link to="/clients" className="btn btn-outline-primary">
              View all clients →
            </Link>
          </div>

          <IndustryShowcase />
        </div>
      </section>

      {/* 2. Flagship architecture work */}
      <section className="section" id="programmes">
        <div className="container-narrow">
          <div className="section-heading">
            <span className="eyebrow">SELECTED PROGRAMME DELIVERY</span>
            <h2>Architecture, and the delivery behind it</h2>
            <p>
              Four programmes that show the shape of the work — the problem,
              the design decision, and the judgement applied. Written at the
              level a CISO or Head of Security actually needs.
            </p>
          </div>
          <ProgrammeStrip />
        </div>
      </section>

      {/* 3. What I do — capabilities */}
      <section className="section section--alt" id="skills">
        <div className="container-narrow">
          <div className="section-heading">
            <span className="eyebrow">CAPABILITIES</span>
            <h2>What I bring to the engagement</h2>
            <p>
              What commercial and government clients hire me for — identity
              governance, access management, privileged access and regulated
              delivery — and the platforms I build them on.
            </p>
          </div>
          <SkillsStrip />
        </div>
      </section>

      {/* 4. Credentials that back it up */}
      <section className="section" id="credentials">
        <div className="container-narrow">
          <div className="section-heading">
            <span className="eyebrow">CREDENTIALS</span>
            <h2>Certifications &amp; education</h2>
            <p>
              The qualifications that back the work — Microsoft &amp; Okta
              certifications, plus a 1st-Class Computer Science degree from
              the University of Greenwich.
            </p>
          </div>

          <CredentialsCarousel />

          <div className="home__education">
            {education.map((e) => (
              <div key={e.qualification} className="home__education-item">
                <div className="home__education-degree">
                  {e.qualification}
                  {e.grade && (
                    <span className="home__education-grade"> — {e.grade}</span>
                  )}
                </div>
                <div className="home__education-meta">
                  {e.institution}  ·  {e.period}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Conversion */}
      <section className="section" id="contact">
        <div className="container-narrow home__cta-band surface-card">
          <div>
            <h2 className="home__cta-title">
              Building or fixing an identity capability?
            </h2>
            <p className="home__cta-text">
              I'm open to Head of IAM and identity architecture roles, and to
              commercial and government engagements — IGA programmes,
              privileged access, identity modernisation, M&amp;A integration
              and regulated delivery.
            </p>
          </div>
          <div className="home__cta-actions">
            <Link className="btn btn-primary btn-lg" to="/engage">
              Book a call
            </Link>
            <a
              className="btn btn-outline-primary btn-lg"
              href="https://linkedin.com/in/davidansa"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
