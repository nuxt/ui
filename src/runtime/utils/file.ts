export function formatFileSize(bytes?: number): string | undefined {
  if (bytes === undefined || !Number.isFinite(bytes) || bytes < 0) return undefined
  if (bytes === 0) {
    return '0B'
  }

  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB']
  let i = Math.max(0, Math.min(Math.floor(Math.log(bytes) / Math.log(k)), sizes.length - 1))

  let value = bytes / Math.pow(k, i)
  // Values just below a unit boundary (e.g. 1023.6 KB) round up to 1024, carry them into the next unit
  if (i > 0 && i < sizes.length - 1 && Math.round(value) >= k) {
    i++
    value = bytes / Math.pow(k, i)
  }
  const formattedSize = i === 0 ? value.toString() : value.toFixed(0)

  return `${formattedSize}${sizes[i]}`
}

export function setInputFiles(input: HTMLInputElement, files: File[]) {
  try {
    const dt = new DataTransfer()
    files.forEach(file => dt.items.add(file))
    input.files = dt.files
  } catch (e) {
    console.warn('Could not sync files to input element:', e)
  }
}
