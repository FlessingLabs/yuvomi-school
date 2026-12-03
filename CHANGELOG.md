# Changelog

## 1.3.1 – 2026-12-03

- **Läuft wieder mit Yuvomi ab 2.88:** Seit 2.88 dürfen Module von Yuvomi nur noch `/api.js`, `/i18n.js` und `/utils/html.js` importieren. Der Import von `/utils/page-layout.js` und `/utils/toast-show.js` ließ das Modul nicht laden („error loading dynamically imported module“), danach schaltete Yuvomi es ab. Seitenkopf und Rückmeldungen kommen jetzt aus `module/lib/yuvomi-ui.js` (Toasts weiter über Yuvomis eigene Anzeige). Ein Test verhindert solche Importe künftig. Geprüft mit Yuvomi 2.98.0; ältere Versionen funktionieren weiter.

## 1.3.0 – 2026-11-02

- Kachel in der Übersicht: Den Namen eines Kindes antippen klappt dessen ganzen Tag auf (Stunden, Räume, Pausen, Nachmittag).
- Heute: Jede Karte zeigt direkt alle Stunden und Abschnitte des Tages; der laufende ist hervorgehoben.

## 1.2.1 – 2026-11-02

- Wochentabelle: Lange Fächernamen brechen in ihrer Spalte um, statt in die Nachbarspalte zu laufen.

## 1.2.0 – 2026-11-02

- Pausen: Eine Lücke zwischen zwei Unterrichtsstunden heißt „Pause“ statt „keine Angabe“.
- Woche als Stundenplan-Tabelle: Stunden als Zeilen, Tage als Spalten, Pausen dazwischen, darunter Nachmittag und Heimkehr. Abwesenheit, Ferien und Abweichungen stehen direkt in der Spalte. „Alle“ zeigt alle Kinder untereinander.
- PDF (A4 quer) für die Woche und für einen Plan (bei A/B-Wochen je eine Seite), über „Drucken → Als PDF speichern“.
- Plan auf ein anderes Kind kopieren, wahlweise mit Betreuung und Projekten.
- Klasse und Klassenlehrer:in (mit Kontakt) je Plan.
- Kachel „Stundenplan heute“ für die Übersicht: Wer selbst einen Plan hat, sieht nur seinen Tag; alle anderen sehen je Kind eine Zeile.

## 1.1.0 – 2026-11-01

- Stundenraster: Schulstunden einmal anlegen (haushaltsweit), im Plan nur „von Stunde – bis Stunde“ wählen; Abweichung „endet nach Stunde …“.
- Kopfzeile bricht auf dem Handy um; klarere Formulierung „Letzter Eintrag laut Plan“.

## 1.0.0 – 2026-11-01

Erste Version. Braucht Yuvomi mit Modulspeicher und Personen-Freigaben (FlessingLabs-Fork, Migrationen 274/275).

- Heute, Woche, Pläne je Kind; Tagesabweichungen; A/B-Wochen; Ferien und Feiertage aus Yuvomi.
- Heimkehr nur bei festgelegtem Tagesende; Ausfälle ohne Ersatzangabe lassen sie offen.
- Rechte serverseitig: Admin, das Kind selbst (lesen), ausdrücklich Freigegebene.
