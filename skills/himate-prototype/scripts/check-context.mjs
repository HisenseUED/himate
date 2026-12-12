#!/usr/bin/env node
// HiMate 上下文与引用检查。失败项让进程以 1 退出；提示项只输出不失败。
// 用法：node skills/himate-prototype/scripts/check-context.mjs [--root <仓库根目录>]
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const SKILL_DIR = 'skills/himate-prototype'
const ENTRY_FILES = ['AGENTS.md', 'docs/context/current.md', 'docs/context/handoff.md']
const ENTRY_MAX_BYTES = 15 * 1024
const SKILL_MAX_LINES = 120
const RULE_MAX_BYTES = 8 * 1024 // 重整后最大的规则文件约 7KB；超出时按模块继续拆分
const PATH_PREFIXES = ['apps/', 'docs/', 'scripts/', 'skills/']

const args = process.argv.slice(2)
if (args.length && (args.length !== 2 || args[0] !== '--root')) {
  console.error('用法：node skills/himate-prototype/scripts/check-context.mjs [--root <仓库根目录>]')
  process.exit(2)
}
const root = args.length ? resolve(args[1]) : resolve(dirname(fileURLToPath(import.meta.url)), '../../..')

const failures = []
const warnings = []
const fail = (message) => failures.push(message)
const warn = (message) => warnings.push(message)
const abs = (path) => resolve(root, path)
const read = (path) => readFileSync(abs(path), 'utf8')
const isFile = (path) => existsSync(abs(path)) && statSync(abs(path)).isFile()

function git(gitArgs) {
  try {
    return { ok: true, out: execFileSync('git', gitArgs, { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] }).toString() }
  } catch {
    return { ok: false, out: '' }
  }
}

function walk(dir, filter) {
  const out = []
  if (!existsSync(abs(dir))) return out
  for (const name of readdirSync(abs(dir))) {
    if (name === 'node_modules' || name.startsWith('.')) continue
    const rel = join(dir, name)
    if (statSync(abs(rel)).isDirectory()) out.push(...walk(rel, filter))
    else if (filter(rel)) out.push(rel)
  }
  return out
}

// 1. 体积上限
let entryBytes = 0
for (const path of ENTRY_FILES) {
  if (!isFile(path)) { fail(`缺少入口文件：${path}`); continue }
  entryBytes += statSync(abs(path)).size
}
if (entryBytes > ENTRY_MAX_BYTES) {
  fail(`入口文件合计 ${(entryBytes / 1024).toFixed(1)}KB，超过 ${ENTRY_MAX_BYTES / 1024}KB（${ENTRY_FILES.join('、')}）`)
}
const skillFile = `${SKILL_DIR}/SKILL.md`
if (!isFile(skillFile)) fail(`缺少 ${skillFile}`)
else {
  const lines = read(skillFile).split('\n').length
  if (lines > SKILL_MAX_LINES) fail(`${skillFile} 有 ${lines} 行，超过 ${SKILL_MAX_LINES} 行`)
}
const ruleFiles = walk(`${SKILL_DIR}/references/rules`, (p) => p.endsWith('.md'))
for (const path of ruleFiles) {
  const size = statSync(abs(path)).size
  if (size > RULE_MAX_BYTES) fail(`${path} 为 ${(size / 1024).toFixed(1)}KB，超过 ${RULE_MAX_BYTES / 1024}KB，按模块继续拆分`)
}

