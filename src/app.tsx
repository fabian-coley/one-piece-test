import { useState } from "preact/hooks";
import { Layout } from "./components/Layout";
import { BountyForm } from "./components/BountyForm";
import type { BountyFormSubmit } from "./components/BountyForm";
import { WantedPoster } from "./components/WantedPoster";
import { RankingList } from "./components/RankingList";
import { useLocalStorage } from "./hooks/useLocalStorage";
import type { Pirate } from "./types/bounty";

/** Recompensa mock por defecto hasta que el backend asigne valor por actividad. */
const DEFAULT_BOUNTY_MOCK = 1_000_000;

export function App() {
  const [activeTab, setActiveTab] = useState<"creator" | "ranking">("creator");
  const [preview, setPreview] = useState<BountyFormSubmit>({ name: "", avatarUrl: "" });
  const { pirates, addPirate } = useLocalStorage();

  const handleFormSubmit = (data: BountyFormSubmit) => {
    addPirate({
      name: data.name,
      avatarUrl: data.avatarUrl,
      bounty: DEFAULT_BOUNTY_MOCK,
    });
    setActiveTab("ranking");
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      <div
        id="panel-creator"
        role="tabpanel"
        aria-labelledby="tab-creator"
        hidden={activeTab !== "creator"}
      >
        {activeTab === "creator" && (
          <div class="bounty-creator-layout">
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", alignItems: "center" }}>
              <BountyForm onSubmit={handleFormSubmit} onPreviewChange={setPreview} />
              <div style={{ marginTop: "0.5rem" }}>
                <p style={{ fontFamily: "var(--font-body)", fontSize: "0.9rem", color: "var(--bounty-sepia)", marginBottom: "0.5rem" }}>
                  Vista previa
                </p>
                <WantedPoster
                  name={preview.name || "???"}
                  avatarUrl={preview.avatarUrl}
                  bounty="??? Berry"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      <div
        id="panel-ranking"
        role="tabpanel"
        aria-labelledby="tab-ranking"
        hidden={activeTab !== "ranking"}
      >
        {activeTab === "ranking" && <RankingList pirates={pirates as Pirate[]} />}
      </div>
    </Layout>
  );
}
