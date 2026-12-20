import { useState, useRef, useEffect } from 'react';
import { Plus, Check, X, Sparkles } from 'lucide-react';

export function BoardFilterBar({
  boards,
  selectedBoard,
  onSelectBoard,
  onCreateBoard,
  onOpenPlanner,
  isPlannerOpen,
}) {
  const [isAdding, setIsAdding] = useState(false);
  const [newBoardName, setNewBoardName] = useState('');
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isAdding) {
      inputRef.current?.focus();
    }
  }, [isAdding]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = newBoardName.trim();
    if (!trimmed) {
      setError('Enter a board name');
      return;
    }
    const exists = boards.some(
      (b) => b.toLowerCase() === trimmed.toLowerCase()
    );
    if (exists) {
      setError('Board already exists');
      return;
    }
    onCreateBoard(trimmed);
    onSelectBoard(trimmed);
    setNewBoardName('');
    setError('');
    setIsAdding(false);
  };

  const handleCancel = () => {
    setNewBoardName('');
    setError('');
    setIsAdding(false);
  };

  return (
    <div className="border-b border-neutral-100 bg-white">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-3 px-3 py-3 sm:px-6">
        <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto no-scrollbar">
          <div
            role="tablist"
            aria-label="Filter pins by board"
            className="flex items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedBoard === 'All'}
              onClick={() => onSelectBoard('All')}
              className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                selectedBoard === 'All'
                  ? 'bg-neutral-900 text-white shadow-xs'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              }`}
            >
              All
            </button>

            {boards.map((board) => {
              const active = selectedBoard === board;
              return (
                <button
                  key={board}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectBoard(board)}
                  className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                    active
                      ? 'bg-neutral-900 text-white shadow-xs'
                      : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                  }`}
                >
                  {board}
                </button>
              );
            })}
          </div>

          <div className="h-5 w-px shrink-0 bg-neutral-200" aria-hidden="true" />

          {isAdding ? (
            <form
              onSubmit={handleSubmit}
              className="flex shrink-0 items-center gap-1.5"
            >
              <label htmlFor="new-board-input" className="visually-hidden">
                New board name
              </label>
              <input
                id="new-board-input"
                ref={inputRef}
                type="text"
                value={newBoardName}
                onChange={(e) => {
                  setNewBoardName(e.target.value);
                  if (error) setError('');
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') handleCancel();
                }}
                placeholder={error || 'Board name...'}
                maxLength={32}
                aria-invalid={Boolean(error)}
                className={`w-36 rounded-full border px-3 py-1 text-sm outline-none transition sm:w-44 ${
                  error
                    ? 'border-[#E60023] bg-red-50/50 text-neutral-900 placeholder-[#E60023]'
                    : 'border-neutral-300 bg-white text-neutral-900 focus:border-neutral-900'
                }`}
              />
              <button
                type="submit"
                aria-label="Create board"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E60023] text-white transition hover:bg-[#ad081b]"
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleCancel}
                aria-label="Cancel new board"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 transition hover:bg-neutral-200 hover:text-neutral-900"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </form>
          ) : (
            <button
              type="button"
              onClick={() => setIsAdding(true)}
              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-dashed border-neutral-300 px-3.5 py-1.5 text-sm font-semibold text-neutral-700 transition hover:border-neutral-400 hover:bg-neutral-50 hover:text-neutral-900"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>New Board</span>
            </button>
          )}
        </div>

        <div className="shrink-0 border-l border-neutral-200 pl-3">
          <button
            type="button"
            onClick={onOpenPlanner}
            aria-expanded={isPlannerOpen}
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#E60023] to-[#ff385c] px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition hover:brightness-95 active:scale-[0.98] sm:text-sm"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>AI Plan Board</span>
          </button>
        </div>
      </div>
    </div>
  );
}
