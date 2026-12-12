#!/usr/bin/env node
// HiMate 截图自检。宽度预设在同目录 shoot.config.json。
// Playwright 不是项目依赖：通过环境变量 PLAYWRIGHT_PATH 指定 playwright 包目录或其所在的 node_modules。
import { mkdirSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, '../../..')
const config = JSON.parse(readFileSync(join(here, 'shoot.config.json'), 'utf8'))

const HELP = `用法：node skills/himate-prototype/scripts/shoot.mjs --preset <名称> [选项]

预设：${Object.keys(config.presets).join('、')}（见 shoot.config.json）

选项：
  --preset <名称>     宽度、高度、地址取自预设
  --url <地址>        覆盖预设地址（可带路径和查询参数）
  --port <端口>       只替换地址中的端口，例如移动端在 5175 运行时
  --widths <a,b,...>  覆盖预设宽度
  --height <像素>     覆盖视口高度
  --theme <light|dark|both>  默认 light；通过系统偏好和 localStorage.theme 设置
  --steps "<动作;动作>"  截图前依次执行：
                      click:<选择器>  hover:<选择器>  fill:<选择器>=<文字>
                      press:<按键>    wait:<毫秒>     goto:<路径>
                      选择器前加 frame: 表示在页面内第一个 iframe 中执行（移动宿主预览）
                      优先用 role=button[name="专家"] 按无障碍名称定位；text= 是子串匹配，容易点错
                      命中多个元素时只操作第一个，并在输出中提示
  --name <前缀>       文件名前缀，默认为预设名
  --full              截整页
  --out <目录>        输出目录，默认 .ued-tmp/shots（已被 git 忽略）

示例：
  node skills/himate-prototype/scripts/shoot.mjs --preset mobile-web --port 5175 \\
    --steps 'click:role=button[name="专家"];wait:600' --name expert
`

function parseArgs(argv) {
  const options = {}
  for (let i = 0; i < argv.length; i++) {
    const key = argv[i]
    if (key === '--help' || key === '-h') options.help = true
    else if (key === '--full') options.full = true
    else if (key.startsWith('--')) {
      const value = argv[i + 1]
      if (value === undefined || value.startsWith('--')) throw new Error(`${key} 缺少取值`)
      options[key.slice(2)] = value
      i++
    } else throw new Error(`无法识别的参数：${key}`)
  }
  return options
}

function loadPlaywright() {
  const target = process.env.PLAYWRIGHT_PATH
  const attempts = []
  if (target) {
    const base = resolve(target)
    attempts.push(() => createRequire(join(base, 'noop.js'))(base.endsWith('playwright') ? base : 'playwright'))
  }
  attempts.push(() => createRequire(join(root, 'package.json'))('playwright'))
  for (const attempt of attempts) {
    try { return attempt() } catch { /* 尝试下一种方式 */ }
  }
  console.error(`找不到 Playwright。安装一次后用环境变量指定，不需要加入项目依赖：
  npm install -g playwright && npx playwright install chromium
  export PLAYWRIGHT_PATH="$(npm root -g)/playwright"${target ? `\n当前 PLAYWRIGHT_PATH=${target} 无法加载。` : ''}`)
  process.exit(2)
}

function parseSteps(text) {
  if (!text) return []
  return text.split(';').map((raw) => raw.trim()).filter(Boolean).map((raw) => {
    const index = raw.indexOf(':')
    if (index < 0) throw new Error(`动作格式应为 类型:参数：${raw}`)
    const type = raw.slice(0, index)
    let arg = raw.slice(index + 1)
    if (!['click', 'hover', 'fill', 'press', 'wait', 'goto'].includes(type)) throw new Error(`不支持的动作：${type}`)
    const inFrame = arg.startsWith('frame:')
    if (inFrame) arg = arg.slice('frame:'.length)
    return { type, arg, inFrame, raw }
  })
}

// 选择器命中多个元素时只操作第一个，并通过 notes 提示，避免点错元素却显示成功。
async function target(scope, selector, step, notes) {
  const locator = scope.locator(selector)
  await locator.first().waitFor({ state: 'attached' })
  const count = await locator.count()
  if (count > 1) notes.push(`「${step.raw}」匹配到 ${count} 个元素，只操作了第一个；建议改用 role=button[name="…"] 精确定位`)
  return locator.first()
}

