import { useEffect, useRef, useState } from 'react';
import {
  X,
  Sparkles,
  Copy,
  Check,
  RefreshCw,
  CheckSquare,
  Square,
  Palette,
  ListChecks,
  Layers,
} from 'lucide-react';
import { generateBoardPlan } from '../utils/boardPlanner';
import { useLocalStorage } from '../hooks/useLocalStorage';

function getContrastText(hex) {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) || 0;
  const g = parseInt(clean.slice(2, 4), 16) || 0;
  const b = parseInt(clean.slice(4, 6), 16) || 0;
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.62 ? '#111827' : '#FFFFFF';
}

export function BoardPlannerDrawer({
  isOpen,
  boardLabel,
  pins,
  onClose,
  onSelectTag,
}) {
  const dialogRef = useRef(null);
  const [plan, setPlan] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [variant, setVariant] = useState(0);
  const [copiedHex, setCopiedHex] = useState(null);
  const [checkedByBoard, setCheckedByBoard] = useLocalStorage(
    'pinflow_planner_checks',
    {}
  );

  // Manage native modal <dialog> open/close lifecycle
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Pointer light-dismiss fallback for browsers lacking <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onDown = (e) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  // Generate board plan whenever drawer opens, board/pins change, or user regenerates
  useEffect(() => {
    if (!isOpen) return;
    if (!pins || pins.length === 0) {
      setPlan(null);
      setIsLoading(false);
      return;
    }

    let cancelled = false;
    setIsLoading(true);

    generateBoardPlan(boardLabel, pins, { variant }).then((result) => {
      if (!cancelled) {
        setPlan(result);
        setIsLoading(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [isOpen, boardLabel, pins, variant]);

  const handleCopyHex = async (hex) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(hex);
      } else {
        const el = document.createElement('textarea');
        el.value = hex;
        el.setAttribute('readonly', '');
        el.style.position = 'absolute';
        el.style.left = '-9999px';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
      setCopiedHex(hex);
      setTimeout(() => {
        setCopiedHex((prev) => (prev === hex ? null : prev));
      }, 1600);
    } catch {
      // Ignore clipboard failures gracefully.
    }
  };

  const completedSet = new Set(checkedByBoard[boardLabel] || []);

  const handleToggleStep = (stepIndex) => {
    setCheckedByBoard((prev) => {
      const current = new Set(prev[boardLabel] || []);
      if (current.has(stepIndex)) {
        current.delete(stepIndex);
      } else {
        current.add(stepIndex);
      }
      return {
        ...prev,
        [boardLabel]: [...current],
      };
    });
  };

  const completedCount = plan
    ? plan.checklist.filter((_, idx) => completedSet.has(idx)).length
    : 0;

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="ai-planner-title"
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
      className="planner-drawer ml-auto mr-0 my-0 h-dvh max-h-none w-full max-w-[460px] overflow-hidden bg-white p-0 text-neutral-900 shadow-2xl ring-1 ring-black/10 open:flex open:flex-col"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 border-b border-neutral-100 bg-gradient-to-r from-neutral-50 via-white to-red-50/40 px-5 py-4">
        <div className="min-w-0 space-y-1">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#E60023] text-white shadow-xs">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
            <h1
              id="ai-planner-title"
              className="text-base font-bold tracking-tight text-neutral-900"
            >
              AI Board Planner
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-neutral-600">
            <span className="rounded-full bg-neutral-900 px-2.5 py-0.5 font-semibold text-white">
              {boardLabel}
            </span>
            <span>
              {pins.length} {pins.length === 1 ? 'pin' : 'pins'} analyzed
            </span>
            {plan && !isLoading && (
              <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-[11px] font-medium text-neutral-600">
                {plan.source === 'gemini' ? 'Gemini AI' : 'Smart Local AI'}
              </span>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {pins.length > 0 && (
            <button
              type="button"
              onClick={() => setVariant((v) => v + 1)}
              disabled={isLoading}
              aria-label="Regenerate AI board plan"
              title="Regenerate plan"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100 text-neutral-700 transition hover:bg-neutral-200 hover:text-neutral-900 disabled:opacity-50"
            >
              <RefreshCw
                className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
            </button>
          )}
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close AI Board Planner"
            autoFocus
            className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 transition hover:bg-neutral-200 hover:text-neutral-900"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5">
        {pins.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-200 bg-neutral-50 px-6 py-12 text-center">
            <Layers className="mb-3 h-8 w-8 text-neutral-400" aria-hidden="true" />
            <h2 className="text-sm font-bold text-neutral-900">
              No pins to analyze yet
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
              Save or create at least one pin in <strong>{boardLabel}</strong>,
              then click <strong>AI Plan Board</strong> to generate a color
              palette, style summary, and execution checklist.
            </p>
          </div>
        ) : isLoading || !plan ? (
          <div
            aria-busy="true"
            aria-label="Generating AI board plan"
            className="space-y-6"
          >
            <div className="flex items-center gap-2 rounded-2xl bg-red-50/70 px-4 py-3 text-xs font-semibold text-[#E60023]">
              <Sparkles className="h-4 w-4 animate-pulse" aria-hidden="true" />
              <span>
                Synthesizing palette, style cues &amp; action steps from{' '}
                {pins.length} {pins.length === 1 ? 'pin' : 'pins'}...
              </span>
            </div>

            {/* Skeleton Palette */}
            <div className="space-y-2.5">
              <div className="h-4 w-36 animate-pulse rounded-md bg-neutral-200" />
              <div className="grid grid-cols-4 gap-2.5">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-24 animate-pulse rounded-2xl bg-neutral-200"
                  />
                ))}
              </div>
            </div>

            {/* Skeleton Summary */}
            <div className="space-y-2.5">
              <div className="h-4 w-44 animate-pulse rounded-md bg-neutral-200" />
              <div className="space-y-2 rounded-2xl border border-neutral-100 bg-neutral-50 p-4">
                <div className="h-3 w-full animate-pulse rounded bg-neutral-200" />
                <div className="h-3 w-11/12 animate-pulse rounded bg-neutral-200" />
                <div className="h-3 w-4/5 animate-pulse rounded bg-neutral-200" />
              </div>
            </div>

            {/* Skeleton Checklist */}
            <div className="space-y-2.5">
              <div className="h-4 w-40 animate-pulse rounded-md bg-neutral-200" />
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-14 animate-pulse rounded-2xl bg-neutral-100"
                />
              ))}
            </div>
          </div>
        ) : (
          <>
            {/* 1. 4-Color Hex Palette */}
            <section aria-labelledby="palette-heading" className="space-y-3">
              <div className="flex items-center justify-between">
                <h2
                  id="palette-heading"
                  className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-500"
                >
                  <Palette className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Cohesive Color Palette</span>
                </h2>
                <span className="text-[11px] font-medium text-neutral-400">
                  Click swatch to copy hex
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {plan.palette.map((swatch) => {
                  const isCopied = copiedHex === swatch.hex;
                  const fg = getContrastText(swatch.hex);

                  return (
                    <button
                      key={swatch.hex}
                      type="button"
                      onClick={() => handleCopyHex(swatch.hex)}
                      aria-label={`Copy ${swatch.name} ${swatch.hex}`}
                      className="group overflow-hidden rounded-2xl border border-neutral-200/80 bg-white text-left shadow-xs transition hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98]"
                    >
                      <div
                        style={{ backgroundColor: swatch.hex, color: fg }}
                        className="relative flex h-16 items-end justify-between p-2.5"
                      >
                        <span className="text-[10px] font-semibold uppercase tracking-wide opacity-85">
                          {swatch.role}
                        </span>
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black/15 backdrop-blur-xs">
                          {isCopied ? (
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <Copy className="h-3 w-3 opacity-85" aria-hidden="true" />
                          )}
                        </span>
                      </div>
                      <div className="px-2.5 py-2">
                        <p className="truncate text-xs font-bold text-neutral-900">
                          {isCopied ? 'Copied!' : swatch.hex}
                        </p>
                        <p className="truncate text-[11px] text-neutral-500">
                          {swatch.name}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 2. Style Summary & Aesthetic Tags */}
            <section aria-labelledby="summary-heading" className="space-y-3">
              <h2
                id="summary-heading"
                className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-500"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Style Summary &amp; Aesthetic Tags</span>
              </h2>

              <div className="space-y-3.5 rounded-2xl border border-neutral-200/80 bg-neutral-50/70 p-4">
                <p className="text-sm leading-relaxed text-neutral-700">
                  {plan.summary}
                </p>

                {plan.aestheticTags?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {plan.aestheticTags.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => {
                          onSelectTag(tag);
                          dialogRef.current?.close();
                        }}
                        className="rounded-full border border-neutral-200 bg-white px-2.5 py-1 text-xs font-medium text-neutral-700 transition hover:border-neutral-300 hover:bg-neutral-100 hover:text-neutral-900"
                      >
                        #{tag}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* 3. 5-Step Execution Checklist */}
            <section aria-labelledby="checklist-heading" className="space-y-3">
              <div className="flex items-center justify-between">
                <h2
                  id="checklist-heading"
                  className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-500"
                >
                  <ListChecks className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Execution Checklist</span>
                </h2>
                <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-[11px] font-semibold text-neutral-700">
                  {completedCount} / {plan.checklist.length} done
                </span>
              </div>

              {/* Progress bar */}
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-100">
                <div
                  style={{
                    width: `${(completedCount / plan.checklist.length) * 100}%`,
                  }}
                  className="h-full rounded-full bg-[#E60023] transition-all duration-300"
                />
              </div>

              <ul className="space-y-2">
                {plan.checklist.map((step, index) => {
                  const isDone = completedSet.has(index);
                  return (
                    <li key={step.id}>
                      <button
                        type="button"
                        onClick={() => handleToggleStep(index)}
                        aria-pressed={isDone}
                        className={`flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                          isDone
                            ? 'border-neutral-200 bg-neutral-50/80 opacity-80'
                            : 'border-neutral-200/90 bg-white hover:border-neutral-300 hover:shadow-xs'
                        }`}
                      >
                        <span className="mt-0.5 shrink-0 text-[#E60023]">
                          {isDone ? (
                            <CheckSquare className="h-4.5 w-4.5" aria-hidden="true" />
                          ) : (
                            <Square
                              className="h-4.5 w-4.5 text-neutral-400"
                              aria-hidden="true"
                            />
                          )}
                        </span>
                        <span className="min-w-0 space-y-0.5">
                          <span
                            className={`block text-xs font-bold ${
                              isDone
                                ? 'text-neutral-500 line-through'
                                : 'text-neutral-900'
                            }`}
                          >
                            {index + 1}. {step.title}
                          </span>
                          <span className="block text-xs leading-relaxed text-neutral-600">
                            {step.detail}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          </>
        )}
      </div>
    </dialog>
  );
}
