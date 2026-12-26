// ============================================================
//  TEXTELE ÎN ROMÂNĂ — editează aici textele de pe site.
//  Orice modificare trebuie făcută și în en.js și de.js (aceeași structură).
//  Nu trebuie să modifici componentele pentru a schimba textele.
// ============================================================

// --- Date de contact & date oficiale PFA (partea care se traduce) ---
// Numărul de WhatsApp, emailul și CUI-ul sunt comune: vezi src/data/content.js.
export const contact = {
  titulatura: 'Persoană Fizică Autorizată',
  descriereScurta: 'Verificare și control calitate produse',
  telefon: '0752 291 659',
  adresa: 'Str. Stejarului nr. 16, Cisnădie, jud. Sibiu',
  caen: 'CAEN 8299 – Activități de servicii suport pentru întreprinderi',
  inregistrata: '27.05.2026',
}

// Valorile afișate ca laitmotiv (din prezentarea PFA).
export const valori = ['Profesionalism', 'Seriozitate', 'Calitate']

// --- Secțiunea Hero ---
export const hero = {
  eyebrow: 'Kacso Cati – control calitate și verificare piese, Cisnădie, jud. Sibiu',
  titlu: 'Control calitate produse în Sibiu',
  subtitlu:
    'Peste 20 de ani de experiență în controlul calității, sortarea și verificarea produselor, analiza defectelor și suport pentru procesele de producție. Servicii pentru companii din Sibiu, Cisnădie și împrejurimi, adaptate nevoilor fiecărui client.',
}

// --- Servicii ---
export const serviciiSubtitlu =
  'Servicii de control calitate pentru companii din domeniul industrial din județul Sibiu, realizate cu seriozitate, promptitudine și atenție la standardele de calitate.'

export const servicii = [
  {
    id: 'sortare',
    titlu: 'Sortare și control calitate',
    descriere:
      'Sortarea și controlul calității pieselor și produselor, separarea produselor conforme de neconformități, pe loturi. Experiență inclusiv pe produse complexe, de tip DQ200 TCU.',
  },
  {
    id: 'vizuala',
    titlu: 'Verificare vizuală și dimensională',
    descriere:
      'Verificarea vizuală a produselor și măsurarea dimensiunilor cu instrumente de precizie (șubler, micrometru), conform specificațiilor și toleranțelor cerute.',
  },
  {
    id: 'defecte',
    titlu: 'Identificare defecte și neconformități',
    descriere:
      'Analiza defectelor, identificarea neconformităților și a cauzelor acestora, pentru a preveni reapariția lor.',
  },
  {
    id: 'rework',
    titlu: 'Rework și suport producție',
    descriere:
      'Reprelucrarea produselor și suport direct pentru procesele de producție, pentru menținerea fluxului și a standardelor de calitate.',
  },
  {
    id: 'documentatie',
    titlu: 'Documentație și raportare calitate',
    descriere:
      'Întocmirea documentației și a rapoartelor de calitate, evidența rezultatelor și a acțiunilor corective aplicate.',
  },
  {
    id: 'logistica',
    titlu: 'Organizare activități logistice',
    descriere:
      'Organizarea și monitorizarea activităților logistice, a fluxurilor de materiale, a depozitului și a inventarului.',
  },
  {
    id: 'suport',
    titlu: 'Suport calitate pentru companii industriale',
    descriere:
      'Sprijin dedicat pentru departamentele de calitate din companiile industriale, adaptat cerințelor și standardelor fiecărui client.',
  },
  {
    id: 'reclamatii',
    titlu: 'Gestionarea reclamațiilor',
    descriere:
      'Asistență în gestionarea reclamațiilor interne și externe: analiza cauzelor, urmărirea acțiunilor corective și comunicarea rezultatelor.',
  },
]

