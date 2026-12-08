# 0.3.0 — Art-first redesign
- Separate real-artwork studio, artwork-specific title/body/tip/footer slots, image import and IndexedDB persistence.
- Keep basic 500 generated combinations in archive; do not count them as unique artwork.
- Real artwork pack is supplied separately; optional public/art-pack.json auto-load.
- Persian Vazirmatn local bundle, exact-size export and aspect-preserving artwork rendering.
- Unit tests for pack validation and ranking. Browser visual QA pending.

# 0.2.0
- 500 generated variants: 20 families × 5 arrangements × 5 geometry settings.
- Library pagination, filters, search and favorites; smaller preview canvases.
- Keyword recommendations and content advice; overflow and footer checks.
- Automatic Pages deployment on main push.
- Browser QA and CI status must be verified separately.

# 0.1.0 — MVP initial
- React/TypeScript/Vite scaffold, responsive RTL UI.
- 25 initial variations in 5 layout families, 10 rule-ranked suggestions.
- Canvas rendering, crown mark, four output sizes, PNG/JPEG, overflow guard and local draft storage.
- 8 in-memory assertions passed for engine functions during authoring. Node CI and browser rendering not verified yet.
- Not yet implemented: 500 final templates, packaged fonts, semantic local AI, editor layers, batch, carousel, IndexedDB, private server and cross-device sync.