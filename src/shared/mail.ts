// Plantilla HTML del correo de propuesta de ARTIX (tablas + estilos en línea: es lo que soportan Outlook y Gmail).
const SITE = "https://artixco.tech";
const WHATSAPP = "https://wa.me/573043032354";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Escapa, convierte URLs en enlaces y respeta saltos de línea. */
function inline(s: string): string {
  return esc(s)
    .replace(/(https?:\/\/[^\s<]+[^\s<.,;:!?)])/g, '<a href="$1" style="color:#3a2dd5;text-decoration:underline;">$1</a>')
    .replace(/\n/g, "<br>");
}

/** "propuestas@dominio" → "ARTIX <propuestas@dominio>" (el nombre visible ayuda a que no lo traten como spam). */
export function fromAddress(raw: string | undefined): string {
  const v = (raw ?? "").trim();
  if (!v) return "ARTIX <onboarding@resend.dev>";
  return v.includes("<") ? v : `ARTIX <${v}>`;
}

export function proposalHtml(text: string, opts: { unsubscribe?: string } = {}): string {
  const paragraphs = text
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => `<p style="margin:0 0 18px;font-size:16px;line-height:1.65;color:#1e1b4b;">${inline(p)}</p>`)
    .join("");
  const preheader = esc(text.replace(/\s+/g, " ").slice(0, 110));
  return `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Propuesta ARTIX</title></head>
<body style="margin:0;padding:0;background:#f4f3ff;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${preheader}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f3ff;padding:28px 12px;">
<tr><td align="center">
  <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;border-radius:18px;overflow:hidden;font-family:'Segoe UI',Helvetica,Arial,sans-serif;">
    <tr><td bgcolor="#3a2dd5" style="background:#3a2dd5;padding:26px 32px;">
      <a href="${SITE}" style="text-decoration:none;"><img src="${SITE}/logo-artix-white.png" alt="ARTIX" width="120" style="display:block;border:0;height:auto;max-width:120px;"></a>
    </td></tr>
    <tr><td style="padding:34px 32px 8px;">
      <h1 style="margin:0 0 20px;font-size:22px;line-height:1.3;color:#1b174f;font-weight:700;">Una propuesta para tu negocio</h1>
      ${paragraphs}
    </td></tr>
    <tr><td style="padding:4px 32px 34px;">
      <table role="presentation" cellpadding="0" cellspacing="0"><tr>
        <td bgcolor="#3a2dd5" style="border-radius:999px;background:#3a2dd5;">
          <a href="${WHATSAPP}" style="display:inline-block;padding:13px 26px;font-size:15px;font-weight:600;color:#ffffff;text-decoration:none;">Escríbenos por WhatsApp</a>
        </td>
        <td style="padding-left:14px;"><a href="${SITE}" style="font-size:14px;color:#3a2dd5;text-decoration:underline;">artixco.tech</a></td>
      </tr></table>
    </td></tr>
    <tr><td style="background:#f8f7ff;padding:20px 32px;font-size:12px;line-height:1.6;color:#6b6a8f;">
      Recibes este correo porque dejaste tus datos en artixco.tech.${opts.unsubscribe ? ` Si no quieres recibir más mensajes, <a href="mailto:${esc(opts.unsubscribe)}?subject=No%20quiero%20recibir%20m%C3%A1s%20correos" style="color:#6b6a8f;">responde aquí</a>.` : ""}
    </td></tr>
  </table>
</td></tr>
</table>
</body></html>`;
}
