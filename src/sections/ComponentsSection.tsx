import { useEffect, useRef, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import type { ActiveModalType, CopyToClipboardFn } from "../App";
import {
  CopyIcon,
  SearchIcon,
  VerifiedBadgeIcon,
  ChevronRightIcon,
} from "../icons";

interface MentionUser {
  name: string;
  handle: string;
  avatar: string;
  badge: string;
  active: boolean;
}

type CodeSectionKey =
  | "buttons"
  | "forms"
  | "cards"
  | "tabsNav"
  | "table"
  | "feedback"
  | "dropdown"
  | "accordion"
  | "modals"
  | "bottomsheet"
  | "mentions"
  | "adaptive";

type DropdownCorner = "tl" | "tr" | "bl" | "br";

interface ComponentsSectionProps {
  isFollowing: boolean;
  setIsFollowing: Dispatch<SetStateAction<boolean>>;
  searchQuery: string;
  setSearchQuery: Dispatch<SetStateAction<string>>;
  setActiveModal: Dispatch<SetStateAction<ActiveModalType>>;
  copyToClipboard: CopyToClipboardFn;
}

const MENTION_SUGGESTIONS: MentionUser[] = [
  {
    name: "UFauzan",
    handle: "@umarfauzan11",
    avatar: "/favicon.svg",
    badge: "Uwebly",
    active: true,
  },
  {
    name: "Velora",
    handle: "@velora-assistant",
    avatar: "https://velora.uwebly.com/assets/favicon.svg",
    badge: "AI",
    active: false,
  },
  {
    name: "Barticle",
    handle: "@barticle-editorial",
    avatar: "https://barticle.uwebly.com/assets/barticle/favicon.svg",
    badge: "Pub",
    active: false,
  },
  {
    name: "ShnJs",
    handle: "@bmdu_studio/shnjs",
    avatar: "https://uwebly.com/assets/sidebarads/shnjs.svg",
    badge: "Package",
    active: false,
  },
];

function TabPreviewIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4 block md:hidden"
    >
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function TabCodeIcon({ className = "" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`w-4 h-4 ${className}`}
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

interface CodePanelProps {
  code: string;
  label: string;
  copyToClipboard: CopyToClipboardFn;
}

function CodePanel({ code, label, copyToClipboard }: CodePanelProps) {
  return (
    <div className="p-4 bg-canvas font-mono text-xs overflow-x-auto relative">
      <button
        type="button"
        onClick={() => copyToClipboard(code, label)}
        className="absolute top-3 right-3 text-xs text-text-sec hover:text-text-main flex items-center gap-1 cursor-pointer bg-card px-2 py-1 rounded-lg border border-border"
      >
        <CopyIcon className="w-3.5 h-3.5" />
        <span>Copy</span>
      </button>
      <pre className="text-text-sec pr-16">{code}</pre>
    </div>
  );
}

export function ComponentsSection({
  isFollowing,
  setIsFollowing,
  searchQuery,
  setSearchQuery,
  setActiveModal,
  copyToClipboard,
}: ComponentsSectionProps) {
  const [activeCodeTabs, setActiveCodeTabs] = useState<
    Record<CodeSectionKey, "preview" | "code">
  >({
    buttons: "preview",
    forms: "preview",
    cards: "preview",
    tabsNav: "preview",
    table: "preview",
    feedback: "preview",
    dropdown: "preview",
    accordion: "preview",
    modals: "preview",
    bottomsheet: "preview",
    mentions: "preview",
    adaptive: "preview",
  });

  const [switchEnabled, setSwitchEnabled] = useState<boolean>(true);
  const [demoTab, setDemoTab] = useState<"overview" | "security" | "billing">(
    "overview",
  );
  const [demoPage, setDemoPage] = useState<number>(2);
  const [demoProgress, setDemoProgress] = useState<number>(65);
  const [demoSlider, setDemoSlider] = useState<number>(68);
  const [showAdaptiveScreen, setShowAdaptiveScreen] = useState<boolean>(false);
  const [activeDropdown, setActiveDropdown] = useState<DropdownCorner | null>(
    null,
  );
  const [openAccordions, setOpenAccordions] = useState<number[]>([0]);
  const dropdownContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!activeDropdown) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        dropdownContainerRef.current &&
        e.target instanceof Node &&
        !dropdownContainerRef.current.contains(e.target)
      ) {
        setActiveDropdown(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveDropdown(null);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [activeDropdown]);

  const toggleAccordionItem = (idx: number) => {
    setOpenAccordions((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx],
    );
  };

  const setCardTab = (section: CodeSectionKey, tab: "preview" | "code") => {
    setActiveCodeTabs((prev) => ({ ...prev, [section]: tab }));
  };

  const renderTabSwitcher = (sectionKey: CodeSectionKey) => {
    const isPreview = activeCodeTabs[sectionKey] === "preview";
    return (
      <div className="flex items-center gap-1 bg-input p-1 rounded-lg border border-border">
        <button
          type="button"
          onClick={() => setCardTab(sectionKey, "preview")}
          title="Preview"
          aria-pressed={isPreview}
          className={`px-2 md:px-2.5 py-1 text-xs font-semibold rounded-full cursor-pointer flex items-center justify-center ${
            isPreview
              ? "bg-text-main text-canvas"
              : "text-text-sec hover:text-text-main"
          }`}
        >
          <TabPreviewIcon />
          <span className="hidden md:inline">Preview</span>
        </button>

        <button
          type="button"
          onClick={() => setCardTab(sectionKey, "code")}
          title="Code"
          aria-pressed={!isPreview}
          className={`px-2 md:px-2.5 py-1 text-xs font-semibold rounded-full cursor-pointer flex items-center justify-center ${
            !isPreview
              ? "bg-text-main text-canvas"
              : "text-text-sec hover:text-text-main"
          }`}
        >
          <TabCodeIcon className="md:hidden" />
          <span className="hidden md:inline">Code</span>
        </button>
      </div>
    );
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredMentions = MENTION_SUGGESTIONS.filter(
    (user) =>
      !normalizedQuery ||
      user.name.toLowerCase().includes(normalizedQuery) ||
      user.handle.toLowerCase().includes(normalizedQuery),
  );

  const dropdownConfigs: Array<{
    key: DropdownCorner;
    label: string;
    origin: string;
    header: string;
    items: string[];
    danger?: string;
    extra?: string;
  }> = [
    {
      key: "tl",
      label: "Scale Kiri Atas ▾",
      origin: "origin-top-left",
      header: "Top-Left Menu",
      items: ["Profil Saya", "Pengaturan Akun"],
      danger: "Keluar Akun",
    },
    {
      key: "tr",
      label: "Scale Kanan Atas ▾",
      origin: "origin-top-right",
      header: "Top-Right Menu",
      items: ["Notifikasi", "Pusat Bantuan"],
      extra: "Versi v3.2.0",
    },
    {
      key: "bl",
      label: "Scale Kiri Bawah ▴",
      origin: "origin-bottom-left",
      header: "Bottom-Left Menu",
      items: ["Buka File", "Bagikan Tautan"],
      danger: "Hapus Item",
    },
    {
      key: "br",
      label: "Scale Kanan Bawah ▴",
      origin: "origin-bottom-right",
      header: "Bottom-Right Menu",
      items: ["Filter Data", "Ekspor CSV"],
      extra: "Reset Filter",
    },
  ];

  return (
    <div className="space-y-12">
      <div>
        <h2 className="text-xl font-bold text-text-main mb-1">
          Official UI Components
        </h2>
        <p className="text-xs text-text-sec">
          Komponen berstandar Bmdu Ecosystem yang didistribusikan langsung di
          dalam <code>uwebly3.min.css</code> dan engine{" "}
          <code>uwebly.min.js</code>.
        </p>
      </div>

      {/* 1. Multi-Origin Scale Dropdowns */}
      <div className="border border-border bg-card rounded-2xl">
        <div className="p-4 border-b border-border flex items-center justify-between bg-canvas-sub/30">
          <div>
            <h3 className="font-bold text-sm text-text-main">
              Multi-Directional Scale Dropdown
            </h3>
            <span className="text-xs text-text-sec">
              Menu kontekstual yang dapat mekar (scale-in) dari 4 sudut berbeda
              tanpa shadow.
            </span>
          </div>
          {renderTabSwitcher("dropdown")}
        </div>

        {activeCodeTabs.dropdown === "preview" ? (
          <div className="p-6" ref={dropdownContainerRef}>
            <div className="text-xs text-text-sec mb-4">
              Klik salah satu tombol di bawah untuk mencoba animasi ekspansi
              sudut:
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 pb-20 justify-items-center">
              {dropdownConfigs.map((dd) => (
                <div key={dd.key} className="uwebly-dropdown">
                  <button
                    type="button"
                    aria-expanded={activeDropdown === dd.key}
                    onClick={() =>
                      setActiveDropdown((prev) =>
                        prev === dd.key ? null : dd.key,
                      )
                    }
                    className="px-3.5 py-2 rounded-xl border border-border bg-card text-xs font-semibold text-text-main hover:bg-hover cursor-pointer"
                  >
                    {dd.label}
                  </button>
                  <div
                    className={`uwebly-dropdown-menu ${dd.origin} ${activeDropdown === dd.key ? "show" : ""}`}
                  >
                    <div className="uwebly-dropdown-header">{dd.header}</div>
                    {dd.items.map((item) => (
                      <button
                        type="button"
                        key={item}
                        className="uwebly-dropdown-item"
                        onClick={() => {
                          setActiveDropdown(null);
                          copyToClipboard(item, "Menu Action");
                        }}
                      >
                        <span>{item}</span>
                      </button>
                    ))}
                    <div className="uwebly-dropdown-divider" />
                    <button
                      type="button"
                      className={`uwebly-dropdown-item ${dd.danger ? "danger" : ""}`}
                      onClick={() => {
                        setActiveDropdown(null);
                        copyToClipboard(
                          dd.danger || dd.extra || "",
                          "Menu Action",
                        );
                      }}
                    >
                      <span>{dd.danger || dd.extra}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <CodePanel
            label="Dropdown HTML"
            copyToClipboard={copyToClipboard}
            code={`<div class="uwebly-dropdown">
  <button data-uwebly-toggle="dropdown">Opsi ▾</button>
  <div class="uwebly-dropdown-menu origin-top-left">
    <div class="uwebly-dropdown-header">Akun</div>
    <a href="#" class="uwebly-dropdown-item">Profil</a>
    <a href="#" class="uwebly-dropdown-item">Pengaturan</a>
    <div class="uwebly-dropdown-divider"></div>
    <button class="uwebly-dropdown-item danger">Keluar</button>
  </div>
</div>

<!-- Variasi origin: origin-top-left | origin-top-right | origin-bottom-left | origin-bottom-right -->`}
          />
        )}
      </div>

      {/* 2. Accordion / Collapse */}
      <div className="border border-border bg-card rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-border flex items-center justify-between bg-canvas-sub/30">
          <div>
            <h3 className="font-bold text-sm text-text-main">
              Interactive Accordion & FAQ Collapse
            </h3>
            <span className="text-xs text-text-sec">
              Struktur tanya-jawab datar dengan animasi rotasi chevron dan
              transisi expand halus.
            </span>
          </div>
          {renderTabSwitcher("accordion")}
        </div>

        {activeCodeTabs.accordion === "preview" ? (
          <div className="p-6 max-w-2xl">
            <div className="uwebly-accordion">
              {[
                {
                  q: "Apa filosofi desain utama Bmdu Ecosystem?",
                  a: "Bmdu Ecosystem mengusung filosofi Flat Zero-Shadow, border tegas 1px solid var(--border), avatar squircle 40%, serta palet warna modular yang teroptimasi untuk performa ultra-ringan.",
                },
                {
                  q: "Bagaimana cara menggunakan Uwebly Style di proyek HTML biasa?",
                  a: 'Sertakan tag <link rel="stylesheet" href="https://style.uwebly.com/uwebly3.min.css"> di dalam tag <head> dan uwebly.min.js untuk otomatisasi modal, bottomsheet, accordion, dan konfirmasi.',
                },
                {
                  q: "Apakah mendukung mode gelap dan Color-Blind?",
                  a: 'Ya, seluruh token warna sudah terikat dengan atribut data-theme="light|dark|color-blind|color-blind-dark" pada elemen root HTML.',
                },
              ].map((item, idx) => (
                <div
                  key={item.q}
                  className={`uwebly-accordion-item ${openAccordions.includes(idx) ? "open" : ""}`}
                >
                  <button
                    type="button"
                    aria-expanded={openAccordions.includes(idx)}
                    className="uwebly-accordion-header"
                    onClick={() => toggleAccordionItem(idx)}
                  >
                    <span className="uwebly-accordion-title">{item.q}</span>
                    <svg
                      className="uwebly-accordion-chevron"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                  <div className="uwebly-accordion-collapse">
                    <div className="uwebly-accordion-body">{item.a}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <CodePanel
            label="Accordion HTML"
            copyToClipboard={copyToClipboard}
            code={`<div class="uwebly-accordion">
  <div class="uwebly-accordion-item open">
    <button class="uwebly-accordion-header" data-uwebly-toggle="accordion">
      <span class="uwebly-accordion-title">Apa itu Bmdu Ecosystem?</span>
      <svg class="uwebly-accordion-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </button>
    <div class="uwebly-accordion-collapse">
      <div class="uwebly-accordion-body">Bmdu Ecosystem mengusung filosofi flat zero-shadow...</div>
    </div>
  </div>
</div>`}
          />
        )}
      </div>

      {/* 3. Standard Dialog Modal */}
      <div className="border border-border bg-card rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-border flex items-center justify-between bg-canvas-sub/30">
          <div>
            <h3 className="font-bold text-sm text-text-main">
              Standard Bmdu Modal & Dialogs
            </h3>
            <span className="text-xs text-text-sec">
              Kotak dialog modular dengan backdrop blur, animasi scale-in, dan
              pilihan ukuran (sm, lg, xl).
            </span>
          </div>
          {renderTabSwitcher("modals")}
        </div>

        {activeCodeTabs.modals === "preview" ? (
          <div className="p-6 space-y-4">
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setActiveModal("modalDemo")}
                className="px-4 py-2 bg-text-main text-canvas rounded-xl text-xs font-semibold hover:opacity-90 active:scale-95 cursor-pointer flex items-center gap-2"
              >
                <span>Buka Standard Modal Demo</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveModal("report")}
                className="px-4 py-2 border border-border rounded-xl text-xs font-semibold hover:bg-hover cursor-pointer text-text-main"
              >
                Buka Report Modal
              </button>
            </div>
            <p className="text-xs text-text-sec">
              Didukung kontrol otomatis keyboard (tombol <code>ESC</code>) dan
              penutupan saat area overlay backdrop diklik.
            </p>
          </div>
        ) : (
          <CodePanel
            label="Modal HTML"
            copyToClipboard={copyToClipboard}
            code={`<button data-uwebly-toggle="modal" data-uwebly-target="#myModal" class="uwebly-modal-btn btn-primary">
  Buka Modal
</button>

<div id="myModal" class="uwebly-modal-overlay">
  <div class="uwebly-modal modal-md">
    <div class="uwebly-modal-header">
      <h3 class="uwebly-modal-title">Konfirmasi Tindakan</h3>
      <button class="uwebly-modal-close" data-uwebly-dismiss="modal">&times;</button>
    </div>
    <div class="uwebly-modal-body"><p>Isi dialog konfirmasi standar Bmdu...</p></div>
    <div class="uwebly-modal-footer">
      <button class="uwebly-modal-btn btn-cancel" data-uwebly-dismiss="modal">Batal</button>
      <button class="uwebly-modal-btn btn-primary">Lanjutkan</button>
    </div>
  </div>
</div>`}
          />
        )}
      </div>

      {/* 4. Mobile BottomSheet Drawer */}
      <div className="border border-border bg-card rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-border flex items-center justify-between bg-canvas-sub/30">
          <div>
            <h3 className="font-bold text-sm text-text-main">
              Mobile-First BottomSheet
            </h3>
            <span className="text-xs text-text-sec">
              Drawer flat untuk mobile dengan drag handle bar dan sudut
              melengkung 24px.
            </span>
          </div>
          {renderTabSwitcher("bottomsheet")}
        </div>

        {activeCodeTabs.bottomsheet === "preview" ? (
          <div className="p-6 space-y-4">
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setActiveModal("bottomsheetDemo")}
                className="px-4 py-2 bg-text-main text-canvas rounded-xl text-xs font-semibold hover:opacity-90 active:scale-95 cursor-pointer flex items-center gap-2"
              >
                <span>Buka Mobile BottomSheet Demo</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveModal("drawer")}
                className="px-4 py-2 border border-border rounded-xl text-xs font-semibold hover:bg-hover cursor-pointer text-text-main"
              >
                Buka Right Slide Drawer
              </button>
            </div>
            <p className="text-xs text-text-sec">
              Sangat ideal untuk aksi cepat di mobile seperti tombol share, menu
              navigasi bawah, atau filter ringkas.
            </p>
          </div>
        ) : (
          <CodePanel
            label="BottomSheet HTML"
            copyToClipboard={copyToClipboard}
            code={`<div id="mySheet" class="uwebly-bottomsheet-overlay">
  <div class="uwebly-bottomsheet">
    <div class="uwebly-bottomsheet-handle"></div>
    <div class="uwebly-bottomsheet-header">
      <h3 class="uwebly-bottomsheet-title">Pilihan Aksi</h3>
      <button class="uwebly-bottomsheet-close" data-uwebly-dismiss="bottomsheet">&times;</button>
    </div>
    <div class="uwebly-bottomsheet-body"><p>Daftar aksi mobile ramah sentuhan...</p></div>
  </div>
</div>`}
          />
        )}
      </div>

      {/* 5. Standard Buttons */}
      <div className="border border-border bg-card rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-border flex items-center justify-between bg-canvas-sub/30">
          <div>
            <h3 className="font-bold text-sm text-text-main">
              Standard Button System (.uwebly-btn)
            </h3>
            <span className="text-xs text-text-sec">
              Variasi tombol resmi (flat, zero shadow, zero gradient).
            </span>
          </div>
          {renderTabSwitcher("buttons")}
        </div>

        {activeCodeTabs.buttons === "preview" ? (
          <div className="p-6 space-y-4">
            <div className="uwebly-btn-group">
              <button type="button" className="uwebly-btn uwebly-btn-primary">
                Primary
              </button>
              <button type="button" className="uwebly-btn uwebly-btn-accent">
                Accent CTA
              </button>
              <button type="button" className="uwebly-btn uwebly-btn-secondary">
                Secondary
              </button>
              <button type="button" className="uwebly-btn uwebly-btn-outline">
                Outline
              </button>
              <button type="button" className="uwebly-btn uwebly-btn-ghost">
                Ghost
              </button>
              <button type="button" className="uwebly-btn uwebly-btn-danger">
                Danger
              </button>
              <button
                type="button"
                className="uwebly-btn uwebly-btn-primary"
                disabled
              >
                Disabled
              </button>
            </div>
            <div className="uwebly-btn-group">
              <button
                type="button"
                className="uwebly-btn uwebly-btn-outline uwebly-btn-sm"
              >
                Small
              </button>
              <button type="button" className="uwebly-btn uwebly-btn-outline">
                Medium
              </button>
              <button
                type="button"
                className="uwebly-btn uwebly-btn-outline uwebly-btn-lg"
              >
                Large
              </button>
              <button
                type="button"
                onClick={() => setIsFollowing(!isFollowing)}
                className={`sidebar-follow-btn ${isFollowing ? "following" : ""}`}
              >
                {isFollowing ? "Following" : "Follow"}
              </button>
            </div>
          </div>
        ) : (
          <CodePanel
            label="Standard Button Markup"
            copyToClipboard={copyToClipboard}
            code={`<div class="uwebly-btn-group">
  <button class="uwebly-btn uwebly-btn-primary">Primary</button>
  <button class="uwebly-btn uwebly-btn-accent">Accent CTA</button>
  <button class="uwebly-btn uwebly-btn-secondary">Secondary</button>
  <button class="uwebly-btn uwebly-btn-outline">Outline</button>
  <button class="uwebly-btn uwebly-btn-ghost">Ghost</button>
  <button class="uwebly-btn uwebly-btn-danger">Danger</button>
</div>
<!-- Ukuran: .uwebly-btn-sm | .uwebly-btn-lg | .uwebly-btn-icon | .uwebly-btn-block -->`}
          />
        )}
      </div>

      {/* 6. Mention Search & Dropdown */}
      <div className="border border-border bg-card rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-border flex items-center justify-between bg-canvas-sub/30">
          <div>
            <h3 className="font-bold text-sm text-text-main">
              Search & Mention Dropdown
            </h3>
            <span className="text-xs text-text-sec">
              Input pencarian dengan filter live mention pengguna.
            </span>
          </div>
          {renderTabSwitcher("mentions")}
        </div>

        {activeCodeTabs.mentions === "preview" ? (
          <div className="p-6 max-w-md space-y-4">
            <div className="search-wrapper">
              <span className="search-icon">
                <SearchIcon />
              </span>
              <input
                type="text"
                aria-label="Cari pengguna atau handle"
                placeholder="Cari pengguna (misal: velora)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="border border-border rounded-xl p-2 bg-canvas space-y-1">
              {filteredMentions.length > 0 ? (
                filteredMentions.map((user) => (
                  <button
                    type="button"
                    key={user.handle}
                    onClick={() => copyToClipboard(user.handle, user.name)}
                    className={`mention-item w-full text-left ${user.active ? "active" : ""}`}
                  >
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="mention-avatar"
                    />
                    <div className="mention-info">
                      <div className="flex items-center gap-1">
                        <span className="mention-name">{user.name}</span>
                        <VerifiedBadgeIcon className="w-3.5 h-3.5 text-text-main" />
                      </div>
                      <span className="mention-usertag">{user.handle}</span>
                    </div>
                  </button>
                ))
              ) : (
                <div className="p-3 text-center text-xs text-text-sec">
                  Tidak ada pengguna yang cocok dengan "{searchQuery}".
                </div>
              )}
            </div>
          </div>
        ) : (
          <CodePanel
            label="Mention Dropdown HTML"
            copyToClipboard={copyToClipboard}
            code={`<div class="search-wrapper">
  <span class="search-icon">...</span>
  <input type="text" placeholder="Cari..." />
</div>

<div class="mention-dropdown">
  <div class="mention-item active">
    <img src="/avatar.jpg" class="mention-avatar" alt="User" />
    <div class="mention-info">
      <span class="mention-name">UFauzan</span>
      <span class="mention-usertag">@umarfauzan11</span>
    </div>
  </div>
</div>`}
          />
        )}
      </div>

      {/* 7. Form Controls & Switch */}
      <div className="border border-border bg-card rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-border flex items-center justify-between bg-canvas-sub/30">
          <div>
            <h3 className="font-bold text-sm text-text-main">
              Form Controls & Switch
            </h3>
            <span className="text-xs text-text-sec">
              Input, textarea, select, checkbox, radio, dan toggle switch
              standar Bmdu.
            </span>
          </div>
          {renderTabSwitcher("forms")}
        </div>

        {activeCodeTabs.forms === "preview" ? (
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="uwebly-field">
              <label htmlFor="demo-org-name" className="uwebly-label">
                Nama Organisasi
              </label>
              <input
                id="demo-org-name"
                type="text"
                className="uwebly-input"
                placeholder="Contoh: Bmdu Studio"
              />
              <span className="uwebly-help">
                Border fokus otomatis mengikuti --text-color.
              </span>
            </div>

            <div className="uwebly-field">
              <label htmlFor="demo-org-cat" className="uwebly-label">
                Kategori
              </label>
              <select
                id="demo-org-cat"
                className="uwebly-select"
                defaultValue="portal"
              >
                <option value="portal">Web Portal</option>
                <option value="dashboard">Dashboard Admin</option>
                <option value="docs">Dokumentasi</option>
              </select>
            </div>

            <div className="uwebly-field">
              <label htmlFor="demo-invalid-email" className="uwebly-label">
                Input Error State
              </label>
              <input
                id="demo-invalid-email"
                type="email"
                className="uwebly-input is-invalid"
                defaultValue="invalid-email"
              />
              <span className="uwebly-error-text">
                Format email tidak valid.
              </span>
            </div>

            <div className="space-y-3 pt-1">
              <label className="uwebly-switch">
                <input
                  type="checkbox"
                  checked={switchEnabled}
                  onChange={() => setSwitchEnabled(!switchEnabled)}
                />
                <span className="uwebly-switch-track">
                  <span className="uwebly-switch-thumb" />
                </span>
                <span className="uwebly-switch-label">
                  Notifikasi Aktif ({switchEnabled ? "ON" : "OFF"})
                </span>
              </label>

              <div className="flex flex-wrap gap-4 pt-1">
                <label className="uwebly-check-row">
                  <input
                    type="checkbox"
                    className="uwebly-checkbox"
                    defaultChecked
                  />
                  <span>Setuju Syarat</span>
                </label>
                <label className="uwebly-check-row">
                  <input
                    type="radio"
                    name="uweblyDemoRadio"
                    className="uwebly-radio"
                    defaultChecked
                  />
                  <span>Opsi A</span>
                </label>
                <label className="uwebly-check-row">
                  <input
                    type="radio"
                    name="uweblyDemoRadio"
                    className="uwebly-radio"
                  />
                  <span>Opsi B</span>
                </label>
              </div>
            </div>
          </div>
        ) : (
          <CodePanel
            label="Form Controls HTML"
            copyToClipboard={copyToClipboard}
            code={`<div class="uwebly-field">
  <label class="uwebly-label">Nama Organisasi</label>
  <input type="text" class="uwebly-input" placeholder="Masukkan nama..." />
  <span class="uwebly-help">Keterangan singkat field.</span>
</div>

<label class="uwebly-switch">
  <input type="checkbox" checked />
  <span class="uwebly-switch-track"><span class="uwebly-switch-thumb"></span></span>
  <span class="uwebly-switch-label">Mode Otomatis</span>
</label>`}
          />
        )}
      </div>

      {/* 8. Card, Avatar Squircle & Empty State */}
      <div className="border border-border bg-card rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-border flex items-center justify-between bg-canvas-sub/30">
          <div>
            <h3 className="font-bold text-sm text-text-main">
              Card, Squircle Avatar & Empty State
            </h3>
            <span className="text-xs text-text-sec">
              Kontainer kartu generik, utility avatar 40%, dan placeholder data
              kosong.
            </span>
          </div>
          {renderTabSwitcher("cards")}
        </div>

        {activeCodeTabs.cards === "preview" ? (
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="uwebly-card uwebly-card-flat">
              <div className="uwebly-card-header">
                <div>
                  <h4 className="uwebly-card-title">Tim Organisasi</h4>
                  <span className="uwebly-card-subtitle">
                    Avatar standar 40% squircle
                  </span>
                </div>
                <div className="uwebly-avatar-group">
                  <img
                    src="/favicon.svg"
                    alt="Uwebly"
                    className="uwebly-avatar uwebly-avatar-sm"
                  />
                  <img
                    src="https://velora.uwebly.com/assets/favicon.svg"
                    alt="Velora"
                    className="uwebly-avatar uwebly-avatar-sm"
                  />
                  <span className="uwebly-avatar uwebly-avatar-sm">+4</span>
                </div>
              </div>
              <div className="uwebly-card-body">
                Konten kartu serbaguna dengan border flat 1px tanpa shadow dan
                footer aksi rapi.
              </div>
              <div className="uwebly-card-footer">
                <button
                  type="button"
                  onClick={() => copyToClipboard("Cancelled", "Card Action")}
                  className="uwebly-btn uwebly-btn-ghost uwebly-btn-sm"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={() => copyToClipboard("Saved", "Card Action")}
                  className="uwebly-btn uwebly-btn-primary uwebly-btn-sm"
                >
                  Simpan
                </button>
              </div>
            </div>

            <div className="uwebly-empty">
              <h4 className="uwebly-empty-title">Belum Ada Data</h4>
              <p className="uwebly-empty-desc">
                Mulai buat entri pertama untuk mengisi daftar ini.
              </p>
              <div className="uwebly-empty-actions">
                <button
                  type="button"
                  onClick={() =>
                    copyToClipboard("Create New Entry", "Empty Action")
                  }
                  className="uwebly-btn uwebly-btn-outline uwebly-btn-sm"
                >
                  Tambah Data
                </button>
              </div>
            </div>
          </div>
        ) : (
          <CodePanel
            label="Card Markup"
            copyToClipboard={copyToClipboard}
            code={`<img src="/avatar.jpg" class="uwebly-avatar uwebly-avatar-md" alt="User" />

<div class="uwebly-card uwebly-card-flat">
  <div class="uwebly-card-header">
    <div>
      <h4 class="uwebly-card-title">Judul</h4>
      <span class="uwebly-card-subtitle">Subjudul</span>
    </div>
  </div>
  <div class="uwebly-card-body">Konten...</div>
  <div class="uwebly-card-footer">
    <button class="uwebly-btn uwebly-btn-primary uwebly-btn-sm">Simpan</button>
  </div>
</div>`}
          />
        )}
      </div>

      {/* 9. Tabs, Breadcrumb & Pagination */}
      <div className="border border-border bg-card rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-border flex items-center justify-between bg-canvas-sub/30">
          <div>
            <h3 className="font-bold text-sm text-text-main">
              Tabs, Breadcrumb & Pagination
            </h3>
            <span className="text-xs text-text-sec">
              Navigasi tab otomatis (JS companion), alur halaman, dan paginasi.
            </span>
          </div>
          {renderTabSwitcher("tabsNav")}
        </div>

        {activeCodeTabs.tabsNav === "preview" ? (
          <div className="p-6 space-y-6">
            <ol className="uwebly-breadcrumb">
              <li className="uwebly-breadcrumb-item">
                <a href="#top">Home</a>
              </li>
              <li className="uwebly-breadcrumb-sep">/</li>
              <li className="uwebly-breadcrumb-item">
                <a href="#top">Komponen</a>
              </li>
              <li className="uwebly-breadcrumb-sep">/</li>
              <li className="uwebly-breadcrumb-item active">Navigasi</li>
            </ol>

            <div className="space-y-3">
              <div className="uwebly-tabs" role="tablist">
                {(["overview", "security", "billing"] as const).map(
                  (tabKey) => (
                    <button
                      type="button"
                      role="tab"
                      aria-selected={demoTab === tabKey}
                      key={tabKey}
                      onClick={() => setDemoTab(tabKey)}
                      className={`uwebly-tab ${demoTab === tabKey ? "active" : ""}`}
                    >
                      {tabKey === "overview"
                        ? "Ringkasan"
                        : tabKey === "security"
                          ? "Keamanan"
                          : "Tagihan"}
                    </button>
                  ),
                )}
              </div>
              <div className="p-4 border border-border rounded-xl bg-canvas text-xs text-text-sec">
                Tab aktif: <strong className="text-text-main">{demoTab}</strong>
              </div>
            </div>

            <div className="uwebly-pagination">
              <button
                type="button"
                className="uwebly-page-btn"
                disabled={demoPage <= 1}
                onClick={() => setDemoPage((p) => Math.max(1, p - 1))}
              >
                Prev
              </button>
              {[1, 2, 3].map((num) => (
                <button
                  type="button"
                  key={num}
                  onClick={() => setDemoPage(num)}
                  className={`uwebly-page-btn ${demoPage === num ? "active" : ""}`}
                >
                  {num}
                </button>
              ))}
              <button
                type="button"
                className="uwebly-page-btn"
                disabled={demoPage >= 3}
                onClick={() => setDemoPage((p) => Math.min(3, p + 1))}
              >
                Next
              </button>
            </div>
          </div>
        ) : (
          <CodePanel
            label="Tabs HTML"
            copyToClipboard={copyToClipboard}
            code={`<div class="uwebly-tabs" role="tablist">
  <button class="uwebly-tab active" data-uwebly-toggle="tab" data-uwebly-target="#tab1">Ringkasan</button>
  <button class="uwebly-tab" data-uwebly-toggle="tab" data-uwebly-target="#tab2">Pengaturan</button>
</div>
<div>
  <div id="tab1" class="uwebly-tab-panel active">Konten Tab 1</div>
  <div id="tab2" class="uwebly-tab-panel">Konten Tab 2</div>
</div>`}
          />
        )}
      </div>

      {/* 10. Responsive Data Table */}
      <div className="border border-border bg-card rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-border flex items-center justify-between bg-canvas-sub/30">
          <div>
            <h3 className="font-bold text-sm text-text-main">
              Responsive Data Table
            </h3>
            <span className="text-xs text-text-sec">
              Tabel data flat border dengan scroll horizontal otomatis.
            </span>
          </div>
          {renderTabSwitcher("table")}
        </div>

        {activeCodeTabs.table === "preview" ? (
          <div className="p-6">
            <div className="uwebly-table-wrap">
              <table className="uwebly-table">
                <thead>
                  <tr>
                    <th>Anggota</th>
                    <th>Peran</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Usahlan</td>
                    <td>Founder</td>
                    <td>Aktif</td>
                  </tr>
                  <tr>
                    <td>Velora</td>
                    <td>AI Assistant</td>
                    <td>Aktif</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <CodePanel
            label="Data Table HTML"
            copyToClipboard={copyToClipboard}
            code={`<div class="uwebly-table-wrap">
  <table class="uwebly-table">
    <thead>
      <tr><th>Nama</th><th>Peran</th></tr>
    </thead>
    <tbody>
      <tr><td>Usahlan</td><td>Admin</td></tr>
    </tbody>
  </table>
</div>`}
          />
        )}
      </div>

      {/* 11. Feedback, Skeleton & Toast */}
      <div className="border border-border bg-card rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-border flex items-center justify-between bg-canvas-sub/30">
          <div>
            <h3 className="font-bold text-sm text-text-main">
              Feedback, Skeleton & Toast (@bmdu_studio/shnjs)
            </h3>
            <span className="text-xs text-text-sec">
              Alert callout, progress bar, spinner, skeleton generik, dan
              integrasi toast resmi Bmdu Studio.
            </span>
          </div>
          {renderTabSwitcher("feedback")}
        </div>

        {activeCodeTabs.feedback === "preview" ? (
          <div className="p-6 space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <span className="text-sm text-text-sec">
                Untuk Package Toast, Bmdu Studio menyediakan integrasi resmi
                melalui{" "}
                <a
                  href="https://www.npmjs.com/package/@bmdu_studio/shnjs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  @bmdu_studio/shnjs
                </a>
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-text-sec">
                <span>Progress Sinkronisasi ({demoProgress}%)</span>
                <button
                  type="button"
                  onClick={() =>
                    setDemoProgress((p) => (p >= 100 ? 25 : p + 25))
                  }
                  className="uwebly-btn uwebly-btn-outline uwebly-btn-sm"
                >
                  Ubah Progress
                </button>
              </div>
              <div className="uwebly-progress">
                <div
                  className="uwebly-progress-bar"
                  style={{ width: `${demoProgress}%` }}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <span className="uwebly-spinner" aria-label="Loading" />
            </div>

            <div className="flex items-center gap-3 p-4 border border-border rounded-xl bg-canvas">
              <div className="uwebly-skeleton uwebly-skeleton-avatar" />
              <div className="flex-1 space-y-2">
                <div className="uwebly-skeleton uwebly-skeleton-title" />
                <div className="uwebly-skeleton uwebly-skeleton-text" />
              </div>
            </div>
          </div>
        ) : (
          <CodePanel
            label="Feedback & Toast HTML"
            copyToClipboard={copyToClipboard}
            code={`<div class="uwebly-alert uwebly-alert-info">
  <div>
    <h4 class="uwebly-alert-title">Info</h4>
    <p class="uwebly-alert-desc">Pesan informasi ringkas.</p>
  </div>
</div>

<div class="uwebly-progress"><div class="uwebly-progress-bar" style="width: 60%"></div></div>
<span class="uwebly-spinner"></span>

<!-- Skeleton Generik -->
<div class="uwebly-skeleton uwebly-skeleton-avatar"></div>
<div class="uwebly-skeleton uwebly-skeleton-text"></div>`}
          />
        )}
      </div>

      {/* 12. Modern Bmdu 2026 Primitives */}
      <div className="border border-border bg-card rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-border flex items-center justify-between bg-canvas-sub/30">
          <div>
            <h3 className="font-bold text-sm text-text-main">
              Adaptive Primitives, Loading Screen, Vertical Slider & Badges
            </h3>
            <span className="text-xs text-text-sec">
              Primitif UI generasi baru di Uwebly-Style 3.2 untuk AdaptiveModal,
              AdaptiveScreen, LoadingScreen, VerticalSlider, dan badge sejajar
              inline.
            </span>
          </div>
          {renderTabSwitcher("adaptive")}
        </div>

        {activeCodeTabs.adaptive === "preview" ? (
          <div className="p-6 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <div className="uwebly-badge">
                <img
                  src="/favicon.svg"
                  alt="Uwebly"
                  className="w-4 h-4 rounded-[40%]"
                />
                <span>Uwebly Standard</span>
              </div>
              <span className="uwebly-badge uwebly-badge-draft">Draft</span>
              <span className="uwebly-badge uwebly-badge-mention">@</span>
              <span className="uwebly-badge uwebly-badge-pin">Pinned</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => setShowAdaptiveScreen(true)}
                  className="uwebly-btn uwebly-btn-primary uwebly-btn-sm"
                >
                  Preview Loading / Adaptive Screen
                </button>
                <p className="text-xs text-text-sec">
                  <code>.uwebly-adaptive-modal</code> otomatis beralih menjadi{" "}
                  <code>bottomsheet</code> penuh pada viewport mobile dan{" "}
                  <code>dialog</code> pada desktop.
                </p>
              </div>

              <div className="flex items-center gap-4 border border-border rounded-xl p-4 bg-canvas">
                <div className="uwebly-vertical-slider">
                  <div className="uwebly-vertical-slider-track">
                    <div
                      className="uwebly-vertical-slider-fill"
                      style={{ height: `${demoSlider}%` }}
                    />
                    <div
                      className="uwebly-vertical-slider-thumb"
                      style={{ bottom: `calc(${demoSlider}% - 7px)` }}
                    />
                  </div>
                </div>
                <div className="flex-1 space-y-2">
                  <label
                    htmlFor="adaptive-slider-range"
                    className="text-xs font-semibold text-text-main block"
                  >
                    Vertical Level: {demoSlider}%
                  </label>
                  <input
                    id="adaptive-slider-range"
                    type="range"
                    min="0"
                    max="100"
                    value={demoSlider}
                    onChange={(e) => setDemoSlider(Number(e.target.value))}
                    className="w-full accent-accent cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {showAdaptiveScreen && (
              <div
                className="uwebly-loading-screen rounded-2xl border border-border"
                style={{
                  position: "relative",
                  inset: "auto",
                  minHeight: "160px",
                }}
              >
                <span className="uwebly-spinner" aria-label="Loading" />
                <p className="text-xs text-text-sec">
                  Menyiapkan ruang kerja terenkripsi...
                </p>
                <button
                  type="button"
                  onClick={() => setShowAdaptiveScreen(false)}
                  className="uwebly-btn uwebly-btn-outline uwebly-btn-sm"
                >
                  Tutup Preview
                </button>
              </div>
            )}
          </div>
        ) : (
          <CodePanel
            label="Adaptive Primitives HTML"
            copyToClipboard={copyToClipboard}
            code={`<!-- Inline Badges (Sejajar dengan judul) -->
<span class="uwebly-badge uwebly-badge-draft">Draft</span>
<span class="uwebly-badge uwebly-badge-mention">@</span>
<span class="uwebly-badge uwebly-badge-pin">Pinned</span>

<!-- Adaptive Modal & Full Screen Loading -->
<div class="uwebly-adaptive-modal-overlay active">
  <div class="uwebly-adaptive-modal">...</div>
</div>
<div class="uwebly-loading-screen">
  <span class="uwebly-spinner"></span>
</div>

<!-- Programmatic Confirm via uwebly.min.js -->
<script>
  const ok = await Uwebly.confirm({ title: 'Hapus data?', message: 'Tindakan permanen.', danger: true });
</script>`}
          />
        )}
      </div>

      {/* 13. Trending Topics & Sidebar Cards */}
      <div className="border border-border bg-card rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-border flex items-center justify-between bg-canvas-sub/30">
          <div>
            <h3 className="font-bold text-sm text-text-main">
              Sidebar Card & Hashtag Ranking
            </h3>
            <span className="text-xs text-text-sec">
              Kartu sidebar flat border tanpa shadow.
            </span>
          </div>
        </div>
        <div className="p-6 max-w-sm">
          <div className="sidebar-card" style={{ margin: 0 }}>
            <div className="sidebar-header-suggest">
              <h4>Top Trends</h4>
              <button
                type="button"
                onClick={() =>
                  copyToClipboard(
                    "#uwebly_style, #bmdu_studio",
                    "Trending Topics",
                  )
                }
                className="sidebar-see-all cursor-pointer bg-transparent border-0"
              >
                Lihat Semua
              </button>
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="sidebar-hashtag-item">
                <div className="hashtag-rank">1</div>
                <div className="hashtag-info">
                  <span className="hashtag-name">#uwebly_style</span>
                  <span className="hashtag-count">18.4k posts</span>
                </div>
                <ChevronRightIcon className="hashtag-arrow" />
              </div>
              <div className="sidebar-hashtag-item">
                <div
                  className="hashtag-rank"
                  style={{
                    background: "var(--border)",
                    color: "var(--text-color)",
                  }}
                >
                  2
                </div>
                <div className="hashtag-info">
                  <span className="hashtag-name">#bmdu_studio</span>
                  <span className="hashtag-count">9.1k posts</span>
                </div>
                <ChevronRightIcon className="hashtag-arrow" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
