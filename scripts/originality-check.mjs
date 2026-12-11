#!/usr/bin/env node
/**
 * 原创性检查门禁。
 *
 * 两道门：
 * 1. 命名门禁：实现代码、测试、脚本、配置里不得出现参考项目的产品名与主题名。
 * 2. 相似度门禁：与参考仓库逐文件做 5-shingle 包含率与 Jaccard 比对，超限即失败。
 *
 * 用法：
 *   node scripts/originality-check.mjs --naming-only    # 离线模式：仅运行命名门禁
 *   node scripts/originality-check.mjs [--ref <path>]   # 完整模式：命名 + 相似度比对
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, extname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const REF_URL = 'https://github.com/RMvdesi/' + 'obsid' + 'ian-pr' + 'ism'
const SCAN_DIRS = ['lib', 'src', 'scripts', 'test']
const ROOT_FILES_EXT = new Set(['.json', '.yml', '.yaml', '.css', '.js', '.mjs', '.ts'])
const SKIP_DIRS = new Set(['.planning', 'node_modules', '.git', 'docs', 'tmp'])
const FORBIDDEN_NAMES = [
  'obsid' + 'ian',
  'pr' + 'ism',
  'warm ' + 'charcoal',
  'daylight ' + 'crystal',
  'warm ' + 'alabaster',
]
const NAMING_EXEMPT = new Set(['scripts/originality-check.mjs'])
const SHINGLE_SIZE = 5
const CONTAINMENT_LIMIT = 0.6
const JACCARD_LIMIT = 0.35

const args = process.argv.slice(2)
const namingOnly = args.includes('--naming-only')
const refFlagIndex = args.indexOf('--ref')
let refPath = refFlagIndex >= 0 ? args[refFlagIndex + 1] : process.env.DSH_SKIN_REF_REPO
let clonedTemp = null

function listFiles(base, { rootFilesOnly = false } = {}) {
  const files = []
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        if (SKIP_DIRS.has(entry.name)) continue
        walk(join(dir, entry.name))
        continue
      }
      const full = join(dir, entry.name)
      const ext = extname(entry.name)
      if (!ROOT_FILES_EXT.has(ext)) continue
      if (rootFilesOnly && dir !== base) continue
      if (statSync(full).size > 2 * 1024 * 1024) continue
      files.push(full)
    }
  }
  if (rootFilesOnly) {
    for (const entry of readdirSync(base, { withFileTypes: true })) {
      if (entry.isFile() && ROOT_FILES_EXT.has(extname(entry.name))) files.push(join(base, entry.name))
    }
    return files
  }
  if (!existsSync(base)) return files
  walk(base)
  return files
}

function normalize(text) {
  return text
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/(^|[^:])\/\/.*$/gm, '$1 ')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
}

function shingles(text) {
  const tokens = normalize(text)
  const set = new Set()
  for (let i = 0; i + SHINGLE_SIZE <= tokens.length; i++) {
    set.add(tokens.slice(i, i + SHINGLE_SIZE).join(' '))
  }
  return set
}

function score(ours, theirs) {
  if (ours.size === 0) return { containment: 0, jaccard: 0 }
  let shared = 0
  for (const item of ours) if (theirs.has(item)) shared += 1
  const union = ours.size + theirs.size - shared
  return { containment: shared / ours.size, jaccard: union === 0 ? 0 : shared / union }
}

const ourFiles = [
  ...SCAN_DIRS.flatMap((dir) => listFiles(resolve(root, dir))),
  ...listFiles(root, { rootFilesOnly: true }),
]

const hits = []

for (const file of ourFiles) {
  const rel = relative(root, file).replace(/\\/g, '/')
  if (NAMING_EXEMPT.has(rel)) continue
  const lower = readFileSync(file, 'utf8').toLowerCase()
  for (const name of FORBIDDEN_NAMES) {
    if (lower.includes(name)) hits.push(`命名命中：${rel} 出现 "${name}"`)
  }
}

let refCount = 0
if (!namingOnly) {
  if (!refPath) {
    clonedTemp = mkdtempSync(join(tmpdir(), 'dsh-sapphire-ref-'))
    refPath = join(clonedTemp, 'ref')
    try {
      execFileSync('git', ['clone', '--depth', '1', REF_URL, refPath], { stdio: 'pipe' })
    } catch (error) {
      console.error('无法获取参考仓库，相似度检查未执行：')
      console.error(' ' + (error instanceof Error ? error.message : String(error)))
      console.error(' 请用 --ref <path> 指定本地参考仓库，或使用 --naming-only 执行离线命名检查。')
      if (clonedTemp) rmSync(clonedTemp, { recursive: true, force: true })
      process.exit(2)
    }
  }

  if (!existsSync(refPath)) {
    console.error('参考仓库路径不存在：' + refPath)
    process.exit(2)
  }

  const refFiles = listFiles(refPath)
  refCount = refFiles.length
  const refSets = refFiles.map((file) => ({ file, set: shingles(readFileSync(file, 'utf8')) }))

  for (const file of ourFiles) {
    const rel = relative(root, file).replace(/\\/g, '/')
    const ours = shingles(readFileSync(file, 'utf8'))
    let worst = { containment: 0, jaccard: 0, file: null }
    for (const ref of refSets) {
      const result = score(ours, ref.set)
      if (result.containment > worst.containment || result.jaccard > worst.jaccard) {
        worst = { ...result, file: ref.file }
      }
    }
    if (worst.containment >= CONTAINMENT_LIMIT || worst.jaccard >= JACCARD_LIMIT) {
      hits.push(
        `相似度命中：${rel} <-> ${relative(refPath, worst.file).replace(/\\/g, '/')} ` +
          `(包含率 ${worst.containment.toFixed(2)}，Jaccard ${worst.jaccard.toFixed(2)})`
      )
    }
  }

  if (clonedTemp) rmSync(clonedTemp, { recursive: true, force: true })
}

if (hits.length > 0) {
  console.error('originality check failed:')
  for (const hit of hits) console.error(' - ' + hit)
  process.exit(1)
}

console.log(
  namingOnly
    ? `originality naming ok（扫描 ${ourFiles.length} 个文件）`
    : `originality ok（扫描 ${ourFiles.length} 个文件，对照 ${refCount} 个参考文件）`
)
