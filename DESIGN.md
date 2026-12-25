# JMD.media Design Standards

_Updated 2026-12-25T11:25-08:00 Pacific | Claude | For Pure and Josh | Look West: the “2027 El Niño Guide” link in About and the place-and-year line in the enlarged view_

_Updated 2026-11-30T09:55-08:00 Pacific | Swami D | For Pure and Josh_

JMD.media is a photography site built around looking closely. These standards preserve an image-led experience as new galleries are added. They separate the agreed direction from implementation recommendations and decisions still open. Updated 4 November 2026.

# Agreed design direction

## Brand and gallery structure

- Use **JMD.media** as the site brand and **Look Up!** as its expressive line. Keep the exclamation mark; capitalization and an elegant typographic treatment remain under review, so all caps is not required. Show the actual ink/light logo assets visibly in the header, using the appropriate version for the background.
- Keep the brand distinct from a gallery title. The current gallery is **Life Might Surprise You**.
- Each future gallery has its own title, chosen featured photograph, and collection. The design must accommodate more galleries without making the current presentation feel like an empty directory.
- Keep all **27 photographs** in the current collection. Do not announce the total photograph count in the public interface; individual image numbers remain.
- **At the edge** is the current featured photograph. It is **number 1** in the collection and appears only once on the page as the opening image. The wall below continues with photographs 2–27, without repeating the first image. It also supplies the gallery share image. Preserve the relative order of the other photographs. Reference its stable image identifier or asset rather than its changing position.

## Image hierarchy and gallery wall

The photographs lead. Present the collection as a gallery wall with restrained framing and quiet interface elements. Keep one photograph per row on phones and narrower viewports. The 21 November review permits a two-column wall on wide screens when each complete image remains generous and legible; this supersedes the earlier desktop prohibition. The current preview starts two columns at 1280 CSS pixels. Keep the featured image full-width and preserve the collection order and every photograph’s aspect ratio. Keep titles and other text subtle but legible. Avoid large text panels, oversized captions, or decorative structures that compete with the work. Place a tiny, subtle title and number beneath each wall image, with readable contrast.

The hero is an introduction to the gallery, not a substitute for browsing the collection. Preserve the character of each photograph and use its orientation intentionally rather than forcing every image into the same shape. The opening sequence is JMD.media, Look Up!, Life Might Surprise You, the featured photograph, then the wall. Do not add introductory prose or a category table of contents. Make the featured section clearly identifiable with a modest “Featured photograph” label and its title left-aligned. Use an intentional boundary and spacing before the collection; overly subtle rules alone are insufficient.

## Photo viewer and writing

Clicking or tapping any photograph enlarges it in the full photo viewer. Preserve its aspect ratio and maximize the photograph in the available viewing area. Sequential browsing and returning to the wall should be intuitive, with minimal buttons and no instructional copy.

Preserve the photo size that worked well in the user’s actual iPhone review. Reclaim unused space below the image to show its number, title, and short description in the same visible viewport without scrolling where possible. Leave room for an optional short Josh note below the photo. Keep all text off-image; do not automatically reduce the photograph to make text fit. Use tight, concise line-height and margins rather than wasteful gaps. On iPhone 17 Pro Max, the two-line Window Light description should fit with its number and title in view without reducing the existing image size or overlaying text. Retain practical scrolling fallback for longer notes.

Longer copy, smaller screens, orientation, browser controls, and larger text settings can require scrolling. Use scrolling as the fallback when necessary rather than promising every amount of text will fit on every device. This supersedes the earlier default of placing details below the fold.

Descriptions identify or explain the work. Optional personal annotations are Josh’s first-person voice and should remain distinct from descriptive text. Do not invent personal memories, motives, experiences, atmospheric filler, or unsupported geographic claims. Preserve approved bio copy and captions. An image can stand without an annotation.

## Approved About copy

Josh Daynard photographs the character in living things, familiar places and beautiful machines. His work moves between intimate nature studies, expansive skies and unguarded human moments, following light and curiosity rather than a single category.

Preserve this copy without an appended location.

## Navigation and contact

Use only two content menu destinations: **About** and **Inquiries**. Treat the theme switch as a quiet utility, not another content destination. Instagram can live within About or contact information. Do not add category navigation, a table of contents, or a section-navigation replacement above the photographs. The opening flows directly into the image wall.

