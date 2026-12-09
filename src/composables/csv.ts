export function csvText(rows: ReadonlyArray<ReadonlyArray<string | number>>) {
  return rows.map((row) => row.map((cell) => {
    const value = typeof cell === 'string' && /^\s*[=+\-@]/.test(cell) ? `'${cell}` : String(cell)
    return `"${value.replace(/"/g, '""')}"`
  }).join(',')).join('\r\n')
}

export function downloadCsv(filename: string, rows: ReadonlyArray<ReadonlyArray<string | number>>) {
  const url = URL.createObjectURL(new Blob(['\ufeff', csvText(rows)], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
