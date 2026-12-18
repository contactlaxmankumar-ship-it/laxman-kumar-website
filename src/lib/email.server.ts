const DEFAULT_FROM = "Laxman Kumar <website@laxmankumar.in>";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character] as string);
}

export async function sendTransactionalEmail(input: {
  to: string | string[];
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("Email not sent: RESEND_API_KEY is not configured.");
    return { sent: false, reason: "missing_api_key" as const };
  }

  const from = process.env.EMAIL_FROM || DEFAULT_FROM;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: input.to,
      subject: input.subject,
      text: input.text,
      html: input.html || `<pre style="font-family:Arial,sans-serif;white-space:pre-wrap">${escapeHtml(input.text)}</pre>`,
      ...(input.replyTo ? { reply_to: input.replyTo } : {}),
    }),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "Unknown email provider error");
    console.error("Transactional email provider rejected the message:", response.status, detail);
    return { sent: false, reason: "provider_error" as const };
  }
  return { sent: true as const };
}

export function emailShell(title: string, body: string) {
  return `<!doctype html><html><body style="margin:0;background:#080808;color:#f8f5ee;font-family:Arial,sans-serif;padding:32px 16px"><div style="max-width:600px;margin:auto;border:1px solid #806532;background:#111;padding:32px"><p style="color:#c6a15b;letter-spacing:3px;font-size:11px">THE INSIGHT ROOM WRITES</p><h1 style="font-family:Georgia,serif;font-weight:500">${escapeHtml(title)}</h1><div style="color:#dedbd4;line-height:1.7">${body}</div><p style="margin-top:32px;color:#c6a15b">Laxman Kumar</p><p style="font-size:12px;color:#999">One Thought Can Change a Thousand Lives.</p></div></body></html>`;
}

export { escapeHtml };
