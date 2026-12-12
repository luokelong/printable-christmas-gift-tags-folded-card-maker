import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Download, Lock } from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import { HolidayPrintCanvas, THEME_OPTIONS } from './components/HolidayPrintCanvas';
import type {
  HostContext,
  HostTier,
  PaperSize,
  PrintMode,
  ThemeId,
  ToastNotice,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  PAPER_CONFIGS,
  exportSvgStream,
  formatBytes,
  isStandaloneWindow,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

interface HolidayFormState extends Record<string, unknown> {
  mode: PrintMode;
  greeting: string;
  toName: string;
  fromName: string;
  tagToNames: string[];
  showGuides: boolean;
  paperSize: PaperSize;
  themeId: ThemeId;
}

const TOOL_SLUG = 'printable-christmas-gift-tags-folded-card-maker';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);
const SHEET_PAGE_COUNT = 1;
const TAG_COUNT = 8;

const EMPTY_TAG_NAMES = Array.from({ length: TAG_COUNT }, () => '');

const DEFAULT_FORM_STATE: HolidayFormState = {
  mode: 'gift-tags',
  greeting: 'Merry Christmas',
  toName: '',
  fromName: 'The Miller Family',
  tagToNames: [...EMPTY_TAG_NAMES],
  showGuides: true,
  paperSize: 'letter',
  themeId: 'ink-saver',
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: HolidayFormState
): HolidayFormState {
  const mode: PrintMode =
    raw.mode === 'gift-tags' || raw.mode === 'folded-card'
      ? raw.mode
      : defaults.mode;
  const greeting =
    typeof raw.greeting === 'string' ? raw.greeting.slice(0, 48) : defaults.greeting;
  const toName =
    typeof raw.toName === 'string' ? raw.toName.slice(0, 36) : defaults.toName;
  const fromName =
    typeof raw.fromName === 'string' ? raw.fromName.slice(0, 36) : defaults.fromName;

  const rawTags = Array.isArray(raw.tagToNames) ? raw.tagToNames : [];
  const tagToNames = Array.from({ length: TAG_COUNT }, (_, idx) => {
    const val = rawTags[idx];
    return typeof val === 'string' ? val.slice(0, 28) : '';
  });

  const showGuides =
    typeof raw.showGuides === 'boolean' ? raw.showGuides : defaults.showGuides;

  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;

  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
    mode,
    greeting,
    toName,
    fromName,
    tagToNames,
    showGuides,
    paperSize,
    themeId,
  };
}

