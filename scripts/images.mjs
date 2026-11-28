// Convertit les captures PNG (images-sources/) en WebP légères (src/assets/projets/).
// Usage : npm run images
import { readdir, mkdir } from 'node:fs/promises'
import sharp from 'sharp'

const src = new URL('../images-sources/', import.meta.url)
const out = new URL('../src/assets/projets/', import.meta.url)
await mkdir(out, { recursive: true })

for (const f of await readdir(src)) {
  if (!/\.(png|jpe?g)$/i.test(f)) continue
  const name = f.replace(/\.(png|jpe?g)$/i, '.webp')
  await sharp(new URL(f, src).pathname).resize({ width: 1000, withoutEnlargement: true }).webp({ quality: 78 }).toFile(new URL(name, out).pathname)
  console.log('ok', name)
}
