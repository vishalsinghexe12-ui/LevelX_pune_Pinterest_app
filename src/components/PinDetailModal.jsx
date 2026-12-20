import { useEffect, useRef, useState } from 'react';
import {
  X,
  Bookmark,
  ExternalLink,
  Download,
  ImageOff,
  Tag as TagIcon,
} from 'lucide-react';

export function PinDetailModal({
  pin,
  isSaved,
  onToggleSave,
  onSelectTag,
  onSelectBoard,
  onClose,
}) {
  const dialogRef = useRef(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (pin && !dialog.open) {
      dialog.showModal();
    } else if (!pin && dialog.open) {
      dialog.close();
    }
  }, [pin]);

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

  if (!pin) {
    return <dialog ref={dialogRef} closedby="any" />;
  }

  const authorInitial = pin.author?.name?.charAt(0)?.toUpperCase() || 'P';

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="pin-detail-title"
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
      className="m-auto max-h-[90dvh] w-[min(960px,calc(100vw-2rem))] overflow-hidden rounded-3xl bg-white p-0 text-neutral-900 shadow-2xl ring-1 ring-black/10 open:grid open:grid-cols-1 md:open:grid-cols-2"
    >
      {/* Left: Media Preview */}
      <div className="relative flex max-h-[52dvh] items-center justify-center bg-neutral-100 md:max-h-[90dvh]">
        {imgError ? (
          <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 p-8 text-center text-neutral-500">
            <ImageOff className="h-12 w-12 text-neutral-400" aria-hidden="true" />
            <p className="text-sm font-medium text-neutral-600">
              Image preview could not be loaded
            </p>
          </div>
        ) : (
          <img
            src={pin.imageUrl}
            alt={pin.title}
            onError={() => setImgError(true)}
            className="h-full max-h-[52dvh] w-full object-contain md:max-h-[90dvh] md:object-cover"
          />
        )}
      </div>

      {/* Right: Metadata & Actions */}
      <div className="flex max-h-[38dvh] flex-col justify-between overflow-y-auto p-5 sm:p-7 md:max-h-[90dvh]">
        <div className="space-y-5">
          {/* Top Action Bar */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onSelectBoard(pin.board);
                  onClose();
                }}
                className="rounded-full bg-neutral-100 px-3 py-1.5 text-xs font-semibold text-neutral-800 transition hover:bg-neutral-200"
              >
                {pin.board}
              </button>

              <a
                href={pin.imageUrl}
                target="_blank"
                rel="noopener noreferrer"
                download={`${pin.id}.jpg`}
                aria-label="Open or download source image"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-neutral-100 text-neutral-700 transition hover:bg-neutral-200 hover:text-neutral-900"
              >
                {pin.imageUrl.startsWith('blob:') ||
                pin.imageUrl.startsWith('data:') ? (
                  <Download className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                )}
              </a>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleSave(pin.id)}
                aria-pressed={isSaved}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold text-white transition active:scale-95 ${
                  isSaved
                    ? 'bg-neutral-900 hover:bg-neutral-800'
                    : 'bg-[#E60023] hover:bg-[#ad081b]'
                }`}
              >
                <Bookmark
                  className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`}
                  aria-hidden="true"
                />
                <span>{isSaved ? 'Saved' : 'Save'}</span>
              </button>

              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close pin details"
                autoFocus
                className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 transition hover:bg-neutral-200 hover:text-neutral-900"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Title & Description */}
          <div className="space-y-2.5">
            <h1
              id="pin-detail-title"
              className="text-xl font-bold leading-snug text-neutral-900 sm:text-2xl"
            >
              {pin.title}
            </h1>
            {pin.description && (
              <p className="text-sm leading-relaxed text-neutral-600">
                {pin.description}
              </p>
            )}
          </div>

          {/* Clickable Tag Chips */}
          {pin.tags?.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                <TagIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Tags</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {pin.tags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => {
                      onSelectTag(tag);
                      onClose();
                    }}
                    className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-xs font-medium text-neutral-700 transition hover:border-neutral-300 hover:bg-neutral-100 hover:text-neutral-900"
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Author Attribution */}
        <div className="mt-6 flex items-center justify-between border-t border-neutral-100 pt-4">
          <div className="flex items-center gap-3">
            <div
              aria-hidden="true"
              style={{
                backgroundColor: pin.author?.avatarColor || '#111827',
              }}
              className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white"
            >
              {authorInitial}
            </div>
            <div>
              <p className="text-sm font-semibold text-neutral-900">
                {pin.author?.name || 'PinFlow Creator'}
              </p>
              <p className="text-xs text-neutral-500">
                {pin.author?.handle || '@pinflow'}
              </p>
            </div>
          </div>

          {pin.createdAt && (
            <time
              dateTime={pin.createdAt}
              className="text-xs text-neutral-400"
            >
              {new Date(pin.createdAt).toLocaleDateString(undefined, {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </time>
          )}
        </div>
      </div>
    </dialog>
  );
}
