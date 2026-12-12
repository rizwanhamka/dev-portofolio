# Rizwan Hamka · Portfolio

Next.js 16 (App Router, Cache Components) · React 19 · Tailwind CSS 4 · Liquid Glass UI.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Pages

- `/` hero reel, selected work, ML lab teaser, motion, about, contact
- `/work/[slug]` 11 case studies, each with an interactive module
- `/lab` classification, regression, clustering and the phishing feature extractor, all trained in the browser
- `/motion` motion, VFX and 3D
- `/system` the design system (see `DESIGN-SYSTEM.md`)

## Where to edit content

| What | File |
| --- | --- |
| Name, contact, skills, experience, awards | `src/lib/content/profile.ts` |
| Projects and case-study stories | `src/lib/content/projects.ts` |
| Motion pieces | `src/lib/content/motion.ts` |
| Database schemas for the ERD explorers | `src/lib/content/schemas.ts` |
| API playground responses | `src/components/modules/api-configs.ts` |
| Phishing model numbers | `src/lib/ml/phishing.ts` |

Search the code for `TODO(real)` to find every placeholder that needs a real value.

## Adding real assets

- **Project screenshots:** save as `public/work/<slug>.webp` (16:10, 1600px wide or more). They replace the code-built screen automatically.
- **Motion videos:** put the files in `public/motion/` and set `video` and `poster` on the piece in `motion.ts`. Keep each loop under ~8 MB (H.264 MP4, 1280px, muted).
- **CV:** replace `public/cv-ahmad-rizwan-hamka.pdf`.

Credits: Liquid Glass UI by Bilal Gürsen (MIT). Design rules adapted from unslop by Damir Sokolovsky (CC BY 4.0).
