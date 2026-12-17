import { Link, useSearchParams } from "react-router-dom";

// Landing page for the link in the pricing-guide email. The download is a
// deliberate click rather than an automatic redirect, so corporate link
// scanners that pre-fetch email links don't count as a confirmation.
const TOKEN_SHAPE = /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/;

const PricingConfirmPage = () => {
  const [params] = useSearchParams();
  const token = params.get("t") ?? "";
  const valid = TOKEN_SHAPE.test(token) && token.length < 2000;

  return (
    <section className="wrap done" aria-labelledby="confirm-heading">
      {valid ? (
        <>
          <h1 id="confirm-heading">Your pricing guide is ready</h1>
          <p className="lede">
            Thanks for confirming your email. The guide is a short PDF with
            indicative pricing for the kind of work you described.
          </p>
          <div className="actions">
            <a
              className="btn"
              href={`/api/pricing-guide?t=${encodeURIComponent(token)}`}
            >
              Download the pricing guide (PDF)
            </a>
            <Link to="/engage" className="btn btn--ghost">
              Book a call
            </Link>
          </div>
        </>
      ) : (
        <>
          <h1 id="confirm-heading">This link doesn't look right</h1>
          <p className="lede">
            The link may have been cut short by your email app.{" "}
            <Link to="/pricing">Request the guide again</Link> and use the
            newest email.
          </p>
        </>
      )}
    </section>
  );
};

export default PricingConfirmPage;
