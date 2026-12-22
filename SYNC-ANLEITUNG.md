# Sync zwischen Handy und PC einrichten

Einmalig etwa 15 Minuten. Danach synchronisiert die App automatisch im Hintergrund.
Beides ist kostenlos: **GitHub Pages** stellt die App ins Internet, **Firebase** speichert deinen Fortschritt.

---

## Teil 1: App ins Internet stellen (GitHub Pages)

1. Auf https://github.com ein kostenloses Konto anlegen (falls noch nicht vorhanden).
2. Oben rechts **+ → New repository**.
   - Name: `cestina`
   - **Public** auswählen (für kostenloses Pages nötig; deine Lerndaten liegen trotzdem nicht dort, sondern privat in Firebase)
   - **Create repository**
3. Auf der neuen Seite auf **uploading an existing file** klicken.
4. Den **Inhalt** des Ordners `C:\Dokumente\ClaudeProjekt_Tschechisch` hineinziehen (die Dateien und die Ordner `css` und `js`, nicht den Ordner selbst). Unten **Commit changes**.
5. Im Repository **Settings → Pages**:
   - Source: **Deploy from a branch**
   - Branch: **main**, Ordner **/ (root)** → **Save**
6. Nach 1–2 Minuten ist die App erreichbar unter
   `https://DEIN-GITHUB-NAME.github.io/cestina/`

## Teil 2: Firebase einrichten

1. https://console.firebase.google.com öffnen und mit deinem Google-Konto anmelden.
2. **Projekt erstellen**, Name z. B. `cestina`. Google Analytics und Gemini kannst du ausschalten.
3. In der Projektübersicht auf das Web-Symbol **</>** klicken („App hinzufügen“).
   - Name: `   `, Firebase Hosting **nicht** anhaken → **App registrieren**
   - Es erscheint ein Block `const firebaseConfig = { apiKey: ..., ... }`. **Diesen Block kopieren** (Teil 3).
4. Links **Build → Authentication → Jetzt starten**.
   - Reiter **Sign-in method** → **Google** → aktivieren, Support-E-Mail auswählen → **Speichern**
   - Reiter **Einstellungen → Autorisierte Domains → Domain hinzufügen** → `DEIN-GITHUB-NAME.github.io`
5. Links **Build → Firestore Database → Datenbank erstellen**.
   - Standort: `europe-west3 (Frankfurt)`
   - **Produktionsmodus** → Erstellen
   - Reiter **Regeln**: alles ersetzen durch den Block unten → **Veröffentlichen**

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /stats/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

Damit kann jede angemeldete Person nur ihre eigenen Lerndaten lesen und schreiben.
Die kleine Sammlung `stats` (Name, Anzahl gelernter Wörter, Lernzeit heute, Streak, schwierigstes Wort)
dürfen alle Angemeldeten lesen, damit die Seite „Fortschritt“ den Vergleich zeigen kann.
Schreiben darf jede Person nur ihren eigenen Eintrag.

## Teil 3: Zugangsdaten eintragen

Öffne `js/firebase-config.js` und ersetze `const FIREBASE_CONFIG = null;` durch den kopierten Block,
nur dass er `FIREBASE_CONFIG` statt `firebaseConfig` heißt. Oder schick mir den Block, dann trage ich ihn ein.

Danach die geänderte Datei `js/firebase-config.js` auf GitHub hochladen
(im Repository in den Ordner `js` wechseln → **Add file → Upload files**).

## Teil 4: Benutzen

1. Am PC `https://DEIN-GITHUB-NAME.github.io/cestina/` öffnen.
2. **Einstellungen → Mit Google anmelden.** Dein bisheriger Fortschritt aus diesem Browser wird dabei übernommen.
3. Am Handy dieselbe Adresse in Chrome öffnen und ebenfalls anmelden.
   Tipp: Chrome-Menü **⋮ → Zum Startbildschirm hinzufügen**, dann startet die App wie eine normale App.

Das Wolken-Symbol oben zeigt den Stand: **☁︎ ✓** = synchron, **⟳** = lädt gerade, **☁︎ !** = offline oder Fehler
(wird nachgeholt, sobald wieder Internet da ist).

## Kosten

Firebase ist bis 50.000 Lesevorgänge und 20.000 Schreibvorgänge **pro Tag** gratis.
Die App schreibt höchstens einmal alle paar Sekunden, du bleibst weit darunter.
Ohne hinterlegte Zahlungsmethode kann gar nichts berechnet werden.

## Wichtig bei Updates

Wenn ich die App ändere, landen die Dateien in deinem Ordner. Damit die Online-Version sie bekommt,
lädst du die geänderten Dateien wieder auf GitHub hoch (wie in Teil 1, Schritt 3–4).
