import { useRef, useState } from "preact/hooks";

export interface BountyFormSubmit {
  name: string;
  avatarUrl: string;
}

type BountyFormProps = {
  onSubmit: (data: BountyFormSubmit) => void;
  onPreviewChange?: (data: BountyFormSubmit) => void;
  disabled?: boolean;
};

export function BountyForm({ onSubmit, onPreviewChange, disabled = false }: BountyFormProps) {
  const [name, setName] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const updatePreview = (n: string, url: string) => {
    onPreviewChange?.({ name: n, avatarUrl: url });
  };

  const handleFileChange = (e: Event) => {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file || !file.type.startsWith("image/")) {
      setAvatarUrl("");
      updatePreview(name, "");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const url = reader.result as string;
      setAvatarUrl(url);
      updatePreview(name, url);
    };
    reader.readAsDataURL(file);
  };

  const handleNameInput = (e: Event) => {
    const n = (e.target as HTMLInputElement).value;
    setName(n);
    updatePreview(n, avatarUrl);
  };

  const handleSubmit = (e: Event) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSubmit({ name: name.trim(), avatarUrl });
    setName("");
    setAvatarUrl("");
    updatePreview("", "");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <form onSubmit={handleSubmit} class="bounty-form" style={{ display: "flex", flexDirection: "column", gap: "1rem", maxWidth: "280px" }}>
      <label for="bounty-name" style={{ fontFamily: "var(--font-body)", fontWeight: 600 }}>
        Nombre del pirata
      </label>
      <input
        id="bounty-name"
        type="text"
        class="bounty-input"
        placeholder="Ej. Monkey D. Luffy"
        value={name}
        onInput={handleNameInput}
        required
        maxLength={80}
      />
      <label for="bounty-photo" style={{ fontFamily: "var(--font-body)", fontWeight: 600 }}>
        Foto (opcional)
      </label>
      <input
        id="bounty-photo"
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        class="bounty-input"
        style={{ padding: "0.4em" }}
      />
      <button type="submit" class="bounty-btn" disabled={disabled}>
        Añadir al ranking
      </button>
    </form>
  );
}
