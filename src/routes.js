import { Router } from 'express'
import multer from 'multer'
import fs from 'node:fs'
import path from 'node:path'
import { writeEnvelope } from './services/outbox.js'

const upload = multer({ storage: multer.memoryStorage() })
const router = Router()

router.get('/', (req, res) => {
  res.set('Content-Type', 'text/html')
  res.send(`<!doctype html>
<html><body style="font-family: system-ui; padding: 24px;">
  <h2>Application Layer - Input</h2>
  <form action="/api/v1/application/ui/submit" method="post" enctype="multipart/form-data">
    <div><label>Sender <input name="sender" required></label></div>
    <div><label>Receiver <input name="receiver" required></label></div>
    <div><label>Message <input name="message"></label></div>
    <div><label>File <input type="file" name="file"></label></div>
    <div><label>Format
      <select name="format">
        <option value="json" selected>json</option>
        <option value="xml">xml</option>
      </select>
    </label></div>
    <button type="submit">Save to Outbox</button>
  </form>
  <p>Outbox dir: outbox</p>
</body></html>`)
})

router.post('/ui/submit', upload.single('file'), (req, res) => {
  const { sender, receiver, message, format } = req.body
  if (!sender || !receiver || (!message && !req.file)) {
    return res.status(400).send('sender, receiver and message or file required')
  }
  let fileInfo = null
  if (req.file) {
    const outDir = path.resolve('outbox', 'uploads')
    fs.mkdirSync(outDir, { recursive: true })
    const filePath = path.join(outDir, req.file.originalname)
    fs.writeFileSync(filePath, req.file.buffer)
    fileInfo = { path: filePath, name: req.file.originalname, size_bytes: req.file.size }
  }
  const envelope = {
    headers: { sender, receiver },
    content: { message: message || null, file: fileInfo },
    preferences: { format: (format || 'json').toLowerCase() },
    meta: { created_at: new Date().toISOString(), schema: 'application.input.v1' }
  }
  const p = writeEnvelope(envelope)
  res.status(201).send(`Saved to ${p}. You can close this tab.`)
})

export default router
