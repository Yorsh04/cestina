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

## Sync zwischen Handy und PC
Siehe `SYNC-ANLEITUNG.md`. Ohne Sync bleibt der Fortschritt im jeweiligen Browser.

## Dateien
- `js/words.js` – Wortliste (tschechisch|englisch|deutsch|wortart)
- `js/srs.js` – Wiederholungs-Algorithmus
- `js/speech.js` – Sprachausgabe
- `js/sync.js` – Sync über Firebase
- `js/firebase-config.js` – Firebase-Zugangsdaten
- `js/app.js` – Oberfläche
