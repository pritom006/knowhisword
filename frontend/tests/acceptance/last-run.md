# Launch acceptance results

Run against http://localhost:3100 on 2026-12-14T09:32:20.978Z.

**46 of 46 checks passed.**


## Navigation: Book > Chapter > Verse

| Check | Result |
| --- | --- |
| Book list has all 66 books in canonical order | Pass |
| Chapter and verse stay disabled until their parent is chosen | Pass |
| Only real chapters and verses are offered (Psalm 117 has 2 verses, Jude 1 chapter) | Pass |
| Changing the book resets chapter and verse | Pass |
| “Read & Understand” loads the exact verse chosen | Pass |
| The whole selection works by keyboard alone | Pass |
| Verse page opens with the dropdowns preselected | Pass |
| Impossible references return 404 | Pass |
| There is no search anywhere (out of scope) | Pass |

## Content

| Check | Result |
| --- | --- |
| Scripture is the WEB text, verbatim | Pass |
| Every published verse lists all four explanation layers in order | Pass |
| Unpublished verses show Scripture and a clear “on their way” message | Pass |
| Content still in review is never shown, even to premium | Pass |

## Free access

| Check | Result |
| --- | --- |
| Visitors read Scripture; the simple explanation asks them to register | Pass |
| Registering returns the reader to the same verse, now with the simple explanation | Pass |
| Signing in returns the reader to the same verse | Pass |
| Free members read the simple explanation, with the upgrade prompt directly below it | Pass |
| Registration form explains its errors | Pass |

## Premium access and content security

| Check | Result |
| --- | --- |
| Premium members see every layer and no prompts | Pass |
| HTML sent to a visitor contains only what they may read (8 verses) | Pass |
| HTML sent to a free contains only what they may read (8 verses) | Pass |
| HTML sent to a lapsed subscriber contains only what they may read (8 verses) | Pass |
| Verse API filters by entitlement and is never cached publicly | Pass |
| A forged session cookie is treated as a visitor | Pass |

## Billing

| Check | Result |
| --- | --- |
| Pricing shows £0.99 monthly and £9.99 annual, annual marked best value | Pass |
| Checkout shows renewal and cancellation terms and needs consent before payment | Pass |
| Upgrade journey: free member on a verse pays and lands back on that verse with every layer | Pass |
| A declined card leaves the member on free with a way to retry | Pass |
| Visitors who pick a plan register first, then continue to checkout | Pass |
| Cancelling keeps premium until the period ends | Pass |
| A lapsed subscription falls back to free | Pass |

## SEO

| Check | Result |
| --- | --- |
| Verse pages have unique titles, descriptions and self canonicals | Pass |
| Verse pages are server-rendered (Scripture and heading present without JavaScript) | Pass |
| Sitemap lists published verses only | Pass |
| Verses without explanations are noindex; private areas are disallowed | Pass |
| Demo builds ask search engines not to index; launch builds don't | Pass |

## Mobile and accessibility

| Check | Result |
| --- | --- |
| No sideways scrolling at 360px on key pages | Pass |
| Mobile menu opens and lists the main links | Pass |
| Each page has one h1, a language, a skip link and labelled controls | Pass |
| Keyboard focus is visible | Pass |

## Admin and operations

| Check | Result |
| --- | --- |
| Admin is closed to visitors and members | Pass |
| Account pages send signed-out readers to sign in, keeping their place | Pass |
| Admin can reach import, validation report, content and membership pages | Pass |
| Privacy, terms and contact pages exist; contact form validates | Pass |
| Security headers are sent | Pass |
| No browser errors on the pages visited | Pass |
