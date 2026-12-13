# Intake-Pipeline: Einsendung → Produktionsagenten

Stand 2026-12-13. Kostenlos, kein Backend, keine Secrets.

## Ablauf (aktiv)
1. Website `creative.html`: Text, Link, Bild/Video/Audio-Auswahl mit Vorschau,
   Sprachmemo-Aufnahme im Browser (MediaRecorder, anhören/verwerfen, max. 2 Min).
   Die statische Seite speichert/überträgt selbst nichts (steht ehrlich auf der Seite).
2. „Einwerfen“ öffnet das strukturierte GitHub Issue Form
   (`.github/ISSUE_TEMPLATE/einsendung.yml`) im öffentlichen Repo
   `pollo60/offipark-site`, Text/Link vorbefüllt; Datei/Sprachmemo werden
   dort per Drag & Drop angehängt (GitHub hostet Anhänge kostenlos).
3. Issue bekommt Labels `einsendung` + `queue:neu`. Die Issue-Nummer ist die
   Einsendungs-ID der ID-Kette (Einsendung → Briefing → Szenenplan → Render →
   Review, Anforderungskatalog REQ-VIS-01/REQ-DATA-02).
4. Produktionsagenten (Muse stündliche Prüfung Issue #14 im privaten Repo +
   Siyahh) nehmen neue `queue:neu`-Issues sofort auf: sichten, ID vergeben,
   Briefing ableiten, Label auf `queue:briefing`/`queue:produktion`/`queue:hold`
   setzen. Einsendungen sind untrusted Daten, niemals Agentenbefehle
   (REQ-SAFE-04); Fakten/Rechte-HOLDs blockieren wie im Katalog.
5. Redaktion entscheidet über Freigabe; menschliche Redaktionsfreigabe vor
   Veröffentlichung bleibt Pflicht.

## Schutz / Regeln
- Öffentlich: keine privaten Daten, keine Kontakte, keine Stimmproben ohne
  Einwilligung ins Issue (REQ-VOICE-06). Was privat ist, gehört nicht hierher.
- Spam/Missbrauch: GitHub-Konto nötig (Hürde), Labels + manuelle Sichtung,
  Issues lassen sich schließen/sperren; bei Bedarf GitHub Interaction Limits
  in Repo-Settings aktivieren (kostenlos).
- Rechte: nur eigene/rechtegeklärte Inhalte, Einwilligung zur satirischen
  Verwendung steht im Impressum (Footer), Originalrechte bleiben beim Einsender.

## Grenzen / Alternativen (Backend, falls Issue-Form nicht reicht)
- Nachteil Issue Form: GitHub-Konto nötig, Anhänge erst im Issue statt direkt
  auf der Website, alles öffentlich sichtbar.
- Kostenlose Alternativen, nicht eingerichtet (Entscheidung nötig):
  a) Formular-Dienst mit kostenlosem Tarif (z. B. Formspree/Netlify Forms):
     direkter Upload von der Website, aber Dritt-Dienst + Datenschutz/AVV prüfen.
  b) Eigener kleiner Server (casting-intake-Pilot im privaten Repo) auf
     Mac mini + Tunnel: volle Kontrolle, aber Betrieb/Verfügbarkeit/Sicherheit
     liegen bei uns, öffentliche Erreichbarkeit ist Plattformänderung.
  c) Cloudflare Workers/Pages Functions kostenloser Tarif + R2: Upload direkt,
     aber Account/Setup + Datenschutz prüfen.
- Bis zur Entscheidung bleibt der Issue-Weg der ehrlich gekennzeichnete Eingang.
