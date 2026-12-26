// ============================================================
//  DATE COMUNE tuturor limbilor: contact, poze, iconițe.
//  Textele stau în src/data/texte/ — ro.js, en.js, de.js.
// ============================================================
import * as ro from './texte/ro.js'
import * as en from './texte/en.js'
import * as de from './texte/de.js'

export const texte = { ro, en, de }

export const LIMBA_IMPLICITA = 'ro'

export const limbi = [
  { cod: 'ro', nume: 'Română' },
  { cod: 'en', nume: 'English' },
  { cod: 'de', nume: 'Deutsch' },
]

// Subfolderul fiecărei limbi: româna stă în rădăcină, restul în /en/ și /de/.
export const caleLimba = (cod) => (cod === LIMBA_IMPLICITA ? '' : `${cod}/`)

// --- Date de contact & date oficiale PFA ---
export const contact = {
  nume: 'Kacso Cati',
  // Numărul în format internațional, fără „+” și fără spații (pentru linkul WhatsApp).
  telefonWhatsApp: '40752291659',
  email: 'kacsocati@yahoo.com',
  // Adresa căutată pe Google Maps (cea afișată e în fișierele de texte).
  adresaHarta: 'Str. Stejarului nr. 16, Cisnădie, jud. Sibiu',
  // Din certificatul de înregistrare (Registrul Comerțului).
  cui: '58723180',
}

// Prefix pentru imagini. Necesar ca site-ul să funcționeze și pe GitHub Pages,
// unde e servit dintr-un subfolder (/nume-repo/). Local, BASE_URL este „/”.
// Numele e FĂRĂ extensie — componenta de imagine alege .webp sau .jpg.
const poza = (nume) => `${import.meta.env.BASE_URL}images/${nume}`

export const poze = {
  hero: poza('hero'),
  heroMobil: poza('hero-mobil'),
  profil: poza('profil'),
}

// Poza și iconița fiecărui serviciu, după `id`-ul din fișierele de texte.
export const imaginiServicii = {
  sortare: { imagine: poza('DSG11-scaled'), icon: 'sort' },
  vizuala: { imagine: poza('serviciu-dimensional'), icon: 'ruler' },
  defecte: { imagine: poza('serviciu-control'), icon: 'check' },
  rework: { imagine: poza('serviciu-rework'), icon: 'tools' },
  documentatie: { imagine: poza('serviciu-rapoarte'), icon: 'report' },
  logistica: { imagine: poza('serviciu-logistica'), icon: 'flux' },
  suport: { imagine: poza('serviciu-suport'), icon: 'fabrica' },
  reclamatii: { imagine: poza('serviciu-reclamatii'), icon: 'reclamatii' },
}

// Dimensiunile reale ale fișierelor generate de scripts/optimizeaza-imagini.mjs.
// Sunt trimise ca width/height ca pagina să nu „sară” la încărcarea pozelor.
export const dimensiuniPoze = {
  hero: { latime: 1600, inaltime: 1067 },
  serviciu: { latime: 800, inaltime: 400 },
  profil: { latime: 400, inaltime: 400 },
}

// ============================================================
//  Ajutor: construiește linkurile WhatsApp și email cu mesaj
//  pre-completat, în limba paginii (`t` = textele limbii curente).
// ============================================================
function textMesaj(t, { nume, email, mesaj } = {}) {
  const linii = [nume?.trim() ? t.whatsapp.salutCuNume(nume.trim()) : t.whatsapp.salut]
  if (email?.trim()) linii.push(`${t.whatsapp.email}: ${email.trim()}`)
  linii.push(t.whatsapp.cerere)
  if (mesaj?.trim()) linii.push(mesaj.trim())
  return linii.join('\n')
}

export const construiesteLinkWhatsApp = (t, date) =>
  `https://wa.me/${contact.telefonWhatsApp}?text=${encodeURIComponent(textMesaj(t, date))}`

// \r\n: aplicatiile de email cer CRLF ca sa pastreze randurile.
export const construiesteLinkEmail = (t, date) =>
  `mailto:${contact.email}?subject=${encodeURIComponent(t.whatsapp.subiectEmail)}` +
  `&body=${encodeURIComponent(textMesaj(t, date).replace(/\n/g, '\r\n'))}`
