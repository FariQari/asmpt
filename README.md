# ASMTP

Angular 21 mit einer eigenständigen Bibliothek und einer Demo. Für dieses Grundgerüst wurde Node.js 24 gewählt.

## Start

Im Ordner ASMTP zuerst `npm install`, dann `npm start` ausführen.
Die Demo auf http://localhost:4200 öffnen. Nach Änderungen an der Bibliothek den Startbefehl erneut ausführen.

## Projekte

- asmtp-design-system enthält das vorläufige Widget und exportiert es über src/public-api.ts.
- asmtp-demo importiert WidgetComponent aus dem gebauten Paket.

`npm run build` baut beide Projekte. `npm run pack:lib` erstellt ein lokales npm-Archiv der Bibliothek.

Das Widget ist ein Platzhalter. Die Figma-Varianten, Design-Tokens und die Nutzung des installierten Angular CDK sind noch offen.
