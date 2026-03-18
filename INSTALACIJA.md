# Upute za Instalaciju i Pokretanje Futsal Analytics Aplikacije

## 🔧 Preduvjeti

### 1. Instalacija Node.js

**Opcija A: Preuzimanje s službene stranice**
1. Posjetite [nodejs.org](https://nodejs.org/)
2. Preuzmite LTS (Long Term Support) verziju
3. Pokrenite installer i slijedite upute
4. Provjerite instalaciju otvaranjem Command Prompt-a:
   ```bash
   node --version
   npm --version
   ```

**Opcija B: Korištenje Chocolatey (Windows)**
1. Instalirajte Chocolatey ako ga nemate
2. Pokrenite PowerShell kao Administrator
3. Pokrenite:
   ```powershell
   choco install nodejs
   ```

**Opcija C: Korištenje winget (Windows 10/11)**
```bash
winget install OpenJS.NodeJS
```

### 2. Provjera Instalacije

Nakon instalacije, otvorite novi Command Prompt ili PowerShell i provjerite:
```bash
node --version  # Trebao bi pokazati verziju (npr. v18.17.0)
npm --version   # Trebao bi pokazati verziju (npr. 9.6.7)
```

## 🚀 Pokretanje Aplikacije

### 1. Navigacija u direktorij projekta
```bash
cd "C:\Users\Antun\Documents\WEB\Game Analytics"
```

### 2. Instalacija dependencies
```bash
npm install
```

### 3. Pokretanje aplikacije
```bash
npm start
```

### 4. Otvaranje u browseru
Aplikacija će se automatski otvoriti na `http://localhost:3000`

## 🐛 Rješavanje Problema

### Problem: "npm is not recognized"
**Rješenje**: Node.js nije pravilno instaliran ili PATH varijabla nije postavljena
1. Ponovno instalirajte Node.js
2. Restartajte Command Prompt/PowerShell
3. Provjerite da li je Node.js u PATH-u

### Problem: "Permission denied"
**Rješenje**: Pokrenite Command Prompt kao Administrator

### Problem: Port 3000 je zauzet
**Rješenje**: Aplikacija će automatski predložiti drugi port ili:
```bash
npm start -- --port 3001
```

## 📱 Korištenje Aplikacije

### Demo Pristup
- **Korisničko ime**: `admin`
- **Lozinka**: `admin`

### Glavne Funkcionalnosti
1. **Dashboard** - Pregled statistika
2. **Unos utakmice** - Praćenje futsal utakmica
3. **Upravljanje igračima** - CRUD operacije za igrače
4. **Statistika** - Analiza i usporedba
5. **Dokumenti** - Upload i upravljanje dokumentima

## 🛠️ Razvoj

### Instalacija dodatnih tools
```bash
npm install -g typescript
npm install -g @types/node
```

### Build za produkciju
```bash
npm run build
```

### Testiranje
```bash
npm test
```

## 📚 Korisni Linkovi

- [Node.js Dokumentacija](https://nodejs.org/docs/)
- [React Dokumentacija](https://reactjs.org/docs/)
- [Tailwind CSS Dokumentacija](https://tailwindcss.com/docs)
- [TypeScript Dokumentacija](https://www.typescriptlang.org/docs/)

## 🆘 Potreban Pomoć?

Ako imate problema s instalacijom:
1. Provjerite da li koristite administrator privilegije
2. Restartajte računalo nakon instalacije Node.js
3. Provjerite Windows Defender i firewall postavke
4. Koristite LTS verziju Node.js

---

**Napomena**: Ova aplikacija zahtijeva Node.js verziju 16 ili noviju za optimalno funkcioniranje.


