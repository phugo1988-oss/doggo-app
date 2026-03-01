# HundeTrainer MVP (iOS + Android)

Cross-platform MVP App mit React Native + Expo.

## Enthaltene MVP Features

- Suche von Hundetrainern nach Standort und Trainingsziel
- Trainer-Detailseiten mit Bio, Kontakt, Leistungsangeboten, Preisen und Bewertungen
- Rollenbasierte Nutzung: Hundehalter-Flow vs. Hundetrainer-Dashboard
- Trainer-Dashboard mit Kalender, Slot-Kategorien und Buchungsstatus-Management
- Trainerprofile mit Qualifikationen, Spezialisierungen, Preisen, Content-Angeboten
- Direkte Buchung von verfuegbaren Slots
- Buchungsuebersicht inkl. vorbereiteter Zahlungswahl (Stripe/PayPal)
- Bewertungsfunktion nach abgeschlossenem Termin
- Oeffentliche Startseite mit Register-CTA und Auth-Flow

## Starten

Voraussetzung: Node 20 LTS (nicht Node 25).

```bash
nvm install 20
nvm use 20
npm install
npm start
```

Danach:

- `i` fuer iOS Simulator (macOS + Xcode)
- `a` fuer Android Emulator
- oder QR-Code mit `Expo Go` auf einem echten Geraet scannen

## Supabase fuer echte Test-Registrierungen

1. Erstelle ein Projekt unter [supabase.com](https://supabase.com/).
2. Gehe in Supabase zu `Project Settings -> API`.
3. Kopiere `Project URL` und `anon public key`.
4. Lege im Projekt eine `.env` Datei an (siehe `.env.example`):

```bash
EXPO_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

5. Fuer schnelle Tests in Supabase:
`Authentication -> Providers -> Email` und dort optional `Confirm email` deaktivieren.
6. App neu starten:

```bash
npx expo start -c
```

Danach funktionieren Registrierung und Login ueber Supabase Auth (Datenbankgestuetzt).

## Fehlerbehebung `expo start`

Wenn du den Fehler `ERR_SOCKET_BAD_PORT ... 65536` siehst, laeuft meist eine nicht kompatible Node-Version (z. B. v25).

```bash
nvm use 20
node -v
npm start
```

Das Projekt blockiert `npm start` jetzt automatisch bei nicht unterstuetzten Node-Versionen.

Hinweis zu Rollen:
- Bei der Registrierung waehlt man `Hundehalter` oder `Hundetrainer`.
- Trainer verknuepfen ein Trainerprofil und sehen danach ein eigenes Dashboard fuer Buchungen/Slots.
- Slots werden im deutschen Datumsformat dargestellt und koennen als Kategorien (Einzel, Gruppe, Aggression, Toleranz, Welpen) angelegt werden.

## Wichtige Hinweise fuer Produktion

- Trainer, Buchungen und Bewertungen sind aktuell lokal im App-State gespeichert.
- Registrierung/Login laufen bereits ueber Supabase Auth.
- Buchungen/Bewertungen sind weiterhin lokal und sollten als naechstes in Supabase Tabellen gespeichert werden.
- Stripe/PayPal sind als UX-Vorbereitung enthalten; echte Zahlungsabwicklung braucht SDK + Server-Endpoints.
- Zertifizierungs- und Verifikationslogik fuer Trainer muss als eigener Admin-Flow implementiert werden.
