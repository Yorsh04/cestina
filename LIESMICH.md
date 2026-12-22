# Čeština – Tschechisch lernen

## Starten
Doppelklick auf `index.html`. Die App läuft komplett im Browser, ohne Internet und ohne Installation.
Am besten in **Microsoft Edge** öffnen: Dort sind tschechische Stimmen für die Aussprache meist schon dabei.

## Was es schon gibt (Schritt 1)
- **DE/EN-Schalter** oben rechts: Übersetzungen und Oberfläche auf Deutsch oder Englisch.
- **Vokabeltrainer** mit den 1000 häufigsten Wörtern und Spaced Repetition
  (Nochmal / Schwer / Gut / Leicht). Standard: 10 neue Wörter pro Tag, einstellbar.
- **Richtung**: Tschechisch → Deutsch, Deutsch → Tschechisch oder gemischt.
- **Hörmodus**: Das Wort wird nur vorgelesen, du rätst die Bedeutung.
- **Aussprache**: 🔊 auf jeder Karte und in der Wortliste.
- **Eigene Wörter** im Tab „Wörter“ hinzufügen. Sie kommen vor den Top-1000 dran.
- **Statistik**: fällig, neu heute, gelernt, sicher (Intervall ab 21 Tagen), Tage am Stück.
- **Sicherung** im Tab „Einstellungen“ herunterladen und wieder laden.

## Weitere Bereiche
- **Üben**: gemischte Aufgaben (Bedeutung wählen, Tschechisch wählen, Eintippen, Hören) mit deinen gelernten Wörtern.
- **Sätze**: jeden Tag ein neuer „Satz des Tages“ als Pop-up, alle Sätze zum Nachlesen und Üben.
- **Videos**: ausgewählte YouTube-Kanäle mit leichtem Tschechisch, nach Niveau.
- **Grammatik**: Spickzettel zu Aussprache, Fällen, Verben, Zeiten und häufigen Verwechslungen.
- **Aussprache prüfen** (🎤): nur in Chrome/Edge und nur über die Webadresse, nicht als lokale Datei.

## Zwei Kurse: Tschechisch lernen und Deutsch lernen
- In **Einstellungen → Kurs** wählst du zwischen „Tschechisch lernen“ (Oberfläche Deutsch/Englisch)
  und „Učit se německy“ (Deutsch lernen, Oberfläche Tschechisch/Englisch).
- Der Link mit `?kurs=de` am Ende öffnet direkt den Deutsch-Kurs, z. B. `https://DEIN-NAME.github.io/REPO/?kurs=de`.
- Name und Icon auf dem Startbildschirm richten sich nach dem Kurs (`manifest.json` / `manifest-de.json`). iPhone/iPad übernehmen beides nur beim Hinzufügen: nach einem Kurswechsel App löschen und neu hinzufügen.
- Deutsch-Kurs: 1000 häufigste deutsche Wörter (Quelle: onewholearns.com, Tschechisch ergänzt), dieselben Alltagssätze,
  Grammatik-Spickzettel auf Tschechisch/Englisch und leichte deutsche Videos.

## Fortschritt und Vergleich
- **Tagesziel** auf der Lernseite: Zahl der neuen Wörter für heute per Knopf oder −/+ wählen.
- **Fortschritt**: Balkendiagramm, wie viele Wörter in welchem Karteifach liegen.
- **Vergleich** (nur mit Google-Anmeldung): gelernte Wörter, Lernzeit heute, Streak und das schwierigste Wort des Tages
  von allen, die sich in der App angemeldet haben. Braucht die erweiterten Firestore-Regeln aus `SYNC-ANLEITUNG.md`.

## Sync zwischen Handy und PC
Siehe `SYNC-ANLEITUNG.md`. Ohne Sync bleibt der Fortschritt im jeweiligen Browser.

## Dateien
- `js/words.js` – Wortliste (tschechisch|englisch|deutsch|wortart)
- `js/srs.js` – Wiederholungs-Algorithmus
- `js/speech.js` – Sprachausgabe
- `js/sync.js` – Sync über Firebase
- `js/firebase-config.js` – Firebase-Zugangsdaten
- `js/features.js` – Üben, Sätze, Videos, Grammatik, Aussprache-Check
- `js/sentences.js`, `js/videos.js`, `js/grammar.js` – Inhalte
- `js/words-de.js`, `js/videos-de.js`, `js/grammar-de.js` – Inhalte für den Deutsch-Kurs
- `js/course.js` – Kurswahl
- `js/progress.js` – Karteifächer-Diagramm und Vergleich
- `js/app.js` – Oberfläche

## Lesen (Geschichten)
- Reiter „Lesen“: kurze Geschichten (je 8 für Tschechisch und Deutsch) in `js/stories.js`.
- Sortiert danach, wie viele Wörter der Geschichte du schon lernst. Grün markierte Wörter lernst du schon; Tippen zeigt die Übersetzung.
- Neue Geschichte: Eintrag in `STORIES_CZ` oder `STORIES_DE` ergänzen. Gebeugte Wörter als `Form|Grundform` schreiben (z. B. `psa|pes`), damit sie einem Listenwort zugeordnet werden.

## Benachrichtigung (Satz des Tages um 11 Uhr)
- Schalter in ⚙ → „Benachrichtigung“ (pro Gerät). Einrichtung siehe `PUSH-ANLEITUNG.md`.
- Dateien: `sw.js`, `js/push.js`, `push/send-daily.mjs`, `.github/workflows/daily-push.yml`.

## Offline und Sync nur im WLAN
- Offline: `sw.js` speichert alle App-Dateien. Nach dem ersten Öffnen mit Internet läuft die App auch ohne Netz; Änderungen werden später synchronisiert.
- ⚙ → Sync → „Nur im WLAN synchronisieren“ (pro Gerät, Standard an). Funktioniert auf Android (Chrome); iPhone und PC verraten dem Browser die Verbindungsart nicht, dort wird immer synchronisiert.

## Für dich
- Fünfter Bereich unten: Geschenke (Wort/Satz, optional mit Sprachaufnahme) an den Partner. Einrichtung: `FUER-DICH-ANLEITUNG.md`. Code: `js/gift.js`.

## Eigene Stimme für die andere Person
- Entdecken → Wörter → „Liste von …“: Wörter der anderen Person mit 🎙 aufnehmen (bis 6 Sekunden). Sie hört dann diese Aufnahme statt der Computerstimme. Geht in beide Richtungen.
- Braucht die Regel `voices` aus `FUER-DICH-ANLEITUNG.md`. Code: `js/voices.js`.

## Deutsche Stimme „Thorsten“
- Im Deutschkurs spricht eine eingebaute Stimme (Piper „Thorsten“, CC0): `audio/de-woerter.bin`, `audio/de-saetze.bin`, Index in `js/audio-de.js`. Einmalig ca. 6 MB, danach offline.
- Texte ohne Aufnahme (eigene Wörter, Geschenke) spricht die Gerätestimme. Umstellen: ⚙ → Stimme.