function toSafeFilename(rawGreeting: string, mode: PrintMode): string {
  const slug = rawGreeting
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 36);
  if (!slug) {
    return `${TOOL_SLUG}.pdf`;
  }
  const suffix = mode === 'gift-tags' ? 'gift-tags' : 'folded-card';
  return `${slug}-${suffix}.pdf`;
}

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );
  const { mode, greeting, toName, fromName, tagToNames, showGuides, paperSize, themeId } =
    formState;
  const pageCount = SHEET_PAGE_COUNT;

  const updateFormField = useCallback(
    <K extends keyof HolidayFormState>(field: K, value: HolidayFormState[K]) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const updateTagToName = useCallback(
    (index: number, value: string) => {
      setFormState((prev) => {
        if (prev.tagToNames[index] === value) {
          return prev;
        }
        const nextTags = [...prev.tagToNames];
        nextTags[index] = value.slice(0, 28);
        return { ...prev, tagToNames: nextTags };
      });
    },
    [setFormState]
  );

  const clearCustomTagNames = useCallback(() => {
    setFormState((prev) => ({ ...prev, tagToNames: [...EMPTY_TAG_NAMES] }));
  }, [setFormState]);

  const [perTagOpen, setPerTagOpen] = useState(false);
  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleReset = useCallback(() => {
    setFormState({
      ...DEFAULT_FORM_STATE,
      tagToNames: [...EMPTY_TAG_NAMES],
    });
    setPerTagOpen(false);
    showToast({
      tone: 'info',
      title: 'Workspace reset',
      detail: 'Restored default 8-Up Gift Tags layout, holiday copy, US Letter, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';
  const customTagCount = useMemo(
    () => tagToNames.filter((name) => name.trim().length > 0).length,
    [tagToNames]
  );

  const handleExport = () => {
    const activeRefs = svgRefs.current.slice(0, pageCount);
    const result = exportSvgStream(activeRefs, {
      pageSize: paper.id,
      widthPt: paper.widthPt,
      heightPt: paper.heightPt,
      filename: toSafeFilename(greeting, mode),
      isProTheme: activeTheme.isPro,
    });

    if (result.pageCount === 0) {
      showToast({
        tone: 'error',
        title: 'No printable vector sheets found',
        detail: 'Unable to serialize SVG stream from the preview stage.',
      });
      return;
    }

    const sizeLabel = formatBytes(result.totalBytes);
    const proFlag = activeTheme.isPro ? 'Pro theme' : 'Free theme';
    const modeLabel = mode === 'gift-tags' ? '8-Up Tags' : 'Half-Fold Card';

    if (result.mode === 'standalone') {
      showToast({
        tone: 'success',
        title: 'Vector SVG stream generated',
        detail: `${modeLabel} · ${paper.shortLabel} · ${proFlag} · ${sizeLabel}`,
      });
    } else if (result.mode === 'iframe') {
      showToast({
        tone: 'info',
        title: 'Sent to PrintReady host',
        detail: `${modeLabel} · ${paper.shortLabel} · ${sizeLabel}`,
      });
    } else if (result.mode === 'android') {
      showToast({
        tone: 'info',
        title: 'Sent to Android print bridge',
        detail: `${modeLabel} · ${paper.shortLabel} · ${sizeLabel}`,
      });
    } else {
      showToast({
        tone: 'info',
        title: 'Sent to iOS print bridge',
        detail: `${modeLabel} · ${paper.shortLabel} · ${sizeLabel}`,
      });
    }
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Paper Size Selector (top bar across desktop & mobile) */}
        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      className="w-full lg:w-auto min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">Download Vector PDF</span>
    </button>
  );

  const controls = (
    <>
      {/* 1. Layout & Holiday Copy */}
      <section aria-labelledby="section-content" className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-content" className="text-xs font-semibold text-slate-900">
            1. Layout &amp; Holiday Copy
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        {/* Mode Segmented Selector */}
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">Sheet Mode</span>
          <div
            role="group"
            aria-label="Printable sheet mode"
            className="grid grid-cols-2 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
          >
            {(
              [
                { id: 'gift-tags', label: '8-Up Gift Tags Sheet' },
                { id: 'folded-card', label: 'Half-Fold Greeting Card' },
              ] as const
            ).map((item) => {
              const isSelected = mode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => updateFormField('mode', item.id)}
                  className={`min-w-0 min-h-[36px] px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors text-center leading-tight cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Greeting Message */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="greeting-message" className="text-xs font-medium text-slate-700">
              Greeting Message
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {greeting.length}/48
            </span>
          </div>
          <input
            id="greeting-message"
            type="text"
            value={greeting}
            maxLength={48}
            onChange={(e) => updateFormField('greeting', e.target.value)}
            placeholder="Merry Christmas"
            className="w-full min-w-0 min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        {/* To Name */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="to-name" className="text-xs font-medium text-slate-700">
              To Name
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {toName.length}/36
            </span>
          </div>
          <input
            id="to-name"
            type="text"
            value={toName}
            maxLength={36}
            onChange={(e) => updateFormField('toName', e.target.value)}
            placeholder={
              mode === 'gift-tags'
                ? 'Leave blank for write-in lines'
                : 'Optional (e.g. Sarah & Tom)'
            }
            className="w-full min-w-0 min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        {/* From Name */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="from-name" className="text-xs font-medium text-slate-700">
              From Name
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {fromName.length}/36
            </span>
          </div>
          <input
            id="from-name"
            type="text"
            value={fromName}
            maxLength={36}
            onChange={(e) => updateFormField('fromName', e.target.value)}
            placeholder="The Miller Family"
            className="w-full min-w-0 min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        {/* Optional Per-Tag "To" Overrides (8-Up Gift Tags Mode Only) */}
        {mode === 'gift-tags' ? (
          <div className="border border-slate-200 rounded-xl bg-slate-50/60 overflow-hidden">
            <button
              type="button"
              aria-expanded={perTagOpen}
              onClick={() => setPerTagOpen((open) => !open)}
              className="w-full px-3 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-slate-100/70 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
            >
              <div className="min-w-0">
                <span className="text-xs font-medium text-slate-800 block">
                  Customize Individual &ldquo;To&rdquo; Names
                </span>
                <span className="text-[11px] text-slate-500 font-tabular block mt-0.5">
                  {customTagCount > 0
                    ? `${customTagCount} of 8 tags customized · others inherit shared To`
                    : 'Optional · override any of the 8 tags individually'}
                </span>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                  perTagOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {perTagOpen ? (
              <div className="px-3 pb-3 pt-2 border-t border-slate-200/80 bg-white space-y-2.5">
                <div className="grid grid-cols-2 gap-2">
                  {tagToNames.map((tagName, idx) => (
                    <div key={idx} className="space-y-1 min-w-0">
                      <label
                        htmlFor={`tag-to-${idx + 1}`}
                        className="text-[11px] font-medium text-slate-500 font-tabular block"
                      >
                        Tag {idx + 1}
                      </label>
                      <input
                        id={`tag-to-${idx + 1}`}
                        type="text"
                        value={tagName}
                        maxLength={28}
                        onChange={(e) => updateTagToName(idx, e.target.value)}
                        placeholder={toName.trim() || 'Write-in'}
                        className="w-full min-w-0 min-h-[36px] px-2.5 py-1.5 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-lg placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
                      />
                    </div>
                  ))}
                </div>

                {customTagCount > 0 ? (
                  <div className="flex justify-end pt-0.5">
                    <button
                      type="button"
                      onClick={clearCustomTagNames}
                      className="text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
                    >
                      Clear custom names
                    </button>
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        ) : null}

        {/* Toggle: Show Hole-Punch & Cut Lines */}
        <div className="flex items-center justify-between gap-3 pt-1">
          <div className="min-w-0">
            <label
              htmlFor="toggle-guides"
              className="text-xs font-medium text-slate-800 block cursor-pointer"
            >
              Show Hole-Punch &amp; Cut Lines
            </label>
            <p className="text-[11px] text-slate-500 leading-snug mt-0.5">
              {mode === 'gift-tags'
                ? 'Dashed outer trim outlines & punch circles'
                : 'Subtle horizontal fold line & edge score ticks'}
            </p>
          </div>
          <button
            id="toggle-guides"
            type="button"
            role="switch"
            aria-checked={showGuides}
            onClick={() => updateFormField('showGuides', !showGuides)}
            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
              showGuides
                ? 'bg-slate-900 border-slate-900'
                : 'bg-slate-200 border-slate-300'
            }`}
          >
            <span
              aria-hidden="true"
              className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform ${
                showGuides ? 'translate-x-5.5' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            2. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                {/* Left Swatch Preview Tile */}
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs min-w-0">
                    <span className="font-semibold text-slate-900 truncate">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Paper Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 65–110 lb (176–300 gsm) cardstock
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Disable &ldquo;Fit to Page&rdquo; in your PDF viewer so angled tag corners, punch circles,
          and the exact horizontal card fold midpoint stay true to scale.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            {mode === 'gift-tags' ? '2. Trim & Punch Cleanly' : '2. Score & Fold in Half'}
          </strong>
          {mode === 'gift-tags'
            ? 'Cut along the outer dashed tag polygons with scissors or a paper trimmer, then use a standard 1/4 in (6 mm) punch on the hole-punch circles.'
            : 'Lightly score along the horizontal dashed midpoint using a ruler and butter knife or bone folder, then fold the top panel backward for an upright back cover.'}
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Cardstock &amp; Crisp Ink
          </strong>
          Heavyweight matte white or warm kraft cardstock showcases both the low-ink Scandinavian
          line art and full-color vector holiday themes without ink bleed.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle="Printable Christmas Gift Tags & Folded Card Maker"
      toolSubtitle="8-up gift tags & half-fold holiday cards"
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <HolidayPrintCanvas
          mode={mode}
          greeting={greeting}
          toName={toName}
          fromName={fromName}
          tagToNames={tagToNames}
          showGuides={showGuides}
          paper={paper}
          themeId={themeId}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