// --- Zona deservită (relevanță locală pentru căutări de tip „control calitate Sibiu”) ---
export const zonaDeservita = {
  intro:
    'Lucrez la sediul clientului sau la punctul de lucru convenit, pentru companii din județul Sibiu:',
  localitati: [
    'Sibiu',
    'Cisnădie',
    'Șelimbăr',
    'Cristian',
    'Ocna Sibiului',
    'Avrig',
    'Mediaș',
    'Agnita',
  ],
  nota: 'Pentru proiecte mai ample, deplasarea în alte județe se poate discuta.',
}

// --- Întrebări frecvente ---
// Răspunsurile de aici ajung și în datele structurate (FAQPage), generate la
// build din acest fișier — vezi src/seo.js. Deci se scriu o
// singură dată: textul de pe pagină și cel trimis către Google nu pot diverge.
export const intrebariSubtitlu =
  'Cele mai frecvente întrebări primite de la companiile din Sibiu care externalizează controlul calității.'

export const intrebari = [
  {
    intrebare: 'Ce înseamnă, concret, serviciul de control calitate produse?',
    raspuns:
      'Verific produsele bucată cu bucată sau pe eșantion, vizual și dimensional, separ piesele conforme de cele cu neconformități și predau lotul însoțit de evidența rezultatelor. Unde este nevoie, se adaugă reprelucrarea (rework) pieselor recuperabile.',
  },
  {
    intrebare: 'Lucrați la sediul clientului sau produsele trebuie transportate?',
    raspuns:
      'Lucrez la sediul clientului sau la punctul de lucru convenit, ca produsele să nu iasă din fluxul dumneavoastră. Deplasarea se face în Sibiu, Cisnădie și în restul județului Sibiu.',
  },
  {
    intrebare: 'În ce localități din județul Sibiu vă deplasați?',
    raspuns:
      'Sibiu, Cisnădie, Șelimbăr, Cristian, Ocna Sibiului, Avrig, Mediaș și Agnita. Pentru proiecte mai ample, deplasarea în alte județe se poate discuta.',
  },
  {
    intrebare: 'Ce tipuri de produse verificați?',
    raspuns:
      'Piese și subansamble industriale, inclusiv produse complexe din domeniul auto și electronic — am experiență pe verificarea unităților de tip DQ200 TCU. Cerințele exacte se stabilesc pe baza specificației și a desenului dumneavoastră.',
  },
  {
    intrebare: 'Ce instrumente de măsurare folosiți la verificarea dimensională?',
    raspuns:
      'Instrumente de precizie uzuale în producție — șubler și micrometru — plus calibrele și dispozitivele de verificare puse la dispoziție de client, conform toleranțelor din specificație.',
  },
  {
    intrebare: 'Primesc raport de calitate la finalul acțiunii?',
    raspuns:
      'Da. Întocmesc documentația și rapoartele de calitate, cu evidența rezultatelor pe loturi și a acțiunilor corective aplicate. Am experiență în metodologia 8D și în analiza cauzelor pentru reclamații interne și externe.',
  },
  {
    intrebare: 'Cât costă o acțiune de sortare sau de verificare?',
    raspuns:
      'Tariful se stabilește în funcție de tipul produsului, volumul lotului, durata acțiunii și locul de desfășurare. Scrieți-mi pe WhatsApp sau prin formularul de pe pagină cu aceste detalii și primiți o ofertă.',
  },
  {
    intrebare: 'Puteți prelua o acțiune de sortare urgentă?',
    raspuns:
      'Disponibilitatea pentru acțiuni urgente se confirmă la solicitare, în funcție de programul curent. Cel mai rapid răspuns îl primiți pe WhatsApp, la 0752 291 659.',
  },
]

// --- Cum decurge colaborarea ---
export const pasiSubtitlu =
  'De la primul mesaj până la raportul final, în patru pași.'

