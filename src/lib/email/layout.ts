// Shared plain-HTML shell for transactional emails. Inline styles only —
// no external stylesheets, no Tailwind — most email clients strip both.
// Hi Dopa Studio brand: black, gray and white, with the logo in the header.

const COLORS = {
  black: '#141414',
  ink: '#141414',
  page: '#f2f2f2', // outer background and details block
  border: '#e5e5e5',
  muted: '#737373',
  accent: '#767676', // details block side line
};

const FONT = "'Inter','Helvetica Neue',Helvetica,Arial,sans-serif";

/** Absolute URL of the white logo for the black email header. Email clients
 * need a full https address; without NEXT_PUBLIC_SITE_URL we fall back to
 * the studio name as text. */
function logoUrl(): string | null {
  const base = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, '');
  return base ? `${base}/brand/hi-dopa-studio-white.png` : null;
}

function headerBrandHtml(): string {
  const src = logoUrl();
  if (src) {
    return `<img src="${escapeHtml(src)}" alt="Hi Dopa Studio" width="152" height="40" style="display:block;border:0;outline:none;text-decoration:none;height:40px;width:152px;">`;
  }
  return `<span style="color:#ffffff;font-size:18px;letter-spacing:-0.01em;font-weight:bold;">Hi Dopa Studio</span>`;
}

export function renderHtmlEmail(opts: {
  preheading?: string;
  heading: string;
  bodyHtml: string; // pre-built inner HTML (paragraphs, details block, etc.)
  footerHtml?: string;
}): string {
  const { preheading, heading, bodyHtml, footerHtml } = opts;
  return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:0;background-color:${COLORS.page};font-family:${FONT};color:${COLORS.ink};">
    ${preheading ? `<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(preheading)}</div>` : ''}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:${COLORS.page};padding:24px 0;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" style="max-width:560px;background-color:#ffffff;border-radius:12px;overflow:hidden;border:1px solid ${COLORS.border};">
            <tr>
              <td style="background-color:${COLORS.black};padding:20px 28px;">
                ${headerBrandHtml()}
              </td>
            </tr>
            <tr>
              <td style="padding:28px;">
                <h1 style="margin:0 0 16px;font-size:22px;letter-spacing:-0.01em;color:${COLORS.ink};">${escapeHtml(heading)}</h1>
                ${bodyHtml}
              </td>
            </tr>
            <tr>
              <td style="padding:16px 28px;border-top:1px solid ${COLORS.border};">
                <p style="margin:0;font-size:12px;color:${COLORS.muted};">${footerHtml ?? 'Hi Dopa Studio · DC / MD / VA'}</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function detailsBlockHtml(rows: Array<[label: string, value: string]>): string {
  const rowsHtml = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:6px 0;font-size:13px;color:${COLORS.muted};white-space:nowrap;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:6px 0 6px 12px;font-size:14px;color:${COLORS.ink};font-weight:bold;">${escapeHtml(value)}</td>
        </tr>`
    )
    .join('');
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:${COLORS.page};border-left:3px solid ${COLORS.accent};border-radius:6px;padding:12px 16px;margin:16px 0;">${rowsHtml}</table>`;
}

/** Bulletproof-ish CTA button (table-based, inline styles) for email clients. */
export function buttonHtml(label: string, href: string): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:20px 0;"><tr><td style="background-color:${COLORS.black};border-radius:8px;"><a href="${escapeHtml(href)}" style="display:inline-block;padding:13px 26px;font-size:14px;font-weight:bold;letter-spacing:0.04em;color:#ffffff;text-decoration:none;">${escapeHtml(label)}</a></td></tr></table>`;
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
