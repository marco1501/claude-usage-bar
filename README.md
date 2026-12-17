# Claude Usage Bar

Eine Statuszeile für Claude Code, direkt über dem Eingabefeld. Sie zeigt dir auf einen Blick, wie viel du schon verbraucht hast, und du wählst Modell, Effort und Session-Aktionen per Klick. Es gibt sie im **Terminal** und in der **Desktop-App**, jeweils mittig im Fenster.

**Terminal** (mit Trennlinie wie beim Eingabefeld):

```
──────────────────────────────────────────────────────────────────────────────────────────────── [-]

          ▸  Modell: Sonnet 5.5 • Session • Kontext: 9 % • 5-Stunden-Limit: 9 % (bis 19:10 Uhr) • Wochenlimit: 27 % (bis Do 22:00 Uhr) ⚙
```

**Desktop-App** (ohne Trennlinie, kompakter):

```
▸   Modell: Sonnet 5.5   •   Session   •   Kontext: 9%   •   5h: 9% (bis 19:10)   •   Woche: 27% (bis Do 22:00)   ⚙
```

- **Modell**: das aktuell genutzte Modell; ein Klick öffnet die Modellliste mit den Effort-Stufen
- **Session**: Menü mit **Speichern**, **Leeren** und dem Fortsetzen in der anderen Oberfläche
- **Kontext**: wie voll das Kontextfenster der Session ist
- **5-Stunden-Limit**: Auslastung des 5-Stunden-Limits, mit Uhrzeit des Resets
- **Wochenlimit**: Auslastung des Wochenlimits, mit Tag und Uhrzeit des Resets
- **⚙**: Einstellungen, direkt hinter dem Wochenlimit

Die Prozentzahlen sind in gedämpften Farben gehalten: **grün** (unter 50 %), **gelb** (50 bis unter 80 %) und **rot** (ab 80 %). Das Modell trägt die Farbe des 5-Stunden-Limits. Erreicht ein Limit die Warnschwelle (Standard 80 %), kommt einmalig eine kurze Meldung (pro Limit-Fenster, nicht bei jeder Antwort).

Die Zeile hält links und rechts einen Mindestabstand zum Rand. Ist das Fenster schmal, wird sie stufenweise kürzer (erst mit `5h` und `Woche` statt der langen Namen, zuletzt ohne Reset-Zeiten; minimiert bleiben nur Modell, 5h und Woche), statt umzubrechen.

## Installation

Im Terminal in Claude Code:

```
/plugin install usage-bar --marketplace marco1501/claude-usage-bar
```

Claude Code fragt dann `Add marketplace?`. Antworte mit `y` und wähle danach den Bereich (Scope) „user" mit Enter. Danach ist das Plugin aktiv, in neuen Sessions automatisch.

Aus einer normalen Shell geht es auch:

```
claude plugin install usage-bar --marketplace marco1501/claude-usage-bar
```

In der Desktop-App: Klick auf das **+** neben dem Eingabefeld, dann **Plugins**, **Add marketplace** mit `marco1501/claude-usage-bar`, dann **Add plugin**.

### Update

```
claude plugin marketplace update forestercraft
claude plugin update usage-bar@forestercraft
```

Danach Terminal und Desktop-App neu starten. Wurde das Plugin in mehreren Bereichen installiert, gilt das Update je Bereich (`--scope user` oder `--scope local`).

**Von einer älteren Version (Repo hieß früher `claude-usage-status`):** Zeigt dein Marketplace `forestercraft` noch dorthin oder findest du `usage-bar` nicht, entferne ihn und füge ihn neu hinzu:

```
/plugin marketplace remove forestercraft
/plugin install usage-bar --marketplace marco1501/claude-usage-bar
```

## Bedienung

Alles geht per Mausklick, deine Auswahl wird gemerkt (auch nach einem Neustart):

| Klick auf | Was passiert |
|---|---|
| **▸** ganz vorn | Zeile minimieren auf `▸ Sonnet 5.5 • 5h • Woche` und wieder ausklappen (grün = ausgeklappt, grau = minimiert) |
| **Modell** | Liste nach oben: Fable 5.2 (kostenintensiv), Opus 5.5, Sonnet 5.5, Haiku 5.5. Ein Klick wechselt das Modell, ein Klick auf das aktuelle schließt die Liste nur. Rechts neben dem gewählten Modell stehen die Effort-Stufen (low, medium, high, xhigh, max); ein Klick führt `/effort <Stufe>` aus. |
| **Session** | Menü nach oben mit drei Einträgen (siehe unten) |
| **5h- oder Wochen-Prozentzahl** | öffnet direkt die `/usage`-Seite mit allen Limits |
| **Kontext-Prozentzahl** | öffnet `/context` |
| **⚙** | Einstellungen nach oben, linksbündig mit Abstand zum Rand: **Sprache** (`auto`, `de`, `en`), **Kontext** (an/aus), **Reset** (Uhrzeit oder Countdown), **Warnung** (aus, 80, 90 oder 95 %) und **Farben** (an = Pastell, aus = alles grau) |

