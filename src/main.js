import './stack.js'
import { mountModel } from './model/viewer.js'
import {
  createIcons,
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Copy,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Moon,
  Sun,
  Layers,
  Rotate3d,
  RotateCcw,
  Pause,
  Play,
  X,
} from 'lucide'

const icons = {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Copy,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Moon,
  Sun,
  Layers,
  Rotate3d,
  RotateCcw,
  Pause,
  Play,
  X,
}
createIcons({ icons })

const root = document.documentElement
const theme = document.querySelector('#theme')
function updateThemeLabel() {
  const label = root.dataset.theme === 'night' ? 'Switch to day mode' : 'Switch to night mode'
  theme.setAttribute('aria-label', label)
  theme.title = label
}
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'night' ? 'day' : 'night'
  try {
    localStorage.setItem('jx-theme', root.dataset.theme)
  } catch {}
  updateThemeLabel()
})
updateThemeLabel()

const menu = document.querySelector('#menu')
const nav = document.querySelector('nav')
function setMenu(open) {
  nav.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', String(open))
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')))
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target)) setMenu(false)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false)
    menu.focus()
  }
})
document.addEventListener('focusin', (e) => {
  if (!nav.contains(e.target) && !menu.contains(e.target)) setMenu(false)
})
const links = [...nav.querySelectorAll('a')]
const sections = links.map((link) => document.querySelector(link.hash))
function highlight() {
  const atEnd = window.scrollY + innerHeight >= root.scrollHeight - 3
  const index = atEnd
    ? links.length - 1
    : sections.findLastIndex((s) => s.getBoundingClientRect().top <= innerHeight * 0.35)
  links.forEach((link, i) => {
    if (i === Math.max(index, 0)) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  })
}
window.addEventListener('scroll', highlight, { passive: true })
window.addEventListener('resize', highlight)
highlight()

