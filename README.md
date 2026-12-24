# Hardik Choudhary’s portfolio

[Live portfolio](https://har-dik25.github.io/PortFolio/) · [Projects](https://har-dik25.github.io/PortFolio/work/) · [AI playground](https://har-dik25.github.io/PortFolio/playground/) · [Recruiter overview](https://har-dik25.github.io/PortFolio/hire/) · [Portfolio PDF](https://har-dik25.github.io/PortFolio/Hardik-Choudhary-Portfolio.pdf)

A static Next.js portfolio for AI and data engineering work. The home page links to eight interactive case studies, eight engineering notes and a searchable archive of 18 projects. Use Ctrl+K or Command+K to find an experiment, project, résumé or contact action. The header switch changes the light canvas to a dark theme. Only the theme choice is stored locally.

## Visual design

[Nixtio](https://nixtio.com/) inspired the full-screen introduction, compact navigation, motion and project grid. The portfolio uses original 3D artwork, local screen recordings and a contact form that opens an email draft. The background pauses out of view. Reduced motion uses a still image and disables the animated previews.

The rendered assets are checked in. To regenerate the graphite wave, run `node scripts/render-graphite.mjs` with `FFMPEG_PATH` set to the FFmpeg executable. Omit the variable to render only the poster. Run `npm run render:social` to refresh the sharing cards.

## Explore the site

- **Explore 3D** opens a WebGL viewer from the homepage. Drag the chart or focus it and press the arrow keys to rotate it. Use + and − to zoom, Home to reset and Escape to close. Rendering is on demand. The viewer falls back to Canvas 2D when WebGL is unavailable.
- `/playground/` compares search rankings, lets you change five district weights, estimates travel time and shows a synthetic note review. The active experiment is in the URL. It requires no model service, API key or database.
- `/dashboard/` includes monthly commit counts, links to revisions, source-file counts and a reproducible travel model comparison.
- `/hire/` brings together the two résumés, email link, internships, selected project contributions and credentials.

- `/focus/ai/`, `/focus/analytics/` and `/focus/engineering/` are static pages with shareable URLs, matching case studies, notes, internship experience and résumé options. Keep the links on the production GitHub Pages path `/PortFolio/`.
- `/compare/` and `/interview/` use the same eight projects. The URL remembers the selected projects. Choose a slide, then use the previous and next buttons or the arrow keys while focused on those controls. The skills browser, district weight scenarios and architecture stages have dedicated copy actions.
- Each flagship case study has a 60-second silent WebM walkthrough and a WebVTT caption track in `public/tours/`. The healthcare video demonstrates the portfolio tools. The other two use the local guest and synthetic frontend builds described below.
- The recruiter page offers a print layout and a downloadable two-page portfolio. Its PDF and the page contain the selected portrait and public contact information.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open [the development site](http://localhost:3000/). To preview the same static output used on GitHub Pages, run the following commands.

```sh
npm run lint
npm run typecheck
npm run build
npm run check:export
npm start
```

Open [the production preview](http://127.0.0.1:3000/PortFolio/). The preview serves only the exported `out/` directory.

## Edit the portfolio

| File | Content |
| --- | --- |
| `src/content/profile.ts` | Profile, public contact channels, education, experience, credentials and résumé URLs |
| `src/content/projects.ts` | Project inventory, categories, repository availability, technology stacks and featured order |
| `src/content/studies.ts` | Case-study narrative, contributions, scope, limitations and commit-pinned evidence |
| `src/content/notes.ts` | Engineering notes, worked examples and related project slugs |
| `src/content/demos.ts` | Demo introductions and the four interactive architecture stages per study |
| `src/content/pipelines.ts` | Worked traces, trade-offs and implementation paths in each pinned revision |
| `src/content/labs.ts` and `src/lib/experiments.ts` | Experiment catalog, BM25, concept vectors, rank fusion, index weights and travel models |
| `src/content/activity.json` | Dated commits and file counts for the three featured repositories |
| `src/lib/scene.ts` | Chart projection, geometry and renderers |
| `src/content/cases.ts` | Six guest excerpts, source line numbers and keyword matching |
| `src/content/districts.json` | Modelled data for the district map and score verification |
| `src/app/globals.css`, `design.css`, `studio.css`, `demos.css` | Page layout, theme tokens, responsive rules and interactive examples |
| `public/portrait.webp` | Approved headshot for the About page |
| `public/figures/` | Original data figures and labeled architecture illustrations |
| `public/screens/` | Local demo screenshots in WebP, with compact cover sizes |
| `public/social/` | Share images, regenerated with `npm run render:social` |

The rural healthcare figures use the centroids and gap indices in the project’s [district summary](https://github.com/Har-dik25/Rural-Healthcare-Access-Gap/blob/0fe1e1a0a071dfbd6b3588aa5fdf0eef85dc5538/data/processed/district_summary.csv). The map colors change at index values 30, 50 and 70. The surface shows relative observation density on the infrastructure/staffing score plane, smoothed with a Gaussian kernel. Coordinates and several inputs in the upstream dataset are modelled.

The two Samvidhan AI screenshots show its guest interface at revision `67edffe`. The local capture build restored missing Framer Motion imports in the layout, comparator and graph. The MediNote screenshots show the built-in example note in the MediMate frontend at revision `d534e52`, using a synthetic transcript. Both demos show client-side workflows. Their screenshots provide no model benchmarks.

## Interactive examples

The district map plots all 640 records. The homepage links to three of them using the `district` query parameter. The compact dataset preserves district code, district name, state, latitude, longitude, overall score, staffing score, infrastructure score, then the five component scores in SQL weight order (doctor gap, facility density, travel, vacancy, quality). Run `npm run render:surface` after updating the dataset to regenerate the projected chart and pin coordinates. Then run `npm run render:social`. The build recalculates all three indices from the exported components and checks their one-decimal rounding tolerance.

`travel.json` contains district code, road distance in kilometres and travel time in minutes in the same published order. Each of five splits holds out every fifth row, starting with offsets 0 through 4. The comparison fits a mean baseline, ordinary least squares and seven-nearest-neighbor regression on 512 rows and reports errors on the other 128. Run `node scripts/check-experiments.mjs` to reproduce split 1 and test all five splits. Modelled data can encode the generator’s assumptions. The results do not establish performance on real trips.

The dashboard snapshot uses the commits attributed by GitHub to Har-dik25 on the default branch of each featured repository, up to the revision pinned in `studies.ts`. To refresh it, review those revisions, update each list of UTC date and SHA pairs in newest-first order, and recount Python, JavaScript (including JSX), SQL, CSS and HTML files in the corresponding recursive Git trees. Check the displayed date and month range. File totals include collaborators. The build checks the snapshot heads against the case-study revisions.

Samvidhan searches selected guest excerpts by keyword and links to the relevant lines of the pinned project source. The playground also compares BM25, cosine similarity on eight hand-built concept axes and reciprocal rank fusion with k = 60. The original embedding backend runs separately. MediNote uses a fictional conversation and a preset draft with a deliberate date error. The draft lives only in component state. Neither example calls a hosted model. With JavaScript disabled, project images, technical steps, articles and source links remain available.

To change a featured project, update the inventory, study, demo copy, note and corresponding component in `src/components/study-demo.tsx`. Regenerate the social images. Content and export checks catch duplicate slugs, missing covers, broken local URLs and base-path mistakes. The archive can keep an unavailable project with `repositoryAvailable: false`.

## Reproduce the additional case studies

The project index is in `src/content/projects.ts`. `featuredOrder` selects the original three projects for the homepage, dashboard and recorded tours. The other five use `caseStudy` and `src/content/portfolio.ts`. Each source revision, focus area, example and discussion question is recorded there. Keep the eight note-to-project associations, screenshots, metadata and sources current. When changing a pinned revision, check the links in the skill browser as well.

- The Zippto chart uses the weekly order differences, 95% intervals and eight-week means in [experiment.csv](https://github.com/Har-dik25/zippto-night-owl-analytics/blob/b7803361daac5ebdfa65fdcc6fc69e0f894ca568/results/experiment.csv). The arrays in `src/content/experiments.json` start with the free arm mean, paid arm mean and difference per assigned customer. Weekly rows also include the lower and upper bounds. The chart scales order counts by 1,000.
- The appointment demo uses only the four aggregate counts from [the final test report](https://github.com/Har-dik25/Hospital-Appointment-No-Show-Prediction/blob/3adbbdc800c04d8c5e4f92979b9b4020c1800eeb/reports/metrics/final_test_evaluation.md). The test covers Vitória, Brazil in June 2016. The demo recalculates recall and precision for a fixed threshold.
- The solar example uses the first 168 hourly `ssrd` values in [the north file](https://github.com/LeviAckermanZ9/solar-power-generation-forecasting/blob/96250cf00b6b86e7a429bcdf9c2a8c17d3f608b7/model/data/north/era5_raw_merged_north.csv). It predicts that input with the previous day or the prior-day average for each hour. It retains the two readings of −2 for inspection. The separate ensemble metrics come from the project configuration. Generation forecasts could not be reproduced from the available artifacts.
- The [TruthLens attention example](https://github.com/Har-dik25/Fake-News-Detection-System/blob/ab403bdced0a7664f1cd4ade4f24337272e6589d/src/bilstm_attention.py) uses scalar identity projections and a short sequence to demonstrate pooling. No trained classifier runs in this portfolio.
- The [OCR Studio cutoff](https://github.com/Har-dik25/OCR-Studio-Offline-Image-to-JSON-Web-App/blob/1f4ff22ee850d4a56b12de221a514b01a3ca0c28/app.py#L18-L33) is replayed at three settings. Run `node scripts/ocr-fixtures.mjs` with `OCR_TOOLS` set to a separate tools directory containing `tesseract.js@7.0.0` and `@tesseract.js-data/eng@1.0.0`. The generator uses sharp to rasterize the two test documents and Tesseract to export six results to `src/content/ocr.json`. Keep the font available and review any differences before committing generated data.
- To refresh the downloadable document, set `BROWSER_TOOLS` to a tools directory with `playwright-core` installed and `CHROME_PATH` to a local Chrome executable. Run `node scripts/render-portfolio.mjs`. It checks the page count and detects content that would overlap the footer.
- These generators are optional maintenance tools. The checked-in outputs ship in the static site. `npm run check:content` validates media, sample calculations and focus mappings during ordinary builds. `npm run render:social` refreshes the cover images for projects and role pages. New project artwork lives in `public/figures`.

## Hosting

Production builds default to `/PortFolio`. Set `NEXT_PUBLIC_BASE_PATH` to an empty string for a root-hosted site. Set `NEXT_PUBLIC_SITE_ORIGIN` to the intended HTTPS origin when changing domains. Apply these values at build time so the sitemap, canonical URLs, share images and public assets agree.

The Pages workflow installs the lockfile, runs lint and TypeScript, builds and validates the export, then uploads `out/` through the official Pages actions. In a Git checkout, deployment is triggered by a push to `main` or a manual dispatch. Review the site and owner-supplied content before triggering publication.

The local uploads directory, nested legacy site, environment file and database stay outside the export. Only a web copy of the selected headshot is included from the uploads. The résumé choices link to the two PDFs already published in Hardik’s GitHub profile repository. No application server or database is needed for visitors.
