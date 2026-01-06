const drop = document.getElementById('dropzone')
const fileInput = document.getElementById('file')
const form = document.getElementById('app-form')
const statusEl = document.getElementById('status')
const countEl = document.getElementById('count')
const messageEl = document.getElementById('message')
const pick = document.getElementById('pick')
const fileInfo = document.getElementById('fileInfo')

function setDrag(active){ drop.classList.toggle('drag', !!active) }

;['dragenter','dragover'].forEach(ev=>{
  drop.addEventListener(ev, e=>{ e.preventDefault(); e.stopPropagation(); setDrag(true) })
})
;['dragleave','drop'].forEach(ev=>{
  drop.addEventListener(ev, e=>{ e.preventDefault(); e.stopPropagation(); setDrag(false) })
})

drop.addEventListener('click', ()=> fileInput.click())
pick && pick.addEventListener('click', ()=> fileInput.click())

drop.addEventListener('drop', e=>{
  const dt = e.dataTransfer
  if (dt && dt.files && dt.files.length>0) {
    fileInput.files = dt.files
    fileInfo.textContent = dt.files[0].name + ' • ' + (dt.files[0].size/1024).toFixed(1) + ' KB'
  }
})

fileInput.addEventListener('change', ()=>{
  const f = fileInput.files && fileInput.files[0]
  fileInfo.textContent = f ? (f.name + ' • ' + (f.size/1024).toFixed(1) + ' KB') : 'No file selected'
})

messageEl.addEventListener('input', ()=>{
  countEl.textContent = messageEl.value.length
})

form.addEventListener('submit', async (e)=>{
  e.preventDefault()
  statusEl.textContent = 'Saving...'
  const fd = new FormData()
  fd.append('sender', document.getElementById('sender').value)
  fd.append('receiver', document.getElementById('receiver').value)
  fd.append('message', messageEl.value)
  fd.append('format', document.getElementById('format').value)
  if (fileInput.files && fileInput.files[0]) fd.append('file', fileInput.files[0])

  const res = await fetch('/api/v1/application/ui/submit', { method: 'POST', body: fd })
  const text = await res.text()
  if (res.ok) {
    statusEl.textContent = text
    form.reset()
    fileInput.value = ''
    fileInfo.textContent = 'No file selected'
    countEl.textContent = '0'
  } else {
    statusEl.textContent = 'Error: ' + text
  }
})
