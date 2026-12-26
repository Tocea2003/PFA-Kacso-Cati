import { createContext, useContext } from 'react'
import { texte, limbi, caleLimba, LIMBA_IMPLICITA } from './data/content.js'

const ContextLimba = createContext(LIMBA_IMPLICITA)

export const FurnizorLimba = ContextLimba.Provider

// Codul limbii curente: 'ro' | 'en' | 'de'.
export const useLimba = () => useContext(ContextLimba)

// Toate textele, în limba curentă.
export const useTexte = () => texte[useLimba()]

// Adresa paginii într-o anumită limbă, relativă la domeniu.
export const linkLimba = (cod) => `${import.meta.env.BASE_URL}${caleLimba(cod)}`

// Limba se deduce din adresă: /en/ și /de/, iar orice altceva e română.
export function limbaDinAdresa(cale) {
  const segment = cale.slice(import.meta.env.BASE_URL.length).split('/')[0]
  return limbi.some((l) => l.cod === segment) ? segment : LIMBA_IMPLICITA
}