Keep all links free of underlines, including on hover, focus, and the active page. Set text links in a distinct color with sufficient contrast against both the page background and adjacent text in light and dark themes. Use each social platform’s standard icon with an accessible link name. Keep keyboard focus visible.

About is a separate page that opens in the same tab, not a modal or a section at the bottom of the image wall. Use the approved bio and the temporary portrait. Provide a clear return to the gallery that preserves scroll position and gallery context. Browser Back and Forward and direct links should behave sensibly.

About also offers the same private contact form without a visible email address. Iris is paused on the public gallery; the source code is retained for possible reuse. Inquiries is its own simple page with a general, open invitation to contact Josh for any reason. Preserve Instagram. Never display Josh’s email address. Route inquiries privately through a server-side form or server-side configuration, keeping the raw recipient out of public client code wherever practical. Do not embed the email address in this shareable specification.

Use the same header and same-tab gallery return behavior as About, preserving scroll position and gallery context with sensible browser Back, Forward, and direct links. Existing public repository history may retain an earlier address, so removing it from the current site does not guarantee secrecy.

Do not use print-focused wording or present sales, prices, checkout, or payments in this version. This general-contact direction supersedes earlier print-inquiry planning. Any future selling experience is a separate decision.

## Devices and themes

Phones remain one photograph per row in portrait and landscape. The current preview keeps a single column below 1280 CSS pixels and uses two columns from 1280px upward, with a maximum wall width of 1680px and generous gaps. Preserve aspect ratios without cropping or stretching. The featured image remains full-width. This is a reviewable wide-screen layout, not a change to the phone gallery’s sizing.

Support device theme choices without making the theme interface compete with the photographs. Text, controls, logos, and viewer surfaces need to remain clear in each supported appearance.

## Share card

**21 November 2026 clarification:** For this first gallery, the visible card wording is only **JMD.media · LOOK UP!**, using a spaced separator. Keep the featured photograph prominent, but omit its title and the campaign slogan from card text. Naming galleries on the card is a later decision. Do not add a Share Gallery button. The recipient app controls the surrounding typography and final spacing.

The share card is image-dominant and uses **At the edge** for the current gallery. Brand and gallery identification should be secondary to the photograph. Future galleries should use their own chosen featured image. Use only a neutral charcoal or the site’s white/light-neutral background. Never use a green card background or apply a green tint. Green that naturally appears within the photograph is fine. This card palette does not force the site into light mode: retain device preference and the theme switch. Josh’s approval of the final card remains pending. Do not put a logo on the share card: no logo overlay or logo panel. Keep At the edge photo-dominant and put branding in share metadata. Photo impact is paramount.

The site controls its share image and metadata, but recipient apps choose the card layout, crop, image size, and whether a preview appears. Judge the source image on its own and test actual previews where possible. Do not promise identical rendering in every messaging or social app.

# Current typography

The current source assigns **Newsreader** to display typography, **Hanken Grotesk** to body text, and **IBM Plex Mono** to utility text. These are the working type families, not a newly approved replacement font system.

Use display type for gallery identity and selected titles, body type for readable explanatory copy, and monospaced type sparingly for navigation or small utility labels. Small type must remain readable; quiet does not mean faint or tiny.

Implementation reference: the current redesign’s index.html loads these three families and defines the display, body, and mono variables. Font weights, final sizes, line heights, and spacing remain subject to visual testing.

# Current color palette

These values are the current prototype palette, verified in the redesign source on 4 November 2026. They are a starting point for implementation, not final approved brand colors. Keep neutral surfaces and subdued interface color so photographs retain visual priority. Check contrast in actual contexts before release.

| Role | Light | Dark |
| --- | --- | --- |
| Page background | #E9EBED | #121417 |
| Raised surface | #F4F5F6 | #1A1D21 |
| Primary text | #16181B | #EBE8E3 |
| Secondary text | #5B6068 | #92959B |
| Rule or border | #CFD3D8 | #2B2F34 |
| Accent | #A4502B | #D98A62 |
| Viewer scrim | rgba(233,235,237,0.97) | rgba(8,9,11,0.96) |

Use the accent sparingly for focus or small details. Do not recolor the photographs to match the interface. Changing this palette requires updating the source tokens and this reference together.

# Recommended implementation criteria

