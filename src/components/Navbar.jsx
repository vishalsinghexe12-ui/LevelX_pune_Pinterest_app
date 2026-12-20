import { Search, Plus, Bookmark, X } from 'lucide-react';

export function Navbar({
  activeTab,
  onTabChange,
  savedCount,
  searchQuery,
  onSearchChange,
  onOpenCreate,
  onResetHome,
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200/80 bg-white/95 backdrop-blur-md">
      <a
        href="#main-feed"
        className="visually-hidden rounded-full bg-neutral-900 px-4 py-2 text-sm font-semibold text-white focus:fixed focus:top-3 focus:left-3 focus:z-50"
      >
        Skip to content
      </a>

      <div className="mx-auto flex max-w-[1600px] items-center gap-2 px-3 py-3 sm:gap-3 sm:px-6">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={onResetHome}
          aria-label="PinFlow Home"
          className="flex shrink-0 items-center gap-2 rounded-full p-1 pr-2 transition hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E60023]"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E60023] text-lg font-extrabold tracking-tight text-white shadow-sm"
          >
            P
          </span>
          <span className="hidden text-base font-bold tracking-tight text-neutral-900 md:inline">
            PinFlow
          </span>
        </button>

        {/* Primary Navigation */}
        <nav aria-label="Primary" className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => onTabChange('home')}
            aria-current={activeTab === 'home' ? 'page' : undefined}
            className={`rounded-full px-3.5 py-2 text-sm font-semibold transition sm:px-4 ${
              activeTab === 'home'
                ? 'bg-neutral-900 text-white'
                : 'text-neutral-700 hover:bg-neutral-100'
            }`}
          >
            Home
          </button>

          <button
            type="button"
            onClick={() => onTabChange('saved')}
            aria-current={activeTab === 'saved' ? 'page' : undefined}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold transition sm:px-4 ${
              activeTab === 'saved'
                ? 'bg-neutral-900 text-white'
                : 'text-neutral-700 hover:bg-neutral-100'
            }`}
          >
            <Bookmark className="h-4 w-4" aria-hidden="true" />
            <span>Saved</span>
            <span
              className={`inline-flex min-w-[1.35rem] items-center justify-center rounded-full px-1.5 py-0.5 text-xs font-bold ${
                activeTab === 'saved'
                  ? 'bg-[#E60023] text-white'
                  : 'bg-neutral-200 text-neutral-800'
              }`}
            >
              {savedCount}
            </span>
          </button>
        </nav>

        {/* Live Search Bar */}
        <div className="relative min-w-0 flex-1" role="search">
          <label htmlFor="pinflow-search" className="visually-hidden">
            Search pins by title, description, or tags
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-neutral-500"
            aria-hidden="true"
          />
          <input
            id="pinflow-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search pins, tags, or ideas..."
            className="w-full rounded-full border border-transparent bg-neutral-100 py-2.5 pr-9 pl-10 text-sm text-neutral-900 placeholder-neutral-500 transition outline-none hover:bg-neutral-200/70 focus:border-neutral-300 focus:bg-white focus:ring-2 focus:ring-neutral-900/10"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-2.5 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-neutral-500 transition hover:bg-neutral-200 hover:text-neutral-900"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Create Button */}
        <button
          type="button"
          onClick={onOpenCreate}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#E60023] px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#ad081b] active:scale-[0.98] sm:px-4"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">Create</span>
        </button>
      </div>
    </header>
  );
}
