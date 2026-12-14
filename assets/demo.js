(() => {
  const demo = document.querySelector('[data-demo]')
  if (!demo) return
  const buttons = Array.from(demo.querySelectorAll('[data-format]'))
  const table = demo.querySelector('table')
  const copy = demo.querySelector('[data-copy]')
  const status = demo.querySelector('[role=status]')
  const code = demo.querySelector('pre')
  const rows = Array.from(table.rows, row => Array.from(row.cells, cell => cell.textContent.trim()))
  const formats = {
    TSV: rows.map(row => row.join('\t')).join('\n'),
    Markdown: rows.map((row, i) => '| ' + row.join(' | ') + ' |' + (i === 0 ? '\n| --- | ---: | ---: |' : '')).join('\n'),
    CSV: rows.map(row => row.join(',')).join('\r\n')
  }
  let current = 'TSV', timer
  function select(key) {
    current = key
    buttons.forEach(b => b.setAttribute('aria-pressed',String(b.dataset.format === key)))
    table.hidden = key !== 'TSV'
    code.hidden = key === 'TSV'
    code.textContent = formats[key]
    status.textContent = 'Copy ' + key
    clearTimeout(timer)
  }
  buttons.forEach(b => b.addEventListener('click', () => select(b.dataset.format)))
  copy.addEventListener('click', async () => {
    const key = current
    try {
      await navigator.clipboard.writeText(formats[key])
      if (key !== current) return
      status.textContent = 'Copied!'
    } catch {
      code.hidden = false
      table.hidden = true
      const range = document.createRange()
      range.selectNodeContents(code)
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      status.textContent = 'Select & copy'
    }
    clearTimeout(timer)
    timer = setTimeout(() => select(current), 3800)
  })
  demo.querySelectorAll('[data-controls]').forEach(el => el.hidden=false)
  select(current)
})()
