import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  Crown,
  Heart,
  KeyRound,
  Layers,
  LayoutGrid,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { ICON_CATEGORIES, ICONS } from '../data/icons';
import { AppRoute, IconCategory, UserRole } from '../types/icon';
import { getMegaMenuCategories } from '../utils/megamenu';
import { IconGlyph } from './IconGlyph';
import { SubscribeDialogMode } from './SubscribeDialog';
import { Button } from './ui/Button';

interface HeaderProps {
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onSelectCategory: (category: IconCategory | 'All') => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  userRole: UserRole;
  onOpenSearch: () => void;
  onOpenSubscribe: (mode?: SubscribeDialogMode) => void;
  onOpenDonate: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeRoute,
  onNavigate,
  onSelectCategory,
  theme,
  onToggleTheme,
  userRole,
  onOpenSearch,
  onOpenSubscribe,
  onOpenDonate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);

  const megaMenuRef = useRef<HTMLDivElement>(null);
  const resourcesMenuRef = useRef<HTMLDivElement>(null);
  const megaHoverOpenedAtRef = useRef<number>(0);
  const resourcesHoverOpenedAtRef = useRef<number>(0);
  const closeMegaTimerRef = useRef<number | null>(null);
  const closeResourcesTimerRef = useRef<number | null>(null);

  const byName = useMemo(() => new Map(ICONS.map((icon) => [icon.name, icon])), []);
  const { items: popularCategories, leftColumn, rightColumn } = useMemo(
    () => getMegaMenuCategories(ICONS, ICON_CATEGORIES, 10),
    [],
  );

  useEffect(() => {
    return () => {
      if (closeMegaTimerRef.current !== null) window.clearTimeout(closeMegaTimerRef.current);
      if (closeResourcesTimerRef.current !== null) window.clearTimeout(closeResourcesTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!megaMenuOpen && !resourcesOpen) return;
    const handleOutsideClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (megaMenuOpen && megaMenuRef.current && !megaMenuRef.current.contains(target)) {
        setMegaMenuOpen(false);
      }
      if (resourcesOpen && resourcesMenuRef.current && !resourcesMenuRef.current.contains(target)) {
        setResourcesOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaMenuOpen(false);
        setResourcesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [megaMenuOpen, resourcesOpen]);

  const handleNav = (route: AppRoute) => {
    onNavigate(route);
    setMegaMenuOpen(false);
    setResourcesOpen(false);
    setMobileMenuOpen(false);
  };

  const handlePickCategory = (category: IconCategory | 'All') => {
    onSelectCategory(category);
    setMegaMenuOpen(false);
    setResourcesOpen(false);
    setMobileMenuOpen(false);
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

  const resourceItems = [
    {
      id: 'all-icons',
      title: 'Icon Explorer',
      description: `Browse all ${ICONS.length} Free & PRO icons`,
      icon: <Layers size={15} aria-hidden="true" />,
      action: () => handlePickCategory('All'),
    },
    {
      id: 'ui-examples',
      title: 'UI Component Examples',
      description: 'Test stroke, corner, and size in real interfaces',
      icon: <LayoutGrid size={15} aria-hidden="true" />,
      action: () => handleNav('preview'),
    },
    {
      id: 'dev-docs',
      title: 'CLI & MCP Integration',
      description: 'Setup guides for 11 target frameworks',
      icon: <BookOpen size={15} aria-hidden="true" />,
      action: () => handleNav('docs'),
    },
    {
      id: 'license-key',
      title: userRole === 'pro' ? 'PRO Subscription' : 'Activate License Key',
      description:
        userRole === 'pro'
          ? 'Manage your active PRO access'
          : 'Unlock PRO icons & styles with your key',
      icon: <KeyRound size={15} aria-hidden="true" />,
      action: () => {
        setResourcesOpen(false);
        setMobileMenuOpen(false);
        onOpenSubscribe(userRole === 'pro' ? 'subscribe' : 'key');
      },
    },
    {
      id: 'support-project',
      title: 'Support & Donate',
      description: 'Back ongoing open-source icon releases',
      icon: <Heart size={15} aria-hidden="true" />,
      action: () => {
        setResourcesOpen(false);
        setMobileMenuOpen(false);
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
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] gap-2 xl:gap-4 px-3 sm:px-4 md:px-6 xl:px-8">
        {/* Zone 1: Brand Logo & Wordmark (IconFold) */}
        <a
          href="#explorer"
          onClick={(e) => {
            e.preventDefault();
            handleNav('explorer');
          }}
          className="inline-flex lg:justify-self-start min-w-0 items-center gap-2 sm:gap-2.5 text-[17px] sm:text-[18px] font-semibold tracking-tight text-[var(--fg)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-full px-1 py-0.5"
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="h-[24px] w-[24px] sm:h-[26px] sm:w-[26px] shrink-0 text-[var(--fg)]"
          >
            <path
              d="M6 2.5H14.5V7.5C14.5 8.88 15.62 10 17 10H21.5V18C21.5 19.93 19.93 21.5 18 21.5H6C4.07 21.5 2.5 19.93 2.5 18V6C2.5 4.07 4.07 2.5 6 2.5Z"
              fill="currentColor"
            />
            <path
              d="M15.6 2.8L21.2 8.4H17C16.23 8.4 15.6 7.77 15.6 7V2.8Z"
              fill="currentColor"
              fillOpacity="0.4"
            />
            <rect x="6.5" y="7.5" width="4" height="4" rx="1.2" fill="var(--bg)" />
            <rect x="6.5" y="13.2" width="4" height="4" rx="1.2" fill="var(--bg)" fillOpacity="0.65" />
            <rect x="12.2" y="13.2" width="4.8" height="4" rx="1.2" fill="var(--bg)" />
          </svg>
          <span>IconFold</span>
        </a>

        {/* Zone 2: Centered Floating Pill Navigation (Borderless) */}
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
                            {/* Drafting Grid Dots & Lines */}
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
                            {/* Precision Custom Vector Curve + Anchor Handles */}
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

                            {/* Crafted Icon Output Tiles */}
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

          {/* Example (UI Preview) */}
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
            Example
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

          {/* Resources + Dropdown */}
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
                resourcesOpen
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
                aria-label="Developer and design resources"
                className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[340px] z-50"
              >
                <div className="rounded-[24px] bg-[var(--surface-elevated)] shadow-2xl p-2 space-y-1">
                  {resourceItems.map((res) => (
                    <button
                      key={res.id}
                      type="button"
                      onClick={res.action}
                      className="group flex w-full items-start gap-2.5 rounded-[16px] px-3 py-2.5 text-left hover:bg-[var(--surface-secondary)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    >
                      <span className="mt-0.5 shrink-0 text-[var(--fg-secondary)] group-hover:text-[var(--fg)] transition-colors">
                        {res.icon}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[13px] font-semibold text-[var(--fg)] truncate">
                          {res.title}
                        </span>
                        <span className="mt-0.5 block text-xs font-normal text-[var(--fg-secondary)] truncate">
                          {res.description}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Docs */}
          <a
            href="#docs"
            onClick={(e) => {
              e.preventDefault();
              handleNav('docs');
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

        {/* Zone 3: Icon-only (Search, Theme, Donate) + Primary I have key CTA */}
        <div className="flex lg:justify-self-end items-center gap-0.5 sm:gap-1 xl:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search icons"
            title="Search icons (⌘K)"
            className="inline-flex h-9 w-9 xl:h-10 xl:w-10 items-center justify-center rounded-full text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--surface-secondary)]/70 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <Search size={18} aria-hidden="true" />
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
            <span>Example</span>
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

          {/* Resources Expandable */}
          <div>
            <button
              type="button"
              onClick={() => setMobileResourcesOpen((prev) => !prev)}
              aria-expanded={mobileResourcesOpen}
              className="flex w-full items-center justify-between rounded-full px-3 py-2 text-[15px] font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)] cursor-pointer"
            >
              <span>Resources</span>
              <ChevronDown
                size={15}
                aria-hidden="true"
                className={`transition-transform ${mobileResourcesOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {mobileResourcesOpen && (
              <div className="mt-1.5 mb-2 rounded-[20px] bg-[var(--surface-secondary)]/60 p-2 space-y-1">
                {resourceItems.map((res) => (
                  <button
                    key={res.id}
                    type="button"
                    onClick={res.action}
                    className="flex w-full items-center gap-2.5 rounded-full px-3 py-2 text-left text-[13px] font-medium text-[var(--fg)] hover:bg-[var(--surface-secondary)] cursor-pointer"
                  >
                    <span className="text-[var(--fg-secondary)] shrink-0">{res.icon}</span>
                    <span className="truncate">{res.title}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <a
            href="#docs"
            onClick={(e) => {
              e.preventDefault();
              handleNav('docs');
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
