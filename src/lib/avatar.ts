/** Квадрат 160px, jpeg, чтобы data-url влез в ячейку таблицы. */
export async function fileToAvatar(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file)
  const size = 160
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Браузер не смог сжать фото')
  const scale = Math.max(size / bitmap.width, size / bitmap.height)
  const w = bitmap.width * scale
  const h = bitmap.height * scale
  ctx.drawImage(bitmap, (size - w) / 2, (size - h) / 2, w, h)
  bitmap.close()
  let quality = 0.72
  let url = canvas.toDataURL('image/jpeg', quality)
  while (url.length > 24000 && quality > 0.42) {
    quality -= 0.08
    url = canvas.toDataURL('image/jpeg', quality)
  }
  if (!url.startsWith('data:image/jpeg;base64,') || url.length > 45000) {
    throw new Error('Фото слишком большое даже после сжатия')
  }
  return url
}
