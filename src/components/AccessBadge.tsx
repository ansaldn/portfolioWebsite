/** Decorative "access profile" card in the home hero. The content is real
 *  (focus, platforms, clearance, availability), so it stays readable to
 *  screen readers as a labelled figure with a description list. */
const AccessBadge = () => (
  <figure className="badge" aria-labelledby="badge-name">
    <div className="badge__top">
      <span>Access profile</span>
      <div className="badge__chip" aria-hidden="true" />
    </div>
    <div className="badge__body">
      <p className="badge__name" id="badge-name">
        David Ansa
      </p>
      <p className="badge__role">IAM architect &amp; consultant</p>
      <dl>
        <div>
          <dt>Focus</dt>
          <dd>IGA · Access · Privileged access</dd>
        </div>
        <div>
          <dt>Platforms</dt>
          <dd>SailPoint ISC · Okta · Entra</dd>
        </div>
        <div>
          <dt>Clearance</dt>
          <dd>BPSS</dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd className="badge__status">Available · open to Head of IAM</dd>
        </div>
      </dl>
    </div>
  </figure>
);

export default AccessBadge;
