type TabId = "creator" | "ranking";

type TabNavProps = {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
};

const tabs: { id: TabId; label: string }[] = [
  { id: "creator", label: "Crear recompensa" },
  { id: "ranking", label: "Ranking" },
];

export function TabNav({ activeTab, onTabChange }: TabNavProps) {
  return (
    <nav class="bounty-tab-nav" role="tablist" aria-label="Navegación principal">
      {tabs.map(({ id, label }) => (
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === id}
          aria-controls={`panel-${id}`}
          id={`tab-${id}`}
          class="bounty-tab"
          onClick={() => onTabChange(id)}
        >
          {label}
        </button>
      ))}
    </nav>
  );
}
