import { cp } from 'node:fs/promises'
for (const dir of ['public', '.next/static']) {
  await cp(dir, '.next/standalone/' + dir, { recursive: true })
}