These criteria translate the design direction into testable behavior. They are implementation recommendations rather than additional editorial or brand decisions.

- **Viewer:** preserve the complete photograph with a contain-style fit and retain the image size approved in the actual iPhone review. Keep previous, next, and close controls minimal and discoverable in a fixed position relative to the viewport. Previous/next targets must not move when photo orientation, size, or caption length changes. Reserve space above the controls so they do not cover the photograph or last caption lines. Support keyboard and touch browsing without instructional text or dependence on hidden gestures. Reclaim unused space for short off-image details in the same viewport where possible; do not automatically shrink the image. Allow scrolling when content or device constraints require it. Restore the visitor’s place on closing.
- **Accessibility:** maintain readable contrast, visible keyboard focus, meaningful image text alternatives, and sufficiently large touch targets. Do not make important controls hover-only. Respect reduced-motion settings.
- **Responsive layout:** verify one column on phone portrait/landscape and all widths below 1280px; verify two columns on wide screens from 1280px upward. Check the transition, mixed photo orientations, complete images, original order, and no overflow. Preserve the phone gallery and full-width featured photograph.
- **Themes:** offer System, Light, and Dark behavior, remember an explicit choice, and follow the device appearance in System mode. Exact labels and control treatment can remain discreet.
- **Image delivery:** use responsive image sizes, reserve image dimensions to prevent layout jumps, and prioritize the featured image while loading later gallery images efficiently.
- **Gallery data:** represent each gallery with a stable identifier, title, featured-image reference, ordered collection, and share metadata. Reuse each photograph’s record across hero and collection so titles, descriptions, and annotations do not drift.
- **Share metadata:** provide a reachable social image and the first-gallery card wording **JMD.media · LOOK UP!** without a photograph title or campaign slogan. Keep the photograph’s main subject safe under common crops. Validate both fetched metadata and actual app behavior when available.

# Open decisions and provisional details

