// Email bodies for SES (SendEmail v2, simple content).

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const from = (env) => `David Ansa <${env.FROM_EMAIL}>`;

export function confirmationEmail({ env, to, name, link }) {
  const first = String(name).split(" ")[0];
  const text = `Hi ${first},

Thanks for asking for my pricing guide. Open this link to confirm your email address and download it:

${link}

The link works for 7 days. If you didn't ask for this, you can ignore this email and nothing else will be sent.

David Ansa
Identity & access management
https://davidansa.com
`;
  const html = `<!doctype html><html><body style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.55;color:#16181d;max-width:560px">
<p>Hi ${esc(first)},</p>
<p>Thanks for asking for my pricing guide. Use the button below to confirm your email address and download it.</p>
<p style="margin:28px 0"><a href="${esc(link)}" style="background:#1d4b7a;color:#ffffff;padding:12px 20px;border-radius:4px;text-decoration:none;font-weight:bold">Confirm and get the pricing guide</a></p>
<p style="color:#464b55;font-size:13px">Or paste this link into your browser:<br><span style="word-break:break-all">${esc(link)}</span></p>
<p style="color:#464b55;font-size:13px">The link works for 7 days. If you didn't ask for this, you can ignore this email and nothing else will be sent.</p>
<p>David Ansa<br><span style="color:#464b55">Identity &amp; access management · <a href="https://davidansa.com" style="color:#1d4b7a">davidansa.com</a></span></p>
</body></html>`;
  return {
    FromEmailAddress: from(env),
    Destination: { ToAddresses: [to] },
    ReplyToAddresses: env.NOTIFY_EMAIL ? [env.NOTIFY_EMAIL] : undefined,
    Content: {
      Simple: {
        Subject: { Data: "Confirm your email to get the pricing guide", Charset: "UTF-8" },
        Body: { Text: { Data: text, Charset: "UTF-8" }, Html: { Data: html, Charset: "UTF-8" } },
      },
    },
  };
}

export function leadEmail({ env, lead }) {
  const text = `Someone confirmed their email and downloaded the pricing guide.

Name:        ${lead.n}
Email:       ${lead.e}
Company:     ${lead.c}
Role:        ${lead.r || "-"}
Engagement:  ${lead.g}
Focus:       ${lead.f}
Size:        ${lead.s}
Timeline:    ${lead.t || "-"}

Notes:
${lead.x || "-"}

Reply to this email to answer them directly.
`;
  return {
    FromEmailAddress: from(env),
    Destination: { ToAddresses: [env.NOTIFY_EMAIL] },
    ReplyToAddresses: [lead.e],
    Content: {
      Simple: {
        Subject: { Data: `Pricing guide downloaded: ${lead.c}`.slice(0, 150), Charset: "UTF-8" },
        Body: { Text: { Data: text, Charset: "UTF-8" } },
      },
    },
  };
}
