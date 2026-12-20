import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const read = path => readFileSync(join('dist', path), 'utf8')
const html = read('index.html')
const site = 'https://shijianxi.github.io/'

test('The production page loads its compiled scripts, styles and media', () => {
  assert.doesNotMatch(html, /(?:href|src)="\/?src\//)
  const assets = [...html.matchAll(/(?:href|src)="\.\/([^"]+)"/g)].map(match => match[1])
  assert.ok(assets.some(name => name.endsWith('.js')))
  assert.ok(assets.some(name => name.endsWith('.css')))
  for (const path of [...assets, 'city.webp', 'park.webp', 'forest.webp', 'value.webp', 'tour.mp4', 'tour.png']) {
    assert.ok(statSync(join('dist', path)).size > 0, path)
  }
  assert.equal(read('JianXi-Shi-Resume.pdf').slice(0, 5), '%PDF-')
})

test('Navigation and project buttons are present before the 3D scene loads', () => {
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]))
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(id), id)
  for (const key of ['value', 'park', 'forest']) assert.ok(html.includes('data-case="' + key + '"'))
})

test('Search metadata and ownership verification survive deployment', () => {
  const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
  const profile = JSON.parse(json[1])['@graph'].find(item => item['@type'] === 'ProfilePage')
  assert.equal(profile.url, site)
  assert.equal(profile.mainEntity.name, 'JianXi Shi')
  assert.ok(html.includes('rel="canonical" href="' + site + '"'))
  assert.ok(read('robots.txt').includes('Sitemap: ' + site + 'sitemap.xml'))
  assert.ok(read('sitemap.xml').includes('<loc>' + site + '</loc>'))
  const file = readdirSync('dist').find(name => /^google[a-f0-9]+\.html$/.test(name))
  assert.ok(file, 'Missing Search Console verification')
  assert.equal(read(file).trim(), 'google-site-verification: ' + file)
})
