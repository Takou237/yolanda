import { useState, type ChangeEvent, type ReactNode } from "react";
import { useSiteContent } from "../context/SiteContentContext";
import { AVAILABLE_ASSETS } from "../data/defaultSiteContent";
import type { BilingualText } from "../types/cms";

export const adminInputClass =
  "w-full rounded-lg border border-[#d6cbc2] bg-white px-3 py-2 text-sm text-[#1d1c1d] transition focus:border-[#713443] focus:outline-none";

export const adminLabelClass = "block text-xs font-semibold uppercase tracking-wider text-[#5a504b] mb-1.5";

export function SectionCard({
  title,
  description,
  actions,
  children,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-[#e2d7ce] bg-white p-5 shadow-xs sm:p-6">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3 border-b border-[#efe7e0] pb-4">
        <div>
          <h3 className="font-[family-name:var(--serif)] text-2xl text-[#1d1c1d]">{title}</h3>
          {description && <p className="mt-1 text-sm text-[#6b605a]">{description}</p>}
        </div>
        {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      </div>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

export function BilingualField({
  label,
  value,
  onChange,
  multiline = false,
  rows = 2,
}: {
  label: string;
  value: BilingualText;
  onChange: (next: BilingualText) => void;
  multiline?: boolean;
  rows?: number;
}) {
  return (
    <div className="rounded-xl border border-[#efe7e0] bg-[#fcfaf8] p-3.5">
      <span className={adminLabelClass}>{label}</span>
      <div className="grid gap-3 md:grid-cols-2">
        <div>
          <span className="mb-1 inline-block rounded bg-[#efe7e0] px-1.5 py-0.5 text-[10px] font-bold text-[#713443]">FR</span>
          {multiline ? (
            <textarea
              rows={rows}
              className={adminInputClass}
              value={value.fr}
              onChange={(e) => onChange({ ...value, fr: e.target.value })}
            />
          ) : (
            <input
              type="text"
              className={adminInputClass}
              value={value.fr}
              onChange={(e) => onChange({ ...value, fr: e.target.value })}
            />
          )}
        </div>
        <div>
          <span className="mb-1 inline-block rounded bg-[#e8edf2] px-1.5 py-0.5 text-[10px] font-bold text-[#334953]">EN</span>
          {multiline ? (
            <textarea
              rows={rows}
              className={adminInputClass}
              value={value.en}
              onChange={(e) => onChange({ ...value, en: e.target.value })}
            />
          ) : (
            <input
              type="text"
              className={adminInputClass}
              value={value.en}
              onChange={(e) => onChange({ ...value, en: e.target.value })}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export function SimpleField({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (next: string) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className={adminLabelClass}>{label}</label>
      <input
        type={type}
        className={adminInputClass}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

export function ImagePickerField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (next: string) => void;
}) {
  const { uploadImage } = useSiteContent();
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const res = await uploadImage(file);
    setUploading(false);
    event.target.value = "";
    if (res.ok && res.url) {
      onChange(res.url);
    } else {
      alert(res.error || "Erreur lors du téléversement de l'image.");
    }
  };

  return (
    <div className="rounded-xl border border-[#efe7e0] bg-[#fcfaf8] p-3.5">
      <span className={adminLabelClass}>{label}</span>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="size-16 shrink-0 overflow-hidden rounded-lg border border-[#d6cbc2] bg-[#f4f0e9]">
          {value ? (
            <img src={value} alt="" className="h-full w-full object-cover" />
          ) : (
            <div className="grid h-full w-full place-items-center text-xs text-[#8c7f77]">Aucune</div>
          )}
        </div>
        <div className="flex-1 space-y-2">
          <input
            type="text"
            className={adminInputClass}
            value={value}
            placeholder="/assets/... ou https://..."
            onChange={(e) => onChange(e.target.value)}
          />
          <div className="flex flex-wrap items-center gap-2">
            <select
              className="rounded-lg border border-[#d6cbc2] bg-white px-2.5 py-1.5 text-xs text-[#1d1c1d]"
              value={AVAILABLE_ASSETS.some((a) => a.path === value) ? value : ""}
              onChange={(e) => {
                if (e.target.value) onChange(e.target.value);
              }}
            >
              <option value="">Choisir un média existant…</option>
              {AVAILABLE_ASSETS.map((asset) => (
                <option key={asset.path} value={asset.path}>
                  {asset.label} ({asset.path})
                </option>
              ))}
            </select>
            <label className="cursor-pointer rounded-lg border border-[#713443] px-3 py-1.5 text-xs font-semibold text-[#713443] transition hover:bg-[#713443] hover:text-white">
              {uploading ? "Envoi..." : "Importer un fichier"}
              <input type="file" accept="image/*" className="hidden" disabled={uploading} onChange={handleFileUpload} />
            </label>
            {value && (
              <button
                type="button"
                onClick={() => onChange("")}
                className="rounded-lg border border-[#d6cbc2] px-2.5 py-1.5 text-xs text-[#6b605a] hover:bg-[#efe7e0]"
              >
                Effacer
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