async function runStep(page, baseUrl, step, notes) {
  const scope = step.inFrame ? page.frameLocator('iframe').first() : page
  switch (step.type) {
    case 'wait': return page.waitForTimeout(Number(step.arg))
    case 'goto': return page.goto(new URL(step.arg, baseUrl).toString())
    case 'press': return page.keyboard.press(step.arg)
    case 'click': return (await target(scope, step.arg, step, notes)).click()
    case 'hover': return (await target(scope, step.arg, step, notes)).hover()
    case 'fill': {
      const at = step.arg.indexOf('=')
      if (at < 0) throw new Error(`fill 需要 选择器=文字：${step.raw}`)
      return (await target(scope, step.arg.slice(0, at), step, notes)).fill(step.arg.slice(at + 1))
    }
  }
}

let options
try { options = parseArgs(process.argv.slice(2)) } catch (error) { console.error(error.message); console.error(HELP); process.exit(2) }
if (options.help) { console.log(HELP); process.exit(0) }

const preset = options.preset ? config.presets[options.preset] : undefined
if (options.preset && !preset) { console.error(`未知预设：${options.preset}`); process.exit(2) }
if (!preset && !(options.url && options.widths)) { console.error('需要 --preset，或同时提供 --url 与 --widths'); console.error(HELP); process.exit(2) }

const url = new URL(options.url ?? preset.url)
if (options.port) url.port = options.port
const widths = (options.widths ?? preset.widths.join(',')).split(',').map(Number)
if (widths.some((w) => !Number.isFinite(w) || w <= 0)) { console.error('--widths 只能是正整数列表'); process.exit(2) }
const height = Number(options.height ?? preset?.height ?? 900)
const themes = options.theme === 'both' ? ['light', 'dark'] : [options.theme ?? 'light']
if (themes.some((t) => !['light', 'dark'].includes(t))) { console.error('--theme 只能是 light、dark 或 both'); process.exit(2) }
let steps
try { steps = parseSteps(options.steps) } catch (error) { console.error(error.message); process.exit(2) }
const prefix = options.name ?? options.preset ?? 'shot'
const outDir = resolve(root, options.out ?? '.ued-tmp/shots')

try {
  await fetch(url, { signal: AbortSignal.timeout(3000) })
} catch {
  console.error(`无法访问 ${url}。先启动预览：桌面 npm run dev -- --host 127.0.0.1 --port 5173；移动 npm run dev:mobile（端口不同用 --port 指定）`)
  process.exit(2)
}

const { chromium } = loadPlaywright()
mkdirSync(outDir, { recursive: true })
const browser = await chromium.launch()
const files = []
const problems = []
const notes = []
try {
  for (const theme of themes) {
    for (const width of widths) {
      const context = await browser.newContext({ viewport: { width, height }, colorScheme: theme })
      await context.addInitScript((value) => { try { localStorage.setItem('theme', value) } catch { /* 忽略 */ } }, theme)
      const page = await context.newPage()
      page.setDefaultTimeout(5000)
      const label = `${width}px ${theme}`
      page.on('pageerror', (error) => problems.push(`${label} 页面错误：${error.message}`))
      page.on('console', (message) => { if (message.type() === 'error') problems.push(`${label} 控制台错误：${message.text()}`) })
      await page.goto(url.toString(), { waitUntil: 'networkidle' })
      for (const step of steps) {
        try { await runStep(page, url, step, notes) } catch (error) {
          problems.push(`${label} 动作失败「${step.raw}」：${error.message.split('\n')[0]}`)
          break
        }
      }
      await page.waitForTimeout(300)
      const file = join(outDir, `${prefix}-${width}${themes.length > 1 || theme === 'dark' ? `-${theme}` : ''}.png`)
      await page.screenshot({ path: file, fullPage: Boolean(options.full) })
      files.push(relative(root, file))
      await context.close()
    }
  }
} finally {
  await browser.close()
}

for (const file of files) console.log(file)
for (const note of new Set(notes)) console.log(`? ${note}`)
for (const problem of problems) console.error(`! ${problem}`)
console.log(`[shoot] ${files.length} 张截图，${problems.length} 个问题，${new Set(notes).size} 个提示`)
process.exit(problems.length ? 1 : 0)
