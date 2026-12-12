export type PreviewStage = 'countdown' | 'envelope' | 'main';

interface PreviewControlsProps {
  currentStage: PreviewStage;
  onSelectStage: (stage: PreviewStage) => void;
}

export function PreviewControls({ currentStage, onSelectStage }: PreviewControlsProps) {
  const options: { id: PreviewStage; label: string }[] = [
    { id: 'countdown', label: 'Countdown' },
    { id: 'envelope', label: 'Envelope' },
    { id: 'main', label: 'Full Letter' },
  ];

  return (
    <aside
      aria-label="Developer Preview Switcher"
      className="fixed right-4 bottom-4 z-50 flex items-center gap-1.5 rounded-md border border-umber/20 bg-cream/95 p-1.5 shadow-lg backdrop-blur-sm"
    >
      <span className="px-2 font-serif text-[11px] tracking-wider text-umber uppercase">
        Preview
      </span>
      <div className="flex items-center gap-1">
        {options.map((option) => {
          const isActive = currentStage === option.id;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onSelectStage(option.id)}
              aria-pressed={isActive}
              className={`min-h-[32px] cursor-pointer rounded-xs px-2.5 py-1 font-serif text-xs transition-colors whitespace-nowrap ${
                isActive
                  ? 'bg-burgundy text-cream'
                  : 'text-espresso hover:bg-parchment'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </aside>
  );
}
