# Portfolio

1. Edit `js/content.js` — name, text, stats, projects, services, skills, tools, contact. That's the only file you need.
2. Put your photos in `assets/`: `hero.png` (hero portrait, transparent/dark bg works best) and `about.jpg` (polaroid photo).
3. Preview: open index.html (or `npx serve .`)
4. Deploy:
   npm i -g firebase-tools
   firebase login
   firebase init hosting   (public dir: ".", single-page: No, don't overwrite index.html)
   firebase deploy
