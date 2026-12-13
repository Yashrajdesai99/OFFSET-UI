import { readFile } from 'node:fs/promises'
import path from 'node:path'

const query = (process.argv[2] || '').trim().toLowerCase()
const catalogPath = path.resolve(process.cwd(), 'catalog', 'index.json')

const raw = await readFile(catalogPath, 'utf8')
const data = JSON.parse(raw)

const installables = (data.installables || []).filter((item) => {
  if (!query) return true
  const hay = `${item.id} ${item.name} ${item.category} ${item.sourceId} ${item.description} ${item.animationLibrary}`.toLowerCase()
  return hay.includes(query)
})

const references = (data.references || []).filter((item) => {
  if (!query) return true
  const hay = `${item.id} ${item.name} ${item.category} ${item.sourceId} ${item.designDescription}`.toLowerCase()
  return hay.includes(query)
})

console.log(`Installable Components (${installables.length}):`)
for (const item of installables.slice(0, 20)) {
  console.log(`  - ${item.id} | ${item.category} | ${item.license} | ${item.verificationStatus} | ${item.originalFiles.map((f) => f.relativePath).join(', ')}`)
}

console.log(`\nDesign References (${references.length}):`)
for (const ref of references.slice(0, 10)) {
  console.log(`  - ${ref.id} | ${ref.referenceUrl} | ${ref.verificationStatus}`)
}