export const pasi = [
  {
    titlu: 'Îmi trimiteți detaliile',
    descriere:
      'Tipul produsului, volumul lotului, locul și durata estimată — pe WhatsApp, pe email sau prin formular.',
  },
  {
    titlu: 'Stabilim cerințele',
    descriere:
      'Pornim de la specificația, desenul și toleranțele dumneavoastră, iar pe baza lor primiți oferta.',
  },
  {
    titlu: 'Verific și sortez',
    descriere:
      'La sediul dumneavoastră sau la punctul de lucru convenit: control vizual și dimensional, cu separarea pieselor neconforme.',
  },
  {
    titlu: 'Primiți raportul',
    descriere:
      'Predau lotul împreună cu evidența rezultatelor și a acțiunilor corective aplicate.',
  },
]

// --- Experiență (timeline) ---
export const experientaSubtitlu =
  'Peste 20 de ani în domeniul calității, logisticii și managementului proceselor industriale.'

export const experienta = [
  {
    rol: 'Administrator asociație',
    firma: 'Asociația „Tu vei reuși”, Cisnădie',
    perioada: '2025 — Prezent',
    descriere: 'Coordonarea activităților asociației.',
  },
  {
    rol: 'Director Calitate și Logistică',
    firma: 'Euchner SRL, Cisnădie',
    perioada: '2016 — Prezent',
    descriere:
      'Coordonez activitățile legate de asigurarea calității și organizarea fluxurilor logistice.',
  },
  {
    rol: 'Auditor de produs',
    firma: 'Continental, Sibiu',
    perioada: '2006 — 2016',
    descriere:
      'Controlul calității, analiza rebuturilor, verificarea și sortarea produselor și identificarea neconformităților.',
  },
]

// --- Calificări & certificări ---
export const calificari = [
  'ISO 9001',
  'Curs MSA și Statistică',
  'Managementul timpului',
  'Curs electronică',
  'Liceu Tehnologic',
]

// --- Competențe ---
export const competente = [
  'Analiza defectelor',
  'Metodologie 5S',
  'Metodologie 8D',
  'Managementul proceselor',
  'Documente vamă',
  'Inventar materie primă / produse finite',
  'Organizare depozit și magazie',
  'Gestionare reclamații',
]

// --- Text „Despre” (cuvintele ei) ---
export const despre = [
  'Mă numesc Kacso Cati și activez de peste 20 de ani în domeniul calității, logisticii și managementului proceselor industriale.',
  'De-a lungul carierei am acumulat experiență solidă în controlul calității, sortarea și verificarea produselor, analiza defectelor, organizarea logistică și suportul pentru procesele de producție.',
  'Sunt o persoană sociabilă, serioasă, atentă la detalii și orientată către rezultate, cu capacitatea de a învăța rapid și de a mă adapta cerințelor fiecărui client.',
]

export const inchidere =
  'Colaborarea cu PFA Kacso Cati înseamnă servicii de calitate, flexibilitate și respectarea cerințelor specifice fiecărui partener.'

// --- Mesajul pre-completat din WhatsApp ---
export const whatsapp = {
  subiectEmail: 'Cerere ofertă – control calitate',
  salutCuNume: (nume) => `Bună ziua, sunt ${nume}.`,
  salut: 'Bună ziua,',
  email: 'Email',
  cerere: 'Aș dori o ofertă pentru verificare / control calitate:',
}

// --- Cifre cheie ---
export const statistici = [
  { valoare: '20+ ani', eticheta: 'în calitate, logistică și procese industriale' },
  { valoare: 'Continental', eticheta: 'Auditor de produs, Sibiu, 2006–2016' },
  { valoare: 'Euchner', eticheta: 'Director Calitate și Logistică, Cisnădie, din 2016' },
  { valoare: '8D și 5S', eticheta: 'metodologii de lucru în calitate' },
]

