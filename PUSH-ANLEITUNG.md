# Satz des Tages als Benachrichtigung (11 Uhr)

Kostenlos: Firebase Cloud Messaging verschickt die Nachricht, GitHub Actions startet den Versand jeden Tag um 11 Uhr (deutsche Zeit).
Einmalig einrichten dauert ca. 10 Minuten.

## 1. Web-Push-Schlüssel in Firebase erzeugen
1. https://console.firebase.google.com → Projekt **cestina-7d8d1** → Zahnrad → **Projekteinstellungen** → Reiter **Cloud Messaging**.
2. Ganz unten bei **Web-Push-Zertifikate** auf **Schlüsselpaar generieren** klicken.
3. Den langen Schlüssel kopieren und in `js/firebase-config.js` eintragen:
   ```js
   const FIREBASE_VAPID_KEY = "BHx…dein Schlüssel…";
   ```
   (Dieser Schlüssel ist öffentlich, er darf auf GitHub liegen.)

## 2. Firestore-Regeln ergänzen
Firebase Console → **Firestore Database** → **Regeln**. Innerhalb von `match /databases/{database}/documents { … }` zusätzlich einfügen und **Veröffentlichen**:
```
match /push/{token} {
  allow create, update: if request.auth != null && request.resource.data.uid == request.auth.uid;
  allow delete: if request.auth != null && resource.data.uid == request.auth.uid;
}
```

## 3. Dienstkonto-Schlüssel als GitHub-Secret hinterlegen
1. Firebase Console → **Projekteinstellungen** → Reiter **Dienstkonten** → **Neuen privaten Schlüssel generieren**. Es wird eine JSON-Datei heruntergeladen.
   **Diese Datei ist geheim** – nicht ins Repo hochladen und niemandem schicken.
2. GitHub → dein Repo **cestina** → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**.
   - Name: `FIREBASE_SERVICE_ACCOUNT`
   - Secret: den kompletten Inhalt der JSON-Datei einfügen (mit Editor öffnen, alles kopieren).
3. Danach die heruntergeladene JSON-Datei vom PC löschen.

## 4. Dateien hochladen
Neben den geänderten App-Dateien auch diese neuen Dateien ins Repo hochladen (Ordner genau so beibehalten):
- `sw.js`, `icon-192.png`, `icon-512.png`, `manifest.json`
- `js/push.js`
- `push/send-daily.mjs`, `push/package.json`
- `.github/workflows/daily-push.yml` – liegt auf deinem PC als `push/daily-push.yml`, weil der Ordner `.github` dort nicht angelegt werden konnte.

So legst du sie auf GitHub an: **Add file → Create new file**, als Name `.github/workflows/daily-push.yml` eintippen (die Schrägstriche legen die Ordner an), den Inhalt von `push/daily-push.yml` hineinkopieren und speichern.

## 5. Am Handy einschalten
- **Android:** App in Chrome öffnen (am besten über „Zum Startbildschirm hinzufügen“), mit Google anmelden, ⚙ → **Benachrichtigung** einschalten und erlauben.
- **iPhone (ab iOS 16.4):** Link in **Safari** öffnen → Teilen-Symbol → **Zum Home-Bildschirm**. Die App dann **über das neue Symbol** öffnen (nur so dürfen Web-Apps auf dem iPhone Benachrichtigungen bekommen), mit Google anmelden, ⚙ → **Benachrichtigung** einschalten und erlauben.

Ausschalten geht jederzeit mit demselben Schalter. Die Einstellung gilt pro Gerät.

## 6. Testen
GitHub → Repo → Reiter **Actions** → links **Satz des Tages** → **Run workflow** (Haken „Sofort senden“ ist gesetzt). Nach ca. 1 Minute sollte auf jedem eingeschalteten Handy die Nachricht ankommen.

## Gut zu wissen
- GitHub startet zeitgesteuerte Abläufe manchmal ein paar Minuten zu spät.
- GitHub pausiert zeitgesteuerte Abläufe, wenn 60 Tage lang nichts im Repo geändert wurde. Dann im Reiter **Actions** wieder aktivieren (GitHub schickt vorher eine E-Mail).
- Jeder bekommt den Satz, der für ihn als Nächstes dran ist: du den tschechischen, deine Partnerin den deutschen, übersetzt in der Sprache, die in der App eingestellt ist.
