import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { texte } from './data/content.js'
import { limbaDinAdresa } from './limba.jsx'
import './styles/fonturi.css'
import './styles/global.css'
import './styles/animatii.css'

// In productie sunt deja scrise in HTML de pre-randare; aici conteaza pentru
// `npm run dev`, unde toate limbile pornesc din acelasi index.html.
const limba = limbaDinAdresa(window.location.pathname)
document.documentElement.lang = limba
document.title = texte[limba].seo.titlu

const radacina = document.getElementById('root')
const aplicatie = (
  <React.StrictMode>
    <App limba={limba} />
  </React.StrictMode>
)

// In productie pagina vine gata randata si React doar o preia (hidratare),
// fara sa o redeseneze. In `npm run dev` containerul e gol.
if (radacina.hasChildNodes()) ReactDOM.hydrateRoot(radacina, aplicatie)
else ReactDOM.createRoot(radacina).render(aplicatie)