// 2. handoff 只记一轮
const handoff = 'docs/context/handoff.md'
if (isFile(handoff)) {
  const headings = read(handoff).split('\n').filter((line) => /^##\s/.test(line))
  if (headings.length > 1) fail(`${handoff} 有 ${headings.length} 个二级标题，只应保留最近一轮（覆盖旧内容，历史写进 CHANGELOG）`)
  const counted = read(handoff).split('\n').filter((line) => /^#+\s.*第\s*[0-9一二三四五六七八九十百]+\s*项/.test(line))
  if (counted.length) fail(`${handoff} 出现「第 N 项」标题 ${counted.length} 处，条目编号只在本轮内使用`)
}

// 3. rules 不写修订史
const historyHeading = /\d{4}-\d{2}-\d{2}|修订|用户.{0,6}项要求/
for (const path of ruleFiles) {
  read(path).split('\n').forEach((line, index) => {
    if (/^#+\s/.test(line) && historyHeading.test(line)) fail(`${path}:${index + 1} 标题含修订史「${line.trim()}」，rules 只写当前规则`)
  })
}

// 4. 引用有效
const skillDocs = walk(SKILL_DIR, (p) => p.endsWith('.md'))
const references = new Map() // path -> Set(symbol)
for (const doc of skillDocs) {
  const source = read(doc)
  for (const [, span] of source.matchAll(/`([^`\n]+)`/g)) {
    const value = span.trim()
    if (!PATH_PREFIXES.some((prefix) => value.startsWith(prefix))) continue
    if (/[\s*<>{}]/.test(value)) continue
    const [path, symbol] = value.split('#')
    if (!references.has(path)) references.set(path, new Set())
    if (symbol) references.get(path).add(symbol)
    if (!existsSync(abs(path))) { fail(`${doc} 引用的路径不存在：${path}`); continue }
    if (symbol) {
      if (!isFile(path)) { fail(`${doc} 在目录上引用了符号：${value}`); continue }
      const pattern = new RegExp(`\\b${symbol.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`)
      if (!pattern.test(read(path))) fail(`${doc} 引用的符号在文件中找不到：${value}`)
    }
  }
  for (const [, raw] of source.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^(?:https?:|mailto:|#)/i.test(raw)) continue
    const target = decodeURIComponent(raw.split('#')[0])
    if (!target) continue
    if (!existsSync(resolve(dirname(abs(doc)), target))) fail(`${doc} 链接失效：${raw}`)
  }
}

// 5. 发布版本上是否存在（只看本地已知的远端状态，需先 git fetch）
const version = isFile(skillFile) ? read(skillFile).match(/^版本：\s*(\S+)/m)?.[1] : undefined
const hasGit = git(['rev-parse', '--git-dir']).ok
if (!hasGit) warn('未检测到 git，跳过发布版本与参照变化检查')
else if (!version) warn(`${skillFile} 未写「版本：」，跳过发布版本检查`)
else {
  const ref = [`origin/${version}`, `refs/tags/${version}`, version].find((candidate) => git(['rev-parse', '--verify', '--quiet', `${candidate}^{commit}`]).ok)
  if (!ref) warn(`本地找不到发布版本 ${version}（已尝试 origin/${version} 与标签），跳过发布版本检查`)
  else {
    for (const path of references.keys()) {
      if (existsSync(abs(path)) && !git(['cat-file', '-e', `${ref}:${path}`]).ok) warn(`发布版本 ${ref} 上尚无：${path}（推送后其他使用者才能读到）`)
    }
  }
}

// 6. 参照代码自核对提交后是否变化
const patternsFile = `${SKILL_DIR}/references/patterns.md`
if (hasGit && isFile(patternsFile)) {
  for (const line of read(patternsFile).split('\n')) {
    if (!line.startsWith('|') || /^\|\s*-/.test(line)) continue
    const cells = line.split('|').slice(1, -1).map((cell) => cell.trim())
    if (cells[0] === '类别' || cells.length < 6) continue
    const paths = [...line.matchAll(/`([^`\n]+)`/g)].map(([, span]) => span.split('#')[0]).filter((p) => PATH_PREFIXES.some((prefix) => p.startsWith(prefix)))
    const commit = cells[cells.length - 1].replace(/`/g, '')
    if (!/^[0-9a-f]{7,40}$/.test(commit)) { warn(`参照「${cells[0]}」未记录核对提交`); continue }
    if (!git(['rev-parse', '--verify', '--quiet', `${commit}^{commit}`]).ok) { warn(`参照「${cells[0]}」的核对提交 ${commit} 不存在`); continue }
    if (!paths.length) continue
    const changed = git(['diff', '--name-only', commit, '--', ...paths]).out.trim()
    if (changed) warn(`参照「${cells[0]}」自 ${commit} 后有变化，需复核：${changed.split('\n').join('、')}`)
  }
}

// 7. 不适合公开的内容
const sensitive = [
  [/\/Users\/[A-Za-z0-9._-]+\//, '本机路径'],
  [/\/home\/[a-z][\w.-]*\//, '本机路径'],
  [/[A-Z]:\\Users\\/, '本机路径'],
  [/figma\.com\/api\/mcp\/asset/, 'Figma 临时下载链接'],
  [/X-Amz-Signature=/, '带签名的临时链接'],
  [/\bghp_[A-Za-z0-9]{20,}|\bgithub_pat_\w{20,}/, 'GitHub token'],
  [/\bfigd_[\w-]{20,}/, 'Figma token'],
  [/\bsk-[A-Za-z0-9]{20,}/, 'API key'],
  [/\bxox[abprs]-[\w-]{10,}/, 'Slack token'],
]
const publicDocs = ['AGENTS.md', 'README.md', 'CHANGELOG.md', 'CLAUDE.md', 'GEMINI.md']
  .filter(isFile)
  .concat(walk('docs', (p) => p.endsWith('.md')), skillDocs)
for (const doc of publicDocs) {
  const archived = doc.startsWith('docs/archive/')
  read(doc).split('\n').forEach((line, index) => {
    for (const [pattern, label] of sensitive) {
      if (!pattern.test(line)) continue
      const message = `${doc}:${index + 1} 含${label}`
      if (archived) warn(`${message}（归档文件，公开前人工处理）`)
      else fail(message)
    }
  })
}

for (const message of warnings) console.log(`! ${message}`)
for (const message of failures) console.error(`✗ ${message}`)
const where = relative(process.cwd(), root) || '.'
if (failures.length) {
  console.error(`[context] ${failures.length} 项失败，${warnings.length} 项提示（${where}）`)
  process.exit(1)
}
console.log(`[context] 通过：入口 ${(entryBytes / 1024).toFixed(1)}KB，引用 ${references.size} 个路径，${warnings.length} 项提示`)
