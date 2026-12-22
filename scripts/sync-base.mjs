import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

const root = fileURLToPath(new URL('../', import.meta.url))
const { values } = parseArgs({ options: { base: { type: 'string' }, check: { type: 'boolean' } } })
const base = resolve(values.base || process.env.HCS_BASE || join(root, '../hisense-common-shadcn'))
const version = JSON.parse(readFileSync(join(root, 'base-version.json'), 'utf8'))
const templates = 'skills/hisense-common-shadcn/templates'

const trees = [
  'src/agent-ui/conversation', 'src/agent-ui/script-engine', 'src/components/ui',
  'src/hooks', 'scripts/agent-ux',
]
const files = ['src/agent-ui/immersive/contracts.ts', 'src/lib/utils.ts']
const layout = [
  'artifact-download.ts', 'clarification-form-card.tsx', 'date-range-calendar.tsx', 'file-meta.ts', 'inline-tag.ts',
  'lazy-artifacts.tsx', 'lazy-conversation-section.tsx', 'markdown-content.tsx', 'markdown-renderer.tsx',
  'message-context.ts', 'pill-button.tsx', 'product-block-renderer.tsx', 'scenes.ts', 'use-preload-markdown.ts',
]
const apps = [
  {
    app: 'desktop-web', template: 'immersive-starter', trees,
    files: [...files, 'src/agent-ui/immersive/theme.css', 'src/agent-ui/immersive/typeset.css'],
    layout,
  },
  {
    app: 'mobile', template: 'mobile-starter', trees: [...trees, 'src/preview'],
    files: [...files, 'src/theme.css', 'src/typeset.css', 'src/lib/design-scale.ts', 'vite.config.ts'],
    layout: [...layout, 'composer-recommendations.tsx', 'composer.tsx', 'icon-button.tsx', 'image-viewer.tsx',
      'media-viewer.tsx', 'message-actions.tsx', 'mobile-header.tsx', 'panel-registry.ts',
      'use-demo-playback.ts', 'video-player.tsx'],
  },
]

// 产品自有覆盖。宿主消息常量、键盘和宿主样式仍同步。
const overrides = new Map([
  ['mobile/src/preview/host-preview-layout.tsx', '保留飞书状态栏原图、HiMate iframe 名称和含演示说明的产品抽屉'],
])
// 产品新增官方组件，来自官方 base-nova registry。两端专家页均使用 Alert。
const additions = new Set([
  'desktop-web/src/components/ui/alert.tsx',
  'desktop-web/src/components/ui/button-group.tsx',
  'mobile/src/components/ui/alert.tsx',
])

function git(...args) {
  return execFileSync('git', ['--no-optional-locks', '-C', base, ...args], { encoding: 'utf8' }).trim()
}
// Read a file from the locked commit, so the base checkout can be on any branch or have local changes.
function show(path) {
  return execFileSync('git', ['--no-optional-locks', '-C', base, 'show', `${version.commit}:${path}`], { maxBuffer: 64 * 1024 * 1024 })
}

function list(dir) {
  if (!existsSync(dir)) return []
  return readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter(entry => !entry.isDirectory() && entry.name !== '.DS_Store')
    .map(entry => relative(dir, join(entry.parentPath, entry.name)).replaceAll('\\', '/'))
}

function sync() {
  let tagged = ''
  try { tagged = git('rev-parse', `${version.tag}^{commit}`) } catch { /* tag missing */ }
  if (tagged !== version.commit)
    throw new Error(`基准仓库中找不到标签 ${version.tag}（${version.commit}），请核对 --base / HCS_BASE，或先 git fetch --tags`)

  const changes = []
  let count = 0
  for (const { app, template, trees, files, layout } of apps) {
    const target = join(root, 'apps', app)
    // 只读取锁定提交中的物化文件，不受基准工作区当前分支和本机改动影响。
    const tracked = git('ls-tree', '-r', '--name-only', '-z', `${version.commit}:${templates}/${template}`).split('\0')
    const paths = [...files, ...layout.map(name => 'src/components/agent-layout/' + name)]
    for (const tree of trees) {
      const names = new Set(tracked.filter(path => path.startsWith(tree + '/')).map(path => path.slice(tree.length + 1)))
      if (!names.size) throw new Error(`缺少基准目录 ${template}/${tree}`)
      for (const name of list(join(target, tree))) {
        const key = `${app}/${tree}/${name}`
        if (!names.has(name) && !additions.has(key))
          throw new Error(`共享目录多出文件 apps/${key}，请核对归属，未自动删除`)
      }
      for (const name of names) paths.push(`${tree}/${name}`)
    }
    for (const path of paths) {
      const key = `${app}/${path}`
      if (overrides.has(key)) {
        console.log(`[base] 保留 apps/${key}（${overrides.get(key)}）`)
        continue
      }
      if (additions.has(key)) throw new Error(`基准已提供 ${key}，请复核新增组件清单`)
      const data = show(`${templates}/${template}/${path}`)
      const file = join(target, path)
      count++
      if (!existsSync(file) || !data.equals(readFileSync(file))) changes.push({ key, file, data })
    }
  }

  for (const { key, file, data } of changes) {
    console.log(`${values.check ? '漂移' : '同步'} apps/${key}`)
    if (!values.check) {
      mkdirSync(dirname(file), { recursive: true })
      writeFileSync(file, data)
    }
  }
  console.log(`[base] ${version.tag} 共 ${count} 个文件，${values.check ? '差异' : '更新'} ${changes.length} 个`)
  if (values.check && changes.length) process.exitCode = 1
}

try {
  sync()
} catch (error) {
  console.error('[base]', error.message)
  process.exitCode = 1
}
