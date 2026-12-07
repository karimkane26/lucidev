# Portfolio — Abdoul Karim Kane (Lucidev)

React + Vite, built on the **Point Bust** template (MIT, Kedhareswer Naidu).

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Where to change things
- **All the site's text** (projects, experience, skills, contact, social links): the `CONTENT` object at the top of `src/components/PointBust.tsx`.
- **Project images and skill icons**: `public/images/`.
- **CV**: `public/cv/`.

## Your own bust (your face made of points)
1. Take a front-facing photo, head and shoulders, with good lighting.
2. Remove the background (remove.bg, or "Background Remover" in Canva) and export it as a transparent PNG.
3. `npm run make-head -- path/to/your-photo.png` creates `public/point-bust/head.webp`.
4. Restart the site: it uses your bust automatically. Without that file, it falls back to the template's bust.
