const fs = require('fs')
const https = require('https')
const path = require('path')
const next = require('next')

const dev = process.env.NODE_ENV !== 'production'
const app = next({ dev })
const handle = app.getRequestHandler()

const DEFAULT_PORT = parseInt(process.env.PORT || '3000', 10)
const CRT = process.env.SSL_CRT_FILE || path.join(__dirname, 'certs', 'localhost.crt')
const KEY = process.env.SSL_KEY_FILE || path.join(__dirname, 'certs', 'localhost.key')

async function start() {
  try {
    await app.prepare()

    if (!fs.existsSync(CRT) || !fs.existsSync(KEY)) {
      console.error('\nHTTPS cert or key not found:')
      console.error('  cert:', CRT)
      console.error('  key :', KEY)
      console.error('\nCreate them (example using mkcert) and set SSL_CRT_FILE/SSL_KEY_FILE env vars, or place files under ./certs/')
      process.exit(1)
    }

    const options = {
      cert: fs.readFileSync(CRT),
      key: fs.readFileSync(KEY),
    }

    https.createServer(options, (req, res) => {
      handle(req, res)
    }).listen(DEFAULT_PORT, '0.0.0.0', () => {
      console.log(`> Ready on https://0.0.0.0:${DEFAULT_PORT}`)
    })
  } catch (err) {
    console.error('Failed to start https server', err)
    process.exit(1)
  }
}

start()
