# Uwebly Style Guide

Official design tokens, stylesheets, and UI architecture for the Uwebly ecosystem by Bmdu Studio.

> **Panduan AI Assistant**: Dokumen khusus AI & LLM tersedia di [`llms.txt`](./llms.txt) atau dapat diakses via URL `https://style.uwebly.com/llms.txt`.

---

## Overview

**Uwebly Style** adalah fondasi sistem desain resmi untuk seluruh produk web Bmdu Studio (termasuk [uwebly.com](https://uwebly.com), [umessage.uwebly.com](https://umessage.uwebly.com), dan [velora.uwebly.com](https://velora.uwebly.com)). Repository ini mengelola token desain global, komponen CSS murni modular, engine interaktif vanilla JS, dan mendistribusikan stylesheet produksi yang teroptimasi via CDN.

---

## Quick Start (CDN Usage)

### 1. Production CDN (CSS + JS Companion)
Sertakan stylesheet dan script companion langsung di dalam tag `<head>`:

```html
<!-- Uwebly Style 3.2 CSS -->
<link
  rel="stylesheet"
  href="https://style.uwebly.com/uwebly3.min.css"
  integrity="sha384-YAePYcKwrhIoQEFBE1uiS0rn/kq4aglcGzn5xqxVpndo8BK1B+ugdRCTypZPhuN1"
  crossorigin="anonymous"
/>

<!-- Uwebly Companion JS Engine (Zero-dependency interaktif modal, confirm, drawer, accordion, tab, toast, theme) -->
<script
  src="https://style.uwebly.com/uwebly.min.js"
  integrity="sha384-SfEJZCx25aAzQXA36CORSYIAZnhO7RHe0/eXBmK0VXlc+Xy4BtsPyk33Vd4yJOB7"
  crossorigin="anonymous"
  defer
></script>
```

### 2. In-Stylesheet (@import)
```css
@import url("https://style.uwebly.com/uwebly3.min.css");
```

---

## Design Principles (Bmdu Studio Standard)

1. **Flat & Clean (Zero Shadow)**: Seluruh kedalaman visual dan pemisah konten menggunakan `1px solid var(--border)`. Dilarang menggunakan `box-shadow` buram pada kartu, modal, maupun drawer.
2. **Standard Avatar Squircle (40%)**: Avatar profil wajib menggunakan `border-radius: 40%` (`var(--radius-avatar)`), bukan lingkaran penuh (50%) atau radius sembarang.
3. **Strict Border Coloring**: Garis batas elemen selalu mengacu pada `var(--border)`, tidak pernah menggunakan `var(--accent)`.
4. **WCAG Accessibility & Contrast**: Palet warna Light dan Dark dirancang presisi untuk memastikan rasio kontras teks selalu terbaca dengan jelas.
5. **Ultra-Lightweight & Decoupled**: Bebas dari dependensi font binary eksternal dan terpisah penuh dari utility Tailwind portal showcase (~50 KB murni CSS / ~15.6 KB minified JS).

---

## Design Tokens (CSS Variables)

### Color Palette

| Token | Light Mode | Dark Mode | Deskripsi |
|---|---|---|---|
| `--bg-color` | `#ffffff` | `#121212` | Background utama aplikasi |
| `--bg-secondary` | `#f4f4f5` | `#1e1e1e` | Background area sekunder |
| `--card-bg` | `#ececec` | `#2e2e2e` | Background kartu dan kontainer |
| `--input-bg` | `#f4f4f5` | `#1e1e1e` | Background input form |
| `--text-color` | `#111111` | `#ffffff` | Teks judul dan konten utama |
| `--text-secondary`| `#71717a` | `#a1a1aa` | Teks sekunder, deskripsi, sublabel |
| `--text-muted` | `#a1a1aa` | `#71717a` | Teks penjelas dan timestamp |
| `--accent` | `#ff42f2` | `#ff42f2` | Aksen warna khas Uwebly |
| `--border` | `#e0e0e0` | `#333333` | Garis batas komponen & kartu |
| `--hover-bg` | `#f0f0f0` | `#2a2a2a` | State hover elemen interaktif |
| `--danger` | `#ff4757` | `#ff4757` | Aksi destruktif, badge notifikasi |
| `--danger-hover` | `#ff2222` | `#ff2222` | Hover aksi destruktif |

### Radius Scale

| Token | Nilai | Penggunaan |
|---|---|---|
| `--radius-xs` | `4px` | Tag dan lencana kecil |
| `--radius-sm` | `8px` | Tombol kecil, dropdown item, input |
| `--radius-md` | `12px` | Kartu standar, accordion, dropdown |
| `--radius-lg` | `16px` | Modal dialog container |
| `--radius-xl` | `24px` | BottomSheet top radius, drawer |
| `--radius-avatar` | `40%` | Standar Squircle Bmdu |

---

## Komponen Utama

- **Standard Button System**: Variasi tombol generik `.uwebly-btn` (`primary`, `accent`, `secondary`, `outline`, `ghost`, `danger`, ukuran `sm`, `lg`, `icon`, `block`).
- **Form Controls & Switch**: Input, textarea, select, checkbox, radio, dan toggle switch standar (`.uwebly-input`, `.uwebly-switch`, `.uwebly-checkbox`, `.uwebly-radio`).
- **Card, Squircle Avatar & Empty State**: Kontainer `.uwebly-card`, `.uwebly-avatar` (40% squircle + `.uwebly-avatar-group`), `.uwebly-divider`, dan `.uwebly-empty`.
- **Tabs, Breadcrumb & Pagination**: `.uwebly-tabs` / `.uwebly-tabs-underline` (`data-uwebly-toggle="tab"`), `.uwebly-breadcrumb`, dan `.uwebly-pagination`.
- **Responsive Data Table**: `.uwebly-table-wrap` & `.uwebly-table` flat border.
- **Feedback, Skeleton & Toast (`@bmdu_studio/shnjs`)**: `.uwebly-alert`, `.uwebly-progress`, `.uwebly-spinner`, `.uwebly-skeleton`, tooltip `[data-uwebly-tooltip]`, serta integrasi package toast resmi Bmdu [`@bmdu_studio/shnjs`](https://www.npmjs.com/package/@bmdu_studio/shnjs) (`Uwebly.toast()` otomatis meneruskan ke `shn()` jika dimuat).
- **Standard Modal & Confirm Dialog**: Dialog popup flat border dengan animasi *scale-in* halus (`.uwebly-modal`, `.uwebly-modal-overlay`) serta API `Uwebly.confirm(...)`. Pemicu otomatis via `data-uwebly-toggle="modal"`.
- **Adaptive Primitives (v3.2)**: `.uwebly-adaptive-modal` (Dialog desktop -> BottomSheet mobile), `.uwebly-adaptive-screen` (Dialog desktop -> Fullscreen slide mobile), `.uwebly-loading-screen`, `.uwebly-vertical-slider`, dan `.uwebly-badge*`.
- **TypeScript Declarations**: `dist/uwebly.d.ts` untuk `window.Uwebly`.
- **Mobile BottomSheet Drawer**: Drawer geser bawah mobile-friendly dengan drag handle (`.uwebly-bottomsheet`, `.uwebly-bottomsheet-overlay`). Pemicu via `data-uwebly-toggle="bottomsheet"`.
- **Accordion / FAQ**: Collapse ekspansi halus dengan rotasi icon chevron 180° (`.uwebly-accordion`, `.uwebly-accordion-item`). Pemicu via `data-uwebly-toggle="accordion"`.
- **Multi-Directional Scale Dropdown**: Menu kontekstual yang dapat mekar dari 4 sudut berbeda (`.origin-top-left`, `.origin-top-right`, `.origin-bottom-left`, `.origin-bottom-right`). Pemicu via `data-uwebly-toggle="dropdown"`.
- **Theme Auto-Toggle (Light, Dark & Color-Blind)**: Mendukung `light`, `dark`, `color-blind`, dan `color-blind-dark` lewat `data-uwebly-theme="toggle"` / `data-uwebly-theme="set"`.

---

## Struktur Proyek

```text
Uwebly-Style/
├── public/
│   ├── uwebly.min.js        # Engine pendukung interaktif vanilla JS
│   └── llms.txt             # Panduan prompt AI assistant
├── src/
│   ├── base/                # CSS reset & base layer
│   ├── tokens/              # Token desain CSS murni
│   ├── components/          # Stylesheet komponen CSS modular
│   │   ├── modal.css        # Dialog modal standar
│   │   ├── bottomsheet.css  # Drawer mobile slide-up & slide-down
│   │   ├── accordion.css    # Accordion FAQ & collapse
│   │   ├── dropdown.css     # Menu dropdown 4-corner scale
│   │   └── ...              # Komponen lainnya
│   ├── data/                # Data token TypeScript
│   ├── icons/               # Kumpulan SVG icon modular (.tsx)
│   ├── layout/              # Navbar, Hero (Installation Deck), Footer, Modals (.tsx)
│   ├── sections/            # 4 Section portal showcase (.tsx)
│   ├── services/            # Layanan utilitas notifikasi (.ts)
│   ├── types/               # Deklarasi tipe TypeScript publik (uwebly.d.ts)
│   ├── App.tsx              # State controller utama portal
│   ├── main.tsx             # Entry point React
│   └── index.css            # Stylesheet utama showcase
├── llms.txt                 # Standar panduan AI di root repository
└── README.md                # Dokumentasi utama proyek
```

---

## Development & Build

```bash
# Menjalankan Dev Server
npm run dev

# Linting
npm run lint

# Membangun Bundle Produksi
npm run build
```

---

## License & Credits

© 2026 **Bmdu Studio**. All rights reserved.  
Created and maintained by [UFauzan](https://github.com/umarfauzan11).
