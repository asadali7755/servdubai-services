/**
 * Flags form messages that look like spam (SEO sellers, "partnership" pitches,
 * foreign numbers) so the email subject starts with "[SPAM?]". Nothing is
 * blocked or deleted: a flagged lead is still emailed, so a real customer who
 * trips a rule is never lost.
 */

// UAE mobiles and landlines as people type them: 05x / 5x / 0x landline,
// with or without +971 / 00971.
export function isUaePhone(phone: string): boolean {
  let d = phone.replace(/\D/g, '');
  if (d.startsWith('00971')) d = d.slice(5);
  else if (d.startsWith('971')) d = d.slice(3);
  if (d.startsWith('0')) d = d.slice(1);
  // mobile: 5x + 7 digits; landline: area code 2,3,4,6,7,9 + 7 digits; 800 toll-free
  return /^5\d{8}$/.test(d) || /^[234679]\d{7}$/.test(d) || /^800\d{3,7}$/.test(d);
}

const SPAM_PATTERNS: [RegExp, string][] = [
  [/\bseo\b|search engine|backlinks?|guest post|first page (of|on) google|google (first|top) page|\brank(ing|ings)?\b.*\b(google|search)/i, 'SEO pitch'],
  [/web(site)? (design|redesign|development)|app development|digital marketing|marketing (services|agency)|lead generation|social media (marketing|management)/i, 'selling marketing/web services'],
  [/partnership|collaborat|joint venture|investor|funding|business loan|crypto/i, 'partnership/investment pitch'],
  [/virtual assistant|outsourc|freelanc|hire (a|our) (developer|team)/i, 'outsourcing pitch'],
  [/https?:\/\/|www\.[a-z0-9-]+\.[a-z]/i, 'contains a link'],
  [/[Ѐ-ӿ]/, 'Cyrillic text'],
];

export function spamReasons(phone: string, text: string): string[] {
  const reasons: string[] = [];
  if (!isUaePhone(phone)) reasons.push('phone is not a UAE number');
  for (const [re, label] of SPAM_PATTERNS) {
    if (re.test(text)) reasons.push(label);
  }
  if (text.length > 600) reasons.push('very long message');
  return reasons;
}

/** Only flag when there is real signal: a pitch keyword, or a foreign number
 *  together with something else. A foreign number alone (an owner abroad)
 *  or a long message alone is not enough. */
export function looksLikeSpam(reasons: string[]): boolean {
  const strong = reasons.filter((r) => r !== 'phone is not a UAE number' && r !== 'very long message');
  return strong.length > 0 || reasons.length >= 2;
}
