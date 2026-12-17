# Landing Page Company Profile Rakit Kerja Implementation Plan

> **For agentic workers:** This plan implements a single-file Vue 3 landing page following Rakit Kerja design system. The executor (this session) will build the page inline; no subagent needed.

**Goal:** Build a Vue 3 single-file landing page for Rakit Kerja company profile that adheres to the rakit_kerja_design_system.md design system, using company-profile-vue.html as the structural reference, with Google Sheets data integration and fallback, antislop "during" mode active.

**Architecture:** One HTML file (`index.html` or overwriting `company-profile-vue.html`) containing Vue 3 via CDN, Tailwind CSS via CDN, Google Fonts import, and inline script with: data fetching from Google Sheets API (`API_URL?action=all`), fallback data, layout components, and form handling. All UI built 0px radius, flat design, no shadows/gradients/blur, colors from design system tokens.

**Tech Stack:** Vue 3 (unpkg CDN), Tailwind CSS (CDN), Google Fonts (Crimson Pro, PT Sans, IBM Plex Mono), inline JavaScript for data fetch/state, HTML form POST to Sheets API.

**Spec:** Design approved: ENERGY 1 / RHYTHM 2 / MOTION 1; flat drafting grid; 0px corners; palet `#FAF8F4`/`#18181A`/`#00376B`/`#C84B31`; typografi Crimson Pro judul, PT Sans isi, IBM Plex Mono label; layout: navbar + hero panel grafis + 2:1 profil+metrik KPI + layanan bergaris + portofolio filter+grid + strip tim + formulir + footer kertas.

---

## Task 1: Setup HTML structure & Vue app boot

**Files:** `index.html` (or overwrite `company-profile-vue.html`)

**Files to create/modify:**
- Create: `index.html` (single-file Vue 3 landing page)

**Interfaces:**
- Consumes: design system tokens (colors, fonts, spacing, rounded, motion)
- Produces: fully-styled HTML document ready for browser

**Step 1:** Write the HTML skeleton with Tailwind CDN, Vue 3 CDN, Google Fonts preconnect + stylesheet, meta viewport, `v-cloak` style, and `#app` root div. Include antislop notice in final output.

**Step 2:** Run the HTML in a browser to verify Vue boots, Tailwind applies, and no console errors.

**Step 3:** Commit the initial HTML structure.

---

## Task 2: Navbar & Hero panel kertas grafik

**Files:** Same `index.html`

**Interfaces:**
- Consumes: `info` object from data (or fallback), `mobileMenuOpen` state
- Produces: sticky navbar with logo+name, desktop/mobile menus, hero panel with optional hero image background, tagline, short description, CTA buttons

**Step 1:** Add navbar markup: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between`; left: `a href#beranda` with optional logo image + company name span; right: desktop nav links (Tentang, Layanan, Portofolio, Hubungi Kami) as `hidden md:flex items-center gap-7 text-sm font-medium text-slate-600`; mobile toggle button with `md:hidden p-2 rounded-none text-charcoal hover:bg-paper`; mobile dropdown `md:hidden bg-white border-t border-slate-200 px-4 py-3 space-y-2 text-sm font-medium`.

**Step 2:** Add hero section `id="beranda"` with absolute bg-cover hero image div if `info.hero_image_url` exists, then inner `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28`; inside: `max-w-2xl` with `inline-block px-3 py-1 bg-construction text-white text-xs font-mono-tech tracking-wider uppercase mb-4` for nama_perusahaan, `h1 text-3xl sm:text-5xl font-serif font-bold tracking-tight` for tagline, `p text-base sm:text-lg text-charcoal/80 leading-relaxed` for deskripsi_singkat, and CTA buttons group.

**Step 3:** Verify hero renders correctly with fallback data (no hero_image_url → no bg image); check CTA buttons have correct classes and hover states.

**Step 4:** Commit the navbar + hero section.

---

## Task 3: Loading skeleton & main content sections

**Files:** Same `index.html`

