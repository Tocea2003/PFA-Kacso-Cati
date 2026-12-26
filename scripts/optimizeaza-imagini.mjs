// Optimizeaza imaginile: din `imagini-sursa/` genereaza in `public/images/`
// cate o varianta WebP (moderna, mica) si una JPEG (rezerva), la dimensiunea
// la care sunt chiar afisate pe site — nu la rezolutia originala.
//
// Rulare: npm run imagini
//
// Fisierele generate sunt comise in git, ca deploy-ul pe GitHub Pages sa nu
// depinda de rularea acestui script. Reruleaza-l doar cand schimbi o poza.
import { mkdir, stat } from 'node:fs/promises'
import { resolve, dirname, parse } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const radacina = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const sursa = resolve(radacina, 'imagini-sursa')
const destinatie = resolve(radacina, 'public/images')

// Doar pozele folosite pe site. `decupaj` alege zona din original inainte de
// redimensionare; `iesire` da alt nume fisierului generat.
// Restul fisierelor din imagini-sursa/ raman acolo ca rezerva, nepublicate.
const zonaPiesa = { left: 300, top: 110, width: 2000, height: 1480 }
const poze = [
  { fisier: 'DSG11-scaled.jpg', iesire: 'piesa', decupaj: zonaPiesa, latime: 1300, inaltime: 962 },
  { fisier: 'DSG11-scaled.jpg', iesire: 'piesa-mobil', decupaj: zonaPiesa, latime: 760, inaltime: 562 },
  { fisier: 'profil.jpeg', latime: 720, inaltime: 800 },
  { fisier: 'serviciu-dimensional.jpg', latime: 900, inaltime: 600 },
  { fisier: 'serviciu-logistica.jpg', latime: 900, inaltime: 600 },
  { fisier: 'serviciu-rework.jpg', latime: 900, inaltime: 600 },
]

await mkdir(destinatie, { recursive: true })

let totalInainte = 0
let totalDupa = 0

for (const { fisier, iesire, decupaj, latime, inaltime, calitate = 76 } of poze) {
  const nume = iesire ?? parse(fisier).name
  const caleSursa = resolve(sursa, fisier)

  totalInainte += (await stat(caleSursa)).size

  // `rotate` respecta orientarea EXIF, altfel unele poze apar intoarse.
  let baza = sharp(caleSursa).rotate()
  if (decupaj) baza = baza.extract(decupaj)
  baza = baza.resize({ width: latime, height: inaltime, fit: 'cover', withoutEnlargement: true })

  const iesiri = [
    { ext: 'webp', optiuni: { quality: calitate } },
    { ext: 'jpg', optiuni: { quality: calitate + 4, mozjpeg: true } },
  ]

  const dimensiuni = []
  for (const { ext, optiuni } of iesiri) {
    const caleIesire = resolve(destinatie, `${nume}.${ext}`)
    const info = await baza.clone().toFormat(ext === 'jpg' ? 'jpeg' : ext, optiuni).toFile(caleIesire)
    dimensiuni.push(`${ext} ${(info.size / 1024).toFixed(0)}KB`)
    if (ext === 'jpg') totalDupa += info.size
  }

  console.log(`  ${nume} → ${dimensiuni.join(', ')}`)
}

await sharp(resolve(radacina, 'public/favicon.svg'), { density: 600 })
  .resize(180, 180)
  .flatten({ background: '#1e3a5f' })
  .png()
  .toFile(resolve(radacina, 'public/apple-touch-icon.png'))

const mb = (b) => (b / 1024 / 1024).toFixed(2)
console.log(
  `\n[imagini] ${poze.length} imagini: ${mb(totalInainte)}MB → ${mb(totalDupa)}MB (rezerva JPEG)`,
)
