import { Link } from "react-router-dom";

const ErrorPage404 = () => (
  <section className="wrap done" aria-labelledby="nf-heading">
    <p className="kicker">Error 404</p>
    <h1 id="nf-heading">This page doesn't exist</h1>
    <p className="lede">
      The link may be old or mistyped. The home page and client work are good
      places to start.
    </p>
    <div className="actions">
      <Link to="/" className="btn">Home</Link>
      <Link to="/clients" className="btn btn--ghost">Client work</Link>
    </div>
  </section>
);

export default ErrorPage404;
