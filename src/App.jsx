import { useMemo, useState } from 'react';
import { Bookmark, Sparkles, RotateCcw } from 'lucide-react';
import { DEFAULT_BOARDS, SEED_PINS } from './data/pins';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Navbar } from './components/Navbar';
import { BoardFilterBar } from './components/BoardFilterBar';
import { PinCard } from './components/PinCard';
import { PinDetailModal } from './components/PinDetailModal';
import { CreatePinModal } from './components/CreatePinModal';
import { BoardPlannerDrawer } from './components/BoardPlannerDrawer';

export default function App() {
  const [pins, setPins] = useLocalStorage('pinflow_pins', SEED_PINS);
  const [boards, setBoards] = useLocalStorage('pinflow_boards', DEFAULT_BOARDS);
  const [savedIds, setSavedIds] = useLocalStorage('pinflow_saved_ids', []);

  const [activeTab, setActiveTab] = useState('home');
  const [selectedBoard, setSelectedBoard] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPinId, setSelectedPinId] = useState(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isPlannerOpen, setIsPlannerOpen] = useState(false);

  const savedIdSet = useMemo(() => new Set(savedIds), [savedIds]);

  const selectedPin = useMemo(
    () => pins.find((p) => p.id === selectedPinId) || null,
    [pins, selectedPinId]
  );

  const filteredPins = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return pins.filter((pin) => {
      if (activeTab === 'saved' && !savedIdSet.has(pin.id)) {
        return false;
      }
      if (selectedBoard !== 'All' && pin.board !== selectedBoard) {
        return false;
      }
      if (!query) {
        return true;
      }
      const inTitle = pin.title?.toLowerCase().includes(query);
      const inDescription = pin.description?.toLowerCase().includes(query);
      const inBoard = pin.board?.toLowerCase().includes(query);
      const inTags = pin.tags?.some((tag) => tag.toLowerCase().includes(query));
      return inTitle || inDescription || inBoard || inTags;
    });
  }, [pins, activeTab, savedIdSet, selectedBoard, searchQuery]);

  const handleToggleSave = (pinId) => {
    setSavedIds((prev) =>
      prev.includes(pinId)
        ? prev.filter((id) => id !== pinId)
        : [...prev, pinId]
    );
  };

  const handleCreateBoard = (boardName) => {
    setBoards((prev) =>
      prev.some((b) => b.toLowerCase() === boardName.toLowerCase())
        ? prev
        : [...prev, boardName]
    );
  };

  const handleCreatePin = (newPin) => {
    setPins((prev) => [newPin, ...prev]);
    setActiveTab('home');
    setSelectedBoard('All');
    setSearchQuery('');
  };

  const handleResetHome = () => {
    setActiveTab('home');
    setSelectedBoard('All');
    setSearchQuery('');
  };

  const hasActiveFilters =
    activeTab === 'saved' ||
    selectedBoard !== 'All' ||
    searchQuery.trim().length > 0;

  const activeBoardTitle =
    activeTab === 'saved'
      ? selectedBoard !== 'All'
        ? `Saved · ${selectedBoard}`
        : 'Saved Pins'
      : selectedBoard !== 'All'
        ? selectedBoard
        : 'Discover Ideas';

  const activePlannerLabel =
    activeTab === 'saved'
      ? selectedBoard !== 'All'
        ? `Saved · ${selectedBoard}`
        : 'Saved'
      : selectedBoard !== 'All'
        ? selectedBoard
        : 'All Boards';

  return (
    <div className="min-h-dvh bg-white text-neutral-900">
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        savedCount={savedIds.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenCreate={() => setIsCreateOpen(true)}
        onResetHome={handleResetHome}
      />

      <BoardFilterBar
        boards={boards}
        selectedBoard={selectedBoard}
        onSelectBoard={setSelectedBoard}
        onCreateBoard={handleCreateBoard}
        onOpenPlanner={() => setIsPlannerOpen(true)}
        isPlannerOpen={isPlannerOpen}
      />

      <main
        id="main-feed"
        tabIndex={-1}
        className="mx-auto max-w-[1600px] px-3 py-5 outline-none sm:px-6 sm:py-6"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-lg font-bold tracking-tight text-neutral-900">
              {activeBoardTitle}
            </h1>
            <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-semibold text-neutral-600">
              {filteredPins.length} {filteredPins.length === 1 ? 'pin' : 'pins'}
            </span>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetHome}
              className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold text-neutral-700 transition hover:bg-neutral-200 hover:text-neutral-900"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset filters</span>
            </button>
          )}
        </div>

        {filteredPins.length > 0 ? (
          <div className="columns-2 sm:columns-3 md:columns-4 lg:columns-5 gap-4">
            {filteredPins.map((pin) => (
              <PinCard
                key={pin.id}
                pin={pin}
                isSaved={savedIdSet.has(pin.id)}
                onToggleSave={handleToggleSave}
                onSelect={(p) => setSelectedPinId(p.id)}
              />
            ))}
          </div>
        ) : (
          <section className="mx-auto my-12 flex max-w-md flex-col items-center rounded-3xl border border-neutral-200 bg-neutral-50/70 px-6 py-12 text-center">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-xs ring-1 ring-black/5">
              {activeTab === 'saved' ? (
                <Bookmark className="h-6 w-6 text-[#E60023]" aria-hidden="true" />
              ) : (
                <Sparkles className="h-6 w-6 text-[#E60023]" aria-hidden="true" />
              )}
            </div>
            <h2 className="text-base font-bold text-neutral-900">
              {activeTab === 'saved' && savedIds.length === 0
                ? 'No saved pins yet'
                : 'No matching pins found'}
            </h2>
            <p className="mt-1.5 text-sm text-neutral-600">
              {activeTab === 'saved' && savedIds.length === 0
                ? 'Hover over any pin in Home and click Save to build your personal inspiration collection.'
                : 'Try clearing your search query or switching to another board filter.'}
            </p>
            <button
              type="button"
              onClick={handleResetHome}
              className="mt-5 rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-neutral-800"
            >
              Browse all pins
            </button>
          </section>
        )}
      </main>

      <PinDetailModal
        pin={selectedPin}
        isSaved={selectedPin ? savedIdSet.has(selectedPin.id) : false}
        onToggleSave={handleToggleSave}
        onSelectTag={(tag) => {
          setActiveTab('home');
          setSelectedBoard('All');
          setSearchQuery(tag);
        }}
        onSelectBoard={(board) => {
          setSelectedBoard(board);
        }}
        onClose={() => setSelectedPinId(null)}
      />

      <CreatePinModal
        isOpen={isCreateOpen}
        boards={boards}
        defaultBoard={selectedBoard}
        onClose={() => setIsCreateOpen(false)}
        onCreate={handleCreatePin}
      />

      <BoardPlannerDrawer
        isOpen={isPlannerOpen}
        boardLabel={activePlannerLabel}
        pins={filteredPins}
        onClose={() => setIsPlannerOpen(false)}
        onSelectTag={(tag) => {
          setActiveTab('home');
          setSelectedBoard('All');
          setSearchQuery(tag);
        }}
      />
    </div>
  );
}
