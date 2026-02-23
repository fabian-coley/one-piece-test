import type { ComponentChildren } from "preact";
import { TabNav } from "./TabNav";

type TabId = "creator" | "ranking";

type LayoutProps = {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
  children: ComponentChildren;
};

export function Layout({ activeTab, onTabChange, children }: LayoutProps) {
  return (
    <div class="bounty-page-bg bounty-paper-texture">
      <header style={{ padding: "1rem 1rem 0", textAlign: "center" }}>
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.5rem, 5vw, 2.5rem)",
            margin: "0 0 0.5rem",
            color: "var(--bounty-ink)",
          }}
        >
          Bounty Generator
        </h1>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.95rem",
            color: "var(--bounty-sepia)",
            margin: 0,
          }}
        >
          Great Pirate Era
        </p>
      </header>
      <main style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1rem 2rem" }}>
        <TabNav activeTab={activeTab} onTabChange={onTabChange} />
        {children}
      </main>
    </div>
  );
}
