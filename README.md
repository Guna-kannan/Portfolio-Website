# Guna K — interactive portfolio

A Vite and Three.js portfolio covering UI/UX, full-stack development and AI/ML. Use the timeline, scroll or arrow keys to move through projects, experience and credentials. Day, dusk and night themes are available, and the site respects reduced-motion preferences.

## Local development

Use Node.js 22.12+ and npm. Run `npm ci`, then `npm run dev` and open the URL printed by Vite.

## Production

Run `npm run build` to produce the static `dist` directory. Use `npm run preview` to check the build locally. No API keys or backend are required.

## Editing the portfolio

- `index.html` and `main.js`: chapters, experience, projects and certification text.
- `stage.js`: avatar, models and animation choreography.
- `pointer.js` and `style.css`: pointer effects, layouts and themes.
- `public/Guna-K-Portfolio-CV.pdf`: downloadable résumé.

This branch previews a replacement for the previous React site. It does not include the previous chess playground or chat endpoint. Review the preview before merging.