- **Watermark:** undecided. Do not treat a watermark’s presence, absence, position, or opacity as approved. Keep original photographs intact so either choice remains possible.
- **Exact visual values:** final gaps, type sizes, palette values, breakpoints, hero proportions, and share-card composition still need review. Existing prototype values are not permanent standards.
- **Footer:** keep only a minimal copyright treatment; do not repeat Look Up! in the footer. The copyright owner and exact ownership wording remain undecided. Proposed wording is “© 2026 Josh Daynard,” subject to confirming ownership and that 2026 is the gallery compilation’s first-publication year. That year would not assert that every photograph was first published in 2026. [17 USC 401](https://www.copyright.gov/title17/92chap4.html) describes notice using the copyright symbol, first-publication year, and owner.
- **Future galleries and access:** make it easy to add named galleries with their own featured images and collections. Some may later be hidden/unlisted or password-protected. Hiding a gallery from the index or search is not security. Real password protection requires server-side access enforcement for both pages and image assets; public GitHub or static image URLs are unsuitable for private originals. Discovery layout, authorization approach, and exact scope remain undecided. Do not implement restricted access now. Keep the current two-destination content menu unless that direction changes.
- **Editorial content:** future gallery names, featured images, sequence, descriptions, and Josh’s annotations are chosen per gallery.
- **Commerce:** any later selling experience is a separate decision, not part of the current scope.
- **Future inquiry email:** plan a configurable address or alias at JMD.media; the exact address is undecided. This intermediary should receive and filter inquiries before optional forwarding to Josh’s iCloud inbox. It must be possible to change or disable the alias. This is not set up yet and does not guarantee that all spam will be stopped. No DNS or mail configuration is part of the current work. Timing is tentative, possibly about a month away, and no setup has been scheduled.

# Review before release

- Confirm JMD.media, Look Up!, and Life Might Surprise You have distinct roles and correct spelling. Verify the chosen typography without assuming all caps.
- Confirm all 27 current photographs are present exactly once on the page, with At the edge first; all 27 remain in viewer navigation.
- Inspect the image wall, viewer, About, and Inquiries on phone, iPad mini, and desktop, including tablet rotation.
- Check light, dark, and system behavior; keyboard focus; touch controls; long descriptions; and reduced motion.
- Confirm descriptions and annotations remain off-image, and personal annotations accurately reflect Josh’s words.
- Check the share image and metadata, then inspect recipient-app previews without assuming consistent rendering.
- Record the watermark decision before calling its treatment final.
- Keep future-gallery support intact and avoid adding unapproved store or payment features.


# Live preview refinement · 12 November 2026

- Header: rarely or never changes.
- Brand tagline: **Look Up!**, almost never changes. Its existing title case and exclamation mark remain. Use subtle tracking (`.015em`) and a small optical gap (`.025em`) between the two o letters.
- Campaign slogan: **Light, Unscripted**, capital L and U, comma, no final period. Replaces Life Might Surprise You and may change seasonally or yearly.
- Featured picture title: changes with each gallery; currently **At the edge**. The featured photograph and all 27 photographs remain unchanged. The featured label remains modest; the image now opens the collection once, with no repeat in the wall.
- The stable internal gallery ID remains unchanged to preserve compatibility.


## 21 November 2026 review: responsive wall and fixed viewer navigation

The earlier one-photo-per-row rule remains mandatory on phones. The owner now permits paired photographs on sufficiently wide screens; the current preview uses a 1280px breakpoint, without changing photo order, aspect ratios, the featured image, or phone image sizing. Previous/next and Close stay anchored at the viewer’s bottom-right safe area regardless of photograph dimensions. Long captions may scroll while controls remain in place. Simulated viewport checks must be distinguished from physical-device review.


## 21 November 2026 decision: a single opening photograph

Two viewers interpreted the repeated featured photograph as an accidental duplicate. Use the selected featured photograph as collection item 1 and the full-width opening image, without repeating it below. All 27 photographs remain available, and the other 26 retain their relative order. Keep the selected photograph as the share image, with card wording limited to JMD.media · LOOK UP! The earlier instruction to show the featured photograph twice and place it eighth is superseded.

## November 27 logo update

The gallery, About and Inquiries headers use the supplied telescope and star above the JMD MEDIA and LOOK UP lettering. Preserve the complete artwork at its original aspect ratio. The dark theme uses the same silhouette in warm white.

## Approved logo lock (27 November 2026)

Christine and Josh approved the exact telescope-and-star mark shown in the Vercel gallery preview. Preserve its artwork, proportions, and existing theme variants: `logo-ink.png` for light backgrounds and `logo-light.png` for dark backgrounds. The same asset bytes were verified on both the gallery-wall and Josh-copy preview URLs. Do not redraw or replace this mark without a new design decision.

- `logo-ink.png` SHA-256: `f6bb76263847823c689cbf05d6d2d19e9ffbc4682555e99ed5a629cd656d3386`
- `logo-light.png` SHA-256: `1f7439f39673010b6218444938903f5fc485a2e24d0ede7e119f121a77ceb728`


## 25 December 2026: Look West link and place-and-year line

_2026-12-25T11:25-08:00 Pacific | Claude | For Pure and Josh_

Pure asked for both changes, and Josh agrees with the idea. Look West (https://look-out-six.vercel.app/) is an adjacent world to JMD.media with its own colour, an orange: `#aa4f16` on light backgrounds and `#d98f4e` on dark, held in the `--west` token in `styles.css`. JMD.media uses that orange in these two places only. Every other link stays blue.

- **About:** one small, plain link reading **2027 El Niño Guide**, placed after the coast paragraph. It opens Look West in the same tab. It is not a menu destination, so the content menu remains About and Inquiries.
- **Enlarged view:** a photograph tied to the coast and its weather can carry an optional `place` and `year` in `gallery-data.js`. The viewer shows them as one small orange line under the caption, for example “Rio Del Mar, Aptos · 2018”. The gallery wall does not change. A photograph without a place shows no line and reserves no space for one. Previous, next and close stay fixed, as before.

Current lines, from Josh and Pure:

| Photograph | Line |
| --- | --- |
| At the edge | Steamer Lane, Santa Cruz · 2025 |
| Between the lines | Rio Del Mar, Aptos · 2018 |
| As above | Capitola · 2026 |
| Through the Cement Ship | Aptos, looking to Capitola · 2017 |

Aptos is the umbrella name, and Rio Del Mar is the area within it. Place and year are facts, not notes: keep `note` for Josh’s own words, and add a place only when Josh or Pure supplies it.

Published from the branch `claude/project-thread-62litc`, which continues from the 5 December analytics release (`a28c975`). Start the next release from the commit production is running, so these changes carry forward.
