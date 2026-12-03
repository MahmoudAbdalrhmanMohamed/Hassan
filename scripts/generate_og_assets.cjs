/**
 * Generate bespoke 1200x630 bilingual OG images (og-ar.png, og-en.png)
 * and executive brand favicons (favicon.svg, favicon-32x32.png, apple-touch-icon.png, favicon.ico)
 * using Microsoft Edge Headless + CDP.
 */
const { spawn } = require('node:child_process')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')

const ROOT_DIR = path.resolve(__dirname, '..')
const PUBLIC_DIR = path.join(ROOT_DIR, 'public')
const PORTRAIT_PATH = path.join(PUBLIC_DIR, 'el-hassan-portrait.jpg')

const FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" role="img" aria-label="El Hassan Mohamed Food Safety & QA Emblem">
  <defs>
    <linearGradient id="botanicalBg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#21533E" />
      <stop offset="100%" stop-color="#0D2219" />
    </linearGradient>
    <linearGradient id="goldFrame" x1="12" y1="8" x2="52" y2="56" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#F2D99B" />
      <stop offset="100%" stop-color="#C89F4C" />
    </linearGradient>
  </defs>
  <rect x="2" y="2" width="60" height="60" rx="15" fill="url(#botanicalBg)" />
  <rect x="6" y="6" width="52" height="52" rx="11" fill="none" stroke="url(#goldFrame)" stroke-opacity="0.58" stroke-width="1.5" />
  <path d="M32 12 L48 18.5 V31.5 C48 41.8 41 49.4 32 52.5 C23 49.4 16 41.8 16 31.5 V18.5 L32 12 Z" fill="#0B1B14" fill-opacity="0.48" stroke="url(#goldFrame)" stroke-width="1.6" stroke-linejoin="round" />
  <text x="32" y="38.5" font-family="'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif" font-size="18.5" font-weight="800" fill="#FAF8F5" text-anchor="middle" letter-spacing="-0.6">EH</text>
  <circle cx="48.5" cy="15.5" r="5" fill="#D97706" stroke="#FAF8F5" stroke-width="1.4" />
</svg>
`

function buildOgHtml({ lang, portraitDataUri }) {
  const isAr = lang === 'ar'
  const dir = isAr ? 'rtl' : 'ltr'

  const copy = isAr
    ? {
        eyebrow: 'خريج زراعة عين شمس ٢٠٢٤ • الجيزة، مصر',
        name: 'الحسن محمد عبد الله عبد الغني',
        subtitle: 'أخصائي توكيد وجودة الأغذية وسلامة الغذاء (QA/QC)<br/>معتمد في نظم ISO 22000:2018 و HACCP و GMP و GHP',
        pills: [
          { text: 'ISO 22000 • 50001 • 14001', dir: 'ltr' },
          { text: 'HACCP • PRPs • GMP • GHP', dir: 'ltr' },
          { text: 'سيرة ذاتية قياسية ATS 100%', dir: 'rtl' }
        ],
        footerBrand: 'الملف المهني الرسمي والسيرة الذاتية',
        footerContact: '01143125143 • hm6574062@gmail.com'
      }
    : {
        eyebrow: 'B.Sc. Agriculture, Ain Shams 2024 • Giza, Egypt',
        name: 'El Hassan Mohamed Abd Alla',
        subtitle: 'Food Safety & Quality Assurance (QA/QC) Specialist — ISO 22000, HACCP & GMP',
        pills: [
          { text: 'ISO 22000 • 50001 • 14001', dir: 'ltr' },
          { text: 'HACCP • PRPs • GMP • GHP', dir: 'ltr' },
          { text: 'ATS-Compliant CV (PDF/DOCX)', dir: 'ltr' }
        ],
        footerBrand: 'Official Food Safety & QA/QC Portfolio',
        footerContact: '01143125143 • hm6574062@gmail.com'
      }

  const pillsHtml = copy.pills
    .map(
      (p) =>
        `<div class="stat-pill" dir="${p.dir}"><span>${p.text}</span></div>`
    )
    .join('\n')

  return `<!doctype html>
