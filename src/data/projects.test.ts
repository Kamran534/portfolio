import { expect, test } from 'vitest'
import { projects } from './projects'

test('project ids are unique and every link is a real address', () => {
  expect(new Set(projects.map((p) => p.id)).size).toBe(projects.length)
  for (const p of projects) {
    for (const url of [p.liveUrl, p.codeUrl, p.downloadUrl]) if (url !== undefined) expect(url).toMatch(/^https:\/\//)
  }
})
