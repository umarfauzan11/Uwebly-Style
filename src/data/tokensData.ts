// ==========================================
// src/data/tokensData.ts
// Token data definitions for Uwebly-Style (Synced with tokens.css)
// ==========================================

export interface ColorToken {
  name: string
  varName: string
  light: string
  dark: string
  colorBlind: string
  colorBlindDark: string
  desc: string
}

export interface ColorGroup {
  category: string
  tokens: ColorToken[]
}

export interface RadiusToken {
  name: string
  varName: string
  value: string
  desc: string
}

export interface MotionToken {
  name: string
  varName: string
  value: string
  desc: string
}

export interface TypeScale {
  level: string
  size: string
  weight: string
  text: string
  usage: string
}

export const COLOR_GROUPS: ColorGroup[] = [
  {
    category: 'Canvas & Surfaces',
    tokens: [
      { name: 'Background Canvas', varName: '--bg-color', light: '#ffffff', dark: '#121212', colorBlind: '#ffffff', colorBlindDark: '#121212', desc: 'Background utama aplikasi' },
      { name: 'Secondary Canvas', varName: '--bg-secondary', light: '#f4f4f5', dark: '#1e1e1e', colorBlind: '#f2f2f2', colorBlindDark: '#1e1e1e', desc: 'Background kontainer sekunder' },
      { name: 'Card Background', varName: '--card-bg', light: '#ececec', dark: '#2e2e2e', colorBlind: '#e8e8e8', colorBlindDark: '#2a2a2a', desc: 'Latar kartu dan panel' },
      { name: 'Input Background', varName: '--input-bg', light: '#f4f4f5', dark: '#1e1e1e', colorBlind: '#f2f2f2', colorBlindDark: '#1e1e1e', desc: 'Input field dan textarea' },
      { name: 'Hover State', varName: '--hover-bg', light: '#f0f0f0', dark: '#2a2a2a', colorBlind: '#e6e6e6', colorBlindDark: '#262626', desc: 'State hover tombol & item' },
      { name: 'Backdrop Blur', varName: '--bg-color-blur', light: '#ffffffa8', dark: '#121212b9', colorBlind: '#ffffffa8', colorBlindDark: '#121212b9', desc: 'Surface kaca transparan' },
    ],
  },
  {
    category: 'Text & Hierarchy',
    tokens: [
      { name: 'Text Primary', varName: '--text-color', light: '#111111', dark: '#ffffff', colorBlind: '#0a0a0a', colorBlindDark: '#f5f5f5', desc: 'Heading dan teks utama' },
      { name: 'Text Secondary', varName: '--text-secondary', light: '#71717a', dark: '#a1a1aa', colorBlind: '#4a4a4a', colorBlindDark: '#b8b8b8', desc: 'Subjudul dan deskripsi' },
      { name: 'Text Muted', varName: '--text-muted', light: '#a1a1aa', dark: '#71717a', colorBlind: '#767676', colorBlindDark: '#8a8a8a', desc: 'Placeholder dan caption' },
    ],
  },
  {
    category: 'Brand, Border & Status',
    tokens: [
      { name: 'Uwebly Accent', varName: '--accent', light: '#ff42f2', dark: '#ff42f2', colorBlind: '#0072b2', colorBlindDark: '#56b4e9', desc: 'Warna identitas khas Uwebly' },
      { name: 'Standard Border', varName: '--border', light: '#e0e0e0', dark: '#333333', colorBlind: '#c8c8c8', colorBlindDark: '#3d3d3d', desc: 'Flat border batas komponen' },
      { name: 'Toast Surface', varName: '--toast', light: '#1c1c1c', dark: '#dadada', colorBlind: '#1c1c1c', colorBlindDark: '#dadada', desc: 'Latar notifikasi toast' },
      { name: 'Bar Badge', varName: '--bar-badge', light: '#dfdfdf', dark: '#464646', colorBlind: '#d0d0d0', colorBlindDark: '#4a4a4a', desc: 'Background pill bar status' },
      { name: 'Danger / Destructive', varName: '--danger', light: '#ff4757', dark: '#ff4757', colorBlind: '#d55e00', colorBlindDark: '#e69f00', desc: 'Aksi hapus dan lencana peringatan' },
      { name: 'Danger Hover', varName: '--danger-hover', light: '#ff2222', dark: '#ff2222', colorBlind: '#a34700', colorBlindDark: '#ffb733', desc: 'State hover aksi destruktif' },
    ],
  },
  {
    category: 'Skeletons & Shimmer',
    tokens: [
      { name: 'Skeleton Base', varName: '--skeleton-bg', light: '#e0e0e0', dark: '#2a2a2a', colorBlind: '#dcdcdc', colorBlindDark: '#262626', desc: 'Dasar loading placeholder' },
      { name: 'Skeleton Shimmer', varName: '--skeleton-shimmer', light: '#f0f0f0', dark: '#3a3a3a', colorBlind: '#eeeeee', colorBlindDark: '#363636', desc: 'Animasi placeholder' },
    ],
  },
]

