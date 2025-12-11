import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const appConfigPath = path.join(root, 'apps/mobile/app.config.ts')
const timestamp = new Date().toISOString()
let version = 'unknown'
try {
  const src = fs.readFileSync(appConfigPath, 'utf-8')
  const m = src.match(/version:\s*['\"]([^'\"]+)['\"]/)
  if (m) version = m[1]
} catch {}
let commit = 'unknown'
try {
  const { execSync } = await import('node:child_process')
  commit = execSync('git rev-parse HEAD').toString().trim()
} catch {}
const meta = { app: 'ByVeya Mobile', version, timestamp, commit, knownIssues: [] }
const outDir = path.join(root, 'docs')
fs.mkdirSync(outDir, { recursive: true })
fs.writeFileSync(path.join(outDir, 'BUILD_METADATA.json'), JSON.stringify(meta, null, 2))
console.log(JSON.stringify(meta))