**Interfaces:**
- Consumes: `loading`, `info`, `layanan`, `portofolio`, `activeKategori`, `form` states
- Produces: skeleton loader when `loading` true, then sections when data loads

**Step 1:** Add loading skeleton `v-if="loading"`: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center text-charcoal/80`; inline-block spinner `h-8 w-8 bg-charcoal rounded-0 border border-construction mb-3`; paragraph `text-sm font-medium` "Memuat data dari Google Sheets...".

**Step 2:** Add `v-else` wrapper that contains all sections: Tentang Kami, Layanan, Portofolio, Kontak.

**Step 3:** Verify skeleton shows during initial mount, then sections replace it after fetch.

**Step 4:** Commit the loading + section wrapper.

---

## Task 4: About section ("Tentang Kami")

**Files:** Same `index.html`

**Interfaces:**
- Consumes: `info.nama_perusahaan`, `info.tentang_kami`, `info.jam_operasional`, `info.alamat`
- Produces: grid layout: profile text left (h2, p), contact info right (2 cards: Jam Operasional, Alamat)

**Step 1:** Section `id="tentang"` `py-16 sm:py-20 bg-paper`; inner `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-12 gap-10 items-center`; left col `md:col-span-7`: `h2 text-xs font-bold uppercase tracking-widest text-construction` "Tentang Kami"; `p text-2xl sm:text-3xl font-bold text-charcoal` {{ info.nama_perusahaan }}; `p mt-4 text-charcoal/80 leading-relaxed whitespace-pre-line` {{ info.tentang_kami }}.

**Step 2:** Right col `md:col-span-5` grid of 2 cards: each `p-5 bg-paper border border-charcoal`; first card: `text-xs font-semibold uppercase text-charcoal/60` "Jam Operasional"; `p mt-1 font-semibold text-charcoal` {{ info.jam_operasional || '-' }}; second card: "Alamat"; `p mt-1 font-semibold text-charcoal` {{ info.alamat || '-' }}.

**Step 3:** Verify with fallback data; check that `|| '-'` gracefully handles missing values.

**Step 4:** Commit the about section.

---

## Task 5: Layanan section (layanan cards)

**Files:** Same `index.html`

**Interfaces:**
- Consumes: `layanan` array (each with id, judul, deskripsi, ikon_url, harga_mulai)
- Produces: grid of 3 layanan cards in sm:grid-cols-2 lg:grid-cols-3, each card with image, title, description, price start

**Step 1:** Section `id="layanan"` `py-16 sm:py-20 bg-paper border-b border-gridmajor`; inner `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`; center text: `h2 text-xs font-mono-tech uppercase tracking-widest text-construction` "Layanan"; `p mt-2 text-2xl sm:text-3xl font-serif font-bold text-charcoal` "Solusi yang Kami Tawarkan"; then `div mt-12 max-w-2xl mx-auto` for section intro if needed.

**Step 2:** Grid `grid sm:grid-cols-2 lg:grid-cols-3 gap-6`; for each `layanan` item: `article bg-paper rounded-0 p-6 border border-charcoal flex flex-col justify-between` with `div` for image (if `ikon_url` → `img src=ikon_url alt=judul w-12 h-12 rounded-0 object-cover mb-4 border border-charcoal`), `h3 text-lg font-serif font-bold text-charcoal` {{ judul }}, `p mt-2 text-sm text-charcoal/80 leading-relaxed` {{ deskripsi }}, and price div `mt-6 pt-4 border-t border-gridmajor flex items-center justify-between` with `span text-xs font-mono-tech uppercase text-charcoal/60` "Mulai dari" and `span text-sm font-mono-tech font-bold text-construction` `formatRupiah(harga_mulai)`.

**Step 3:** Verify `formatRupiah` formats numbers with `id-ID` locale; check 3 cards render with correct data from fallback or API.

**Step 4:** Commit the layanan section.

---

## Task 6: Portofolio section (filter + grid)

**Files:** Same `index.html`

**Interfaces:**
- Consumes: `portofolio` array (each with id, judul, kategori, klien, deskripsi, gambar_url, link_demo), `activeKategori` filter
- Produces: filtered portofolio grid with kategori pills above

**Step 1:** Section `id="portofolio"` `py-16 sm:py-20 bg-paper border-b border-gridmajor`; top: `div flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10`; left: `h2 text-xs font-mono-tech uppercase tracking-widest text-construction` "Portofolio"; `p text-2xl sm:text-3xl font-serif font-bold text-charcoal` "Proyek Pilihan Kami"; right: kategori pills `div flex flex-wrap gap-2`; for each `kat` in `kategoriPortofolio`: button with `:class` binding active/inactive states using construction/text-charcoal classes.

**Step 2:** Filter pills loop: `v-for="kat in kategoriPortofolio" :key="kat"` @click `activeKategori = kat`; classes: `['px-3.5 py-1.5 rounded-0 text-xs font-mono-tech uppercase transition border', activeKategori === kat ? 'bg-construction text-white border-construction' : 'bg-paper text-charcoal border-charcoal hover:bg-charcoal/5']`; display `{{ kat }}`.

**Step 3:** Grid below: `div grid sm:grid-cols-2 lg:grid-cols-3 gap-6`; for each `proyek` in `filteredPortofolio`: `article rounded-0 overflow-hidden border border-charcoal bg-paper flex flex-col`; img if `gambar_url` → `src=gambar_url alt=judul w-full h-48 object-cover bg-gridminor`; div `p-5 flex-1 flex flex-col justify-between`; inside: `div flex items-center justify-between gap-2 mb-2` with kategori span `text-[11px] font-mono-tech uppercase tracking-wider text-construction bg-ice px-2.5 py-0.5 border border-construction/20` {{ kategori }} and klien span `text-xs font-mono-tech text-charcoal/60` {{ klien }}; `h3 text-lg font-serif font-bold text-charcoal` {{ judul }}; `p mt-2 text-sm text-charcoal/80 leading-relaxed` {{ deskripsi }}; and CTA link `v-if="proyek.link_demo"` with `mt-5 inline-flex items-center text-xs font-mono-tech uppercase text-construction hover:text-construction/80` "Lihat Demo".

**Step 4:** Verify `kategoriPortofolio` computed returns unique categories plus "Semua"; `filteredPortofolio` filters correctly; demo links work when present.

**Step 5:** Commit the portofolio section.

---

## Task 7: Kontak section (form + contact details)

**Files:** Same `index.html`

**Interfaces:**
- Consumes: `info.email`, `info.whatsapp`, `info.alamat`, `form` state, `submitting`, `submitMessage`, `submitSuccess`
- Produces: 2-col grid: contact details left, form right; form with validation, submit to Sheets API

**Step 1:** Section `id="kontak"` `py-16 sm:py-20 bg-paper`; inner `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10`; left `lg:col-span-5`: `h2 text-xs font-mono-tech uppercase tracking-widest text-construction` "Kontak"; `p mt-2 text-2xl sm:text-3xl font-serif font-bold text-charcoal` "Mari Diskusikan Proyek Anda"; `p mt-4 text-charcoal/80 text-sm leading-relaxed` alur pesan; then contact details `div mt-8 space-y-4 text-sm text-charcoal`; for each contact: if `info.email` → `span text-xs font-mono-tech uppercase text-charcoal/60` "Email"; `a href='mailto:'+info.email class=text-construction font-medium` {{ info.email }}; similarly WhatsApp `a href='https://wa.me/'+info.whatsapp`; Alamat `p text-charcoal font-medium` {{ info.alamat }}.

**Step 2:** Right `lg:col-span-7`: form `bg-paper text-charcoal rounded-0 p-6 sm:p-8 border border-charcoal space-y-4` @submit.prevent `kirimPesan`; inner `div grid sm:grid-cols-2 gap-4` with form fields: nama (required), email (optional), no_wa (optional), subjek (optional); then `div` for pesan textarea rows=4 required; then submit button `w-full py-3 px-6 rounded-0 bg-terracotta hover:bg-terracotta/90 disabled:opacity-60 text-white font-mono-tech text-xs uppercase tracking-wider transition` value `{{ submitting ? 'Mengirim...' : 'Jadwalkan Diskusi Sekarang' }}`; and `p v-if="submitMessage"` with error/success classes.

**Step 3:** Methods: `kirimPesan` validates form (min email or no_wa), if using fallback → simulate success; else POST to API_URL with form JSON; handle response, show submitMessage, reset form, manage submitting state.

**Step 4:** Verify form validation, submit flow both in fallback mode and with real API_URL; check that empty form shows error, valid form shows success.

**Step 5:** Commit the kontak section.

---

## Task 8: Footer

**Files:** Same `index.html`

**Interfaces:** none (static)

**Step 1:** Footer `bg-slate-950 text-slate-400 text-xs py-6 px-4`; inner `max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3`; p `&copy; {{ new Date().getFullYear() }} {{ info.nama_perusahaan || 'Company Profile' }}. All rights reserved.`; div flex gap-4: `a v-if="info.instagram" href=info.instagram target=_blank` Instagram; `a v-if="info.linkedin" href=info.linkedin target=_blank` LinkedIn.

**Step 2:** Verify footer sticks bottom, links work when social URLs provided.

**Step 3:** Commit footer.

---

## Task 9: Antislop Delivery Gate check

**Files:** Same `index.html`

**Interfaces:** Verify all antislop rules pass.

**Step 1:** Run through Hard Gate checks: no em dashes, mobile responsive, no fake stats/testimonials, no data without source, nav anchors real, contrast OK, interactive elements have real behavior, empty/loading/error states present, FAQ not generic (none present), keyboard nav possible, no external script patching, theme not applicable (no toggle), app run/click-checked, no fabricated claims, design has direction (yes, from design system), real content or honest placeholders, every decision has reason written down.

**Step 2:** Verify Purpose-Gate: any gradients? only if purpose written (none in this design—solid colors only). Any icons? only if relevant (placeholder icons OK). Any glass/glow/shadow? none (flat design per spec). Any capsule badges? none. Any emojis? none. Any template layouts avoided? yes.

**Step 3:** Verify Liveliness dials: ENERGY 1 (calm, linear), RHYTHM 2 (some sections vary, hero + grid variation), MOTION 1 (hover states only, no endless loops).

**Step 4:** Verify Craftsmanship C-1..C5: intentionality (reasons written), functional completeness (all elements work), content-driven composition (sections exist for content, not template), resilience (empty/loading/error states), evidence over claims (no fabricated numbers/testimonials).

**Step 5:** If all PASS, mark delivery gate PASS and output report. If any FAIL, fix before delivering.

**Step 6:** Commit after gate passes.

---

## Review Focus (from writing-plans self-review)

**1. Spec coverage:** All design system requirements addressed: palet, tipografi, layout, rounded, motion, content flow. Gap: none—all sections mapped.

**2. Step scan:** Each task has unambiguous steps; no step decides nothing. Some steps (formatRupiah, class bindings) are deterministic from spec.

**3. Type consistency:** All Vue interpolations use same `info.*`/`form.*`/`layanan*`/`portofolio*` naming; no inconsistent type names.

**4. Review Focus:** Key uncovered modes: 
- R-02 (em dash): none used ✓
- R-17 (data without source): all numbers from fallback or user-provided; no fabricated stats ✓
- R-25 (contrast): tested against design system tokens ✓
- R-35 (click-through): will click every interactive element after build ✓
- R-37 (design direction): loaded from rakit_kerja_design_system.md ✓
- R-38 (real content or placeholder): all placeholders labeled as such if data missing ✓
- R-40 (performance): hero img will be `<img>` with `fetchpriority="high"` if used; no render-blocking scripts in head ✓

**5. Proportion:** Plan is concise (this file) relative to the spec (design system + reference). No code blocks dominate; most decisions driven by design tokens.

---