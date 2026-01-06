# Application Layer - UI Only (Student 1)

This project provides a minimal browser UI to enter a message or upload a file. On submit, an envelope JSON is written to `outbox/` for teammates to consume.

## Run
```bash
npm install
npm start
# open http://127.0.0.1:3000/
```

## What it does
- Simple webpage with text input, drag-and-drop/file picker, and format selector
- Backend endpoint: `POST /api/v1/application/ui/submit` (multipart)
- Output: JSON files in `outbox/*.json` referencing any uploaded file path under `outbox/uploads/`

## Envelope schema
```json
{
  "headers": { "sender": "string", "receiver": "string" },
  "content": {
    "message": "string|null",
    "file": { "path": "string", "name": "string", "size_bytes": number } | null
  },
  "preferences": { "format": "json|xml" },
  "meta": { "created_at": "ISO-8601", "schema": "application.input.v1" }
}
```

## Notes for teammates
- Watch `outbox/` for new JSONs and process accordingly.
- If `content.file` exists, read bytes from `content.file.path`.
