import { useEffect, useRef, useState } from 'react';
import { X, Link as LinkIcon, Upload, ImagePlus } from 'lucide-react';

export function CreatePinModal({ isOpen, boards, defaultBoard, onClose, onCreate }) {
  const dialogRef = useRef(null);
  const objectUrlRef = useRef(null);

  const [sourceMode, setSourceMode] = useState('url'); // 'url' | 'file'
  const [imageUrl, setImageUrl] = useState('');
  const [filePreviewUrl, setFilePreviewUrl] = useState('');
  const [fileName, setFileName] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [board, setBoard] = useState(defaultBoard !== 'All' ? defaultBoard : boards[0] || 'UI Inspiration');
  const [error, setError] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      setBoard(
        defaultBoard && defaultBoard !== 'All'
          ? defaultBoard
          : boards[0] || 'UI Inspiration'
      );
      setError('');
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen, defaultBoard, boards]);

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

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, []);

  const resetForm = () => {
    setImageUrl('');
    setFilePreviewUrl('');
    setFileName('');
    setTitle('');
    setDescription('');
    setTagsInput('');
    setError('');
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
    }
    const preview = URL.createObjectURL(file);
    objectUrlRef.current = preview;
    setFilePreviewUrl(preview);
    setFileName(file.name);
    if (error) setError('');
  };

  const activeImage = sourceMode === 'url' ? imageUrl.trim() : filePreviewUrl;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!activeImage) {
      setError(
        sourceMode === 'url'
          ? 'Please enter an image URL.'
          : 'Please select a local image file.'
      );
      return;
    }
    if (!title.trim()) {
      setError('Please enter a pin title.');
      return;
    }

    const parsedTags = tagsInput
      .split(',')
      .map((t) => t.trim().toLowerCase().replace(/^#/, ''))
      .filter(Boolean);

    // Note: Do not revoke objectUrlRef here because the created pin renders it in the feed.
    objectUrlRef.current = null;

    onCreate({
      id: `pin-${Date.now()}`,
      title: title.trim(),
      description: description.trim(),
      imageUrl: activeImage,
      board: board || boards[0] || 'UI Inspiration',
      tags: [...new Set(parsedTags)],
      author: {
        name: 'You',
        handle: '@pinflow_creator',
        avatarColor: '#E60023',
      },
      createdAt: new Date().toISOString(),
    });

    resetForm();
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="create-pin-title"
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
      className="m-auto max-h-[90dvh] w-[min(780px,calc(100vw-2rem))] overflow-y-auto rounded-3xl bg-white p-0 text-neutral-900 shadow-2xl ring-1 ring-black/10"
    >
      <div className="flex items-center justify-between border-b border-neutral-100 px-6 py-4">
        <h1 id="create-pin-title" className="text-lg font-bold text-neutral-900">
          Create Pin
        </h1>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close create pin dialog"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 transition hover:bg-neutral-200 hover:text-neutral-900"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-6 p-6 md:grid-cols-12"
      >
        {/* Left: Image Source & Preview */}
        <div className="space-y-3 md:col-span-5">
          <div className="grid grid-cols-2 rounded-xl bg-neutral-100 p-1">
            <button
              type="button"
              onClick={() => {
                setSourceMode('url');
                setError('');
              }}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition ${
                sourceMode === 'url'
                  ? 'bg-white text-neutral-900 shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              <LinkIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Image URL</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setSourceMode('file');
                setError('');
              }}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition ${
                sourceMode === 'file'
                  ? 'bg-white text-neutral-900 shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Local File</span>
            </button>
          </div>

          {sourceMode === 'url' ? (
            <div>
              <label
                htmlFor="pin-image-url"
                className="mb-1 block text-xs font-semibold text-neutral-700"
              >
                Image URL
              </label>
              <input
                id="pin-image-url"
                type="url"
                value={imageUrl}
                onChange={(e) => {
                  setImageUrl(e.target.value);
                  if (error) setError('');
                }}
                placeholder="https://images.unsplash.com/..."
                autoFocus={sourceMode === 'url'}
                className="w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm text-neutral-900 placeholder-neutral-400 outline-none transition focus:border-neutral-900"
              />
            </div>
          ) : (
            <div>
              <label
                htmlFor="pin-image-file"
                className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-neutral-300 bg-neutral-50 px-4 py-5 text-center transition hover:border-neutral-400 hover:bg-neutral-100"
              >
                <Upload className="h-6 w-6 text-neutral-500" aria-hidden="true" />
                <span className="text-xs font-semibold text-neutral-700">
                  {fileName || 'Choose an image file'}
                </span>
                <span className="text-[11px] text-neutral-500">
                  PNG, JPG, WebP, or GIF
                </span>
                <input
                  id="pin-image-file"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="visually-hidden"
                />
              </label>
            </div>
          )}

          {/* Live Preview */}
          <div className="flex min-h-[210px] items-center justify-center overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50">
            {activeImage ? (
              <img
                src={activeImage}
                alt="Pin preview"
                className="max-h-[280px] w-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center gap-2 p-6 text-center text-neutral-400">
                <ImagePlus className="h-8 w-8" aria-hidden="true" />
                <span className="text-xs font-medium">
                  Image preview appears here
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Right: Metadata Fields */}
        <div className="flex flex-col justify-between space-y-4 md:col-span-7">
          <div className="space-y-4">
            <div>
              <label
                htmlFor="pin-title"
                className="mb-1 block text-xs font-semibold text-neutral-700"
              >
                Title
              </label>
              <input
                id="pin-title"
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Add a descriptive title"
                maxLength={100}
                className="w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 outline-none transition focus:border-neutral-900"
              />
            </div>

            <div>
              <label
                htmlFor="pin-description"
                className="mb-1 block text-xs font-semibold text-neutral-700"
              >
                Description
              </label>
              <textarea
                id="pin-description"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Tell everyone what this Pin is about..."
                className="w-full resize-none rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 outline-none transition focus:border-neutral-900"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="pin-board"
                  className="mb-1 block text-xs font-semibold text-neutral-700"
                >
                  Board
                </label>
                <select
                  id="pin-board"
                  value={board}
                  onChange={(e) => setBoard(e.target.value)}
                  className="w-full rounded-xl border border-neutral-300 bg-white px-3 py-2.5 text-sm text-neutral-900 outline-none transition focus:border-neutral-900"
                >
                  {boards.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="pin-tags"
                  className="mb-1 block text-xs font-semibold text-neutral-700"
                >
                  Tags (comma-separated)
                </label>
                <input
                  id="pin-tags"
                  type="text"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  placeholder="minimal, grid, inspiration"
                  className="w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 outline-none transition focus:border-neutral-900"
                />
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl bg-red-50 px-3.5 py-2 text-xs font-semibold text-[#E60023]"
              >
                {error}
              </p>
            )}
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-neutral-100 pt-4">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="rounded-full bg-neutral-100 px-4 py-2 text-sm font-semibold text-neutral-700 transition hover:bg-neutral-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-full bg-[#E60023] px-5 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-[#ad081b] active:scale-[0.98]"
            >
              Publish Pin
            </button>
          </div>
        </div>
      </form>
    </dialog>
  );
}
