'use client'

import { useState } from 'react'
import { SITE_CONFIG } from '@/lib/data/constants'
import { sendEnquiry } from '@/lib/utils/enquiry'
import { trackLead } from '@/lib/utils/track'

const SERVICES = [
  'Villa Deep Cleaning',
  'Apartment Cleaning',
  'Sofa Cleaning',
  'Carpet Cleaning',
  'Mattress Cleaning',
  'Curtain Cleaning',
  'Floor Cleaning',
  'Kitchen Cleaning',
  'Office Cleaning',
  'Move-in / Move-out Cleaning',
  'Car Interior Cleaning',
]

interface BlogBookingBoxProps {
  /** Which article produced the lead; goes into the email and the WhatsApp text. */
  source: string
  heading?: string
  id?: string
}

/**
 * Booking box for blog articles. One tap does both:
 *  1. emails the lead through /api/contact (Resend), so it is on record even
 *     if the visitor never presses send in WhatsApp;
 *  2. opens WhatsApp with the same details typed in, so the chat starts at once.
 * If the email fails, WhatsApp still opens — the lead is never lost.
 */
export default function BlogBookingBox({
  source,
  heading = 'Want this done for you? Book now',
  id = 'blog-booking-box',
}: BlogBookingBoxProps) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [service, setService] = useState('')
  const [area, setArea] = useState('')
  const [err, setErr] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle')
  const [emailOk, setEmailOk] = useState(true)
  const [waHref, setWaHref] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return setErr('Please enter your name.')
    if (!/^[+]?[\d\s()-]{7,20}$/.test(phone.trim())) return setErr('Please enter a valid mobile number.')
    if (!service) return setErr('Please choose a service.')
    setErr('')
    setStatus('sending')

    const where = area.trim() ? ` in ${area.trim()}` : ''
    const waText =
      `Hi Madinat Alhaya, I'm ${name.trim()}. I'd like to book ${service}${where}. ` +
      `My number is ${phone.trim()}. (From your article: ${source})`
    const href = `https://wa.me/${SITE_CONFIG.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(waText)}`
    setWaHref(href)

    const ok = await sendEnquiry(
      {
        name: name.trim(),
        phone: phone.trim(),
        service: area.trim() ? `${service} — ${area.trim()}` : service,
        message:
          `Booking request from the blog box on "${source}". WhatsApp was opened with these details. ` +
          `Please call back on ${phone.trim()}. — ${new Date().toLocaleString('en-AE', { timeZone: 'Asia/Dubai' })}`,
      },
      'quote_form',
      { form_source: `blog_booking_box — ${source}` },
    )
    trackLead('whatsapp', { link_location: 'blog_booking_box' })

    setEmailOk(ok)
    setStatus('done')

    // Phones open the WhatsApp app in place; desktops get a new tab and keep
    // the article open. If the browser blocks the tab, go there directly.
    const touch = window.matchMedia('(hover: none), (pointer: coarse)').matches
    if (touch) {
      window.location.href = href
    } else {
      const win = window.open(href, '_blank', 'noopener')
      if (!win) window.location.href = href
    }
  }

  if (status === 'done') {
    return (
      <aside className="hero-quote-card bbx-card" id={id}>
        <span className="hqc-label">{emailOk ? 'REQUEST RECEIVED' : 'SEND IT ON WHATSAPP'}</span>
        <h2 className="hqc-heading">{emailOk ? 'Thank you!' : 'Almost done'}</h2>
        <p className="bbx-note">
          {emailOk
            ? 'We have your details and will call you back. WhatsApp is opening with your message — just press send.'
            : 'Our form could not send right now. WhatsApp is opening with your details — just press send.'}
        </p>
        <a href={waHref} target="_blank" rel="noopener noreferrer" className="hqc-wa bbx-btn">
          Open WhatsApp
        </a>
      </aside>
    )
  }

  return (
    <aside className="hero-quote-card bbx-card" id={id}>
      <span className="hqc-label">BOOK IN 1 MINUTE</span>
      <h2 className="hqc-heading">{heading}</h2>
      <p className="bbx-note">
        Send your details — we get them by email and WhatsApp opens with your message ready.
      </p>
      <form className="hqc-form bbx-grid" onSubmit={submit} noValidate>
        <input
          type="text"
          value={name}
          onChange={(e) => { setName(e.target.value); setErr('') }}
          placeholder="Your name*"
          aria-label="Your name"
          autoComplete="name"
          className="hqc-input"
        />
        <input
          id={`${id}-phone`}
          type="tel"
          inputMode="tel"
          value={phone}
          onChange={(e) => { setPhone(e.target.value); setErr('') }}
          placeholder="Mobile number (UAE)*"
          aria-label="Your mobile number"
          autoComplete="tel"
          className="hqc-input"
        />
        <select
          value={service}
          onChange={(e) => { setService(e.target.value); setErr('') }}
          aria-label="Select a service"
          className="hqc-select"
        >
          <option value="">Which service?*</option>
          {SERVICES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <input
          type="text"
          value={area}
          onChange={(e) => setArea(e.target.value)}
          placeholder="Area (e.g. Al Barsha)"
          aria-label="Your area"
          className="hqc-input"
        />
        {err && <span className="bbx-err">{err}</span>}
        <button type="submit" className="hqc-wa bbx-btn" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send & open WhatsApp'}
        </button>
      </form>
    </aside>
  )
}