// --- Titluri, butoane, etichete ---
export const ui = {
  sariLaContinut: 'Sari la conținut',
  logoSubtitlu: 'Control calitate • PFA',
  meniu: 'Meniu principal',
  meniuDeschide: 'Deschide meniul',
  meniuInchide: 'Închide meniul',
  limba: 'Limba',
  inapoiSus: 'Înapoi sus',
  cifreCheie: 'Cifre cheie',
  pozaLipsa: 'Poza demo',
  cereOferta: 'Cere ofertă',
  suna: 'Sună',
  nav: {
    servicii: 'Servicii',
    experienta: 'Experiență',
    despre: 'Despre',
    intrebari: 'Întrebări',
    contact: 'Contact',
  },
  hero: {
    altPoza: 'Piesă auto DQ200 TCU, exemplu de produs verificat',
    vizual: 'Control vizual',
    dimensional: 'Verificare dimensională',
    conform: 'Conform',
    butonWhatsApp: 'Scrie pe WhatsApp',
    butonServicii: 'Vezi serviciile',
  },
  titluri: {
    pasi: 'Cum lucrăm',
    servicii: 'Servicii',
    experienta: 'Experiență profesională',
    despre: 'Despre',
    intrebari: 'Întrebări frecvente',
    contact: 'Contact',
  },
  despre: {
    altPoza: 'Kacso Cati, PFA control calitate în Cisnădie, jud. Sibiu',
    pozaProfil: 'Poză de profil',
    calificari: 'Calificări & certificări',
    competente: 'Competențe',
  },
  contact: {
    subtitlu:
      'Completați formularul și trimiteți mesajul pe WhatsApp sau pe email, cu datele deja scrise.',
    invitatie: 'Să discutăm despre nevoile dumneavoastră',
    intro:
      'Pentru orice întrebare legată de verificarea, sortarea sau raportarea calității produselor, mă puteți contacta direct:',
    telefon: 'Telefon',
    email: 'Email',
    sediu: 'Sediu',
    veziHarta: 'Vezi adresa pe Google Maps',
    zona: 'Zona deservită',
    registru: 'PFA înregistrată la Registrul Comerțului',
    cui: 'CUI',
    inregistrata: 'înregistrată',
  },
  formular: {
    nota: 'Se deschide WhatsApp sau aplicația de email, cu mesajul gata scris. Mai rămâne doar să apăsați „Trimite”.',
    nume: 'Nume',
    numeExemplu: 'Numele dumneavoastră',
    email: 'Email',
    optional: '(opțional)',
    emailExemplu: 'nume@exemplu.ro',
    mesaj: 'Ce produse doriți verificate?',
    mesajExemplu:
      'Descrieți tipul produselor, cantitatea și ce fel de verificare aveți nevoie...',
    trimite: 'Trimite pe WhatsApp',
    trimiteEmail: 'Trimite pe email',
    eroareNume: 'Introduceți numele.',
    eroareEmail: 'Adresa de email nu pare validă.',
    eroareMesaj: 'Descrieți ce produse doriți verificate.',
  },
  drepturi: 'Toate drepturile rezervate.',
  confidentialitate:
    'Site-ul nu folosește cookie-uri și nu stochează datele din formular.',
}

// --- Texte pentru Google și pentru previzualizarea linkului pe rețele sociale ---
export const seo = {
  locale: 'ro_RO',
  titlu: 'Control calitate Sibiu – verificare și sortare produse | Kacso Cati PFA',
  descriere:
    'Control calitate în Sibiu și Cisnădie: sortare, verificare vizuală și dimensională, identificare defecte, rework și raportare. Peste 20 de ani experiență.',
  titluSocial: 'Control calitate Sibiu – Kacso Cati PFA',
  descriereSocial:
    'Sortare, verificare vizuală și dimensională, identificare defecte și raportare calitate, pentru companii din județul Sibiu.',
  descriereAfacere:
    'Servicii de verificare și control calitate produse pentru companii din domeniul industrial: sortare, verificare vizuală și dimensională, identificare defecte, rework, documentație și raportare calitate.',
  judet: 'Județul Sibiu',
  catalog: 'Servicii calitate',
}
