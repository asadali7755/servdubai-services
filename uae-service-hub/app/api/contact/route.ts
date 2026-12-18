import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { spamReasons, looksLikeSpam } from '../../../lib/spamCheck'

// Leads are delivered by email only (the old Supabase database was removed Oct 2026).
// The client is created per request so `next build` works without env vars (e.g. Vercel Preview).
const esc = (v: unknown) =>
  String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!))

// Turn what the visitor typed (050 123 4567, 501234567, +971 50…, 00971…) into
// international digits so the email's WhatsApp / Call buttons work.
const toIntl = (v: unknown) => {
  let d = String(v ?? '').replace(/[^0-9]/g, '')
  if (d.startsWith('00')) d = d.slice(2)
  if (d.startsWith('971')) return d
  if (/^0[1-9]\d{7,8}$/.test(d)) return '971' + d.slice(1) // 05x / 04x local format
  if (/^5\d{8}$/.test(d)) return '971' + d // mobile typed without the 0
  return d
}

export async function POST(req: Request) {
  const resend = new Resend(process.env.RESEND_API_KEY ?? '')
  try {
    const body = await req.json()
    const raw = body as Record<string, unknown>
    if (!raw.name || !raw.phone || !raw.service || !raw.message) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 })
    }
    // escape everything that goes into the email HTML
    const name = esc(raw.name).slice(0, 200)
    const phone = esc(raw.phone).slice(0, 40)
    const service = esc(raw.service).slice(0, 120)
    const message = esc(raw.message).slice(0, 2000)
    const intl = toIntl(raw.phone)

    const timestamp = new Date().toLocaleString('en-AE', { timeZone: 'Asia/Dubai' })

    // Flag, never drop: a flagged lead is still emailed with [SPAM?] in front.
    const reasons = spamReasons(String(raw.phone), `${raw.name} ${raw.message}`)
    const spam = looksLikeSpam(reasons)

    // Send email via Resend
    try {
      // resend.emails.send() reports failures in `error` instead of throwing — log them
      const { data: sent, error: sendError } = await resend.emails.send({
        // Sender must be on a domain verified in Resend; the From name tells
        // the boss which website the lead came from.
        from: process.env.ENQUIRY_FROM || 'ServeDubai Website <leads@mail.marblepro.ae>',
        to: process.env.ENQUIRY_TO || 'marbleprodxb@gmail.com',
        subject: `${spam ? '[SPAM?] ' : ''}New Lead — ${service} | ServeDubai.ae`,
        html: `
          <div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:32px;background:#f9f6f1;border-radius:12px;">
            <div style="text-align:center;margin-bottom:24px;">
              <h2 style="margin:0 0 4px;font-size:22px;color:#1a1208;">New Client Request</h2>
              <p style="margin:0;font-size:14px;color:#c9a84c;font-weight:600;">from servedubai.ae</p>
            </div>
            <table style="width:100%;border-collapse:collapse;">
              ${spam ? `<tr>
                <td style="padding:12px 0;border-bottom:1px solid #e8e0d0;color:#b91c1c;width:120px;font-size:14px;">Spam check</td>
                <td style="padding:12px 0;border-bottom:1px solid #e8e0d0;font-weight:700;color:#b91c1c;font-size:14px;">${esc('Looks like spam: ' + reasons.join(', '))}</td>
              </tr>` : ''}
              <tr>
                <td style="padding:12px 0;border-bottom:1px solid #e8e0d0;color:#666;width:120px;font-size:14px;">Source</td>
                <td style="padding:12px 0;border-bottom:1px solid #e8e0d0;font-weight:700;color:#c9a84c;font-size:14px;">servedubai.ae</td>
              </tr>
              <tr>
                <td style="padding:12px 0;border-bottom:1px solid #e8e0d0;color:#666;font-size:14px;">Request Type</td>
                <td style="padding:12px 0;border-bottom:1px solid #e8e0d0;font-weight:600;color:#1a1208;font-size:14px;">${name}</td>
              </tr>
              <tr>
                <td style="padding:12px 0;border-bottom:1px solid #e8e0d0;color:#666;font-size:14px;">Service</td>
                <td style="padding:12px 0;border-bottom:1px solid #e8e0d0;font-weight:600;color:#1a1208;font-size:14px;">${service}</td>
              </tr>
              <tr>
                <td style="padding:12px 0;border-bottom:1px solid #e8e0d0;color:#666;font-size:14px;">Phone</td>
                <td style="padding:12px 0;border-bottom:1px solid #e8e0d0;font-weight:600;color:#1a1208;font-size:14px;">
                  <a href="tel:+${intl}" style="color:#1a1208;text-decoration:none;">${phone}</a>
                </td>
              </tr>
              <tr>
                <td style="padding:12px 0;border-bottom:1px solid #e8e0d0;color:#666;font-size:14px;">Message</td>
                <td style="padding:12px 0;border-bottom:1px solid #e8e0d0;color:#1a1208;font-size:14px;">${message}</td>
              </tr>
              <tr>
                <td style="padding:12px 0;color:#666;font-size:14px;">Time (Dubai)</td>
                <td style="padding:12px 0;color:#1a1208;font-size:14px;">${timestamp}</td>
              </tr>
            </table>
            <div style="margin-top:24px;padding:16px;background:#1a1208;border-radius:8px;text-align:center;">
              <a href="https://wa.me/${intl}" style="color:#c9a84c;font-weight:600;text-decoration:none;font-size:14px;">Reply on WhatsApp</a>
              <span style="color:#555;margin:0 8px;">|</span>
              <a href="tel:+${intl}" style="color:#c9a84c;font-weight:600;text-decoration:none;font-size:14px;">Call Back</a>
            </div>
            <p style="margin:20px 0 0;font-size:11px;color:#999;text-align:center;">
              This lead was submitted via servedubai.ae (Madinat Alhaya Cleaning Services)
            </p>
          </div>
        `,
      })
      if (sendError) {
        console.error('Resend email error:', sendError)
        // Tell the form the lead was NOT delivered so it shows WhatsApp/call instead
        return NextResponse.json({ error: 'Email failed' }, { status: 502 })
      }
      console.log('Lead email sent:', sent?.id, '|', service)
    } catch (emailErr) {
      console.error('Resend email error:', emailErr)
      return NextResponse.json({ error: 'Email failed' }, { status: 502 })
    }

    return NextResponse.json(
      { success: true },
      { status: 201 }
    )
  } catch {
    return NextResponse.json(
      { error: 'Invalid request' },
      { status: 400 }
    )
  }
}
