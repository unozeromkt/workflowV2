# WApp24 landing

Route: `/productos/wapp24`.

## Sources and content decisions

- User-supplied `WApp24_Landing_Brief.md` and five screenshots, December 4, 2026.
- Installation destination: https://www.bitrix24.es/apps/app/workflow.whatsapp_integration/
- The public Marketplace listing was checked and is active, but its pricing is older than the supplied brief. The landing follows the brief's **per-portal** prices: Meta API $50/month, QR Web $60/month; quarterly 10% discount and annual 20% discount.
- Quarterly totals: Meta $135, QR $162. Annual totals: Meta $480, QR $576. The billing selector displays both the monthly equivalent and the total charged.
- The unidentified $20 badge and unconditional “gratis como socio” from the subscription screenshot are not published. Agreement inclusion is conditional. No combined-mode price or inclusion of Meta usage fees is asserted.
- Customer service happens in **Bitrix24 Contact Center**. WApp24's separate Conversations screen is marked upcoming in the supplied app screenshot and is not promoted as an available inbox.
- Campaigns are explicitly associated with Meta Cloud API and approved templates. Responses and button clicks are qualified by availability.
- The metrics assistant explains operational indicators; it is not described as an autonomous customer-service agent.
- The user subsequently supplied `WApp24_explainer_ES_16x9.mp4`. The hero now shows that video with a frame extracted as its poster; the connection screenshot remains in the gallery.
- Support: `soporte@weareworkflow.com`.

## Design and implementation

The approved AIBot24 landing supplies the Archivo typography, ink backgrounds, spacing, product frames, curve dividers and interaction patterns. WApp24 adds green/cyan brand colors, connection diagrams, an explicitly illustrative human conversation, QR/API comparison, campaign demonstration and a portrait metrics assistant.

`ProductGallery`, `ProductMockup` and `MarketplaceLink` accept product identity props while keeping their AIBot24 defaults. The optional compact gallery height is enabled only for WApp24. Native radio inputs implement billing periods. Native details implement FAQs; the existing native dialog implements image enlargement with Escape and focus restoration. Marketplace links expose product, language and section data attributes without adding a tracking service.

The hero reuses AIBot24's `HeroVideo`, including its borderless 16:9 frame, translucent play button, concentric animated rings, animation pause control and reduced-motion behavior. Its optional `productName` prop names WApp24 in accessible labels while preserving the AIBot24 default. Playback starts only on user action, uses inline native controls and keeps `preload="none"`. The video has Spanish narration and an English WebVTT subtitle track, enabled by default on the English landing page.

Design reference reviewed: [Pricing Interval, PrequelUI Animate](https://21st.dev/r/infiniterraetincelle/pricing-interval). Its compact billing-selector structure informed the layout; the implementation uses native radios and the repository's CSS modules, without adding animation dependencies. Modern Web Guidance CSS architecture and accessibility guidelines were reviewed.

The Workflow header and footer now link to both products. Workflow's general chrome is hidden on the two dedicated landing routes. The static-export route list includes WApp24.

## Assets

The product screenshots are WebP in `public/products/wapp24`, totaling about 548 KB:

| File | Dimensions | Treatment |
| --- | --- | --- |
| connections.webp | 2000 × 906 | Original product content, resized/encoded |
| metrics.webp | 2000 × 1120 | Original product content, resized/encoded |
| campaigns-demo.webp | 1683 × 934 | Company/phone replaced by Empresa Demo |
| campaign-builder-demo.webp | 1644 × 957 | Financial advertising replaced with a generic quotation follow-up |
| metrics-analyst.webp | 1122 × 1402 | Isolated portrait derivative of the analyst panel |
| explainer-es.mp4 | 1920 × 1080 | User-supplied 75-second video, H.264/AAC, 30 fps, 9.12 MiB; original preserved with faststart already enabled |
| explainer-poster.jpg | 1920 × 1080 | Frame extracted at 30 seconds; 121 KB |

Edited assets are illustrative derivatives generated from the supplied screenshots, not pixel-identical originals. The UI labels the gallery as illustrative. Operational figures are not used as performance claims. The subscription screenshot is not published.

## Verification

- Targeted ESLint on affected TS/TSX files.
- Vercel production build: `NITRO_PRESET=vercel npx vite build`.
- Existing rendered HTML suite: `npm test` — 4 tests passed.
- Browser inspection at 1366 × 900, 768 × 1024, 390 × 844 and 320 × 740. No page-level horizontal overflow.
- Desktop gallery controls and whole images fit together; mobile uses the existing native screen selector. Next/previous, direct selection, enlargement, original-size zoom, Escape and focus restoration checked.
- Monthly, quarterly and annual totals checked, including native keyboard arrow navigation and visible focus.
- FAQ expansion, Workflow mobile menu, product links and hidden general chrome checked.
- AIBot24 hero, video source, original colors and gallery navigation checked after shared-component changes.
- No browser console errors observed in the reviewed flows.

Local review images and asset-edit manifests are in ignored `outputs/wapp24/`.

### Hero video update

- Targeted ESLint and the Vercel production build passed.
- Inspected the rendered hero at 1366 × 900 and 390 × 844, with no horizontal overflow and a complete 16:9 video frame.
- Verified desktop Enter-to-play, focus transfer to native video controls, Space-to-pause, mobile click-to-play, advancing playback time and absence of media errors.
- Verified that all three concentric rings stop when animation is paused and that the control offers reactivation. Reduced-motion styling remains unchanged from AIBot24.
