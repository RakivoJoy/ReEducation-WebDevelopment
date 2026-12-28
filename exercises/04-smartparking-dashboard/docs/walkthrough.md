# SmartParking dashboard - Lessons learned.

A garage attendant needs to find the faulty charger, check the space number and decide whether to clear the report. Try that task with the keyboard first. Where should focus go if the button you just used disappears?

![Tailwind Midnight showing one fault for space 14 below the five latest arrivals](screenshots/tailwind-midnight-desktop.png)

## Run the comparison

Use Node 24.15 or newer within 24.x. In a fresh checkout, run these commands from the repository root.

```powershell
npm ci --prefix practice
node exercises/04-smartparking-dashboard/build-styles.mjs
node --test exercises/04-smartparking-dashboard/dashboard.test.mjs
node exercises/04-smartparking-dashboard/build-site.mjs
```

Serve the repository root with Live Server on port 5500. Open `http://127.0.0.1:5500/exercises/04-smartparking-dashboard/`. The directory opens `index.html`, the Tailwind submission. Switch to `plain.html` for the personal comparison. All registrations and faults are sample data.

[Full mobile preview at 390px](screenshots/tailwind-midnight-mobile.png) · [Classic desktop preview](screenshots/tailwind-classic-desktop.png)

## Start with the information

The header contains a named version switcher. A second `nav` named Primary takes the user to Overview. Unavailable destinations are text. The double underline and `aria-current="page"` identify the current version. A label gives Appearance its accessible name. There are no symbol-only buttons to name.

The `main` landmark takes its name from the level heading. A description list pairs three terms with their values, so 87% has a meaning outside its card. The table names each column and uses each registration as a row header. The words Active and Completed convey status even without green and gray. A named, focusable region lets keyboard users scroll the table independently. Try the arrow keys at 320px.

## 1. Predict the layout at the boundary

On a phone, scroll sideways inside each wide diagram to follow its arrows.

The initial quiz favored Flexbox for adaptability. That works well for action buttons that wrap together. Grid lets cards share column widths. In `plain.css` the track list is `repeat(auto-fit, minmax(min(100%, 16rem), 1fr))`. The inner minimum lets a single card shrink below 16rem. Extra space is divided between the tracks that fit. Tailwind expresses the same rule with `grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))]`.

```mermaid
flowchart TD
    W{"At least 64rem?"}
    W -->|No| T["Top navigation"]
    T --> F["Fit cards to width"]
    W -->|Yes| S["Left sidebar"]
    S --> G["Three equal tracks"]
```

The Grid quiz correctly predicted placement but estimated 20px per rem by dividing the viewport by 64. Media queries use the initial font size. With 16px, `lg:grid` starts at 1024px inclusive. The header spans both columns with `lg:col-span-full`. The 16rem sidebar takes 256px and `minmax(0,1fr)` lets the main track shrink. The explicit `lg:grid-cols-3` prevents the sidebar from forcing a card onto a second row.

| CSS width | 320 | 390 | 768 | 1023 | 1024 | 1280 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Styled cards across | 1 | 1 | 2 | 3 | 3 | 3 |
| Main left edge in px | 0 | 0 | 0 | 0 | 256 | 256 |

Try resizing by one pixel from 1023. The card count stays the same while the navigation moves. Plain with Framework defaults deliberately turns off the authored layout.

## 2. Follow the styles to the browser

```mermaid
flowchart TD
    P["plain.css"] --> A["plain.html"]
    T["tailwind.css"] --> V["Vite and Tailwind"]
    H["Scan index.html"] --> V
    V --> C["generated/tailwind.css"]
    C --> B["index.html"]
    M["mode.css"] --> A
    M --> B
```

Plain CSS goes straight to the browser. Tailwind 4.3.5 imports Preflight, a base layer that resets defaults such as heading margins and font sizes. That is why the heading specifies utilities such as `text-2xl` and `font-bold`. The browser only receives the generated CSS.

```css
@import "../../practice/node_modules/tailwindcss/index.css" source(none);
@source "./index.html";
```

This limits utility detection to one page. A class used only in a practice project cannot accidentally make this dashboard work. Rebuild after changing utility names or theme directives. Like compiling C# before running a program, the output can go stale. Unlike the C# compiler, the scanner looks for class strings and cannot reliably discover names built by concatenation at runtime.

The shared `mode.css` sets tokens such as `--color-panel` on `[data-midnight]`. Plain reads `var(--color-panel, white)`. Tailwind's `@theme` makes `bg-panel` available. Both use the same dark surface yet each has a light fallback. The shared file also keeps controls, focus cues and dialog styling available when Plain CSS is disabled.

## 3. Read the URL before changing the selector

```mermaid
flowchart TD
    U["Load or pageshow"] --> D{"style=defaults?"}
    D -->|Yes| F["Defaults"]
    D -->|No| C{"palette=classic?"}
    C -->|Yes| L["Classic"]
    C -->|No| M["Midnight"]
    F --> R["Sync controls and links"]
    L --> R
    M --> R
```

In `mode.mjs`, `new URL(win.location.href).searchParams` exposes a URLSearchParams object. A legacy link with both settings opens defaults. Choosing Classic removes both old keys and writes `?palette=classic`. Midnight needs no query. `history.replaceState` updates the current entry while preserving unrelated parameters and the Overview fragment. Version links carry only the appearance choice. Reload reconstructs the choice from the URL.

