export const downloadFile = (content, filename, mimeType = 'text/plain') => {
  const payload =
    content instanceof Blob
      ? content
      : new Blob(
          [typeof content === 'string' ? content : JSON.stringify(content, null, 2)],
          { type: mimeType }
        )

  const url = URL.createObjectURL(payload)
  const link = document.createElement('a')
  link.href = url
  link.download = filename

  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