Es ist immer nur ein Menü offen (Modell, Session oder Einstellungen); ein Klick auf eines schließt die anderen.

**Das Session-Menü**

| Eintrag | Was passiert |
|---|---|
| **Speichern** | schickt Claude den Auftrag, `STATUS.md` und weitere Pflegedateien aus deiner `CLAUDE.md` zu aktualisieren (ohne Rückfragen). Er läuft, sobald die Session frei ist. Der Wortlaut steht als `speicherPrompt` oben in `hooks/register.tsx` und lässt sich dort an dein Projekt anpassen. |
| **Leeren** | führt `/clear` aus |
| **In der Desktop-App fortsetzen** (im Terminal) | übergibt die Session per `/desktop` an die Desktop-App (das Terminal wird beendet; nur mit Claude-Abo-Login) |
| **Im Terminal fortsetzen** (in der Desktop-App) | öffnet ein Windows-Terminal und setzt die Session dort mit `claude --resume` fort |

Der Befehl `/limits` minimiert die Zeile oder klappt sie wieder aus, wie der Klick auf ▸.

**Wichtig beim Modellwechsel:** Jeder Klick auf ein anderes Modell nutzt den eingebauten Befehl `/model`. Der ändert nicht nur die laufende Session, sondern speichert das Modell auch als **Standard für neue Sessions**.

## Sprache / Language

Die Zeile gibt es auf Deutsch und Englisch:

```
Modell: Sonnet 5.5 • Session • Kontext: 9 % • 5-Stunden-Limit: 9 % (bis 19:10 Uhr) • Wochenlimit: 27 % (bis Do 22:00 Uhr)
Model: Sonnet 5.5 • Session • Context: 9 % • 5-hour limit: 9 % (until 19:10) • Weekly limit: 27 % (until Thu 22:00)
```

Bei `auto` übernimmt das Plugin die Sprache aus deiner Claude-Code-Einstellung `language` (steht dort „german" oder „deutsch", ist es Deutsch, sonst Englisch). Fehlt die Einstellung, nimmt es die Systemsprache. Umstellen kannst du es über das ⚙.

## Hinweise

- Die Limit-Werte gibt es nur mit einem Claude-Abo (Pro/Max). Mit API-Key steht dort „Limits: noch keine Daten". Sie erscheinen außerdem erst nach der ersten Antwort in einer Session.
- Du brauchst eine aktuelle Claude-Code-Version, weil das Plugin die neue Plugin-API (`ui.render`) nutzt.
- Unter dem Eingabefeld zeichnet das Plugin nur eine leere Zeile. Eine eigene `statusLine` aus deiner `settings.json` wird dadurch ausgeblendet.
- Die Menüs für Modell und Session hängen direkt an ihrem Knopf und sind damit bündig darüber. Die Einstellungen stehen in eigenen Zeilen mit festem Abstand zum linken Rand (`RAND` in `hooks/register.tsx`).
- Die Abstände rund um die Trennpunkte sind auf die Desktop-App abgestimmt: Knöpfe belegen dort links und rechts eine Zelle mehr als ihr Text (`TRENNER_LUFT` und `KNOPF_RAND` in `hooks/register.tsx`).
- Der Countdown beim Reset zählt nicht live herunter, sondern aktualisiert sich, wenn die Zeile neu gezeichnet wird (z. B. nach einer Antwort).
- „Im Terminal fortsetzen“ in der Desktop-App öffnet ein Windows-Terminal (`cmd.exe` und `powershell.exe`); auf anderen Systemen fehlt dafür noch die Unterstützung.
- Wie Symbole wie ⚙ und ▸ aussehen, hängt von der Schrift deines Terminals ab. In manchen Terminals sitzt die Markierung beim Darüberfahren leicht versetzt.
- Farben (`FARBE_*`, Schwellen in `ampel`) und die Modellliste (`MODELLE`) stehen oben in `hooks/register.tsx`.

## Lizenz

MIT · forester.craft (Marco Förster)
