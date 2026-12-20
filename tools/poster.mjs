import { createServer } from 'vite'
import { writeFile } from 'node:fs/promises'
const origin = 'http://127.0.0.1:4219'
const server = await createServer({
  server: { host: '127.0.0.1', port: 4219, strictPort: true },
  plugins: [
    {
      name: 'local-poster',
      configureServer(server) {
        server.middlewares.use('/save-poster', async (req, res) => {
          if (
            req.method !== 'POST' ||
            req.headers.origin !== origin ||
            req.headers['content-type'] !== 'image/webp' ||
            !(Number(req.headers['content-length']) < 5000000)
          ) {
            res.writeHead(403).end()
            return
          }
          const parts = []
          for await (const part of req) parts.push(part)
          const bytes = Buffer.concat(parts)
          if (bytes.toString('ascii', 8, 12) !== 'WEBP') {
            res.writeHead(400).end()
            return
          }
          await writeFile('public/city.webp', bytes)
          res.end('Saved')
          setTimeout(() => server.close(), 500)
        })
      },
    },
  ],
})
await server.listen()
console.log('Open ' + origin + '/tools/poster.html and save the rendering.')
