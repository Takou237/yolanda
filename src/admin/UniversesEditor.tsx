import { useState } from "react";
import { PALETTE_OPTIONS } from "../data/defaultSiteContent";
import type { OrderProcessStep, ProductItem, UniverseCategory, UniverseItem, UniversePalette } from "../types/cms";
import {
  adminInputClass,
  adminLabelClass,
  BilingualField,
  ImagePickerField,
  SectionCard,
  SimpleField,
} from "./AdminFormHelpers";

type SubTab = "info" | "products" | "categories" | "process";

export default function UniversesEditor({
  universes,
  onChange,
}: {
  universes: UniverseItem[];
  onChange: (next: UniverseItem[]) => void;
}) {
  const [selectedId, setSelectedId] = useState<string>(universes[0]?.id ?? "");
  const [subTab, setSubTab] = useState<SubTab>("info");

  const activeIndex = universes.findIndex((u) => u.id === selectedId);
  const activeUniverse = activeIndex >= 0 ? universes[activeIndex] : universes[0];

  const updateUniverse = (patch: Partial<UniverseItem>) => {
    if (!activeUniverse) return;
    onChange(universes.map((u) => (u.id === activeUniverse.id ? { ...u, ...patch } : u)));
  };

  const addUniverse = () => {
    const idx = universes.length + 1;
    const id = `univers-${Date.now()}`;
    const newUniverse: UniverseItem = {
      id,
      name: `Nouvel Univers ${idx}`,
      number: String(idx).padStart(2, "0"),
      eyebrow: { fr: "Nouvelle collection", en: "New collection" },
      title: { fr: "Un nouveau monde à découvrir.", en: "A new world to discover." },
      description: {
        fr: "Description de ce nouvel univers Yolanda.",
        en: "Description for this new Yolanda collection.",
      },
      note: { fr: "Disponible sur commande.", en: "Available to order." },
      cta: { fr: "Découvrir", en: "Explore" },
      palette: "rose",
      visual: "Y",
      image: "/assets/yolanda-still-life.webp",
      slideCaption: {
        fr: ["Ligne 1 du diaporama,", "ligne 2 du diaporama."],
        en: ["Slideshow line 1,", "slideshow line 2."],
      },
      categories: [
        { id: `${id}-cat-1`, name: { fr: "Essentiels", en: "Essentials" }, productIds: [`${id}-prod-1`] },
      ],
      products: [
        {
          id: `${id}-prod-1`,
          name: { fr: "Produit exemple", en: "Sample product" },
          meta: { fr: "Format standard", en: "Standard size" },
          price: { fr: "10 000 FCFA", en: "10 000 XAF" },
        },
      ],
      orderProcess: {
        enabled: false,
        label: { fr: "Comment commander", en: "How to order" },
        title: { fr: "Commande simple.", en: "Simple ordering." },
        description: { fr: "Précisez vos besoins sur WhatsApp.", en: "Tell us your needs on WhatsApp." },
        ctaLabel: { fr: "Commander maintenant", en: "Order now" },
        steps: [],
      },
    };
    onChange([...universes, newUniverse]);
    setSelectedId(id);
    setSubTab("info");
  };

  const deleteUniverse = (id: string) => {
    if (universes.length <= 1) {
      alert("Vous devez conserver au moins un univers.");
      return;
    }
    if (!window.confirm("Supprimer cet univers et tous ses produits ?")) return;
    const next = universes.filter((u) => u.id !== id);
    onChange(next);
    if (selectedId === id && next[0]) setSelectedId(next[0].id);
  };

  const moveUniverse = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= universes.length) return;
    const copy = [...universes];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    onChange(copy);
  };

  const addProduct = () => {
    if (!activeUniverse) return;
    const newProd: ProductItem = {
      id: `${activeUniverse.id}-p-${Date.now()}`,
      name: { fr: "Nouveau produit", en: "New product" },
      meta: { fr: "Détail · format", en: "Detail · size" },
      price: { fr: "Sur demande", en: "On request" },
      description: { fr: "", en: "" },
    };
    updateUniverse({ products: [...activeUniverse.products, newProd] });
  };

  const updateProduct = (prodId: string, patch: Partial<ProductItem>) => {
    if (!activeUniverse) return;
    updateUniverse({
      products: activeUniverse.products.map((p) => (p.id === prodId ? { ...p, ...patch } : p)),
    });
  };

  const deleteProduct = (prodId: string) => {
    if (!activeUniverse) return;
    updateUniverse({
      products: activeUniverse.products.filter((p) => p.id !== prodId),
      categories: activeUniverse.categories.map((c) => ({
        ...c,
        productIds: c.productIds.filter((id) => id !== prodId),
      })),
    });
  };

  const moveProduct = (index: number, direction: -1 | 1) => {
    if (!activeUniverse) return;
    const target = index + direction;
    if (target < 0 || target >= activeUniverse.products.length) return;
    const copy = [...activeUniverse.products];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    updateUniverse({ products: copy });
  };

  const toggleProductCategory = (catId: string, prodId: string) => {
    if (!activeUniverse) return;
    updateUniverse({
      categories: activeUniverse.categories.map((c) => {
        if (c.id !== catId) return c;
        const exists = c.productIds.includes(prodId);
        return {
          ...c,
          productIds: exists ? c.productIds.filter((id) => id !== prodId) : [...c.productIds, prodId],
        };
      }),
    });
  };

  const addCategory = () => {
    if (!activeUniverse) return;
    const newCat: UniverseCategory = {
      id: `${activeUniverse.id}-c-${Date.now()}`,
      name: { fr: "Nouvelle catégorie", en: "New category" },
      productIds: [],
    };
    updateUniverse({ categories: [...activeUniverse.categories, newCat] });
  };

  const addOrderStep = () => {
    if (!activeUniverse) return;
    const nextNum = String(activeUniverse.orderProcess.steps.length + 1).padStart(2, "0");
    const step: OrderProcessStep = {
      number: nextNum,
      title: { fr: "Nouvelle étape", en: "New step" },
      text: { fr: "Description de l'étape.", en: "Step description." },
    };
    updateUniverse({
      orderProcess: {
        ...activeUniverse.orderProcess,
        steps: [...activeUniverse.orderProcess.steps, step],
      },
    });
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
      <aside className="space-y-3 rounded-2xl border border-[#e2d7ce] bg-white p-4 self-start">
        <div className="flex items-center justify-between border-b border-[#efe7e0] pb-3">
          <h3 className="font-[family-name:var(--serif)] text-xl">Univers ({universes.length})</h3>
          <button
            type="button"
            onClick={addUniverse}
            className="rounded-lg bg-[#713443] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#512432]"
          >
            + Ajouter
          </button>
        </div>
        <ul className="space-y-2">
          {universes.map((u, idx) => {
            const isSelected = activeUniverse?.id === u.id;
            return (
              <li
                key={u.id}
                className={`flex items-center justify-between gap-2 rounded-xl border p-2.5 transition ${
                  isSelected ? "border-[#713443] bg-[#fbf5ef]" : "border-[#efe7e0] hover:bg-[#fcfaf8]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedId(u.id)}
                  className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                >
                  <img src={u.image} alt="" className="size-9 shrink-0 rounded-lg object-cover bg-[#f4f0e9]" />
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-[#1d1c1d]">
                      {u.number} · {u.name}
                    </div>
                    <div className="text-xs text-[#6b605a]">{u.products.length} produits</div>
                  </div>
                </button>
                <div className="flex shrink-0 flex-col gap-0.5">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveUniverse(idx, -1)}
                    className="rounded px-1.5 text-[11px] text-[#6b605a] hover:bg-[#efe7e0] disabled:opacity-30"
                    title="Monter"
                  >
                    ▲
                  </button>
                  <button
                    type="button"
                    disabled={idx === universes.length - 1}
                    onClick={() => moveUniverse(idx, 1)}
                    className="rounded px-1.5 text-[11px] text-[#6b605a] hover:bg-[#efe7e0] disabled:opacity-30"
                    title="Descendre"
                  >
                    ▼
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </aside>

      {activeUniverse && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e2d7ce] bg-white p-4">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ["info", "Identité & Textes"],
                  ["products", `Produits (${activeUniverse.products.length})`],
                  ["categories", `Catégories (${activeUniverse.categories.length})`],
                  ["process", "Processus commande"],
                ] as [SubTab, string][]
              ).map(([tabId, label]) => (
                <button
                  key={tabId}
                  type="button"
                  onClick={() => setSubTab(tabId)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    subTab === tabId
                      ? "bg-[#1d1c1d] text-white"
                      : "bg-[#f4f0e9] text-[#514742] hover:bg-[#e8dfd6]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => deleteUniverse(activeUniverse.id)}
              className="rounded-lg border border-red-300 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50"
            >
              Supprimer cet univers
            </button>
          </div>

          {subTab === "info" && (
            <SectionCard title={`Éditer : ${activeUniverse.name}`}>
              <div className="grid gap-4 sm:grid-cols-3">
                <SimpleField
                  label="Nom de l'univers"
                  value={activeUniverse.name}
                  onChange={(name) => updateUniverse({ name })}
                />
                <SimpleField
                  label="Numéro (ex: 01)"
                  value={activeUniverse.number}
                  onChange={(number) => updateUniverse({ number })}
                />
                <SimpleField
                  label="Lettre monogramme (Orbe/Modale)"
                  value={activeUniverse.visual}
                  onChange={(visual) => updateUniverse({ visual: visual.slice(0, 2) })}
                />
              </div>

              <div>
                <span className={adminLabelClass}>Palette de couleur</span>
                <div className="flex flex-wrap gap-2">
                  {PALETTE_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => updateUniverse({ palette: opt.value as UniversePalette })}
                      className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium ${
                        activeUniverse.palette === opt.value
                          ? "border-[#1d1c1d] bg-[#1d1c1d] text-white"
                          : "border-[#d6cbc2] bg-white text-[#1d1c1d]"
                      }`}
                    >
                      <span className="size-3 rounded-full" style={{ backgroundColor: opt.color }} />
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <ImagePickerField
                label="Image principale de l'univers (Hero, Diaporama & Orbe)"
                value={activeUniverse.image}
                onChange={(image) => updateUniverse({ image })}
              />

              <BilingualField
                label="Surtitre (Eyebrow)"
                value={activeUniverse.eyebrow}
                onChange={(eyebrow) => updateUniverse({ eyebrow })}
              />
              <BilingualField
                label="Titre d'accroche"
                value={activeUniverse.title}
                onChange={(title) => updateUniverse({ title })}
              />
              <BilingualField
                label="Description complète"
                value={activeUniverse.description}
                onChange={(description) => updateUniverse({ description })}
                multiline
                rows={3}
              />
              <BilingualField
                label="Note / conditions"
                value={activeUniverse.note}
                onChange={(note) => updateUniverse({ note })}
                multiline
              />
              <BilingualField
                label="Texte du lien d'action (CTA)"
                value={activeUniverse.cta}
                onChange={(cta) => updateUniverse({ cta })}
              />

              <div className="rounded-xl border border-[#efe7e0] bg-[#fcfaf8] p-3.5">
                <span className={adminLabelClass}>Légende du diaporama d'accueil (2 lignes)</span>
                <div className="grid gap-3 md:grid-cols-2">
                  <div className="space-y-2">
                    <span className="inline-block rounded bg-[#efe7e0] px-1.5 py-0.5 text-[10px] font-bold text-[#713443]">FR</span>
                    <input
                      type="text"
                      className={adminInputClass}
                      value={activeUniverse.slideCaption.fr[0]}
                      onChange={(e) =>
                        updateUniverse({
                          slideCaption: {
                            ...activeUniverse.slideCaption,
                            fr: [e.target.value, activeUniverse.slideCaption.fr[1]],
                          },
                        })
                      }
                    />
                    <input
                      type="text"
                      className={adminInputClass}
                      value={activeUniverse.slideCaption.fr[1]}
                      onChange={(e) =>
                        updateUniverse({
                          slideCaption: {
                            ...activeUniverse.slideCaption,
                            fr: [activeUniverse.slideCaption.fr[0], e.target.value],
                          },
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <span className="inline-block rounded bg-[#e8edf2] px-1.5 py-0.5 text-[10px] font-bold text-[#334953]">EN</span>
                    <input
                      type="text"
                      className={adminInputClass}
                      value={activeUniverse.slideCaption.en[0]}
                      onChange={(e) =>
                        updateUniverse({
                          slideCaption: {
                            ...activeUniverse.slideCaption,
                            en: [e.target.value, activeUniverse.slideCaption.en[1]],
                          },
                        })
                      }
                    />
                    <input
                      type="text"
                      className={adminInputClass}
                      value={activeUniverse.slideCaption.en[1]}
                      onChange={(e) =>
                        updateUniverse({
                          slideCaption: {
                            ...activeUniverse.slideCaption,
                            en: [activeUniverse.slideCaption.en[0], e.target.value],
                          },
                        })
                      }
                    />
                  </div>
                </div>
              </div>
            </SectionCard>
          )}

          {subTab === "products" && (
            <SectionCard
              title={`Produits — ${activeUniverse.name}`}
              description="Ajoutez, modifiez, réordonnez ou personnalisez chaque produit (y compris sa description dans la fiche détaillée)."
              actions={
                <button
                  type="button"
                  onClick={addProduct}
                  className="rounded-lg bg-[#713443] px-4 py-2 text-xs font-semibold text-white hover:bg-[#512432]"
                >
                  + Ajouter un produit
                </button>
              }
            >
              {activeUniverse.products.length === 0 && (
                <p className="text-sm text-[#6b605a]">Aucun produit dans cet univers.</p>
              )}
              <div className="space-y-4">
                {activeUniverse.products.map((prod, idx) => (
                  <div key={prod.id} className="rounded-xl border border-[#e2d7ce] bg-[#fcfaf8] p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#efe7e0] pb-2">
                      <span className="text-sm font-bold text-[#713443]">
                        #{String(idx + 1).padStart(2, "0")} — {prod.name.fr || "Produit"}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => moveProduct(idx, -1)}
                          className="rounded border border-[#d6cbc2] bg-white px-2 py-1 text-xs disabled:opacity-30"
                        >
                          ▲
                        </button>
                        <button
                          type="button"
                          disabled={idx === activeUniverse.products.length - 1}
                          onClick={() => moveProduct(idx, 1)}
                          className="rounded border border-[#d6cbc2] bg-white px-2 py-1 text-xs disabled:opacity-30"
                        >
                          ▼
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteProduct(prod.id)}
                          className="rounded border border-red-200 bg-white px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-50"
                        >
                          Supprimer
                        </button>
                      </div>
                    </div>

                    <BilingualField
                      label="Nom du produit"
                      value={prod.name}
                      onChange={(name) => updateProduct(prod.id, { name })}
                    />
                    <BilingualField
                      label="Sous-titre / Format (ex: Nutrition intense · 150 ml)"
                      value={prod.meta}
                      onChange={(meta) => updateProduct(prod.id, { meta })}
                    />
                    <BilingualField
                      label="Prix (ex: 18 500 FCFA / Sur demande)"
                      value={prod.price}
                      onChange={(price) => updateProduct(prod.id, { price })}
                    />
                    <BilingualField
                      label="Description fiche produit (optionnel — remplace le texte par défaut dans la modale)"
                      value={prod.description ?? { fr: "", en: "" }}
                      onChange={(description) => updateProduct(prod.id, { description })}
                      multiline
                    />
                    <ImagePickerField
                      label="Image spécifique du produit (optionnel — utilise l'image de l'univers si vide)"
                      value={prod.image ?? ""}
                      onChange={(image) => updateProduct(prod.id, { image })}
                    />

                    {activeUniverse.categories.length > 0 && (
                      <div>
                        <span className={adminLabelClass}>Catégories associées</span>
                        <div className="flex flex-wrap gap-2">
                          {activeUniverse.categories.map((cat) => {
                            const checked = cat.productIds.includes(prod.id);
                            return (
                              <label
                                key={cat.id}
                                className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs ${
                                  checked
                                    ? "border-[#713443] bg-[#713443] text-white"
                                    : "border-[#d6cbc2] bg-white text-[#514742]"
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  className="hidden"
                                  checked={checked}
                                  onChange={() => toggleProductCategory(cat.id, prod.id)}
                                />
                                {cat.name.fr}
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </SectionCard>
          )}

          {subTab === "categories" && (
            <SectionCard
              title={`Catégories de filtrage — ${activeUniverse.name}`}
              description="Créez des catégories et cochez les produits appartenant à chacune."
              actions={
                <button
                  type="button"
                  onClick={addCategory}
                  className="rounded-lg bg-[#713443] px-4 py-2 text-xs font-semibold text-white hover:bg-[#512432]"
                >
                  + Ajouter une catégorie
                </button>
              }
            >
              {activeUniverse.categories.map((cat) => (
                <div key={cat.id} className="rounded-xl border border-[#e2d7ce] bg-[#fcfaf8] p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#1d1c1d]">{cat.name.fr}</span>
                    <button
                      type="button"
                      onClick={() =>
                        updateUniverse({
                          categories: activeUniverse.categories.filter((c) => c.id !== cat.id),
                        })
                      }
                      className="rounded border border-red-200 bg-white px-2.5 py-1 text-xs text-red-700 hover:bg-red-50"
                    >
                      Supprimer
                    </button>
                  </div>
                  <BilingualField
                    label="Nom de la catégorie"
                    value={cat.name}
                    onChange={(name) =>
                      updateUniverse({
                        categories: activeUniverse.categories.map((c) => (c.id === cat.id ? { ...c, name } : c)),
                      })
                    }
                  />
                  <div>
                    <span className={adminLabelClass}>Produits inclus ({cat.productIds.length})</span>
                    <div className="flex flex-wrap gap-2">
                      {activeUniverse.products.map((p) => {
                        const checked = cat.productIds.includes(p.id);
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => toggleProductCategory(cat.id, p.id)}
                            className={`rounded-full border px-3 py-1 text-xs ${
                              checked
                                ? "border-[#1d1c1d] bg-[#1d1c1d] text-white"
                                : "border-[#d6cbc2] bg-white text-[#514742]"
                            }`}
                          >
                            {p.name.fr}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </SectionCard>
          )}

          {subTab === "process" && (
            <SectionCard
              title={`Processus de commande — ${activeUniverse.name}`}
              description="Activez ou personnalisez la section « Comment commander » (utilisée notamment pour Smoke et Market)."
            >
              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#e2d7ce] bg-[#fcfaf8] p-4">
                <input
                  type="checkbox"
                  className="size-4 accent-[#713443]"
                  checked={activeUniverse.orderProcess.enabled}
                  onChange={(e) =>
                    updateUniverse({
                      orderProcess: { ...activeUniverse.orderProcess, enabled: e.target.checked },
                    })
                  }
                />
                <span className="text-sm font-semibold text-[#1d1c1d]">
                  Afficher le bloc « Comment commander » sur la page de cet univers
                </span>
              </label>

              {activeUniverse.orderProcess.enabled && (
                <>
                  <BilingualField
                    label="Label de section"
                    value={activeUniverse.orderProcess.label}
                    onChange={(label) =>
                      updateUniverse({ orderProcess: { ...activeUniverse.orderProcess, label } })
                    }
                  />
                  <BilingualField
                    label="Titre"
                    value={activeUniverse.orderProcess.title}
                    onChange={(title) =>
                      updateUniverse({ orderProcess: { ...activeUniverse.orderProcess, title } })
                    }
                  />
                  <BilingualField
                    label="Description"
                    value={activeUniverse.orderProcess.description}
                    onChange={(description) =>
                      updateUniverse({ orderProcess: { ...activeUniverse.orderProcess, description } })
                    }
                    multiline
                  />
                  <BilingualField
                    label="Texte du bouton CTA"
                    value={activeUniverse.orderProcess.ctaLabel}
                    onChange={(ctaLabel) =>
                      updateUniverse({ orderProcess: { ...activeUniverse.orderProcess, ctaLabel } })
                    }
                  />

                  <div className="flex items-center justify-between pt-2">
                    <span className={adminLabelClass}>Étapes ({activeUniverse.orderProcess.steps.length})</span>
                    <button
                      type="button"
                      onClick={addOrderStep}
                      className="rounded-lg bg-[#713443] px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      + Ajouter une étape
                    </button>
                  </div>

                  {activeUniverse.orderProcess.steps.map((step, sIdx) => (
                    <div key={sIdx} className="rounded-xl border border-[#e2d7ce] bg-[#fcfaf8] p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase text-[#713443]">Étape {step.number}</span>
                        <button
                          type="button"
                          onClick={() =>
                            updateUniverse({
                              orderProcess: {
                                ...activeUniverse.orderProcess,
                                steps: activeUniverse.orderProcess.steps.filter((_, i) => i !== sIdx),
                              },
                            })
                          }
                          className="text-xs text-red-700 hover:underline"
                        >
                          Supprimer
                        </button>
                      </div>
                      <SimpleField
                        label="Numéro"
                        value={step.number}
                        onChange={(number) =>
                          updateUniverse({
                            orderProcess: {
                              ...activeUniverse.orderProcess,
                              steps: activeUniverse.orderProcess.steps.map((st, i) =>
                                i === sIdx ? { ...st, number } : st
                              ),
                            },
                          })
                        }
                      />
                      <BilingualField
                        label="Titre de l'étape"
                        value={step.title}
                        onChange={(title) =>
                          updateUniverse({
                            orderProcess: {
                              ...activeUniverse.orderProcess,
                              steps: activeUniverse.orderProcess.steps.map((st, i) =>
                                i === sIdx ? { ...st, title } : st
                              ),
                            },
                          })
                        }
                      />
                      <BilingualField
                        label="Texte de l'étape"
                        value={step.text}
                        onChange={(text) =>
                          updateUniverse({
                            orderProcess: {
                              ...activeUniverse.orderProcess,
                              steps: activeUniverse.orderProcess.steps.map((st, i) =>
                                i === sIdx ? { ...st, text } : st
                              ),
                            },
                          })
                        }
                        multiline
                      />
                    </div>
                  ))}
                </>
              )}
            </SectionCard>
          )}
        </div>
      )}
    </div>
  );
}
