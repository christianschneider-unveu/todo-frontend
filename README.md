# Statische Todo-App (Vanilla JS)

Eine kleine, komplett **statische** Frontend-App ohne Backend. Aufgaben werden im **localStorage** des Browsers gespeichert.

## Struktur
```
public/
  index.html
  styles.css
  script.js
```

## Lokal ausprobieren
Öffne `public/index.html` per Doppelklick im Browser.

## Deployment auf Vercel (ohne Build)
1. Neues GitHub-Repository anlegen und den Ordner `public/` hochladen.
2. Auf vercel.com **New Project** → GitHub Repo importieren.
3. Framework Preset: **Other** (oder „Static Site“).  
   Build Command: **(leer lassen)**  
   Output Directory: **public**
4. Deploy klicken. Deine Seite ist danach unter einer *.vercel.app*-URL erreichbar.
