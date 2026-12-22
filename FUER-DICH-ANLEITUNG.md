# „Für dich“ einrichten

Einmal am Tag ein Wort oder einen Satz an den Partner schicken, optional mit eigener Sprachaufnahme.

## 1. Firestore-Regel ergänzen
Firebase Console → **Firestore Database** → **Regeln**. Innerhalb von `match /databases/{database}/documents { … }` zusätzlich einfügen und **Veröffentlichen**:

```
match /gifts/{id} {
  // Lesen: eigene Geschenke immer, an mich gerichtete erst ab ihrem Tag (Morgen-Geschenke bleiben geheim)
  allow get: if request.auth != null && (resource == null
    || resource.data.from == request.auth.uid
    || (resource.data.to == request.auth.uid && resource.data.showAt <= request.time + duration.value(1, 'h')));
  allow list: if request.auth != null && (resource.data.from == request.auth.uid
    || (resource.data.to == request.auth.uid && resource.data.opened == true));
  // Verschicken: ein Geschenk pro Tag (die ID ist Absender_Datum)
  allow create: if request.auth != null && request.resource.data.from == request.auth.uid
    && id == request.auth.uid + '_' + request.resource.data.date && request.resource.data.opened == false;
  allow update: if request.auth != null && (
    // Absender ändert, solange es noch nicht geöffnet ist
    (resource.data.from == request.auth.uid && resource.data.opened == false
      && request.resource.data.from == request.auth.uid && request.resource.data.date == resource.data.date
      && request.resource.data.opened == false)
    // Absender setzt ♥
    || (resource.data.from == request.auth.uid && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['heart']))
    // Empfänger öffnet, bedankt sich oder setzt ♥
    || (resource.data.to == request.auth.uid && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['opened', 'openedAt', 'heart', 'thanks'])));
  allow delete: if request.auth != null && resource.data.from == request.auth.uid && resource.data.opened == false;
}
```

Für eigene Aufnahmen in der Wortliste zusätzlich an derselben Stelle:

```
match /voices/{pair}/clips/{wordId} {
  // pair = Absender_Empfänger: beide dürfen anhören, nur der Absender darf aufnehmen
  allow read: if request.auth != null && request.auth.uid in pair.split('_');
  allow create, update: if request.auth != null && pair.split('_')[0] == request.auth.uid
    && request.resource.data.keys().hasOnly(['tg', 'audio', 'u'])
    && (request.resource.data.audio == null || request.resource.data.audio.size() < 300000);
}
```

## 2. Dateien hochladen
`index.html`, `sw.js`, `css/style.css`, `js/gift.js` (neu), `js/app.js`, `js/sync.js`, `js/storage.js`, `js/srs.js`, `push/send-daily.mjs`.

## 3. Partner verbinden
Beide öffnen unten **Für dich** und wählen einmal den anderen aus der Liste aus. (In der Liste erscheint jeder, der sich schon einmal angemeldet hat.)

## So funktioniert es
- Pro Tag ein Geschenk: für **heute** oder schon für **morgen**. Ändern oder zurücknehmen geht, bis der Partner es geöffnet hat.
- **Wort:** Steht es schon in der Wortliste des Partners, wird es dort vorgezogen und mit 🎁 markiert, sonst als neue Lernkarte angelegt. Geschenk-Wörter zählen nicht gegen das Tagesziel.
- **Satz:** kommt nicht in die Lernkarten, sondern ins Archiv.
- **♥** im Archiv behält die Sprachaufnahme dauerhaft. Ohne ♥ löscht der tägliche GitHub-Ablauf (derselbe wie für die Benachrichtigung um 11 Uhr) die Aufnahme nach 30 Tagen. Der Text bleibt immer.
- Mit mobilen Daten und „Nur im WLAN synchronisieren“ wird „Für dich“ erst im WLAN aktualisiert.
