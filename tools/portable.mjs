// Make a double-clickable local preview of the production site.
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs'
const read = (file) => readFileSync('dist/' + file, 'utf8')
const data = (path, type) =>
  'data:' + type + ';base64,' + readFileSync('dist/' + path).toString('base64')
const assets = readdirSync('dist/assets')
const asset = (ext) => 'assets/' + assets.find((name) => name.endsWith(ext))
const js = read(asset('.js'))
  .replace('./tour.mp4', data('tour.mp4', 'video/mp4'))
  .replace('./tour.png', data('tour.png', 'image/png'))
const css = read(asset('.css'))
  .replace(
    /url\(\.\/([^)]+\.woff2)\)/g,
    (_, file) => 'url(' + data('assets/' + file, 'font/woff2') + ')',
  )
  .replace(/url\(\.\.\/(\w+\.webp)\)/g, (_, file) => 'url(' + data(file, 'image/webp') + ')')
const html = read('index.html')
  .replace(/<meta property="og:image".*?>/, '')
  .replace(/<script type="module".*?<\/script>/, () => '<script type="module">' + js + '</script>')
  .replace(/<link rel="stylesheet".*?>/, () => '<style>' + css + '</style>')
  .replace('./jx.svg', data('jx.svg', 'image/svg+xml'))
  .replace('./JianXi-Shi-Resume.pdf', data('JianXi-Shi-Resume.pdf', 'application/pdf'))
const counts = { 'font/woff2': 2, 'image/webp': 4, 'video/mp4': 1, 'image/png': 1, 'application/pdf': 1 }
for (const [type, count] of Object.entries(counts)) {
  if (html.split('data:' + type + ';base64,').length !== count + 1)
    throw Error('Unexpected asset count for ' + type)
}
if (html.includes('./assets/') || /<\/script>/i.test(js)) throw Error('Unexpected Vite output')
mkdirSync('release', { recursive: true })
writeFileSync(
  'release/JianXi-Shi.html',
  html +
    '\n<!--\n' +
    ['Inter', 'Mono', 'Lucide', 'Three'].map((name) => read(name + '-LICENSE.txt')).join('\n') +
    '\n-->',
)
