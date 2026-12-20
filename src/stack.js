import './stack.css'
import typescript from 'simple-icons/icons/typescript.svg?raw'
import python from 'simple-icons/icons/python.svg?raw'
import openjdk from 'simple-icons/icons/openjdk.svg?raw'
import javascript from 'simple-icons/icons/javascript.svg?raw'
import dart from 'simple-icons/icons/dart.svg?raw'
import c from 'simple-icons/icons/c.svg?raw'
import react from 'simple-icons/icons/react.svg?raw'
import nextdotjs from 'simple-icons/icons/nextdotjs.svg?raw'
import nodedotjs from 'simple-icons/icons/nodedotjs.svg?raw'
import fastapi from 'simple-icons/icons/fastapi.svg?raw'
import fastify from 'simple-icons/icons/fastify.svg?raw'
import flutter from 'simple-icons/icons/flutter.svg?raw'
import cloudflare from 'simple-icons/icons/cloudflare.svg?raw'
import firebase from 'simple-icons/icons/firebase.svg?raw'
import postgresql from 'simple-icons/icons/postgresql.svg?raw'
import cloudfoundry from 'simple-icons/icons/cloudfoundry.svg?raw'
import vercel from 'simple-icons/icons/vercel.svg?raw'
import braintrust from 'simple-icons/icons/braintrust.svg?raw'
import githubactions from 'simple-icons/icons/githubactions.svg?raw'

const sql =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0018 0V5M3 12a9 3 0 0018 0"/></svg>'
const aws =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 24"><text x="1" y="15" font-size="18" font-family="Arial" letter-spacing="-1">aws</text><path fill="#e98a00" d="M1 17Q14 23 28 17Q16 27 1 17M24 16l7-1-2 6-1-4Z"/></svg>'
const tree =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M11 2h2v20h-2zM12 1l7 9H5zM12 5l9 10H3zM12 8l11 11H1z"/></svg>'
const tech = {
  TypeScript: [typescript, '3178c6', 'IntraValue · Research interface and Cloudflare Workers'],
  Python: [python, '3872a3', 'SpendCue · Telegram expense tracking'],
  Java: [openjdk, 'cf4a21', 'ChitChatBot · Java project at NUS'],
  JavaScript: [javascript, 'c08900', 'RafflesGo · JavaScript and TypeScript codebase'],
  SQL: [sql, '4266aa', 'IntraValue · Cloudflare D1 database'],
  Dart: [dart, '078cc0', 'Eventify · Mobile app built with Flutter'],
  C: [c, '506cb0', 'Languages · Systems programming'],
  React: [react, '008fac', 'ParkCastSG · Interactive parking map'],
  'Next.js': [nextdotjs, '', 'IntraValue · Stock research interface'],
  'Node.js': [nodedotjs, '45832a', 'RafflesGo · Fastify backend'],
  FastAPI: [fastapi, '009688', 'ParkCastSG · Parking prediction API'],
  Fastify: [fastify, '', 'RafflesGo · Survey and sighting endpoints'],
  Flutter: [flutter, '128ac9', 'Eventify · Event discovery and chat'],
  AWS: [aws, '', 'ParkCastSG · Original AWS deployment'],
  Cloudflare: [cloudflare, 'ed7300', 'IntraValue · Workers, D1 and R2'],
  Firebase: [firebase, 'ec5508', 'Eventify · Real-time chat with Firestore'],
  PostgreSQL: [postgresql, '336791', 'ParkCastSG · Parking data storage'],
  'Cloud Foundry': [cloudfoundry, '13769b', 'Cloud & data · Application deployment'],
  'Vercel AI SDK': [vercel, '', 'SAP AI Core Provider · Original provider integration'],
  Braintrust: [braintrust, '7050c4', 'mymediset · Agent evaluations in CI and live sessions'],
  LightGBM: [tree, '39804b', 'ParkCastSG · Forecasts for 15, 30 and 60 minutes'],
  'GitHub Actions': [githubactions, '2177d8', 'mymediset · Jira and pull request automation'],
}
const projects = {
  IntraValue: ['TypeScript', 'SQL', 'React', 'Next.js', 'Cloudflare'],
  ParkCastSG: ['TypeScript', 'Python', 'SQL', 'React', 'FastAPI', 'PostgreSQL', 'AWS', 'LightGBM'],
  RafflesGo: ['TypeScript', 'JavaScript', 'React', 'Node.js', 'Fastify', 'Firebase'],
  Eventify: ['Dart', 'Flutter', 'Firebase'],
  'SAP AI Core Provider': ['TypeScript', 'Vercel AI SDK'],
  mymediset: ['Braintrust', 'GitHub Actions', 'Vercel AI SDK'],
  SpendCue: ['Python', 'SQL'],
}
const select = document.querySelector('.stack select')
const screen = document.querySelector('.stack output')
const intro = screen.textContent
const keys = [...document.querySelectorAll('.bank button')]
function display(active) {
  const stack = projects[select.value]
  for (const key of keys) {
    key.setAttribute('aria-pressed', String(key === active))
    key.classList.toggle('lit', !!stack?.includes(key.dataset.skill))
  }
  if (active) screen.textContent = active.dataset.skill + '  /  ' + tech[active.dataset.skill][2]
  else screen.textContent = stack ? select.value + '  /  ' + stack.join(', ') : intro
}
for (const key of keys) {
  const name = key.textContent.trim()
  key.dataset.skill = name
  const [svg, color] = tech[name]
  const symbol = new DOMParser().parseFromString(svg, 'image/svg+xml').documentElement
  symbol.querySelector('title')?.remove()
  symbol.setAttribute('aria-hidden', 'true')
  if (color) symbol.style.color = '#' + color
  key.prepend(symbol)
  key.onclick = () => {
    const reset = key.getAttribute('aria-pressed') === 'true'
    select.value = ''
    display(reset ? null : key)
  }
}
select.onchange = () => display(null)
display(null)
