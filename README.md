# Shivesh Raja T — Portfolio V1.0

Quantum-focused static portfolio with React, Vite, TypeScript and Tailwind CSS. The Bloch sphere renders a genuine 3D mathematical projection with Canvas 2D, so a large 3D library is unnecessary.

## Run locally
Install Node.js 22+, then:
```sh
npm ci
npm run dev
```
Production: `npm run build`; preview: `npm run preview`.

## GitHub Pages
1. Create a GitHub repository named `ShiveshDragon.github.io` (for the root personal domain) or another repository for a project subpath.
2. Copy this project's source (excluding node_modules, dist, .git and .openai) into that repository, commit and push to main.
3. In GitHub, open **Settings → Pages → Build and deployment → Source → GitHub Actions**.
4. The included workflow will build and deploy on pushes to main. If needed, run it from the Actions tab with **Run workflow**.
5. Visit https://shiveshdragon.github.io/ (or the project repository's Pages URL). Vite uses relative asset paths and the case study uses hash navigation.

## Maintenance
- Edit `src/content.ts` for profile, project and interests.
- Components live in `src/components/`.
- Add further projects later by extending the content model and layout.
- Project details are based on the public GitHub profile description at https://github.com/ShiveshDragon; direct repository access was unavailable during preparation, so implementation-specific claims and results are intentionally omitted.
- The architecture figure is conceptual, not a verified implementation trace.
