import { useState } from "preact/hooks";
import { Layout } from "./components/Layout";
import { BountyForm } from "./components/BountyForm";
import type { BountyFormSubmit } from "./components/BountyForm";
import { WantedPoster } from "./components/WantedPoster";
import { RankingList } from "./components/RankingList";
import { BountyQuizModal } from "./components/BountyQuizModal";
import { usePirates } from "./hooks/usePirates";
import { getRandomWantedReason } from "./data/wantedReasons";
import type { Pirate } from "./types/bounty";

export function App() {
  const [activeTab, setActiveTab] = useState<"creator" | "ranking">("creator");
  const [preview, setPreview] = useState<BountyFormSubmit>({ name: "", avatarUrl: "" });
  const [quizOpen, setQuizOpen] = useState(false);
  const [pendingPirate, setPendingPirate] = useState<BountyFormSubmit | null>(null);
  const { pirates, loading, error, addPirate, removePirate, refresh } = usePirates();

  const handleFormSubmit = (data: BountyFormSubmit) => {
    setPendingPirate(data);
    setQuizOpen(true);
  };

  const handleQuizComplete = async (bounty: number) => {
    if (pendingPirate) {
      try {
        await addPirate({
          name: pendingPirate.name,
          avatarUrl: pendingPirate.avatarUrl,
          bounty,
          wantedReason: getRandomWantedReason(),
        });
        setPendingPirate(null);
        setActiveTab("ranking");
      } catch {
        // error ya está en usePirates
      }
    }
    setQuizOpen(false);
  };

  const handleQuizClose = () => {
    setQuizOpen(false);
    setPendingPirate(null);
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {error && (
        <div
          class="bounty-api-error"
          role="alert"
          style={{
            padding: "0.5rem 1rem",
            margin: "0 1rem 0.5rem",
            background: "rgba(200, 71, 44, 0.2)",
            border: "1px solid var(--bounty-red, #c8472c)",
            borderRadius: "4px",
            color: "var(--text-on-wood)",
            fontSize: "0.9rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
            flexWrap: "wrap",
          }}
        >
          <span>Error de conexión con la API: {error}</span>
          <button
            type="button"
            class="bounty-form-input bounty-form-submit"
            style={{ padding: "0.25rem 0.75rem", fontSize: "0.85rem" }}
            onClick={() => refresh()}
          >
            Reintentar
          </button>
        </div>
      )}
      <div
        id="panel-creator"
        role="tabpanel"
        aria-labelledby="tab-creator"
        hidden={activeTab !== "creator"}
      >
        {activeTab === "creator" && (
          <div class="bounty-creator-layout">
            <section class="bounty-creator-form" aria-label="Formulario">
              <BountyForm onSubmit={handleFormSubmit} onPreviewChange={setPreview} />
            </section>
            <section class="bounty-creator-preview" aria-label="Vista previa del cartel">
              <WantedPoster
                name={preview.name || "???"}
                avatarUrl={preview.avatarUrl}
                bounty="??? Berry"
              />
            </section>
          </div>
        )}
      </div>

      <div
        id="panel-ranking"
        role="tabpanel"
        aria-labelledby="tab-ranking"
        hidden={activeTab !== "ranking"}
      >
        {activeTab === "ranking" && (
          <RankingList
            pirates={pirates as Pirate[]}
            loading={loading}
            error={error}
            onRemove={removePirate}
            onRetry={refresh}
          />
        )}
      </div>

      <BountyQuizModal
        isOpen={quizOpen}
        onComplete={handleQuizComplete}
        onClose={handleQuizClose}
      />
    </Layout>
  );
}
