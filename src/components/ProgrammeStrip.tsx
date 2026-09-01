import { Link } from "react-router-dom";
import { programmes } from "../data/programmes";
import "./ProgrammeStrip.css";

const ProgrammeStrip = () => {
  return (
    <div className="programmes">
      {programmes.map((p) => (
        <article key={p.slug} className="programme surface-card">
          <div className="programme__head">
            <div className="programme__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="24" height="24">
                <path d={p.iconPath} fill="currentColor" />
              </svg>
            </div>
            <div>
              <h3 className="programme__title">{p.title}</h3>
              <span className="programme__context">{p.context}</span>
            </div>
          </div>

          <p className="programme__description">{p.description}</p>

          <ul className="programme__points">
            {p.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>

          <div className="programme__footer">
            <div className="programme__tags">
              {p.tags.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
            {p.clientSlug && (
              <Link
                to={`/clients#${p.clientSlug}`}
                className="programme__link"
              >
                Context →
              </Link>
            )}
          </div>
        </article>
      ))}
    </div>
  );
};

export default ProgrammeStrip;
