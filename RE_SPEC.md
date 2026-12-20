# PinFlow Clean-Room Reverse-Engineering Specification (`RE_SPEC.md`)

> **Clean-Room Notice:** This document separates **Observed Target Architecture** (captured from live `https://www.pinterest.com/ideas/` using the REA MCP `capture_browser_scenario` tool, as no local APK/bundle/capture artifacts were present in the workspace) from **PinFlow Clean-Room Implementation Decisions**. No proprietary source code, assets, or internal implementations from Pinterest are copied.

---

## 1. REA MCP Investigation Summary

- **Workspace Artifacts Check:** Inspected `c:\Users\Vishal\OneDrive\Desktop\LevelX_Pune` — empty workspace (no APK, web bundle, or HAR/SAZ capture present).
- **Live Target Capture via REA MCP (`capture_browser_scenario`):**
  - Target URL: `https://www.pinterest.com/ideas/` (Chromium `158.0.8127.108`, launch mode).
  - Retained Evidence IDs:
    - `ev_9efb9b635827c7f00067476419af55565c3f2c2876fa40e32450ccf46f6ae7ab` (completed scenario with accessibility snapshot + 452 retained network/content events across 139 transactions).
    - `ev_92e773186a7b4d3713d1b5a422237b9bc8d484d73b39a6f05a5f28e6ed1a6f1a` & `ev_f48b8658c15d3d155725c422f185a20403b54bf0689af63df91c6c134de1bd3b` (earlier partial captures showing `BoardsFeedResource/get/` and full `/webapp/*.mjs` chunk naming).
- **Observed Limitations / Unknowns:**
  - `BoardsFeedResource/get/` was only observed in the partial capture (`ev_92e77318...`), and `SearchTabResource/get/` (71,534 bytes) plus the initial HTML document (1,477,108 bytes) exceeded the 65,536-byte per-body capture limit (`body-size-limit`).
  - Unauthenticated access surfaces a login modal overlay; authenticated pin-mutation payloads (`PinCreate`, `PinSave`) were not exercised.

---

## 2. Observed Target Architecture (Pinterest Web)

### 2.1 Frontend Runtime & Design System
- **Framework & Bundles (`https://s.pinimg.com/webapp/`):**
  - React-based SPA (`vendor-react-*.mjs`), route/feature code-split `.mjs` chunks (`www/_client-*.mjs`, `www/ideas-*.mjs`, `UnauthPageWrapperHeader-*.mjs`).
  - Design system: Gestalt (`gestalt-*.mjs`, `gestalt_theme` in `client_context`), typography via `Pin-Sans-MacOS-{Regular,Medium,Bold}.woff2`.
- **Image CDN (`https://i.pinimg.com/`):**
  - Multi-resolution bucketed paths observed: `/236x/...` (grid thumbnails) and `/736x/...` (detail/hero resolution), preserving intrinsic aspect ratios.

### 2.2 Observed Resource API Pattern
- Pattern: `https://www.pinterest.com/resource/<ResourceName>/{get,create,update}/`
- JSON Envelope:
  ```json
  {
    "resource_response": {
      "status": "success",
      "code": 0,
      "message": "ok",
      "endpoint_name": "v3_*",
      "data": {},
      "http_status": 200
    },
    "client_context": {
      "gestalt_theme": "...",
      "locale": "...",
      "is_authenticated": false
    }
  }
  ```
- Observed Endpoints:
  - `BoardsFeedResource/get/` — query options `{ field_set_key: "profile_grid_item", filter_stories: false, sort: "last_pinned_to", username: "pinterest" }`
  - `AdvancedTypeaheadResource/get/` — query options `{ term: "", pin_scope: "pins", autocomplete_request_surface: 0 }` (`v3_autocomplete_handler`)
  - `SearchTabResource/get/` — search tab metadata
  - `ActivateExperimentResource/create/` — feature flags (including `enabled_resolved_heights` group for masonry height calculation)

### 2.3 Observed UI & Accessibility Structure (`final_accessibility`)
- **Top Banner (`banner`):** Skip link, brand home icon link (`/`), primary nav (`Explore`), global `combobox "Search"`, action/auth controls.
- **Main Content (`main`):**
  - Curated board/topic cards (`list` → `listitem` → `heading`)
  - Category filter pills (`Browse by category`)
  - Pin feed (`list` → `listitem` → interactive `button "Pin"` wrapping `img "Pin"`)
- **Modal Layer (`dialog "modal"`):** Top-layer dialog pattern for focused workflows.

---

## 3. Clean-Room Domain Models (PinFlow)

Designed independently from first principles to support PinFlow's local-first experience:

### `Pin`
```ts
interface Pin {
  id: string;           // Unique identifier (e.g., "pin-1", or "pin-<timestamp>")
  title: string;        // Concise display title
  description: string;  // Extended context / caption
  imageUrl: string;     // High-res image URL or local ObjectURL
  aspectRatio: number;  // Width / height hint for layout stability & variety
  board: string;        // Board name ("UI Inspiration", "Architecture", etc.)
  tags: string[];       // Normalized lowercase keyword tags
  author: {
    name: string;
    handle: string;
    avatarColor: string;
  };
  createdAt: string;    // ISO-8601 timestamp
}
```

### `Board`
Represented cleanly as a named collection string in `boards: string[]` (seeded with `"UI Inspiration"`, `"Architecture"`, `"Minimal Setup"`, `"Fashion"`, `"Travel"`, plus user-created boards via inline creator).

### `User`
Embedded attribution metadata on each `Pin` (`author: { name, handle, avatarColor }`) and current creator identity (`"You"` / `@pinflow_creator`) for newly created pins.

### `Tag`
Normalized `string[]` tokens attached to each `Pin`, searchable in the global search bar and clickable inside the Pin Detail modal to immediately filter the masonry feed.

---

## 4. Navigation Flows, Masonry Specs & State Persistence

1. **Navigation & Filtering Flows:**
   - **Feed Modes:** `"Home"` (all pins) vs `"Saved"` (pins whose `id` is in `savedIds`, showing live count badge).
   - **Live Search:** Instant client-side filtering across `title`, `description`, `tags`, and `board` (case-insensitive).
   - **Board Pills:** Horizontal scrollable filter bar (`"All"`, seeded boards, user-created boards) + inline `"+ New Board"` input flow.
   - **Pin Detail Modal:** Native `<dialog>` (`closedby="any"` + fallback backdrop click & `Esc`) in a two-column layout: image on left; board badge, Save/Saved toggle, title, description, clickable tag chips (click sets search filter & closes modal), and author attribution on right.
   - **Create Pin Modal:** Native `<dialog>` supporting either external Image URL or local file upload (`URL.createObjectURL`), title, description, comma-separated tags, and board selector.
2. **Masonry Grid Layout Spec:**
   - Responsive CSS multi-column masonry: `columns-2 sm:columns-3 md:columns-4 lg:columns-5 gap-4` with `break-inside-avoid mb-4` cards, `rounded-2xl` media containers, hover scrim overlays (`Save` / `Saved` pill + quick open/download action), and graceful broken-image fallback UI.
3. **State Persistence Pattern:**
   - `localStorage` keys:
     - `pinflow_pins` — full `Pin[]` array (seeded on first load)
     - `pinflow_boards` — `string[]` board list
     - `pinflow_saved_ids` — `string[]` of saved pin IDs
   - Synchronized via React `useState` + `useEffect` with defensive `JSON.parse` fallback.
