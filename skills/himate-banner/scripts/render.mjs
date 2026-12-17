import { createRequire } from 'node:module'
import { resolve, join } from 'node:path'
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'

const [copyFile, desktop, mobile, output] = process.argv.slice(2)
if (!output) throw Error('用法：node render.mjs copy.json 桌面图 移动图 新输出目录')
const copy = JSON.parse(readFileSync(copyFile, 'utf8'))
for (const key of ['title','description']) {
  if (typeof copy[key] !== 'string' || !copy[key].trim()) throw Error('缺少文案字段 ' + key)
}
if (!['light','dark'].includes(copy.tone)) throw Error('tone 应为 light 或 dark')
const require = createRequire(import.meta.url)
const base = process.env.PLAYWRIGHT_PATH
const { chromium } = require(base ? resolve(base, base.endsWith('playwright') ? '.' : 'playwright') : 'playwright')
const browser = await chromium.launch(process.env.CHROME_PATH ? {executablePath: process.env.CHROME_PATH} : {})
const save = (name, data) => writeFileSync(join(output,name), data, {flag:'wx'})
const problems = []
try {
  const page = await browser.newPage({deviceScaleFactor:2})
  mkdirSync(output, {recursive:true})
  save('copy.json', JSON.stringify(copy,null,2)+'\n')
  for (const [kind,file,width,height,sizes] of [
    ['desktop',desktop,2480,360,[1240,800,612,358]],
    ['mobile',mobile,720,320,[370,294,442]]
  ]) {
    const mobileMode = kind === 'mobile'
    const bytes = readFileSync(file)
    const format = bytes.toString('ascii',0,4)==='RIFF' ? 'webp' :
      bytes[0]===137 ? 'png' : bytes[0]===255 ? 'jpeg' : null
    if (!format) throw Error('仅支持 PNG、JPEG、WebP')
    const data = await page.evaluate(async ({url,width,height,mobileMode}) => {
      const img = new Image()
      img.src = url
      await img.decode()
      const w=img.width, h=img.height, ratio=w/h
      if (h<height || w<720) throw Error('源图分辨率过低')
      const canvas=document.createElement('canvas')
      canvas.width=width
      canvas.height=height
      const ctx=canvas.getContext('2d')
      ctx.imageSmoothingQuality='high'
      if (Math.abs(ratio/(width/height)-1)<0.015) {
        ctx.drawImage(img,0,0,width,height)
      } else if (ratio>=2.2 && ratio<=2.55) {
        // 保留主体比例，仅延展母图两侧的空背景。
        if (mobileMode) {
          const scale=Math.max(width/w,height/h)
          ctx.drawImage(img,width-w*scale,(height-h*scale)/2,w*scale,h*scale)
        } else {
          const a=Math.round(w*.44), b=Math.round(w*.965)
          const middle=Math.round((b-a)*height/h), left=width-260-middle
          ctx.drawImage(img,0,0,a,h,0,0,left,height)
          ctx.drawImage(img,a,0,b-a,h, left,0,middle,height)
          ctx.drawImage(img,b,0,w-b,h,width-260,0,260,height)
        }
      } else throw Error('请使用 2.4:1 母图或符合交付比例的分端图')
      const pixels=ctx.getImageData(0,0,width,height).data
      for(let i=3;i<pixels.length;i+=4) if(pixels[i]<255) throw Error('背景图含透明像素')
      return canvas.toDataURL('image/webp',.94)
    },{url:'data:image/'+format+';base64,'+bytes.toString('base64'),width,height,mobileMode})
    if(!data.startsWith('data:image/webp;')) throw Error('浏览器不支持 WebP 编码')
    save(kind+'.webp',Buffer.from(data.split(',')[1],'base64'))
    for (const w of sizes) {
      const m=mobileMode, scale=m?w/370:1
      const narrow=!m && w+48<520
      const bg=copy.tone==='dark'?'#171717':'#fff'
      const fg=copy.tone==='dark'?'#f5f5f5':'#262626'
      const shift=w+48<520?143:w+48<900?88:0
      await page.setViewportSize({width:w,height:Math.round(m?160*scale:180)})
      await page.setContent(`<style>
        body{margin:0;font:14px sans-serif;color:${fg}}
        main{position:relative;overflow:hidden;width:${m?370:w}px;height:${m?160:180}px;
          zoom:${scale};border-radius:16px;background:url(${data}) right -${m?0:shift}px center /
          ${m||w>=1240?'100% 100%':'cover'} no-repeat}
        main:before{content:"";position:absolute;inset:0;background:${!m&&w+48<660?'linear-gradient(to right,'+bg+','+bg+'f2,transparent)':'none'}}
        article{position:absolute;left:${m?20:44}px;top:calc(50% - 2px);transform:translateY(-50%);
          width:${m?191.4:Math.max(190,(w-88)*.6)}px}
        h2{margin:0;font-size:${m||narrow?18:20}px;font-weight:600;letter-spacing:-.025em;line-height:28px}
        p{white-space:pre-line;margin:4px 0 0;opacity:.8;font-size:${m||narrow?13:14}px;line-height:${m?18:20}px}
        footer{position:absolute;left:${m?24:w+48<660?27:35}px;bottom:${m?17:19}px;display:flex;gap:6px}
        i{background:currentColor;width:6px;height:6px;border-radius:4px;opacity:.2}
        i:first-child{width:14px;opacity:1}
        b{position:absolute;top:74px;left:8px;width:32px;border-radius:50%;background:white;color:#262626;
          text-align:center;font:22px/32px sans-serif;box-shadow:0 3px 8px #0002}b+b{left:auto;right:8px}
        </style><main><article><h2></h2><p></p></article><footer>${'<i></i>'.repeat(5)}</footer>
        ${!m&&w!==1240?'<b>‹</b><b>›</b>':''}</main>`)
      const issues=await page.evaluate(async copy=>{
        const el=s=>document.querySelector(s)
        el('h2').textContent=copy.title
        el('p').textContent=copy.description
        await document.fonts.ready
        const rect=el('article').getBoundingClientRect()
        const errors=[]
        if(rect.top<4 || rect.bottom+4>el('footer').getBoundingClientRect().top) errors.push('文字超出安全区或过于接近分页点')
        for(const tag of ['h2','p']) if(el(tag).scrollWidth>el(tag).clientWidth+1) errors.push('横向溢出 '+tag)
        return errors
      },copy)
      problems.push(...issues.map(issue=>kind+' '+w+'px '+issue))
      save(kind+(w===sizes[0]?'':'-'+w)+'-preview.png',await page.screenshot({omitBackground:true}))
    }
  }
  save('README.md',['# '+copy.title,'','desktop.webp 和 mobile.webp 为无字背景，copy.json 为页面文案。预览 PNG 仅供审稿，按容器宽度命名。','',
    ...problems,problems.length?'排版检查未通过。':'排版尺寸检查通过。请看图确认无字、主体完整、文字和分页清晰。',''].join('\n'))
  if(problems.length) throw Error(problems.join('\n'))
  console.log('双端 7 个宽度排版通过，请复核画面：'+output)
} finally { await browser.close() }
