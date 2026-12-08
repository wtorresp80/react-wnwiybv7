// Prepara las imágenes antes de cada compilación (npm run dev / npm run build):
//  - copia los logos y el QR originales (carpeta public/) a src/assets/ para que
//    Astro los optimice (WebP, tamaños adecuados);
//  - genera el favicon, el ícono para iPhone y la imagen para compartir (Open Graph).
// Los archivos generados no se guardan en Git (ver .gitignore).
import { mkdir, copyFile } from 'node:fs/promises';
import sharp from 'sharp';

const originales = {
  completo: 'public/logo iglesia en azules.png',
  icono: 'public/Logo1.png',
  qr: 'public/qr-bancolombia.jpeg',
};

await mkdir('src/assets', { recursive: true });
await copyFile(originales.completo, 'src/assets/logo-completo.png');
await copyFile(originales.icono, 'src/assets/logo-icono.png');
await copyFile(originales.qr, 'src/assets/qr-bancolombia.jpeg');

await sharp(originales.icono)
  .resize(32, 32, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } })
  .png()
  .toFile('public/favicon-32.png');

await sharp(originales.icono)
  .resize(150, 150, { fit: 'contain', background: '#ffffff' })
  .extend({ top: 15, bottom: 15, left: 15, right: 15, background: '#ffffff' })
  .png()
  .toFile('public/apple-touch-icon.png');

const logo = await sharp(originales.completo).resize({ width: 940 }).png().toBuffer();
const { height } = await sharp(logo).metadata();
const barra = Buffer.from('<svg width="1200" height="16"><rect width="1200" height="16" fill="#3ba4d8"/></svg>');
await sharp({ create: { width: 1200, height: 630, channels: 4, background: '#ffffff' } })
  .composite([
    { input: logo, top: Math.round((630 - height) / 2), left: 130 },
    { input: barra, top: 614, left: 0 },
  ])
  .png({ compressionLevel: 9 })
  .toFile('public/og-image.png');

console.log('Imágenes preparadas.');
