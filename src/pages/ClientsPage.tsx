import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { clients, type Client, type ClientSector } from "../data/clients";

const main = clients.filter((c) => !c.earlier);
const earlier = clients.filter((c) => c.earlier);

const sectors: ("All" | ClientSector)[] = [
  "All",
  ...(Array.from(new Set(main.map((c) => c.sector))) as ClientSector[]),
];

const searchText = (c: Client) =>
  [
    c.company,
    c.role,
    c.sector,
    c.headline,
    ...c.stack,
    ...(c.ribbons ?? []),
    ...c.projects.flatMap((p) => [p.title, ...p.bullets]),
    ...c.highlights,
  ]
    .join(" ")
    .toLowerCase();

const Engagement = ({ c, open }: { c: Client; open: boolean }) => (
  <li id={c.slug} className="engagement">
    <div className="engagement__head">
      <div>
        <h2 className="engagement__company">{c.company}</h2>
        <p className="engagement__role">{c.role}</p>
      </div>
      <p className="engagement__meta">
        {c.start} – {c.end}
        <br />
        {c.sector} · {c.location}
      </p>
    </div>
    <p className="engagement__headline">{c.headline}</p>
    <ul>
      {c.highlights.map((h) => (
        <li key={h}>{h}</li>
      ))}
    </ul>
    <ul className="chips engagement__stack" aria-label="Stack">
      {c.stack.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>

    {c.projects.length > 0 && (
      <details className="disclosure" open={open}>
        <summary>
          Project detail
          <span className="visually-hidden"> for {c.company}</span>
        </summary>
        {c.projects.map((p) => (
          <div key={p.title}>
            <h3>{p.title}</h3>
            <ul>
              {p.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </details>
    )}
  </li>
);

const ClientsPage = () => {
  const [filter, setFilter] = useState<(typeof sectors)[number]>("All");
  const [query, setQuery] = useState("");
  const { hash } = useLocation();
  const target = hash ? decodeURIComponent(hash.slice(1)) : null;

  useEffect(() => {
    if (!target) return;
    const el = document.getElementById(target);
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: "start" }));
  }, [target]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return main.filter(
      (c) =>
        (filter === "All" || c.sector === filter) &&
        (!q || searchText(c).includes(q)),
    );
  }, [filter, query]);

  const filtering = filter !== "All" || query.trim() !== "";

  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <h1>Clients and engagements</h1>
          <p className="lede">
            {main.length} engagements since 2022, all centred on identity and
            access management, with endpoint security and compliance alongside.
            Open any engagement for the full project detail.
          </p>

          <div className="filters">
            <div className="filters__search">
              <label className="field__label" htmlFor="client-search">
                Search engagements
              </label>
              <input
                id="client-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="For example SailPoint, FedRAMP or Terraform"
              />
            </div>
            <div
              className="filters__buttons"
              role="group"
              aria-label="Filter by sector"
            >
              {sectors.map((s) => (
                <button
                  key={s}
                  type="button"
                  className="filter-btn"
                  aria-pressed={filter === s}
                  onClick={() => setFilter(s)}
                >
                  {s}
                </button>
              ))}
            </div>
            <p
              className="muted"
              role="status"
              aria-live="polite"
              style={{ margin: 0 }}
            >
              {filtering
                ? `Showing ${filtered.length} of ${main.length} engagements`
                : ""}
            </p>
          </div>
        </div>
      </header>

      <div className="wrap" style={{ paddingBottom: "4rem" }}>
        {filtered.length === 0 ? (
          <p>No engagements match. Try another sector or search term.</p>
        ) : (
          <ul className="engagements">
            {filtered.map((c) => (
              <Engagement key={c.slug} c={c} open={target === c.slug} />
            ))}
          </ul>
        )}

        {!filtering && (
          <section className="earlier" aria-labelledby="earlier-heading">
            <h2 id="earlier-heading">Earlier roles</h2>
            <p className="muted">
              IT support and end-user computing roles before moving into
              identity full time.
            </p>
            <div
              className="earlier__table"
              role="region"
              aria-label="Earlier roles table, scrolls sideways on small screens"
              tabIndex={0}
            >
              <table>
                <thead>
                  <tr>
                    <th scope="col">Company</th>
                    <th scope="col">Role</th>
                    <th scope="col">Dates</th>
                    <th scope="col">Focus</th>
                  </tr>
                </thead>
                <tbody>
                  {earlier.map((c) => (
                    <tr key={c.slug} id={c.slug}>
                      <th scope="row">{c.company}</th>
                      <td>{c.role}</td>
                      <td style={{ whiteSpace: "nowrap" }}>
                        {c.start} – {c.end}
                      </td>
                      <td>{c.headline}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        <p style={{ marginTop: "3rem" }}>
          Want to talk about similar work? <Link to="/engage">Book a call</Link>{" "}
          or <Link to="/contact">send a brief</Link>.
        </p>
      </div>
    </>
  );
};

export default ClientsPage;
