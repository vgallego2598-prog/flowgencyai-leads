const nodemailer = require('nodemailer');

// ─── Transporter Gmail ────────────────────────────────────────────────────────
function createTransporter() {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });
}

// ─── Email de confirmación al lead ───────────────────────────────────────────
async function sendWelcomeEmail({ fullName, email }) {
  const firstName = fullName.split(' ')[0];
  const siteUrl   = process.env.SITE_URL || 'https://flowgencyai.com';

  const html = `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Bienvenido a FlowgencyAI</title>
</head>
<body style="margin:0;padding:0;background:#0D1F35;font-family:'Helvetica Neue',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0D1F35;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="100%" style="max-width:580px;background:#1A3550;border-radius:12px;overflow:hidden;border:1px solid rgba(255,255,255,0.08);">

          <!-- Header -->
          <tr>
            <td style="background:#0D1F35;padding:28px 40px;border-bottom:3px solid #00C9A7;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <span style="font-size:22px;font-weight:700;color:#ffffff;letter-spacing:-0.5px;">
                      Flowgency<span style="color:#00C9A7;">AI</span>
                    </span>
                  </td>
                  <td align="right">
                    <span style="font-size:10px;font-weight:600;letter-spacing:1.5px;text-transform:uppercase;color:#00C9A7;background:rgba(0,201,167,0.12);border:1px solid rgba(0,201,167,0.25);padding:4px 10px;border-radius:100px;">
                      Acceso anticipado
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:40px 40px 32px;">

              <p style="font-size:13px;font-weight:600;letter-spacing:1.5px;text-transform:uppercase;color:#00C9A7;margin:0 0 16px;">
                ¡Ya estás dentro!
              </p>

              <h1 style="font-size:28px;font-weight:700;color:#ffffff;letter-spacing:-0.5px;margin:0 0 20px;line-height:1.25;">
                Hola, ${firstName}.<br>Bienvenido al sistema<br>operativo de IA para agencias.
              </h1>

              <p style="font-size:16px;color:#6B8FA8;line-height:1.7;margin:0 0 24px;">
                En menos de 48 horas recibirás acceso anticipado al sistema que está transformando agencias como la tuya.
              </p>

              <!-- Separador -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin:24px 0;">
                <tr>
                  <td style="border-top:1px solid rgba(255,255,255,0.07);"></td>
                </tr>
              </table>

              <!-- Qué esperar -->
              <p style="font-size:13px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:#6B8FA8;margin:0 0 16px;">
                Qué incluye FlowgencyAI
              </p>

              <table width="100%" cellpadding="0" cellspacing="0">
                ${[
                  ['⚡', 'Flujos de trabajo con IA', 'Automatiza briefs, reportes, propuestas y seguimientos.'],
                  ['📐', 'Plantillas listas para usar', 'Biblioteca de prompts probados para tu tipo de agencia.'],
                  ['🎯', 'Implementación en 6 semanas', 'Un sistema que tu equipo adopta desde el primer día.'],
                ].map(([icon, title, desc]) => `
                <tr>
                  <td style="padding:0 0 16px;">
                    <table cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="font-size:20px;padding-right:14px;vertical-align:top;padding-top:2px;">${icon}</td>
                        <td>
                          <p style="font-size:14px;font-weight:600;color:#ffffff;margin:0 0 3px;">${title}</p>
                          <p style="font-size:13px;color:#6B8FA8;margin:0;line-height:1.5;">${desc}</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>`).join('')}
              </table>

              <!-- Separador -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin:24px 0;">
                <tr>
                  <td style="border-top:1px solid rgba(255,255,255,0.07);"></td>
                </tr>
              </table>

              <!-- CTA difusión -->
              <p style="font-size:15px;color:#F0F4F8;line-height:1.6;margin:0 0 24px;">
                Mientras esperamos, <strong style="color:#ffffff;">comparte esta página</strong> con otros directores de agencia que también están al límite. Cuantos más seamos, antes arrancamos.
              </p>

              <table cellpadding="0" cellspacing="0">
                <tr>
                  <td style="background:#00C9A7;border-radius:8px;">
                    <a href="${siteUrl}/?utm_source=email&utm_medium=referral"
                       style="display:inline-block;padding:13px 28px;font-size:15px;font-weight:700;color:#0D1F35;text-decoration:none;letter-spacing:-0.2px;">
                      Compartir FlowgencyAI →
                    </a>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#0D1F35;padding:20px 40px;border-top:1px solid rgba(255,255,255,0.07);">
              <p style="font-size:12px;color:#6B8FA8;margin:0;line-height:1.6;">
                Recibiste este email porque te registraste en <a href="${siteUrl}" style="color:#00C9A7;text-decoration:none;">flowgencyai.com</a>.<br>
                No te enviaremos spam, solo actualizaciones relevantes.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;

  const transporter = createTransporter();
  await transporter.sendMail({
    from: `"FlowgencyAI" <${process.env.GMAIL_USER}>`,
    to: email,
    subject: `¡Ya estás dentro, ${firstName}! Acceso anticipado a FlowgencyAI`,
    html,
  });
}

// ─── Notificación al admin ────────────────────────────────────────────────────
async function sendAdminNotification({ fullName, email, source }) {
  const siteUrl = process.env.SITE_URL || 'https://flowgencyai.com';

  const html = `
<!DOCTYPE html>
<html lang="es">
<head><meta charset="UTF-8"></head>
<body style="margin:0;padding:0;background:#f0f4f8;font-family:'Helvetica Neue',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0f4f8;padding:32px 20px;">
    <tr>
      <td align="center">
        <table width="100%" style="max-width:520px;background:#ffffff;border-radius:10px;overflow:hidden;border:1px solid rgba(0,0,0,0.08);">

          <!-- Header -->
          <tr>
            <td style="background:#0D1F35;padding:20px 28px;border-bottom:3px solid #00C9A7;">
              <p style="margin:0;font-size:13px;font-weight:600;letter-spacing:1.5px;text-transform:uppercase;color:#00C9A7;">
                FlowgencyAI · Nuevo lead
              </p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:28px;">
              <h2 style="font-size:20px;font-weight:700;color:#0D1F35;margin:0 0 20px;letter-spacing:-0.5px;">
                🎉 Nuevo lead registrado
              </h2>

              <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0f4f8;border-radius:8px;padding:20px;margin-bottom:20px;">
                ${[
                  ['Nombre',   fullName],
                  ['Email',    email],
                  ['Fuente',   source.utm_source || 'direct'],
                  ['Medio',    source.utm_medium  || '—'],
                  ['Campaña',  source.utm_campaign || '—'],
                  ['Hora',     new Date().toLocaleString('es-ES', { timeZone: 'Europe/Madrid' })],
                ].map(([label, value]) => `
                  <tr>
                    <td style="font-size:12px;font-weight:600;color:#6B8FA8;text-transform:uppercase;letter-spacing:0.8px;padding:5px 0;width:90px;">${label}</td>
                    <td style="font-size:14px;color:#1E2A3A;font-weight:500;padding:5px 0;">${value}</td>
                  </tr>`).join('')}
              </table>

              <table cellpadding="0" cellspacing="0">
                <tr>
                  <td style="background:#0D1F35;border-radius:7px;">
                    <a href="${siteUrl}/admin"
                       style="display:inline-block;padding:11px 22px;font-size:13px;font-weight:700;color:#ffffff;text-decoration:none;">
                      Ver dashboard de leads →
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;

  const transporter = createTransporter();
  await transporter.sendMail({
    from: `"FlowgencyAI" <${process.env.GMAIL_USER}>`,
    to: process.env.GMAIL_USER,
    subject: `[Lead] ${fullName} — ${source.utm_source || 'direct'}`,
    html,
  });
}

module.exports = { sendWelcomeEmail, sendAdminNotification };