const cases = {
  value: {
    name: 'IntraValue',
    meta: 'Personal project · Jul 2026 – Present',
    intro:
      'A valuation is only as useful as the numbers behind it. I built IntraValue so someone reading a report can trace the inputs to SEC filings and see how changing an assumption affects the result.',
    title: 'When to withhold an estimate',
    story:
      'The app fetches filings on demand and checks which methods the company’s financials support. A cash flow model that works for a manufacturer can be a poor fit for a bank. In those cases the report explains what ruled the method out.',
    built:
      'I built the report interface in Next.js and TypeScript, with Cloudflare Workers, D1 and R2 handling the data pipeline. The walkthrough shows how to inspect a report, compare estimates and save a company to a watchlist.',
    links: [['Visit IntraValue', 'https://intravalue.shijianxi99.workers.dev/']],
    video: true,
  },
  park: {
    name: 'ParkCastSG',
    meta: 'Team project · Feb – May 2026',
    intro:
      'A driver who is 30 minutes from a carpark needs to know what parking might look like at arrival. A live count only describes the spaces available right now.',
    title: 'From destination to arrival',
    story:
      'I built the map explorer, location search and filters using React and TypeScript. The map brought HDB and LTA availability together with prices. Drivers could open a carpark to inspect the details.',
    built:
      'For the original AWS project I connected the carpark detail page to a FastAPI prediction endpoint. It returned LightGBM forecasts for HDB carparks at 15, 30 and 60 minutes. The current repository runs a lighter version without model inference. The linked commit shows my forecast integration.',
    links: [
      [
        'See my commit',
        'https://github.com/gekjunxu/parkcastsg1/commit/25bbd4d8855c8150130aae1c4e09b53ec5f63342',
      ],
      ['Repository', 'https://github.com/gekjunxu/parkcastsg1'],
    ],
  },
  forest: {
    name: 'RafflesGo',
    meta: 'Team project · Jan – May 2026',
    intro:
      'Volunteers tracking the Raffles’ banded langur need to record sightings in the field, where a stable connection can be hard to find. Organisers need to bring those observations together across surveys.',
    title: 'A field workflow that works offline',
    story:
      'I implemented sighting reports and survey cycle management, fixed offline survey access and wrote tests for the report form and backend handlers. Our team used React, Fastify and Firebase to connect the volunteer experience with an organiser dashboard.',
    built:
      'The organisers selected our team as one of three out of eleven to continue developing the application with them.',
    links: [
      [
        'Sighting reports',
        'https://github.com/CS3213-2026-spring/rafflesgo-group-11/commit/96e3403710e1db3ef3612e810a09f39ca790792b',
      ],
      [
        'Offline access',
        'https://github.com/CS3213-2026-spring/rafflesgo-group-11/commit/ab7e56b39d6ea6558c5f042a034a06f2d41d1f8c',
      ],
    ],
  },
}
const dialog = document.querySelector('dialog')
const caseBody = document.querySelector('#case-body')
function showProject(key) {
  const project = cases[key]
  document.querySelector('#case-heading').textContent = project.name
  caseBody.innerHTML = `
    ${
      project.video
        ? '<video src="./tour.mp4" aria-label="Silent IntraValue walkthrough" poster="./tour.png" preload="none" controls playsinline muted></video>'
        : `<div class="art ${key}"></div>`
    }
    <div class="case-copy">
      <small>${project.meta}</small>
      <p>${project.intro}</p>
      <h3>${project.title}</h3>
      <p>${project.story}</p>
      <h3>${key === 'forest' ? 'Selection' : 'Implementation'}</h3>
      <p>${project.built}</p>
      <div class="cta">
        ${project.links.map(([label, url], i) => `<a href="${url}" target="_blank" rel="noopener" class="btn ${i ? 'secondary' : 'primary'}">${label} <i data-lucide="arrow-up-right"></i></a>`).join('')}
      </div>
    </div>`
  createIcons({ icons: { ArrowUpRight }, root: caseBody })
  dialog.showModal()
  dialog.scrollTop = 0
}
const projectHash = (key) => '#' + cases[key].name.toLowerCase()
function syncProject() {
  const key = Object.keys(cases).find((k) => projectHash(k) === location.hash)
  if (key) showProject(key)
  else if (dialog.open) dialog.close()
}
function openCase(key) {
  history.pushState({ fromCard: true }, '', projectHash(key))
  syncProject()
}
document
  .querySelectorAll('[data-case]')
  .forEach((btn) => btn.addEventListener('click', () => openCase(btn.dataset.case)))
window.addEventListener('hashchange', syncProject)
syncProject()
document.querySelector('.close').addEventListener('click', () => dialog.close())
dialog.addEventListener('click', (e) => {
  if (e.target === dialog) dialog.close()
})
dialog.addEventListener('close', () => {
  caseBody.replaceChildren()
  if (!Object.keys(cases).some((k) => projectHash(k) === location.hash)) return
  if (history.state?.fromCard) history.back()
  else {
    history.replaceState(null, '', '#projects')
    document.querySelector('#projects').scrollIntoView()
  }
})

const copy = document.querySelector('#copy')
const status = document.querySelector('[role=status]')
let copyTimer
copy.addEventListener('click', async () => {
  const email = document.querySelector('#contact a')
  try {
    await navigator.clipboard.writeText(email.textContent.trim())
    status.textContent = 'Email copied'
  } catch {
    const range = document.createRange()
    range.selectNodeContents(email)
    window.getSelection().removeAllRanges()
    window.getSelection().addRange(range)
    status.textContent = 'Email selected. Copy to clipboard.'
  }
  clearTimeout(copyTimer)
  copyTimer = setTimeout(() => {
    status.textContent = ''
  }, 3200)
})
document.querySelector('#year').textContent = new Date().getFullYear()

try {
  mountModel(document.querySelector('.model'), openCase)
} catch (error) {
  console.warn('3D unavailable. Showing the still rendering.', error)
}