export const RADII_TOKENS: RadiusToken[] = [
  { name: 'Radius XS', varName: '--radius-xs', value: '4px', desc: 'Tag dan lencana kecil' },
  { name: 'Radius SM', varName: '--radius-sm', value: '8px', desc: 'Tombol kecil dan input' },
  { name: 'Radius MD', varName: '--radius-md', value: '12px', desc: 'Kartu standar & dropdown' },
  { name: 'Radius LG', varName: '--radius-lg', value: '16px', desc: 'Modal container & banner' },
  { name: 'Radius XL', varName: '--radius-xl', value: '24px', desc: 'Camera modal & bottomsheet' },
  { name: 'Radius Avatar', varName: '--radius-avatar', value: '40%', desc: 'Standar Squircle Bmdu' },
  { name: 'Radius Pill', varName: '--radius-full', value: '9999px', desc: 'Pills, badges, dan switch track' },
]

export const MOTION_AND_Z_TOKENS: MotionToken[] = [
  { name: 'Spring Easing', varName: '--ease-spring', value: 'cubic-bezier(0.32, 0.72, 0, 1)', desc: 'Kurva gerak utama iOS/Apple' },
  { name: 'Ease Out', varName: '--ease-out', value: 'cubic-bezier(0.16, 1, 0.3, 1)', desc: 'Scale modal & overlay keluar' },
  { name: 'Blur SM / MD / LG', varName: '--blur-md', value: '4px / 8px / 12px', desc: 'Tingkatan backdrop blur kaca' },
  { name: 'Z-Index Stack', varName: '--z-modal', value: '1000..1250', desc: 'nav(1000), dropdown(1050), modal(1100), toast(1200), confirm(1250)' },
]

export const TYPE_SCALES: TypeScale[] = [
  { level: 'Display Hero', size: '36px / 44px', weight: '700 Bold', text: 'Simplicity and Speed Redefined', usage: 'Halaman hero landing & showcase' },
  { level: 'Title H1', size: '28px / 36px', weight: '700 Bold', text: 'Modern Design for Clean Web', usage: 'Header section artikel & dashboard' },
  { level: 'Title H2', size: '20px / 28px', weight: '600 SemiBold', text: 'Realtime Messaging Experience', usage: 'Judul kartu dan modal header' },
  { level: 'Body Standard', size: '15px / 24px', weight: '400 Regular', text: 'Clean typography optimized for high readability across OLED and LCD displays.', usage: 'Konten paragraf berita & pesan teks' },
  { level: 'Caption Muted', size: '12px / 18px', weight: '500 Medium', text: '30 Desember 2026 • Verified Bmdu Ecosystem Standard', usage: 'Timestamp, lencana status, sublabel' },
]
