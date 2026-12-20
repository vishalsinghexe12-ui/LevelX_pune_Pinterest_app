import { useState } from 'react';
import { Download, ExternalLink, ImageOff } from 'lucide-react';

export function PinCard({ pin, isSaved, onToggleSave, onSelect }) {
  const [imgError, setImgError] = useState(false);

  const handleSaveClick = (e) => {
    e.stopPropagation();
    onToggleSave(pin.id);
  };

  const handleQuickAction = (e) => {
    e.stopPropagation();
  };

  return (
    <article className="mb-4 break-inside-avoid">
      <div className="group relative overflow-hidden rounded-2xl bg-neutral-100 shadow-xs ring-1 ring-black/5 transition duration-200 hover:shadow-md">
        <button
          type="button"
          onClick={() => onSelect(pin)}
          aria-label={`View details for ${pin.title}`}
          className="block w-full cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#E60023]"
        >
          {imgError ? (
            <div className="flex min-h-[220px] flex-col items-center justify-center gap-2 bg-gradient-to-br from-neutral-100 to-neutral-200 p-6 text-center text-neutral-500">
              <ImageOff className="h-8 w-8 text-neutral-400" aria-hidden="true" />
              <p className="text-xs font-semibold text-neutral-700 line-clamp-2">
                {pin.title}
              </p>
              <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-medium text-neutral-600">
                {pin.board}
              </span>
            </div>
          ) : (
            <img
              src={pin.imageUrl}
              alt={pin.title}
              loading="lazy"
              decoding="async"
              onError={() => setImgError(true)}
              style={pin.aspectRatio ? { aspectRatio: pin.aspectRatio } : undefined}
              className="block w-full object-cover transition duration-300 group-hover:scale-[1.02]"
            />
          )}
        </button>

        {/* Hover / Focus Overlay */}
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-between bg-gradient-to-b from-black/45 via-transparent to-black/45 p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
          <div className="flex items-start justify-between gap-2">
            <span className="rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
              {pin.board}
            </span>
            <button
              type="button"
              onClick={handleSaveClick}
              aria-pressed={isSaved}
              aria-label={`${isSaved ? 'Saved' : 'Save'} ${pin.title}`}
              className={`pointer-events-auto rounded-full px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition active:scale-95 ${
                isSaved
                  ? 'bg-neutral-900 hover:bg-neutral-800'
                  : 'bg-[#E60023] hover:bg-[#ad081b]'
              }`}
            >
              {isSaved ? 'Saved' : 'Save'}
            </button>
          </div>

          <div className="flex items-end justify-between gap-2">
            <span className="line-clamp-1 text-xs font-medium text-white/95 drop-shadow-xs">
              {pin.author?.name}
            </span>
            <div className="pointer-events-auto flex items-center gap-1.5">
              <a
                href={pin.imageUrl}
                target="_blank"
                rel="noopener noreferrer"
                download={`${pin.id}.jpg`}
                onClick={handleQuickAction}
                aria-label={`Open or download ${pin.title}`}
                title="Open image in new tab"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-neutral-900 shadow-sm backdrop-blur-xs transition hover:bg-white"
              >
                {pin.imageUrl.startsWith('blob:') ||
                pin.imageUrl.startsWith('data:') ? (
                  <Download className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                )}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle caption beneath card */}
      <div className="mt-1.5 flex items-center justify-between gap-2 px-1">
        <button
          type="button"
          onClick={() => onSelect(pin)}
          className="line-clamp-1 text-left text-xs font-semibold text-neutral-800 hover:underline"
        >
          {pin.title}
        </button>
      </div>
    </article>
  );
}
