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
    <div class="bounty-page-bg">
      <header style={{ padding: "1rem 1rem 0", textAlign: "center" }}>
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.25rem, 6vw, 4rem)",
            margin: "0 0 0.5rem",
            color: "var(--text-on-wood)",
            textShadow: "1px 1px 2px rgba(0,0,0,0.4), 0 0 8px rgba(11,48,117,0.5)",
          }}
        >
          Bounty Generator
        </h1>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "clamp(1.25rem, 2.5vw, 1.5rem)",
            color: "var(--text-on-wood)",
            margin: 0,
            textShadow: "0 1px 3px rgba(0,0,0,0.6), 0 0 12px rgba(0,0,0,0.4), 1px 1px 2px rgba(11,48,117,0.5)",
            letterSpacing: "0.08em",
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
