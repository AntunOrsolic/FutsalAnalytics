# Futsal Analytics - Mobilna Aplikacija za Praćenje Statistike

Modernа React aplikacija za praćenje futsal statistike igrača i momčadi, dizajnirana za tablete i mobilne uređaje.

## 🚀 Funkcionalnosti

### 📊 Praćenje Statistike
- **Osnovni podaci o utakmici**: domaćin, gost, datum, mjesto, rezultat
- **Statistika igrača**: minute igranja, golovi, asistencije, udarci prema golu
- **Obrana**: blokirani udarci, obrane golmana, obranjeni penali i deseterci
- **Kartoni**: žuti i crveni kartoni, prekršaji
- **Specijalni udarci**: golovi iz slobodnog udarca, penali, korneri
- **Zamjene**: praćenje ulaska i izlaska igrača tijekom utakmice

### 👥 Upravljanje Igračima
- Dodavanje, uređivanje i brisanje igrača
- Detaljni profil igrača (visina, težina, nacionalnost, ugovor)
- Status igrača (aktivan, ozlijeđen, suspendiran)
- Pretraživanje i filtriranje igrača

### 📈 Analiza i Usporedba
- Usporedba dvojice igrača
- Statistika po utakmici i sezoni
- Trendovi performansi
- Izvoz podataka u CSV format

### 📄 Upravljanje Dokumentima
- Upload dokumenata (PDF, Word, Excel, slike)
- Kategorizacija dokumenata (zapisnik utakmice, ugovor, liječnički izvještaj)
- Pretraživanje i filtriranje dokumenata
- Preuzimanje i pregled dokumenata

## 🛠️ Tehnologije

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Ikonice**: Lucide React
- **Routing**: React Router DOM
- **State Management**: React Context API
- **Build Tool**: Create React App

## 📱 Dizajn

- **Responsive Design**: Optimizirano za tablete i mobilne uređaje
- **Modern UI**: Čist i intuitivan korisnički interfejs
- **Dark/Light Mode**: Podrška za različite teme
- **Accessibility**: Prilagođeno za sve korisnike

## 🚀 Pokretanje Aplikacije

### Preduvjeti
- Node.js (verzija 16 ili novija)
- npm ili yarn

### Instalacija
1. Klonirajte repozitorij:
```bash
git clone <repository-url>
cd futsal-analytics
```

2. Instalirajte dependencies:
```bash
npm install
```

3. Pokrenite aplikaciju:
```bash
npm start
```

4. Otvorite browser na `http://localhost:3000`

### Build za produkciju
```bash
npm run build
```

## 🔐 Demo Pristup

Za testiranje aplikacije koristite:
- **Korisničko ime**: `admin`
- **Lozinka**: `admin`

## 📱 Korištenje Aplikacije

### 1. Dashboard
- Pregled ključnih statistika momčadi
- Brzi pristup glavnim funkcionalnostima
- Nedavne aktivnosti

### 2. Unos Utakmice
- Unos osnovnih podataka o utakmici
- Timer za praćenje vremena utakmice
- Detaljna statistika za svakog igrača
- Praćenje zamjena

### 3. Upravljanje Igračima
- Dodavanje novih igrača
- Uređivanje postojećih podataka
- Filtriranje po poziciji i statusu

### 4. Statistika
- Usporedba igrača
- Pregled statistike po utakmici/sezoni
- Trendovi performansi
- Izvoz podataka

### 5. Dokumenti
- Upload različitih tipova dokumenata
- Kategorizacija i označavanje
- Pretraživanje i filtriranje

## 🏗️ Struktura Projekta

```
src/
├── components/          # Reusable komponente
│   └── Layout.tsx     # Glavni layout s navigacijom
├── contexts/           # React Context
│   └── AuthContext.tsx # Autentifikacija
├── pages/              # Stranice aplikacije
│   ├── Login.tsx      # Prijava
│   ├── Dashboard.tsx  # Početna stranica
│   ├── MatchInput.tsx # Unos utakmice
│   ├── PlayerManagement.tsx # Upravljanje igračima
│   ├── Statistics.tsx # Statistika i analiza
│   └── Documents.tsx  # Upravljanje dokumentima
├── types/              # TypeScript tipovi
│   └── index.ts       # Definicije tipova
├── App.tsx            # Glavna App komponenta
└── index.tsx          # Entry point
```

## 🔧 Konfiguracija

### Tailwind CSS
Aplikacija koristi Tailwind CSS za styling. Konfiguracija se nalazi u `tailwind.config.js`.

### TypeScript
TypeScript konfiguracija je u `tsconfig.json` s strict mode omogućenim.

## 📊 Buduće Funkcionalnosti

- [ ] Backend API integracija
- [ ] Real-time ažuriranja tijekom utakmice
- [ ] Napredne analitičke funkcije
- [ ] Push notifikacije
- [ ] Offline podrška
- [ ] Multi-language podrška
- [ ] Export u različite formate (PDF, Excel)
- [ ] Integracija s vanjskim sustavima

## 🤝 Doprinosi

1. Fork repozitorija
2. Kreirajte feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit promjene (`git commit -m 'Add some AmazingFeature'`)
4. Push na branch (`git push origin feature/AmazingFeature`)
5. Otvorite Pull Request

## 📄 Licenca

Ovaj projekt je licenciran pod MIT licencom.

## 📞 Kontakt

Za pitanja i podršku, kontaktirajte nas na:
- Email: support@futsal-analytics.com
- Website: https://futsal-analytics.com

---

**Napomena**: Ova aplikacija je trenutno u development fazi. Za produkcijsko korištenje potrebno je implementirati backend API i bazu podataka.


