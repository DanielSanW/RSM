# Röntgen Service München

Statische Website für [roentgen-service-muenchen.de](https://roentgen-service-muenchen.de/).

## Seiten

- `/` Startseite
- `/konstanzpruefung-roentgen`
- `/roentgen-reparatur`
- `/impressum`
- `/datenschutz`

Jede Route liegt als Ordner mit `index.html` vor. Es gibt keinen Build-Schritt.

## Lokal ansehen

```bash
python3 -m http.server 8080
```

Danach `http://127.0.0.1:8080/` öffnen.

## Cloudflare Pages

- Framework preset: None
- Build command: leer lassen
- Build output directory: `/` beziehungsweise das Repository-Wurzelverzeichnis

Die Datei `404.html` liefert die Fehlerseite. Saubere URLs entstehen über die Ordnerstruktur.

## Platzhalter

Offene Betreiberangaben stehen in [PLATZHALTER.md](PLATZHALTER.md).
