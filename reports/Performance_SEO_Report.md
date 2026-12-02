# Performance and SEO Report

**Website:** Alexander Magallanes — Personal Portfolio  
**Test date:** December 1, 2026  
**Browser / device:** Google Chrome; Lighthouse Desktop and Mobile configurations  
**Page tested:** Local development server (`http://127.0.0.1:2222/alexander_portfolio/index.html`)

## Lighthouse results

| Category | Mobile score | Desktop score |
|---|---:|---:|
| Performance | 92 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 96 |
| SEO | 100 | 100 |

The SEO score reached 100 after the Reader Mode browser extension was disabled. The earlier SEO audit had flagged two generic “Learn more” links associated with that extension, rather than links authored in this portfolio.

## SEO checks
- [x] Descriptive page title
- [x] Meta description
- [x] Semantic section headings and landmarks
- [x] Descriptive link text for primary actions
- [x] Added a JPG favicon and linked it from `index.html`
- [ ] Confirm published page is indexed / inspect page metadata after deployment

## Image and loading checks
- The current site does not depend on profile or project photos.
- The required wireframes are supplied as JPG files in `wireframes/`.
- The site favicon is `images/favicon.jpg`.
- If photos are added later, use `.jpg` / `.jpeg`, compress them, include meaningful alt text, and lazy-load below-the-fold images.

## Optimization identified and action taken
The Best Practices audit scored 96 on both Desktop and Mobile. Lighthouse reported a browser console error because the browser requested `/favicon.ico` and received a 404 response. The project did not contain a favicon reference or favicon file. A small `images/favicon.jpg` matching the site's AM branding has now been added, and `index.html` references it using a `rel="icon"` link.

**Retest required:** Run Lighthouse again after this change to confirm whether the Best Practices score improves and verify that the favicon 404 no longer appears. The scores in the table above are the scores reported before this favicon fix (except SEO, which was rerun after disabling the Reader Mode extension). Do not report a new score until the retest is complete.

## Evidence
Save screenshots or exported Lighthouse reports for both Desktop and Mobile in this folder, then list their filenames here.

> Scores above are based on the user's reported Lighthouse results. The favicon fix has been added, but its effect on the Best Practices score has not yet been verified.
