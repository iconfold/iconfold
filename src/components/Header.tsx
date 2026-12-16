import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  Code2,
  Cpu,
  Crown,
  Heart,
  KeyRound,
  Layers,
  LayoutGrid,
  Menu,
  Moon,
  Search,
  SquareTerminal,
  Sun,
  X,
} from 'lucide-react';
import { BLOG_POSTS } from '../data/blogPosts';
import { ICON_CATEGORIES, ICONS } from '../data/icons';
import { AppRoute, IconCategory, IconCustomization, IconDefinition, UserRole } from '../types/icon';
import { filterAndSortIcons } from '../utils/iconFilter';
import { getMegaMenuCategories } from '../utils/megamenu';
import { BlogIllustration } from './BlogView';
import { DocPageId } from './docs/docsData';
import { IconGlyph } from './IconGlyph';
import { MonkeyLogo } from './MonkeyLogo';
import { SubscribeDialogMode } from './SubscribeDialog';
import { Button } from './ui/Button';

interface HeaderProps {
  activeRoute: AppRoute;
  activeDocPage?: DocPageId;
  onNavigate: (route: AppRoute) => void;
  onOpenDocPage: (docPageId: DocPageId) => void;
  onOpenBlog: (postId?: string | null) => void;
  onSelectCategory: (category: IconCategory | 'All') => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  userRole: UserRole;
  customization: IconCustomization;
  searchOpen: boolean;
  initialSearchQuery?: string;
  onToggleSearch: (open?: boolean) => void;
  onSelectIcon: (icon: IconDefinition) => void;
  onSearchInExplorer: (query: string) => void;
  onOpenSubscribe: (mode?: SubscribeDialogMode) => void;
  onOpenDonate: () => void;
}

const FORMAT_INTEGRATION_LINKS: Array<{
  id: string;
  docPage: DocPageId;
  label: string;
  icon: React.ReactNode;
}> = [
  { id: 'format-all', docPage: 'format-web', label: 'All Formats', icon: <Layers size={16} aria-hidden="true" /> },
  { id: 'format-react', docPage: 'format-react', label: 'React & Next.js', icon: <Code2 size={16} aria-hidden="true" /> },
  { id: 'format-vue', docPage: 'format-vue', label: 'Vue & Svelte', icon: <Code2 size={16} aria-hidden="true" /> },
  { id: 'integration-cli', docPage: 'integration-cli', label: 'CLI Workflow', icon: <SquareTerminal size={16} aria-hidden="true" /> },
  { id: 'integration-mcp', docPage: 'integration-mcp', label: 'MCP Server', icon: <Cpu size={16} aria-hidden="true" /> },
];

