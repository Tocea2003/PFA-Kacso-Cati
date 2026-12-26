import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { texte } from './data/content.js'
import { limbaDinAdresa } from './limba.jsx'
import './styles/global.css'
import './styles/animatii.css'

// In productie sunt deja scrise in HTML de pre-randare; aici conteaza pentru
// `npm run dev`, unde toate limbile pornesc din acelasi index.html.
const limba = limbaDinAdresa(window.location.pathname)
document.documentElement.lang = limba
document.title = texte[limba].seo.titlu

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App limba={limba} />
  </React.StrictMode>,
)