<html lang="${lang}" dir="${dir}">
<head>
  <meta charset="utf-8" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@500;600;700&family=Readex+Pro:wght@600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&family=JetBrains+Mono:wght@500;600&display=swap" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 1200px;
      height: 630px;
      overflow: hidden;
      background: #0D231A;
      color: #F8FAFC;
      font-family: ${isAr
        ? "'IBM Plex Sans Arabic', 'Segoe UI', Arial, sans-serif"
        : "'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif"};
      -webkit-font-smoothing: antialiased;
    }
    .canvas {
      position: relative;
      width: 1200px;
      height: 630px;
      background:
        radial-gradient(circle at ${isAr ? '82% 24%' : '18% 24%'}, rgba(52, 211, 153, 0.14) 0%, transparent 52%),
        radial-gradient(circle at ${isAr ? '14% 76%' : '86% 76%'}, rgba(217, 155, 62, 0.11) 0%, transparent 45%),
        linear-gradient(135deg, #0D241A 0%, #153829 50%, #1B4332 100%);
      padding: 46px 56px 34px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    /* Subtle scientific grid backdrop */
    .canvas::before {
      content: "";
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
      background-size: 48px 48px;
      pointer-events: none;
    }
    /* Outer hairline luxury frame */
    .inner-frame {
      position: absolute;
      inset: 18px;
      border-radius: 22px;
      border: 1px solid rgba(255, 255, 255, 0.10);
      pointer-events: none;
    }
    .main-row {
      position: relative;
      z-index: 2;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 48px;
      flex: 1;
      padding-bottom: 12px;
    }
    .text-col {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      justify-content: center;
    }
    .eyebrow-pill {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 9px 18px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.065);
      border: 1px solid rgba(255, 255, 255, 0.16);
      font-size: 16px;
      font-weight: 600;
      color: #ECCE82;
      margin-bottom: 22px;
    }
    .eyebrow-icon {
      width: 22px;
      height: 22px;
      border-radius: 7px;
      background: rgba(236, 206, 130, 0.15);
      border: 1px solid rgba(236, 206, 130, 0.35);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .headline {
      font-family: ${isAr
        ? "'Readex Pro', 'IBM Plex Sans Arabic', sans-serif"
        : "'Plus Jakarta Sans', sans-serif"};
      font-size: ${isAr ? '47px' : '46px'};
      font-weight: 800;
      line-height: ${isAr ? '1.24' : '1.14'};
      letter-spacing: ${isAr ? '-0.01em' : '-0.025em'};
      color: #FFFFFF;
      text-shadow: 0 2px 14px rgba(0, 0, 0, 0.28);
    }
    .accent-rule {
      width: 78px;
      height: 4px;
      border-radius: 999px;
      background: linear-gradient(90deg, #E2B857 0%, #C69335 100%);
      margin: 20px 0 20px;
    }
    .subtitle {
      font-size: ${isAr ? '23px' : '22px'};
      font-weight: 500;
      line-height: 1.5;
      color: #D2E0D9;
      max-width: 710px;
      margin-bottom: 26px;
    }
    .pills-row {
      display: flex;
      flex-wrap: nowrap;
      align-items: center;
      gap: 12px;
    }
    .stat-pill {
      display: inline-flex;
      align-items: center;
      padding: 10px 16px;
      border-radius: 12px;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.17);
      font-size: 15.5px;
      font-weight: 600;
      color: #F1F5F9;
      white-space: nowrap;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
    .portrait-wrap {
      position: relative;
      width: 286px;
      height: 362px;
      flex-shrink: 0;
    }
    .portrait-frame {
      width: 100%;
      height: 100%;
      padding: 4px;
      border-radius: 24px;
      background: linear-gradient(155deg, #E8CA7A 0%, #567B67 52%, #1D3D2D 100%);
      box-shadow: 0 24px 48px rgba(0, 0, 0, 0.48);
    }
    .portrait-inner {
      position: relative;
      width: 100%;
      height: 100%;
      border-radius: 20px;
      overflow: hidden;
      background: #F4F1EA;
    }
    .portrait-inner::after {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(244, 241, 234, 0.14) 0%, rgba(13, 36, 26, 0.06) 100%);
      mix-blend-mode: multiply;
      pointer-events: none;
    }
    .portrait-inner img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center top;
      display: block;
    }
    .corner-crest {
      position: absolute;
      bottom: -14px;
      ${isAr ? 'left: -14px;' : 'right: -14px;'}
      width: 58px;
      height: 58px;
      border-radius: 16px;
      background: #0C2118;
      border: 2px solid #D9B45A;
      box-shadow: 0 10px 24px rgba(0, 0, 0, 0.55);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .footer-bar {
      position: relative;
      z-index: 2;
      border-top: 1px solid rgba(255, 255, 255, 0.12);
      padding-top: 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 16px;
    }
    .footer-brand {
      font-weight: 700;
      color: #ECCE82;
    }
    .footer-contact {
      font-family: 'JetBrains Mono', 'Plus Jakarta Sans', monospace;
      font-size: 15px;
      font-weight: 500;
      color: #CBD5E1;
      letter-spacing: 0.01em;
    }
  </style>
</head>
<body>
  <div class="canvas">
    <div class="inner-frame"></div>

    <div class="main-row">
      <div class="text-col">
        <div class="eyebrow-pill">
          <span class="eyebrow-icon">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#ECCE82" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              <path d="m9 12 2 2 4-4"/>
            </svg>
          </span>
          <span>${copy.eyebrow}</span>
        </div>

        <h1 class="headline">${copy.name}</h1>
        <div class="accent-rule"></div>
        <p class="subtitle">${copy.subtitle}</p>

        <div class="pills-row">
          ${pillsHtml}
        </div>
      </div>

      <div class="portrait-wrap">
        <div class="portrait-frame">
          <div class="portrait-inner">
            <img src="${portraitDataUri}" alt="${copy.name}" />
          </div>
        </div>
        <div class="corner-crest">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#F8FAFC" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="#ECCE82" fill="rgba(236, 206, 130, 0.14)" />
            <path d="m9 12 2 2 4-4" stroke="#FFFFFF" stroke-width="2.3" />
          </svg>
        </div>
      </div>
    </div>

    <div class="footer-bar">
      <div class="footer-brand">${copy.footerBrand}</div>
      <div class="footer-contact" dir="ltr">${copy.footerContact}</div>
    </div>
  </div>
</body>
</html>`
}

function buildIcoFromPngs(entries) {
  // Valid PNG-in-ICO container (supported by all modern browsers, Windows, Edge, Chrome, Safari)
  const count = entries.length
  const headerSize = 6
  const dirEntrySize = 16
  let offset = headerSize + count * dirEntrySize

  const header = Buffer.alloc(headerSize)
  header.writeUInt16LE(0, 0) // reserved
  header.writeUInt16LE(1, 2) // type 1 = ICO
  header.writeUInt16LE(count, 4)

  const dirBuffers = []
  const dataBuffers = []

  for (const { size, png } of entries) {
    const dir = Buffer.alloc(dirEntrySize)
    dir.writeUInt8(size >= 256 ? 0 : size, 0) // width
    dir.writeUInt8(size >= 256 ? 0 : size, 1) // height
    dir.writeUInt8(0, 2) // palette
    dir.writeUInt8(0, 3) // reserved
    dir.writeUInt16LE(1, 4) // color planes
    dir.writeUInt16LE(32, 6) // bpp
    dir.writeUInt32LE(png.length, 8)
    dir.writeUInt32LE(offset, 12)
    dirBuffers.push(dir)
    dataBuffers.push(png)
    offset += png.length
  }

  return Buffer.concat([header, ...dirBuffers, ...dataBuffers])
}

async function main() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
  if (!fs.existsSync(edgePath)) {
    throw new Error(`Microsoft Edge not found at ${edgePath}`)
  }

  // Write upgraded executive favicon.svg
  fs.writeFileSync(path.join(PUBLIC_DIR, 'favicon.svg'), FAVICON_SVG, 'utf8')
  console.log('Wrote public/favicon.svg')

  const portraitBase64 = fs.readFileSync(PORTRAIT_PATH).toString('base64')
  const portraitDataUri = `data:image/jpeg;base64,${portraitBase64}`

  const tmpDir = path.join(os.tmpdir(), 'edge-og-gen-' + Date.now())
  const debugPort = 9335
  const proc = spawn(edgePath, [
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--remote-debugging-port=${debugPort}`,
    `--user-data-dir=${tmpDir}`,
    'about:blank'
  ])

  await new Promise((r) => setTimeout(r, 1800))

  try {
    const listRes = await fetch(`http://127.0.0.1:${debugPort}/json/list`)
    const tabs = await listRes.json()
    const pageTab = tabs.find((t) => t.type === 'page')
    if (!pageTab) throw new Error('No CDP page tab found')

    const ws = new WebSocket(pageTab.webSocketDebuggerUrl)
    let msgId = 1
    const pending = new Map()
    const send = (method, params = {}) =>
      new Promise((resolve, reject) => {
        const id = msgId++
        pending.set(id, { resolve, reject })
        ws.send(JSON.stringify({ id, method, params }))
      })

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data)
      if (data.id && pending.has(data.id)) {
        const p = pending.get(data.id)
        pending.delete(data.id)
        if (data.error) p.reject(new Error(data.error.message))
        else p.resolve(data.result)
      }
    }

    await new Promise((r) => {
      ws.onopen = r
    })

    await send('Page.enable')
    await send('Runtime.enable')

    const { pathToFileURL } = require('node:url')
    let tmpHtmlIdx = 0
    const renderHtmlToPng = async (html, width, height, transparent = false) => {
      await send('Emulation.setDeviceMetricsOverride', {
        width,
        height,
        deviceScaleFactor: 1,
        mobile: false
      })
      if (transparent) {
        await send('Emulation.setDefaultBackgroundColorOverride', {
          color: { r: 0, g: 0, b: 0, a: 0 }
        })
      } else {
        await send('Emulation.setDefaultBackgroundColorOverride', {})
      }
      const htmlFile = path.join(tmpDir, `render-${++tmpHtmlIdx}.html`)
      fs.writeFileSync(htmlFile, html, 'utf8')
      const loadDone = new Promise((resolve) => {
        const timer = setTimeout(() => {
          ws.removeEventListener('message', handler)
          resolve()
        }, 15000)
        const handler = (event) => {
          const msg = JSON.parse(event.data)
          if (msg.method === 'Page.loadEventFired') {
            clearTimeout(timer)
            ws.removeEventListener('message', handler)
            resolve()
          }
        }
        ws.addEventListener('message', handler)
      })
      await send('Page.navigate', { url: pathToFileURL(htmlFile).href })
      await loadDone
      const fontEval = await send('Runtime.evaluate', {
        expression: `(async () => {
          await document.fonts.ready;
          const loadedFamilies = Array.from(document.fonts)
            .filter(f => f.status === 'loaded')
            .map(f => f.family);
          const imgs = Array.from(document.images);
          await Promise.all(imgs.map(img => img.complete ? Promise.resolve() : new Promise(res => { img.onload = res; img.onerror = res; })));
          await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
          return {
            fontsStatus: document.fonts.status,
            fontCount: document.fonts.size,
            loadedFamilies: Array.from(new Set(loadedFamilies))
          };
        })()`,
        awaitPromise: true,
        returnByValue: true
      })
      console.log(`Rendered ${width}x${height} -> fonts:`, fontEval?.result?.value)
      await new Promise((r) => setTimeout(r, 350))
      const shot = await send('Page.captureScreenshot', {
        format: 'png',
        fromSurface: true
      })
      return Buffer.from(shot.data, 'base64')
    }

    // 1. Generate og-ar.png & og-en.png (1200x630)
    for (const lang of ['ar', 'en']) {
      const html = buildOgHtml({ lang, portraitDataUri })
      const pngBuffer = await renderHtmlToPng(html, 1200, 630, false)
      const outPath = path.join(PUBLIC_DIR, `og-${lang}.png`)
      fs.writeFileSync(outPath, pngBuffer)
      console.log(`Generated ${outPath} (${pngBuffer.length} bytes)`)
    }

    // 2. Generate favicon-32x32.png, favicon-16x16 (in-memory for ico), and apple-touch-icon.png
    const buildIconHtml = (size) => `<!doctype html>
<html><body style="margin:0;padding:0;width:${size}px;height:${size}px;overflow:hidden;background:transparent;">
${FAVICON_SVG.replace('width="64" height="64"', `width="${size}" height="${size}" style="display:block;"`)}
</body></html>`

    const buildAppleIconHtml = () => `<!doctype html>
<html><body style="margin:0;padding:0;width:180px;height:180px;overflow:hidden;background:linear-gradient(135deg,#21533E 0%,#0D2219 100%);">
${FAVICON_SVG
  .replace('width="64" height="64"', 'width="180" height="180" style="display:block;"')
  .replace('<rect x="2" y="2" width="60" height="60" rx="15" fill="url(#botanicalBg)" />', '<rect x="0" y="0" width="64" height="64" fill="url(#botanicalBg)" />')
  .replace('<rect x="6" y="6" width="52" height="52" rx="11"', '<rect x="5" y="5" width="54" height="54" rx="10"')}
</body></html>`

    const png180 = await renderHtmlToPng(buildAppleIconHtml(), 180, 180, false)
    fs.writeFileSync(path.join(PUBLIC_DIR, 'apple-touch-icon.png'), png180)
    console.log(`Generated public/apple-touch-icon.png (${png180.length} bytes)`)

    const png32 = await renderHtmlToPng(buildIconHtml(32), 32, 32, true)
    fs.writeFileSync(path.join(PUBLIC_DIR, 'favicon-32x32.png'), png32)
    console.log(`Generated public/favicon-32x32.png (${png32.length} bytes)`)

    const png16 = await renderHtmlToPng(buildIconHtml(16), 16, 16, true)
    const ico = buildIcoFromPngs([
      { size: 16, png: png16 },
      { size: 32, png: png32 }
    ])
    fs.writeFileSync(path.join(PUBLIC_DIR, 'favicon.ico'), ico)
    console.log(`Generated public/favicon.ico (${ico.length} bytes)`)

    ws.close()
  } finally {
    proc.kill()
    try {
      fs.rmSync(tmpDir, { recursive: true, force: true })
    } catch {}
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
