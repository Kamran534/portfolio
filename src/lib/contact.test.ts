import { expect, test } from 'vitest'
import { contactMailto } from './contact'

test('puts the message, name and email into the mail link', () => {
  const url = new URL(contactMailto('me@example.com', { name: ' Sara & Co ', email: 'sara@example.com', message: 'Hello?\nCall me' }))
  expect(url.pathname).toBe('me@example.com')
  expect(url.searchParams.get('subject')).toBe('Portfolio message from Sara & Co')
  expect(url.searchParams.get('body')).toBe('Hello?\nCall me\r\n\r\nSara & Co\r\nsara@example.com')
})
