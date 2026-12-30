# Archivio delle Letture

Diario di lettura per telefono, ricavato dal book journal illustrato A4: schede libro con foto della copertina, impressioni, frasi, teorie, recensione, libreria da colorare e stampa in PDF A4.

La stessa app funziona in due modi:

- **Autonoma** (GitHub Pages): i dati stanno solo sul telefono e funziona senza internet. Si attiva da Settings → Pages → Deploy from a branch → `main` → `/ (root)`.
- **Dentro Claude**: i dati stanno nell'account Claude e Claude può aiutare a compilare.

| File | Cosa fa |
|---|---|
| `app.js` | schermate, salvataggio, foto, copie di sicurezza |
| `stampa.js` | crea il PDF |
| `locale.js` | archivio sul telefono per la versione autonoma |
| `sw.js` | uso senza internet (alzare il numero in `N` se cambia l'elenco dei file) |

Librerie e caratteri inclusi: jsPDF (MIT), Cormorant Garamond ed EB Garamond (OFL). Le licenze sono in `lib` e `font`.
