# Uni Tracker

Selbstgehostete Web-App, um Lehrveranstaltungen, Abgaben, Tests, Notenskalen und Termine an einer Uni zu verwalten. Daten leben in JSON-Dateien (`data/`) und werden im Browser per `localStorage` gehalten — keine Server-DB nötig.

UI ist auf Deutsch, der Code auf Englisch.

## Stack

- Next.js 14 (App Router)
- TypeScript (strict)
- Tailwind CSS
- Zustand (mit `persist`)
- date-fns
- lucide-react

## Setup

```bash
git clone https://github.com/AlenParvanov/Uni-Tracker.git
cd Uni-Tracker
npm install
npm run dev
```

App läuft auf [http://localhost:3000](http://localhost:3000).

## Eigene Daten einpflegen

Im Ordner `data/` liegen fünf JSON-Dateien:

```
data/
├── courses.json
├── gradingRules.json
├── assignments.json
├── tests.json
└── events.json
```

Im Repo sind zwei Beispielkurse drin (`example-1`, `example-2`), damit man sieht wie's aussieht. Die ersetzt man durch seine eigenen.

### Kurs hinzufügen

`data/courses.json` ergänzen:

```json
{
  "id": "swe",
  "lvNumber": "194.025",
  "name": "Software Engineering",
  "type": "VU",
  "ects": 6,
  "status": "offen"
}
```

`tuwelUrl` und `tissUrl` sind optional — die werden im „Quellen"-Tab als generische „Kurs-Plattform" / „Kurs-Info" angezeigt, kannst du an dein Uni-System anpassen.

Dazu eine passende Notenskala in `data/gradingRules.json`:

```json
{
  "id": "rule-swe",
  "courseId": "swe",
  "totalMax": 100,
  "grade1Min": 87.5,
  "grade2Min": 75,
  "grade3Min": 62.5,
  "grade4Min": 50,
  "positiveMin": 50,
  "knockoutCriteria": []
}
```

In der App auf „Daten zurücksetzen" klicken, damit die geänderten Seeds geladen werden (überschreibt `localStorage`).

Die genauen Feldtypen stehen in [`src/lib/types.ts`](./src/lib/types.ts).

## Build

```bash
npm run build
npm start
```

## Deploy auf Vercel

1. Repo zu GitHub pushen.
2. Auf [vercel.com](https://vercel.com) → New Project → Repo importieren.
3. Wird als Next.js erkannt, keine Env-Vars nötig.
4. Deploy.

Daten bleiben pro Browser lokal — kein Cross-Device-Sync ohne Backend.

## Optional: Supabase als Backend

Wenn man Daten zwischen Geräten syncen will:

1. Supabase-Projekt anlegen.
2. Tabellen passend zu `src/lib/types.ts` erstellen (siehe Type-Datei für die Felder).
3. `npm install @supabase/supabase-js`.
4. Den `persist`-Block in `src/lib/store.ts` durch Supabase-Queries ersetzen.
5. `NEXT_PUBLIC_SUPABASE_URL` und `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Vercel setzen.

## Struktur

```
.
├── data/                  JSON-Seed (eigene Daten)
├── src/
│   ├── app/               Next.js App Router
│   ├── components/        UI inkl. Tab-Komponenten
│   └── lib/               Types, Store, Notenberechnung
├── package.json
└── tsconfig.json
```

## Lizenz

MIT — siehe [`LICENSE`](./LICENSE).
