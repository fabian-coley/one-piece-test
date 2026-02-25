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
      <span class="bounty-tab-rope" aria-hidden="true" />
      {tabs.map(({ id, label }) => (
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === id}
          aria-controls={`panel-${id}`}
          id={`tab-${id}`}
          class={`bounty-tab bounty-tab--${id}${activeTab === id ? " bounty-tab--active" : ""}`}
          onClick={() => onTabChange(id)}
        >
          <span class="bounty-tab-label">{label}</span>
        </button>
      ))}
      <span class="bounty-tab-rope bounty-tab-rope--end" aria-hidden="true" />
    </nav>
  );
}
