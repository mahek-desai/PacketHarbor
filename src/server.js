import express from 'express'
import routes from './routes.js'
import path from 'node:path'
import fs from 'node:fs'

const app = express()
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

const PUBLIC_DIR = path.resolve('public')
app.use(express.static(PUBLIC_DIR))

app.get('/', (req, res, next) => {
  const indexPath = path.join(PUBLIC_DIR, 'index.html')
  if (fs.existsSync(indexPath)) return res.sendFile(indexPath)
  return next()
})

app.use('/api/v1/application', routes)

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`Application layer (Node) listening on http://127.0.0.1:${PORT}`)
})
