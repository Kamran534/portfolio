export type ContactMessage = { name: string; email: string; message: string }

// The site has no mail server, so the form opens the visitor's own email app with the message filled in.
export function contactMailto(to: string, { name, email, message }: ContactMessage): string {
  const subject = encodeURIComponent(`Portfolio message from ${name.trim()}`)
  const body = encodeURIComponent(`${message.trim()}\r\n\r\n${name.trim()}\r\n${email.trim()}`)
  return `mailto:${to}?subject=${subject}&body=${body}`
}
