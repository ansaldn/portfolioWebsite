import { Link } from "react-router-dom";
import { clients } from "../data/clients";

/**
 * Client logos flattened to one ink colour (via CSS filter) so a mixed set of
 * brand marks reads as one calm row. Clients without a usable logo, including
 * the confidential engagement, are set in type instead.
 */
const LogoWall = () => (
  <ul className="logo-wall">
    {clients
      .filter((c) => !c.earlier)
      .map((c) => (
        <li key={c.slug}>
          <Link to={`/clients#${c.slug}`}>
            {c.logo ? (
              <img
                src={c.logo}
                alt={c.company}
                className={c.logoStyle === "grayscale" ? "is-gray" : undefined}
                loading="lazy"
                decoding="async"
              />
            ) : (
              <span className="logo-wall__text">
                {c.slug === "confidential-iga" ? (
                  <>
                    Confidential
                    <small>Multi-brand gaming group</small>
                  </>
                ) : (
                  c.company
                )}
              </span>
            )}
          </Link>
        </li>
      ))}
  </ul>
);

export default LogoWall;