export const Header: React.FC<HeaderProps> = ({
  activeRoute,
  onNavigate,
  onOpenDocPage,
  onOpenBlog,
  onSelectCategory,
  theme,
  onToggleTheme,
  userRole,
  customization,
  searchOpen,
  initialSearchQuery = '',
  onToggleSearch,
  onSelectIcon,
  onSearchInExplorer,
  onOpenSubscribe,
  onOpenDonate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  const [searchText, setSearchText] = useState(initialSearchQuery);

  const megaMenuRef = useRef<HTMLDivElement>(null);
  const resourcesMenuRef = useRef<HTMLDivElement>(null);
  const navSearchRef = useRef<HTMLDivElement>(null);
  const mobileSearchRef = useRef<HTMLDivElement>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);
  const desktopSearchInputRef = useRef<HTMLInputElement>(null);
  const mobileSearchInputRef = useRef<HTMLInputElement>(null);
  const megaHoverOpenedAtRef = useRef<number>(0);
  const resourcesHoverOpenedAtRef = useRef<number>(0);
  const closeMegaTimerRef = useRef<number | null>(null);
  const closeResourcesTimerRef = useRef<number | null>(null);

  const featuredBlogPost = BLOG_POSTS[0];

  const byName = useMemo(() => new Map(ICONS.map((icon) => [icon.name, icon])), []);
  const { items: popularCategories, leftColumn, rightColumn } = useMemo(
    () => getMegaMenuCategories(ICONS, ICON_CATEGORIES, 10),
    [],
  );

  const searchMatches = useMemo(
    () =>
      filterAndSortIcons(ICONS, {
        query: searchText,
        category: 'All',
        sortBy: 'a-z',
        tier: 'all',
      }),
    [searchText],
  );
  const visibleSearchMatches = searchMatches.slice(0, 9);

  useEffect(() => {
    return () => {
      if (closeMegaTimerRef.current !== null) window.clearTimeout(closeMegaTimerRef.current);
      if (closeResourcesTimerRef.current !== null) window.clearTimeout(closeResourcesTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setSearchText(initialSearchQuery);
      setMegaMenuOpen(false);
      setResourcesOpen(false);
      setMobileMenuOpen(false);
      window.requestAnimationFrame(() => {
        if (window.innerWidth >= 1024) {
          desktopSearchInputRef.current?.focus();
        } else {
          mobileSearchInputRef.current?.focus();
        }
      });
    }
  }, [searchOpen, initialSearchQuery]);

  useEffect(() => {
    if (!megaMenuOpen && !resourcesOpen && !searchOpen) return;
    const handleOutsideClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (megaMenuOpen && megaMenuRef.current && !megaMenuRef.current.contains(target)) {
        setMegaMenuOpen(false);
      }
      if (resourcesOpen && resourcesMenuRef.current && !resourcesMenuRef.current.contains(target)) {
        setResourcesOpen(false);
      }
      if (
        searchOpen &&
        (!navSearchRef.current || !navSearchRef.current.contains(target)) &&
        (!mobileSearchRef.current || !mobileSearchRef.current.contains(target)) &&
        (!searchButtonRef.current || !searchButtonRef.current.contains(target))
      ) {
        onToggleSearch(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaMenuOpen(false);
        setResourcesOpen(false);
        if (searchOpen) onToggleSearch(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [megaMenuOpen, resourcesOpen, searchOpen, onToggleSearch]);

  const closeAllDropdowns = () => {
    setMegaMenuOpen(false);
    setResourcesOpen(false);
    setMobileMenuOpen(false);
  };

  const handleNav = (route: AppRoute) => {
    onNavigate(route);
    closeAllDropdowns();
    if (searchOpen) onToggleSearch(false);
  };

  const handleOpenDoc = (docPageId: DocPageId) => {
    onOpenDocPage(docPageId);
    closeAllDropdowns();
    if (searchOpen) onToggleSearch(false);
  };

  const handleOpenBlogPost = (postId: string | null = null) => {
    onOpenBlog(postId);
    closeAllDropdowns();
    if (searchOpen) onToggleSearch(false);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchInExplorer(searchText);
    onToggleSearch(false);
  };

  const handlePickSearchedIcon = (icon: IconDefinition) => {
    onSelectIcon(icon);
    onToggleSearch(false);
  };

  const handlePickCategory = (category: IconCategory | 'All') => {
    onSelectCategory(category);
    closeAllDropdowns();
  };

  const handleMegaMouseEnter = () => {
    if (closeMegaTimerRef.current !== null) {
      window.clearTimeout(closeMegaTimerRef.current);
      closeMegaTimerRef.current = null;
    }
    setResourcesOpen(false);
    if (!megaMenuOpen) {
      megaHoverOpenedAtRef.current = Date.now();
      setMegaMenuOpen(true);
    }
  };

  const handleMegaMouseLeave = () => {
    closeMegaTimerRef.current = window.setTimeout(() => {
      setMegaMenuOpen(false);
    }, 120);
  };

  const handleMegaToggleClick = () => {
    setResourcesOpen(false);
    setMegaMenuOpen((prev) => {
      if (prev && Date.now() - megaHoverOpenedAtRef.current < 400) {
        return true;
      }
      return !prev;
    });
  };

  const handleResourcesMouseEnter = () => {
    if (closeResourcesTimerRef.current !== null) {
      window.clearTimeout(closeResourcesTimerRef.current);
      closeResourcesTimerRef.current = null;
    }
    setMegaMenuOpen(false);
    if (!resourcesOpen) {
      resourcesHoverOpenedAtRef.current = Date.now();
      setResourcesOpen(true);
    }
  };

  const handleResourcesMouseLeave = () => {
    closeResourcesTimerRef.current = window.setTimeout(() => {
      setResourcesOpen(false);
    }, 120);
  };

  const handleResourcesToggleClick = () => {
    setMegaMenuOpen(false);
    setResourcesOpen((prev) => {
      if (prev && Date.now() - resourcesHoverOpenedAtRef.current < 400) {
        return true;
      }
      return !prev;
    });
  };

  const quickAccessLinks = [
    {
      id: 'quick-explorer',
      label: 'Icon Explorer',
      icon: <Layers size={16} aria-hidden="true" />,
      action: () => handlePickCategory('All'),
    },
    {
      id: 'quick-examples',
      label: 'Use Case',
      icon: <LayoutGrid size={16} aria-hidden="true" />,
      action: () => handleNav('preview'),
    },
    {
      id: 'quick-docs',
      label: 'Documentation',
      icon: <BookOpen size={16} aria-hidden="true" />,
      action: () => handleOpenDoc('introduction'),
    },
    {
      id: 'quick-key',
      label: userRole === 'pro' ? 'PRO Access' : 'Activate Key',
      icon: <KeyRound size={16} aria-hidden="true" />,
      action: () => {
        closeAllDropdowns();
        onOpenSubscribe(userRole === 'pro' ? 'subscribe' : 'key');
      },
    },
    {
      id: 'quick-donate',
      label: 'Support & Donate',
      icon: <Heart size={16} aria-hidden="true" />,
      action: () => {
        closeAllDropdowns();
        onOpenDonate();
      },
    },
  ];

  const renderCategoryItem = (cat: (typeof popularCategories)[number]) => {
    const icon = byName.get(cat.featuredIconName) ?? ICONS[0];
    return (
      <button
        key={cat.id}
        type="button"
        onClick={() => handlePickCategory(cat.id)}
        className="group flex w-full min-w-0 overflow-hidden items-center gap-3 rounded-full px-3 py-2 text-left hover:bg-[var(--surface-secondary)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
      >
        <IconGlyph
          icon={icon}
          styleType="stroke"
          corner="rounded"
          size={17}
          strokeWidth={1.75}
          className="shrink-0 text-[var(--fg-secondary)] group-hover:text-[var(--fg)] transition-colors"
        />
        <span className="min-w-0 flex-1 text-sm font-medium text-[var(--fg)] truncate">
          {cat.label}
        </span>
        <span className="text-xs font-mono font-normal text-[var(--fg-secondary)] tabular-nums shrink-0">
          {cat.count}
        </span>
      </button>
    );
  };

  return (
    <header className="sticky top-0 z-40 bg-[var(--bg)]/85 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between xl:grid xl:grid-cols-[1fr_auto_1fr] gap-2 xl:gap-4 px-3 sm:px-4 md:px-6 xl:px-8">
        {/* Zone 1: Brand Logo & Wordmark (manusiamonyet) */}
        <a
          href="#explorer"
          onClick={(e) => {
            e.preventDefault();
            handleNav('explorer');
          }}
          className="inline-flex xl:justify-self-start min-w-0 items-center gap-2 sm:gap-2.5 text-[17px] sm:text-[18px] font-semibold tracking-tight text-[var(--fg)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-full px-1 py-0.5"
        >
          <MonkeyLogo
            size={26}
            className="h-[24px] w-[24px] sm:h-[26px] sm:w-[26px] shrink-0 text-[var(--fg)]"
          />
          <span>manusiamonyet</span>
        </a>

        {/* Zone 2: Centered Floating Pill Navigation or Inline Search (Borderless) */}
        {searchOpen ? (
          <div
            ref={navSearchRef}
            className="hidden lg:block xl:justify-self-center relative"
          >
            <form
              onSubmit={handleSearchSubmit}
              role="search"
              aria-label="Navbar icon search"
              className="flex items-center gap-2 rounded-full bg-[var(--surface-secondary)]/95 dark:bg-[var(--surface)] px-3.5 py-1.5 h-[44px] w-[390px] xl:w-[440px] shadow-2xs"
            >
              <Search size={16} aria-hidden="true" className="shrink-0 text-[var(--fg-secondary)]" />
              <input
                ref={desktopSearchInputRef}
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder={`Search ${ICONS.length} icons...`}
                aria-label="Search icons in navbar"
                className="flex-1 min-w-0 bg-transparent text-sm font-normal text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:outline-none"
              />
              <span className="shrink-0 text-xs font-mono font-normal text-[var(--fg-secondary)] tabular-nums">
                {searchMatches.length}
              </span>
              <button
                type="button"
                onClick={() => onToggleSearch(false)}
                aria-label="Close navbar search"
                title="Close search (Esc)"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--surface-elevated)] dark:hover:bg-[var(--surface-secondary)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <X size={15} aria-hidden="true" />
              </button>
            </form>

            {/* Live Quick Results Popover Anchored Below Navlink Frame */}
            <div
              role="region"
              aria-label="Icon search results"
              className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[520px] max-w-[calc(100vw-2rem)] z-50"
            >
              <div className="rounded-[24px] bg-[var(--surface-elevated)] shadow-2xl p-3 space-y-2.5">
                {visibleSearchMatches.length > 0 ? (
                  <div className="grid grid-cols-3 gap-1.5">
                    {visibleSearchMatches.map((icon) => (
                      <button
                        key={icon.name}
                        type="button"
                        onClick={() => handlePickSearchedIcon(icon)}
                        className="group flex items-center gap-2.5 rounded-[14px] bg-[var(--surface-secondary)]/65 hover:bg-[var(--surface-secondary)] px-2.5 py-2 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--surface-elevated)] text-[var(--fg)]">
                          <IconGlyph
                            icon={icon}
                            styleType={customization.style}
                            corner={customization.corner}
                            size={16}
                            strokeWidth={customization.strokeWidth}
                          />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[13px] font-medium text-[var(--fg)] truncate">
                            {icon.displayName}
                          </span>
                          <span className="block text-xs font-mono font-normal text-[var(--fg-secondary)] truncate">
                            {icon.category}
                          </span>
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-[18px] bg-[var(--surface-secondary)]/60 py-6 text-center text-sm font-normal text-[var(--fg-secondary)]">
                    No icons matched "{searchText}". Try another keyword.
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => {
                    onSearchInExplorer(searchText);
                    onToggleSearch(false);
                  }}
                  className="flex w-full items-center justify-between rounded-full bg-[var(--surface-secondary)]/80 hover:bg-[var(--surface-secondary)] px-4 py-2 text-[13px] font-semibold text-[var(--fg)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  <span>
                    View {searchMatches.length} {searchMatches.length === 1 ? 'result' : 'results'} in Explorer
                  </span>
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        ) : (
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex lg:justify-self-center items-center gap-0.5 rounded-full bg-[var(--surface-secondary)]/85 dark:bg-[var(--surface)] px-1.5 xl:px-2 py-1.5"
        >
          {/* Icons + 3-Column Megamenu */}
          <div
            ref={megaMenuRef}
            className="relative"
            onMouseEnter={handleMegaMouseEnter}
            onMouseLeave={handleMegaMouseLeave}
          >
            <button
              type="button"
              onClick={handleMegaToggleClick}
              aria-expanded={megaMenuOpen}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1 xl:gap-1.5 rounded-full px-2.5 xl:px-4 py-1.5 text-sm xl:text-[15px] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                activeRoute === 'explorer' || megaMenuOpen
                  ? 'bg-[var(--surface-elevated)] dark:bg-[var(--surface-secondary)] font-semibold text-[var(--fg)] shadow-2xs'
                  : 'font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)]'
              }`}
            >
              <span>Icons</span>
              <ChevronDown
                size={14}
                aria-hidden="true"
                className={`transition-transform duration-150 ${megaMenuOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {megaMenuOpen && (
              <div
                role="region"
                aria-label="Popular icon categories"
                className="absolute lg:-left-24 top-full pt-3 w-[710px] max-w-[calc(100vw-2rem)] z-50"
              >
                <div className="rounded-[24px] bg-[var(--surface-elevated)] shadow-2xl p-3 space-y-2.5">
                  <div className="grid grid-cols-[1fr_1fr_236px] gap-2.5 items-stretch">
                    {/* Columns 1 & 2: Top 10 Categories (Frameless icons, no subtagline) */}
                    <div className="flex flex-col justify-between gap-1 min-w-0 py-0.5">
                      {leftColumn.map(renderCategoryItem)}
                    </div>
                    <div className="flex flex-col justify-between gap-1 min-w-0 py-0.5">
                      {rightColumn.map(renderCategoryItem)}
                    </div>

                    {/* Column 3: Custom Icons Service Card with Vector Illustration */}
                    <div className="rounded-[20px] bg-[var(--surface-secondary)]/80 dark:bg-[var(--surface)] p-3 flex flex-col justify-between gap-3">
                      <div className="space-y-2.5">
                        {/* Illustration on top */}
                        <div className="h-[104px] w-full rounded-[14px] bg-[var(--surface-elevated)] dark:bg-[var(--surface-secondary)]/70 flex items-center justify-center overflow-hidden p-2.5">
                          <svg
                            viewBox="0 0 180 88"
                            fill="none"
                            aria-hidden="true"
                            className="w-full h-full text-[var(--fg)]"
                          >
                            <rect
                              x="14"
                              y="10"
                              width="64"
                              height="64"
                              rx="14"
                              fill="currentColor"
                              fillOpacity="0.06"
                            />
                            <path
                              d="M35 10V74M57 10V74M14 31H78M14 53H78"
                              stroke="currentColor"
                              strokeOpacity="0.12"
                              strokeWidth="1"
                              strokeDasharray="2 2"
                            />
                            <path
                              d="M27 56C27 36 46 24 64 28"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                            />
                            <line
                              x1="27"
                              y1="30"
                              x2="27"
                              y2="56"
                              stroke="currentColor"
                              strokeOpacity="0.38"
                              strokeWidth="1.2"
                            />
                            <circle cx="27" cy="30" r="2.6" fill="var(--bg)" stroke="currentColor" strokeWidth="1.5" />
                            <rect x="24" y="53" width="6" height="6" rx="2" fill="currentColor" />
                            <circle cx="64" cy="28" r="3" fill="currentColor" />

                            <rect
                              x="92"
                              y="12"
                              width="34"
                              height="30"
                              rx="9"
                              fill="currentColor"
                              fillOpacity="0.08"
                            />
                            <path
                              d="M109 21L111.3 25.6L116.4 26.3L112.7 29.8L113.6 34.8L109 32.4L104.4 34.8L105.3 29.8L101.6 26.3L106.7 25.6L109 21Z"
                              stroke="currentColor"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />

                            <rect
                              x="132"
                              y="12"
                              width="34"
                              height="30"
                              rx="9"
                              fill="currentColor"
                              fillOpacity="0.08"
                            />
                            <rect
                              x="142"
                              y="20"
                              width="14"
                              height="14"
                              rx="4"
                              stroke="currentColor"
                              strokeWidth="1.6"
                            />
                            <circle cx="149" cy="27" r="2.2" fill="currentColor" />

                            <rect
                              x="92"
                              y="48"
                              width="74"
                              height="26"
                              rx="13"
                              fill="currentColor"
                              fillOpacity="0.9"
                            />
                            <path
                              d="M106 61H118M114 57L118 61L114 65"
                              stroke="var(--bg)"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <rect x="125" y="59" width="28" height="4" rx="2" fill="var(--bg)" fillOpacity="0.85" />
                          </svg>
                        </div>

                        <div className="space-y-1 px-0.5">
                          <div className="text-sm font-semibold text-[var(--fg)]">
                            Custom Icons Service
                          </div>
                          <p className="text-[13px] font-normal leading-relaxed text-[var(--fg-secondary)]">
                            Bespoke icon packs tailored to your grid, stroke weight, and brand system.
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleNav('pricing')}
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[var(--accent)] px-3.5 py-2 text-[13px] font-semibold text-[var(--accent-fg)] hover:opacity-90 transition-opacity cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                      >
                        <span>Request custom icons</span>
                        <ArrowRight size={13} aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Bottom Bar: Browse All Icons */}
                  <button
                    type="button"
                    onClick={() => handlePickCategory('All')}
                    className="flex w-full items-center justify-between rounded-full bg-[var(--surface-secondary)]/80 hover:bg-[var(--surface-secondary)] px-4 py-2.5 text-sm font-semibold text-[var(--fg)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    <span>Browse all {ICONS.length} icons</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Use Case (UI Preview) */}
          <a
            href="#preview"
            onClick={(e) => {
              e.preventDefault();
              handleNav('preview');
            }}
            aria-current={activeRoute === 'preview' ? 'page' : undefined}
            className={`inline-flex items-center rounded-full px-2.5 xl:px-4 py-1.5 text-sm xl:text-[15px] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
              activeRoute === 'preview'
                ? 'bg-[var(--surface-elevated)] dark:bg-[var(--surface-secondary)] font-semibold text-[var(--fg)] shadow-2xs'
                : 'font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)]'
            }`}
          >
            Use Case
          </a>

          {/* Pricing */}
          <a
            href="#pricing"
            onClick={(e) => {
              e.preventDefault();
              handleNav('pricing');
            }}
            aria-current={activeRoute === 'pricing' ? 'page' : undefined}
            className={`inline-flex items-center rounded-full px-2.5 xl:px-4 py-1.5 text-sm xl:text-[15px] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
              activeRoute === 'pricing'
                ? 'bg-[var(--surface-elevated)] dark:bg-[var(--surface-secondary)] font-semibold text-[var(--fg)] shadow-2xs'
                : 'font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)]'
            }`}
          >
            Pricing
          </a>

          {/* Resources + 3-Column Megamenu (Format, Integrations, 1 Illustrated Blog) */}
          <div
            ref={resourcesMenuRef}
            className="relative"
            onMouseEnter={handleResourcesMouseEnter}
            onMouseLeave={handleResourcesMouseLeave}
          >
            <button
              type="button"
              onClick={handleResourcesToggleClick}
              aria-expanded={resourcesOpen}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1 xl:gap-1.5 rounded-full px-2.5 xl:px-4 py-1.5 text-sm xl:text-[15px] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                resourcesOpen || activeRoute === 'blog'
                  ? 'bg-[var(--surface-elevated)] dark:bg-[var(--surface-secondary)] font-semibold text-[var(--fg)] shadow-2xs'
                  : 'font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)]'
              }`}
            >
              <span>Resources</span>
              <ChevronDown
                size={14}
                aria-hidden="true"
                className={`transition-transform duration-150 ${resourcesOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {resourcesOpen && (
              <div
                role="region"
                aria-label="Blog, formats, integrations, and quick access"
                className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[700px] max-w-[calc(100vw-2rem)] z-50"
              >
                <div className="rounded-[24px] bg-[var(--surface-elevated)] shadow-2xl p-3 space-y-2.5">
                  <div className="grid grid-cols-[240px_1fr_1fr] gap-2.5 items-stretch">
                    {/* Column 1: Single Featured Blog with Large Illustration on Top (No title above, no subtagline) */}
                    {featuredBlogPost && (
                      <div className="rounded-[20px] bg-[var(--surface-secondary)]/80 dark:bg-[var(--surface)] p-3 flex flex-col justify-between gap-3">
                        <div className="space-y-2.5">
                          <BlogIllustration
                            post={featuredBlogPost}
                            className="aspect-[4/3] w-full rounded-[14px]"
                          />
                          <div className="px-0.5 text-sm font-semibold leading-snug text-[var(--fg)] line-clamp-2">
                            {featuredBlogPost.title}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleOpenBlogPost(featuredBlogPost.id)}
                          className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[var(--accent)] px-3.5 py-2 text-[13px] font-semibold text-[var(--accent-fg)] hover:opacity-90 transition-opacity cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                        >
                          <span>Read article</span>
                          <ArrowRight size={13} aria-hidden="true" />
                        </button>
                      </div>
                    )}

                    {/* Column 2: Format & Integrations combined (selected links only, no subtaglines, tight spacing) */}
                    <div className="flex flex-col justify-start gap-1 min-w-0 py-1">
                      <div className="px-3 pb-1 text-xs font-mono font-medium uppercase tracking-wider text-[var(--fg-secondary)]">
                        Format & Integrations
                      </div>
                      {FORMAT_INTEGRATION_LINKS.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleOpenDoc(item.docPage)}
                          className="group flex w-full min-w-0 items-center gap-2.5 rounded-full px-3 py-2 text-left hover:bg-[var(--surface-secondary)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                        >
                          <span className="shrink-0 text-[var(--fg-secondary)] group-hover:text-[var(--fg)] transition-colors">
                            {item.icon}
                          </span>
                          <span className="min-w-0 flex-1 text-sm font-medium text-[var(--fg)] truncate">
                            {item.label}
                          </span>
                        </button>
                      ))}
                    </div>

                    {/* Column 3: Quick Access (no subtaglines, tight spacing) */}
                    <div className="flex flex-col justify-start gap-1 min-w-0 py-1">
                      <div className="px-3 pb-1 text-xs font-mono font-medium uppercase tracking-wider text-[var(--fg-secondary)]">
                        Quick Access
                      </div>
                      {quickAccessLinks.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={item.action}
                          className="group flex w-full min-w-0 items-center gap-2.5 rounded-full px-3 py-2 text-left hover:bg-[var(--surface-secondary)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                        >
                          <span className="shrink-0 text-[var(--fg-secondary)] group-hover:text-[var(--fg)] transition-colors">
                            {item.icon}
                          </span>
                          <span className="min-w-0 flex-1 text-sm font-medium text-[var(--fg)] truncate">
                            {item.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Bar: Explore Blog */}
                  <button
                    type="button"
                    onClick={() => handleOpenBlogPost(null)}
                    className="flex w-full items-center justify-between rounded-full bg-[var(--surface-secondary)]/80 hover:bg-[var(--surface-secondary)] px-4 py-2.5 text-sm font-semibold text-[var(--fg)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    <span>Browse all blog articles</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Docs */}
          <a
            href="#docs"
            onClick={(e) => {
              e.preventDefault();
              handleOpenDoc('introduction');
            }}
            aria-current={activeRoute === 'docs' ? 'page' : undefined}
            className={`inline-flex items-center rounded-full px-2.5 xl:px-4 py-1.5 text-sm xl:text-[15px] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
              activeRoute === 'docs'
                ? 'bg-[var(--surface-elevated)] dark:bg-[var(--surface-secondary)] font-semibold text-[var(--fg)] shadow-2xs'
                : 'font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)]'
            }`}
          >
            Docs
          </a>
        </nav>
        )}

        {/* Zone 3: Icon-only (Search, Theme, Donate) + Primary I have key CTA */}
        <div className="flex xl:justify-self-end items-center gap-0.5 sm:gap-1 xl:gap-2 shrink-0">
          <button
            ref={searchButtonRef}
            type="button"
            onClick={() => onToggleSearch()}
            aria-label={searchOpen ? 'Close search' : 'Search icons'}
            aria-expanded={searchOpen}
            title="Search icons (⌘K)"
            className={`inline-flex h-9 w-9 xl:h-10 xl:w-10 items-center justify-center rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
              searchOpen
                ? 'bg-[var(--surface-secondary)] text-[var(--fg)]'
                : 'text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--surface-secondary)]/70'
            }`}
          >
            {searchOpen ? <X size={18} aria-hidden="true" /> : <Search size={18} aria-hidden="true" />}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 xl:h-10 xl:w-10 items-center justify-center rounded-full text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--surface-secondary)]/70 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>

          {userRole === 'free' && (
            <button
              type="button"
              onClick={onOpenDonate}
              aria-label="Donate to support library"
              title="Donate & support"
              className="inline-flex h-9 w-9 xl:h-10 xl:w-10 items-center justify-center rounded-full text-[var(--fg-secondary)] hover:text-rose-500 hover:bg-[var(--surface-secondary)]/70 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <Heart size={18} aria-hidden="true" />
            </button>
          )}

          <div className="hidden sm:block">
            {userRole === 'pro' ? (
              <Button
                variant="secondary"
                size="lg"
                onClick={() => onOpenSubscribe('subscribe')}
                className="px-4 xl:px-5 bg-amber-500/15 text-amber-600 dark:text-amber-400 hover:bg-amber-500/25"
              >
                <Crown size={14} className="shrink-0" aria-hidden="true" />
                <span>PRO Active</span>
              </Button>
            ) : (
              <Button
                variant="primary"
                size="lg"
                onClick={() => onOpenSubscribe('key')}
                className="px-4 xl:px-5"
              >
                <KeyRound size={14} className="shrink-0" aria-hidden="true" />
                <span>I have key</span>
              </Button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full text-[var(--fg)] hover:bg-[var(--surface-secondary)]/70 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            {mobileMenuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Inline Search Bar (inside Header frame) */}
      {searchOpen && (
        <div ref={mobileSearchRef} className="lg:hidden px-3 sm:px-4 pb-3 space-y-2.5">
          <form
            onSubmit={handleSearchSubmit}
            role="search"
            aria-label="Mobile navbar icon search"
            className="flex items-center gap-2 rounded-full bg-[var(--surface-secondary)] px-3.5 py-2"
          >
            <Search size={16} aria-hidden="true" className="shrink-0 text-[var(--fg-secondary)]" />
            <input
              ref={mobileSearchInputRef}
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder={`Search ${ICONS.length} icons...`}
              aria-label="Search icons in navbar"
              className="flex-1 min-w-0 bg-transparent text-sm font-normal text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:outline-none"
            />
            <span className="shrink-0 text-xs font-mono font-normal text-[var(--fg-secondary)] tabular-nums">
              {searchMatches.length}
            </span>
            <button
              type="button"
              onClick={() => onToggleSearch(false)}
              aria-label="Close navbar search"
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[var(--fg-secondary)] hover:text-[var(--fg)] cursor-pointer"
            >
              <X size={15} aria-hidden="true" />
            </button>
          </form>

          <div className="rounded-[20px] bg-[var(--surface-elevated)] shadow-xl p-2.5 space-y-2">
            {visibleSearchMatches.length > 0 ? (
              <div className="grid grid-cols-2 gap-1.5 max-h-[220px] overflow-y-auto">
                {visibleSearchMatches.slice(0, 6).map((icon) => (
                  <button
                    key={icon.name}
                    type="button"
                    onClick={() => handlePickSearchedIcon(icon)}
                    className="flex items-center gap-2 rounded-[14px] bg-[var(--surface-secondary)]/65 hover:bg-[var(--surface-secondary)] px-2.5 py-2 text-left cursor-pointer"
                  >
                    <IconGlyph
                      icon={icon}
                      styleType={customization.style}
                      corner={customization.corner}
                      size={16}
                      strokeWidth={customization.strokeWidth}
                      className="shrink-0 text-[var(--fg)]"
                    />
                    <span className="min-w-0 flex-1 text-[13px] font-medium text-[var(--fg)] truncate">
                      {icon.displayName}
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="py-4 text-center text-sm font-normal text-[var(--fg-secondary)]">
                No icons matched "{searchText}".
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                onSearchInExplorer(searchText);
                onToggleSearch(false);
              }}
              className="flex w-full items-center justify-between rounded-full bg-[var(--surface-secondary)] px-3.5 py-2 text-[13px] font-semibold text-[var(--fg)] cursor-pointer"
            >
              <span>View {searchMatches.length} in Explorer</span>
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[var(--bg)] px-4 py-3 space-y-2 shadow-lg">
          {/* Icons Expandable */}
          <div>
            <button
              type="button"
              onClick={() => setMobileCategoriesOpen((prev) => !prev)}
              aria-expanded={mobileCategoriesOpen}
              className={`flex w-full items-center justify-between rounded-full px-3 py-2 text-[15px] cursor-pointer ${
                activeRoute === 'explorer'
                  ? 'font-semibold text-[var(--fg)] bg-[var(--surface-secondary)]'
                  : 'font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)]'
              }`}
            >
              <span>Icons</span>
              <ChevronDown
                size={15}
                aria-hidden="true"
                className={`transition-transform ${mobileCategoriesOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {mobileCategoriesOpen && (
              <div className="mt-1.5 mb-2 rounded-[20px] bg-[var(--surface-secondary)]/60 p-2.5 space-y-2">
                <div className="grid grid-cols-2 gap-1.5">
                  {popularCategories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handlePickCategory(cat.id)}
                      className="flex items-center justify-between rounded-full bg-[var(--surface-elevated)] hover:bg-[var(--surface-secondary)] px-3 py-2 text-left text-[13px] font-medium text-[var(--fg)] cursor-pointer transition-colors"
                    >
                      <span className="truncate">{cat.label}</span>
                      <span className="text-xs font-mono font-normal text-[var(--fg-secondary)] tabular-nums ml-1">
                        {cat.count}
                      </span>
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => handlePickCategory('All')}
                  className="flex w-full items-center justify-between rounded-full bg-[var(--surface-secondary)] px-3.5 py-2 text-[13px] font-semibold text-[var(--fg)] cursor-pointer"
                >
                  <span>Browse all {ICONS.length} icons</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          <a
            href="#preview"
            onClick={(e) => {
              e.preventDefault();
              handleNav('preview');
            }}
            aria-current={activeRoute === 'preview' ? 'page' : undefined}
            className={`flex w-full items-center justify-between rounded-full px-3 py-2 text-[15px] transition-colors cursor-pointer ${
              activeRoute === 'preview'
                ? 'font-semibold text-[var(--fg)] bg-[var(--surface-secondary)]'
                : 'font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)]'
            }`}
          >
            <span>Use Case</span>
          </a>

          <a
            href="#pricing"
            onClick={(e) => {
              e.preventDefault();
              handleNav('pricing');
            }}
            aria-current={activeRoute === 'pricing' ? 'page' : undefined}
            className={`flex w-full items-center justify-between rounded-full px-3 py-2 text-[15px] transition-colors cursor-pointer ${
              activeRoute === 'pricing'
                ? 'font-semibold text-[var(--fg)] bg-[var(--surface-secondary)]'
                : 'font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)]'
            }`}
          >
            <span>Pricing</span>
          </a>

          {/* Resources (Format, Integrations, 1 Illustrated Blog) Expandable */}
          <div>
            <button
              type="button"
              onClick={() => setMobileResourcesOpen((prev) => !prev)}
              aria-expanded={mobileResourcesOpen}
              className={`flex w-full items-center justify-between rounded-full px-3 py-2 text-[15px] cursor-pointer ${
                activeRoute === 'blog'
                  ? 'font-semibold text-[var(--fg)] bg-[var(--surface-secondary)]'
                  : 'font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)]'
              }`}
            >
              <span>Resources</span>
              <ChevronDown
                size={15}
                aria-hidden="true"
                className={`transition-transform ${mobileResourcesOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {mobileResourcesOpen && (
              <div className="mt-1.5 mb-2 rounded-[20px] bg-[var(--surface-secondary)]/60 p-2.5 space-y-2.5">
                {featuredBlogPost && (
                  <button
                    type="button"
                    onClick={() => handleOpenBlogPost(featuredBlogPost.id)}
                    className="w-full overflow-hidden rounded-[16px] bg-[var(--surface-elevated)] text-left cursor-pointer"
                  >
                    <BlogIllustration post={featuredBlogPost} className="aspect-[4/3] w-full" />
                    <div className="p-3">
                      <span className="block text-sm font-semibold leading-snug text-[var(--fg)]">
                        {featuredBlogPost.title}
                      </span>
                    </div>
                  </button>
                )}

                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleOpenDoc('format-web')}
                    className="flex items-center gap-2 rounded-full bg-[var(--surface-elevated)] px-3 py-2 text-left text-[13px] font-medium text-[var(--fg)] cursor-pointer"
                  >
                    <Layers size={14} aria-hidden="true" className="shrink-0 text-[var(--fg-secondary)]" />
                    <span>Format</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenDoc('integration-cli')}
                    className="flex items-center gap-2 rounded-full bg-[var(--surface-elevated)] px-3 py-2 text-left text-[13px] font-medium text-[var(--fg)] cursor-pointer"
                  >
                    <Cpu size={14} aria-hidden="true" className="shrink-0 text-[var(--fg-secondary)]" />
                    <span>Integrations</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenBlogPost(null)}
                  className="flex w-full items-center justify-between rounded-full bg-[var(--surface-elevated)] px-3.5 py-2 text-[13px] font-semibold text-[var(--fg)] cursor-pointer"
                >
                  <span>Browse all blog articles</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          <a
            href="#docs"
            onClick={(e) => {
              e.preventDefault();
              handleOpenDoc('introduction');
            }}
            aria-current={activeRoute === 'docs' ? 'page' : undefined}
            className={`flex w-full items-center justify-between rounded-full px-3 py-2 text-[15px] transition-colors cursor-pointer ${
              activeRoute === 'docs'
                ? 'font-semibold text-[var(--fg)] bg-[var(--surface-secondary)]'
                : 'font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)]'
            }`}
          >
            <span>Docs</span>
          </a>

          <div className="pt-2 flex flex-wrap items-center gap-2">
            {userRole === 'pro' ? (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSubscribe('subscribe');
                }}
                className="flex-1 bg-amber-500/15 text-amber-600 dark:text-amber-400 hover:bg-amber-500/25"
              >
                <Crown size={13} className="shrink-0" aria-hidden="true" />
                <span>PRO Active</span>
              </Button>
            ) : (
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSubscribe('key');
                }}
                className="flex-1"
              >
                <KeyRound size={13} className="shrink-0" aria-hidden="true" />
                <span>I have key</span>
              </Button>
            )}
            {userRole === 'free' && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDonate();
                }}
              >
                <Heart size={13} className="shrink-0" aria-hidden="true" />
                <span>Donate</span>
              </Button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