Try Framework defaults on each page. Tailwind keeps its utility layout and uses stock colors. Plain disables `plain.css`. With scripts disabled, Midnight, the version links, Overview, figures, rows and fault remain in HTML. The selector and repair action start hidden until their handlers are available. This is progressive enhancement.

## 4. Follow focus through both exits

![Repair space 14 dialog over the dashboard with a yellow outline on Close](screenshots/tailwind-repair-dialog.png)

```mermaid
sequenceDiagram
    actor U as User
    participant J as JS
    participant D as Dialog
    participant P as DOM
    U->>J: Mark as fixed
    J->>D: showModal()
    D->>D: Focus Close
    alt Escape or Close
        U->>D: Cancel
        D->>P: Restore opener
    else Confirm
        U->>J: Confirm
        J->>D: close()
        J->>P: Remove report
        J->>P: Set zero
        J->>P: Focus heading
        J->>P: Update status
    end
```

Escape uses native cancellation. Close asks JavaScript to call `dialog.close()`. Both leave the opener available. Chrome restored focus there, contrary to the prediction that focus would jump to the first navigation link. The modal makes the background inert. The boundary handler wraps Tab and Shift+Tab between two controls. Adding a third control would require revisiting that assumption.

```js
doc.querySelector('.report').remove()
doc.querySelector('#fault-count').textContent = '0'
doc.querySelector('#faults').focus()
doc.querySelector('[role="status"]').textContent = 'Space 14 repaired. No current faults.'
```

Confirm removes the opener. The surviving heading has `tabindex="-1"` so the handler can focus it without adding it to the normal Tab order. The existing status region receives the specific result. A screen reader can announce it without moving focus again. Reload restores the static HTML because the change lives only in this document. No server, storage or real repair is involved.

![After confirmation the card shows zero and focus surrounds Current fault reports above the repair message](screenshots/tailwind-repair-confirmed.png)

## 5. Choose evidence for the claim

```mermaid
flowchart TD
    Q{"What could fail?"}
    Q --> A["Layout"]
    A --> B["Inspect images"]
    Q --> C["State"]
    C --> D["Run DOM tests"]
    Q --> E["Access"]
    E --> F["Audit contrast"]
    F --> G["Try real keys"]
    G --> H["Listen for status"]
```

The final quiz identified a useful limit of screenshots. A still image can show a focus ring but cannot show whether Shift+Tab escapes. The Node tests use jsdom substitutes for `showModal` and `close`. They check the result, while Chrome exercises actual modality. Lighthouse samples contrast and other machine-checkable criteria. A perfect score cannot establish full WCAG conformance or tell us what was spoken.

## SP-06 verification record

On 28 December 2026, Node 24.24.0 and Vite 8.4.5 built the CSS. Two new icon checks failed first. All 12 tests passed after the fix. In dedicated headless Chrome 159.0.8154.113, the directory and both explicit pages passed the six widths above and 200% browser zoom (1264 to 632 CSS pixels). Automated keys covered both version links, Appearance, Overview, the table, Mark as fixed, Close, reverse and forward Tab, Escape, Confirm and reload. The accessibility tree exposed navigation, main, table, the named dialog and the updated text. No screen reader was heard during these tests.

- No page overflow. At 390px the first capture cut off Completed inside the scroll area. Reducing cell padding through 30rem made it fully readable. At 320px the styled table still scrolled independently.
- Links, selector and buttons measured at least 48 by 48 CSS pixels. Keyboard outlines were present on the navigation path and surviving heading. Sampled visible text against solid backgrounds reached at least 6.31 to 1 with the dialog open.
- Version switches and reload retained each choice. The legacy `?style=defaults&palette=midnight` selected defaults. Without scripts both version links and Overview worked and five rows remained.

### Production audits

Lighthouse 13.9.1 navigation runs used the CLI with isolated Chrome over `http://127.0.0.1:45704/` serving the standalone build. These public-ready pages target 100 Accessibility and 100 SEO together on Desktop. Each tuple lists Performance / Accessibility / Best Practices / SEO.

| Route | Desktop | Mobile |
| --- | --- | --- |
| `/index.html` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/index.html?palette=classic` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/index.html?style=defaults` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/plain.html` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/plain.html?palette=classic` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/plain.html?style=defaults` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |

Every baseline tuple was 100 / 100 / 96 / 100. Chrome requested `/favicon.ico` and received 404. Linking a local `parking.svg` removed the console error on both pages. Repeat the keyboard review separately, including a screen reader for actual speech. DevTools panel use and human review remain unverified.

## SP-07 reproduction and delivery

The clean setup builds `dist/smartparking/` with two HTML entries, two modules, three stylesheets, the icon and the Tailwind license. Serve the whole directory over HTTP with JavaScript MIME support for `.mjs`. Preserve `generated/`. The repository's shared exercise publisher currently copies a single HTML file and a single stylesheet per exercise. That would omit the comparison page, behavior and other assets. The standalone build keeps those files together without enabling an incomplete catalogue entry.

With Live Server still serving the repository root, open `http://127.0.0.1:5500/dist/smartparking/` to try the packaged files. At 320px, ArrowRight scrolled the styled table 36px to the end. Plain with Framework defaults already fit. After confirmation, Shift+Tab returned to the table region on both pages.

For review, open the mobile preview, compare Classic with Midnight, then try the two repair exits. A screenshot is enough to inspect the design. Repeating the commands from a fresh checkout tests whether someone else can build it.
