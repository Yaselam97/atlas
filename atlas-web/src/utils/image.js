// Resize image client-side and return base64 JPEG data URL.
// 600px max + JPEG quality 80% ≈ 30-80KB per immagine.
// Con 10 immagini × 10 prodotti restiamo sotto i 5MB di localStorage.
export async function compressImage(file, maxSize = 600, quality = 0.8) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const img = new Image()
      img.onload = () => {
        const canvas = document.createElement('canvas')
        let { width, height } = img
        if (width > height && width > maxSize) {
          height = Math.round(height * maxSize / width); width = maxSize
        } else if (height > maxSize) {
          width = Math.round(width * maxSize / height); height = maxSize
        }
        canvas.width = width; canvas.height = height
        const ctx = canvas.getContext('2d')
        ctx.fillStyle = '#fff'
        ctx.fillRect(0, 0, width, height)
        ctx.drawImage(img, 0, 0, width, height)
        resolve(canvas.toDataURL('image/jpeg', quality))
      }
      img.onerror = reject
      img.src = e.target.result
    }
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}