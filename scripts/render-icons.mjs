import { writeFile } from 'node:fs/promises'
import sharp from 'sharp'

const render = size => sharp('public/sijo.svg', { density: 384 }).resize(size).png().toBuffer()
for (const [name, size] of [['favicon-96', 96], ['apple-touch-icon', 180], ['icon-192', 192], ['icon-512', 512]]) {
  await writeFile(`public/${name}.png`, await render(size))
}

// ICO directory with embedded PNGs. No platform-specific icon converter needed.
const sizes = [16, 32, 48, 96]
const header = Buffer.alloc(6 + sizes.length * 16)
header.writeUInt16LE(1, 2)
header.writeUInt16LE(sizes.length, 4)
const layers = await Promise.all(sizes.map(render))
let offset = header.length
layers.forEach((png, i) => {
  const index = 6 + i * 16
  header[index] = header[index + 1] = sizes[i]
  header.writeUInt16LE(1, index + 4)
  header.writeUInt16LE(32, index + 6)
  header.writeUInt32LE(png.length, index + 8)
  header.writeUInt32LE(offset, index + 12)
  offset += png.length
})
await writeFile('public/favicon.ico', Buffer.concat([header, ...layers]))
