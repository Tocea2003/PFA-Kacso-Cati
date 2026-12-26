// Genereaza cate o pagina statica pentru fiecare limba, pornind de la
// dist/index.html: romana in dist/index.html, engleza in dist/en/index.html,
// germana in dist/de/index.html.
//
// Rulat dupa cele doua build-uri Vite (client + ssr), din scriptul `build`.
// Rezultatul: pagina livrata contine deja textele, nu doar un <div> gol.
// React preia controlul la incarcare si inlocuieste continutul, deci
// comportamentul in browser ramane neschimbat.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const radacina = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(radacina, 'dist')
const caleServer = resolve(radacina, 'dist-ssr/entry-server.js')

function opreste(mesaj) {
  console.error(`[prerender] ${mesaj}`)
  process.exit(1)
}

if (!existsSync(caleServer)) opreste(`Lipseste build-ul SSR: ${caleServer}`)

const { render, genereazaHead, texte, limbi, caleLimba, LIMBA_IMPLICITA } = await import(
  pathToFileURL(caleServer).href
)

// O traducere incompleta opreste build-ul: daca adaugi un serviciu sau o
// intrebare doar in romana, afli aici, nu de la un vizitator.
function comparaStructura(ro, tradus, cale) {
  if (typeof ro !== typeof tradus || Array.isArray(ro) !== Array.isArray(tradus)) {
    opreste(`Traducere lipsa sau gresita: ${cale}`)
  }
  if (typeof ro === 'string' && ro.trim() && !tradus.trim()) opreste(`Traducere goala: ${cale}`)
  if (ro === null || typeof ro !== 'object') return
  for (const cheie of new Set([...Object.keys(ro), ...Object.keys(tradus)])) {
    comparaStructura(ro[cheie], tradus[cheie], `${cale}.${cheie}`)
  }
}

const sablon = readFileSync(resolve(dist, 'index.html'), 'utf-8')

function inlocuieste(html, tinta, valoare) {
  if (!html.includes(tinta)) opreste(`Nu am gasit ${tinta} in dist/index.html`)
  // Functie, nu text: altfel „$$” din datele structurate ar deveni „$”.
  return html.replace(tinta, () => valoare)
}

for (const { cod } of limbi) {
  comparaStructura(texte[LIMBA_IMPLICITA], texte[cod], cod)

  const continut = render(cod)
  let html = inlocuieste(sablon, '<html lang="ro">', `<html lang="${cod}">`)
  html = inlocuieste(html, '<!--seo-->', genereazaHead(cod))
  html = inlocuieste(html, '<div id="root"></div>', `<div id="root">${continut}</div>`)

  const folder = resolve(dist, caleLimba(cod))
  mkdirSync(folder, { recursive: true })
  writeFileSync(resolve(folder, 'index.html'), html)
  console.log(`[prerender] dist/${caleLimba(cod)}index.html (${continut.length} caractere)`)
}
