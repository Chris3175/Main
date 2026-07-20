# USA Preisrechner 🇺🇸

Ein kleines Browserprogramm für die USA-Reise: rechnet aus einem Schild-Preis
(meist **ohne** Steuer) den Endpreis **mit** Steuer aus, rechnet ihn in **Euro**
um und hilft beim **Restaurant-Trinkgeld**.

Gebaut für eine Reise nach **New York City, Washington D.C. und Virginia** —
läuft komplett im Browser (Handy & Laptop), ohne Installation, offline nutzbar.

Dazu gehört ein zweites Werkzeug, der **Einheiten-Umrechner**
([`einheiten.html`](einheiten.html)): Meilen, Fuß, Yard, Gallonen, Pfund, Unzen,
°Fahrenheit und mph — in beide Richtungen, mit Merkhilfen. Beide Seiten sind
untereinander verlinkt.

Ein drittes Werkzeug rechnet die **Reisekosten** ab
([`reisekosten.html`](reisekosten.html)): jede Ausgabe wird zwischen Christian und
Jens/Galina aufgeteilt (⅓ / ⅔, 50/50, nur einer oder eigener Prozentsatz). Zusätzlich
lässt sich erfassen, **wer die Ausgabe ausgelegt hat** — daraus berechnet die App
automatisch, **wer wem am Ende wie viel schuldet**. Daten liegen lokal im Gerät und
lassen sich als JSON (Backup) oder CSV exportieren.

## Öffnen

Einfach [`index.html`](index.html) (Preisrechner) oder [`einheiten.html`](einheiten.html)
(Einheiten) im Browser öffnen. Alternativ per GitHub Pages hosten und den Link an
Mitreisende weitergeben.

## Funktionen

- **Wechselkurs** frei eingeben (USD → EUR), umschaltbar auf EUR → USD.
- **Ort wählen** (NYC / Washington D.C. / Virginia / Nord-Virginia) — setzt den
  passenden Steuersatz.
- **Kategorie wählen** (Standard / Restaurant / Kleidung / Lebensmittel) — passt
  den Steuersatz automatisch an und zeigt Hinweise (z. B. Kleidung unter 110 $ in
  NYC steuerfrei).
- **Steuersatz** jederzeit manuell überschreibbar.
- **Endpreis** in $ und groß in **€**, mit Aufschlüsselung (Netto / Steuer / Brutto).
- **Trinkgeld-Rechner** fürs Restaurant: 15 / 18 / 20 % oder eigener Wert, wahlweise
  auf Netto- oder Endpreis, plus **„Steuer ×2"-Trick** (NYC) und **Aufteilen auf
  mehrere Personen**.
- Eingaben (Kurs, Steuer, Trinkgeld, …) werden lokal im Gerät gespeichert.

## Offline nutzen / installieren

Die App ist eine **PWA** und funktioniert nach dem ersten Laden **ohne Internet**
(ein Service Worker `sw.js` legt alle Dateien lokal ab; die Rechenlogik braucht
ohnehin kein Netz). Empfehlung: einmal im WLAN öffnen, dann installieren:

- **Android/Chrome:** Menü ⋮ → „App installieren" bzw. „Zum Startbildschirm hinzufügen".
- **iPhone/Safari:** Teilen-Symbol → „Zum Home-Bildschirm".

Danach startet sie wie eine echte App und läuft auch ohne mobile Daten. Nach
Änderungen an der App die Version in `sw.js` (`CACHE = "usa-rechner-vN"`) erhöhen,
damit Geräte die neue Fassung laden.

## Steuer-Hinweis

Die USA haben keine einheitliche Mehrwertsteuer — die „Sales Tax" hängt von
Bundesstaat, Ort **und** Produktkategorie ab. Alle Sätze in der App sind
**Richtwerte (Stand 2025)**; im Zweifel den Satz manuell anpassen.

| Ort | Standard | Restaurant\* | Lebensmittel |
|-----|---------:|-------------:|-------------:|
| NYC | 8,875 % | 8,875 % | 0 % |
| Washington D.C. | 6 % | 10 % | 0 % |
| Virginia | 5,3 % | ~9,3 % | 1 % |
| Nord-Virginia | 6 % | ~10 % | 1 % |

\* Restaurant-Sätze enthalten geschätzte lokale „meals taxes". In den USA kommt
im Restaurant zusätzlich **Trinkgeld (15–20 %)** dazu — es steht nicht auf der
Rechnung.
