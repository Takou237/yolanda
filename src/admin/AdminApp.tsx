import { useState, type FormEvent } from "react";
import { useSiteContent } from "../context/SiteContentContext";
import type { SiteContent } from "../types/cms";
import {
  adminInputClass,
  adminLabelClass,
  BilingualField,
  ImagePickerField,
  SectionCard,
  SimpleField,
} from "./AdminFormHelpers";
import UniversesEditor from "./UniversesEditor";

type AdminTab = "general" | "home" | "universes" | "faq" | "pages" | "backup";

export default function AdminApp({ onExitToSite }: { onExitToSite: () => void }) {
  const {
    content,
    setContent,
    isAdminAuthenticated,
    adminEmail,
    login,
    logout,
    updateAdminCredentials,
  } = useSiteContent();

  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [loginError, setLoginError] = useState("");
  const [activeTab, setActiveTab] = useState<AdminTab>("general");
  const [statusMessage, setStatusMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const [newAdminEmail, setNewAdminEmail] = useState(adminEmail);
  const [newAdminPassword, setNewAdminPassword] = useState("");

  const notify = (text: string, type: "ok" | "err" = "ok") => {
    setStatusMessage({ type, text });
    window.setTimeout(() => setStatusMessage(null), 4000);
  };

  const save = async (updater: (prev: SiteContent) => SiteContent) => {
    const res = await setContent(updater);
    if (!res.ok) {
      notify(res.error ?? "Erreur de sauvegarde.", "err");
    } else {
      notify("Modifications enregistrées en temps réel.");
    }
  };

  const handleLogin = async (event: FormEvent) => {
    event.preventDefault();
    const res = await login(emailInput, passwordInput);
    if (res.ok) {
      setLoginError("");
    } else {
      setLoginError(res.error ?? "Identifiants incorrects.");
    }
  };

  const handleCredentialsSave = async (event: FormEvent) => {
    event.preventDefault();
    if (!newAdminEmail.trim() || !newAdminPassword.trim()) {
      notify("Veuillez saisir un e-mail et un nouveau mot de passe.", "err");
      return;
    }
    const res = await updateAdminCredentials({ email: newAdminEmail.trim(), password: newAdminPassword });
    if (res.ok) {
      setNewAdminPassword("");
      notify("Identifiants administrateur mis à jour.");
    } else {
      notify(res.error ?? "Erreur lors de la mise à jour.", "err");
    }
  };

  if (!isAdminAuthenticated) {
    const loginLogo = content.brand.contactLogoFr || content.brand.headerLogo || "/assets/yolanda-logo.jpg";

    return (
      <div className="min-h-screen bg-[#1d1c1d] px-4 py-12 text-[#1d1c1d] flex items-center justify-center">
        <div className="w-full max-w-md rounded-2xl bg-[#fbf5ef] p-8 shadow-2xl">
          <div className="mb-4 flex justify-end">
            <button
              type="button"
              onClick={onExitToSite}
              className="text-xs font-semibold text-[#713443] underline underline-offset-4"
            >
              ← Retour au site
            </button>
          </div>

          <div className="mb-6 flex flex-col items-center text-center">
            <div className="mb-3 flex size-24 items-center justify-center overflow-hidden rounded-2xl border border-[#d9c4ba] bg-white p-2 shadow-sm">
              <img src={loginLogo} alt={content.brand.headerName} className="h-full w-full object-contain" />
            </div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#854455]">Back-office</p>
            <h1 className="font-[family-name:var(--serif)] text-3xl leading-none">{content.brand.headerName}</h1>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className={adminLabelClass}>Adresse e-mail admin</label>
              <input
                type="email"
                required
                className={adminInputClass}
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="admin@yolandandmore.com"
              />
            </div>
            <div>
              <label className={adminLabelClass}>Mot de passe</label>
              <input
                type="password"
                required
                className={adminInputClass}
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="••••••••"
              />
            </div>
            {loginError && <p className="rounded-lg bg-red-100 px-3 py-2 text-xs font-semibold text-red-800">{loginError}</p>}
            <button
              type="submit"
              className="w-full rounded-full bg-[#713443] py-3 text-sm font-semibold text-white transition hover:bg-[#512432]"
            >
              Se connecter au back-office
            </button>
          </form>
        </div>
      </div>
    );
  }

  const tabs: [AdminTab, string][] = [
    ["general", "Général & Identité"],
    ["home", "Page d'accueil"],
    ["universes", "Univers & Produits"],
    ["faq", "FAQ & Témoignages"],
    ["pages", "Partenaire, Contact & Modale"],
    ["backup", "Sécurité"],
  ];

  return (
    <div className="min-h-screen bg-[#f4f0e9] text-[#1d1c1d]">
      <header className="sticky top-0 z-40 border-b border-[#d9c4ba] bg-[#1d1c1d] px-4 py-3 text-white sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img src={content.brand.headerLogo} alt="" className="size-9 rounded-full bg-white object-cover" />
            <div>
              <span className="block text-[10px] uppercase tracking-widest text-[#efb3bf]">Administration CMS</span>
              <span className="font-[family-name:var(--serif)] text-2xl leading-none">{content.brand.headerName}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onExitToSite}
              className="rounded-full border border-white/30 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-white hover:text-[#1d1c1d]"
            >
              Voir le site ↗
            </button>
            <button
              type="button"
              onClick={logout}
              className="rounded-full bg-[#713443] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#9f5364]"
            >
              Déconnexion
            </button>
          </div>
        </div>

        <nav className="mx-auto mt-3 flex max-w-7xl gap-2 overflow-x-auto pb-1">
          {tabs.map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                activeTab === id ? "bg-[#f4f0e9] text-[#1d1c1d]" : "text-[#d9c4ba] hover:bg-white/10"
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
      </header>

      {statusMessage && (
        <div
          role="status"
          className={`fixed bottom-5 right-5 z-50 rounded-xl px-4 py-3 text-sm font-semibold shadow-xl ${
            statusMessage.type === "err" ? "bg-red-700 text-white" : "bg-[#12634d] text-white"
          }`}
        >
          {statusMessage.text}
        </div>
      )}

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-8">
        {activeTab === "general" && (
          <>
            <SectionCard title="Identité de la marque & Logos">
              <div className="grid gap-4 sm:grid-cols-3">
                <SimpleField
                  label="Nom court (ex: Yolanda)"
                  value={content.brand.name}
                  onChange={(name) => save((c) => ({ ...c, brand: { ...c.brand, name } }))}
                />
                <SimpleField
                  label="Nom affiché header/footer (ex: Yolanda.)"
                  value={content.brand.headerName}
                  onChange={(headerName) => save((c) => ({ ...c, brand: { ...c.brand, headerName } }))}
                />
                <SimpleField
                  label="Copyright footer"
                  value={content.brand.copyright}
                  onChange={(copyright) => save((c) => ({ ...c, brand: { ...c.brand, copyright } }))}
                />
              </div>
              <BilingualField
                label="Titre du navigateur (<title>)"
                value={content.brand.siteTitle}
                onChange={(siteTitle) => save((c) => ({ ...c, brand: { ...c.brand, siteTitle } }))}
              />
              <BilingualField
                label="Slogan de la maison"
                value={content.brand.slogan}
                onChange={(slogan) => save((c) => ({ ...c, brand: { ...c.brand, slogan } }))}
              />
              <BilingualField
                label="Localisation courte (bas de footer)"
                value={content.brand.locationShort}
                onChange={(locationShort) => save((c) => ({ ...c, brand: { ...c.brand, locationShort } }))}
              />
              <div className="grid gap-4 md:grid-cols-2">
                <ImagePickerField
                  label="Logo Header"
                  value={content.brand.headerLogo}
                  onChange={(headerLogo) => save((c) => ({ ...c, brand: { ...c.brand, headerLogo } }))}
                />
                <ImagePickerField
                  label="Logo Footer"
                  value={content.brand.footerLogo}
                  onChange={(footerLogo) => save((c) => ({ ...c, brand: { ...c.brand, footerLogo } }))}
                />
                <ImagePickerField
                  label="Logo Page Contact (FR)"
                  value={content.brand.contactLogoFr}
                  onChange={(contactLogoFr) => save((c) => ({ ...c, brand: { ...c.brand, contactLogoFr } }))}
                />
                <ImagePickerField
                  label="Logo Page Contact (EN)"
                  value={content.brand.contactLogoEn}
                  onChange={(contactLogoEn) => save((c) => ({ ...c, brand: { ...c.brand, contactLogoEn } }))}
                />
              </div>
            </SectionCard>

            <SectionCard title="Navigation principale">
              <div className="grid gap-4 md:grid-cols-2">
                <BilingualField
                  label="Lien Accueil"
                  value={content.navigation.home}
                  onChange={(home) => save((c) => ({ ...c, navigation: { ...c.navigation, home } }))}
                />
                <BilingualField
                  label="Lien Univers"
                  value={content.navigation.collections}
                  onChange={(collections) => save((c) => ({ ...c, navigation: { ...c.navigation, collections } }))}
                />
                <BilingualField
                  label="Lien Espace Partenaire"
                  value={content.navigation.partner}
                  onChange={(partner) => save((c) => ({ ...c, navigation: { ...c.navigation, partner } }))}
                />
                <BilingualField
                  label="Lien Contact"
                  value={content.navigation.contact}
                  onChange={(contact) => save((c) => ({ ...c, navigation: { ...c.navigation, contact } }))}
                />
                <BilingualField
                  label="Bouton Commander (Header)"
                  value={content.navigation.orderButton}
                  onChange={(orderButton) => save((c) => ({ ...c, navigation: { ...c.navigation, orderButton } }))}
                />
                <BilingualField
                  label="Titre du méga-menu"
                  value={content.navigation.megaMenuTitle}
                  onChange={(megaMenuTitle) => save((c) => ({ ...c, navigation: { ...c.navigation, megaMenuTitle } }))}
                />
              </div>
            </SectionCard>

            <SectionCard title="Coordonnées, WhatsApp & Réseaux sociaux">
              <div className="grid gap-4 sm:grid-cols-2">
                <SimpleField
                  label="Téléphone affiché"
                  value={content.contact.phone}
                  onChange={(phone) => save((c) => ({ ...c, contact: { ...c.contact, phone } }))}
                />
                <SimpleField
                  label="Adresse e-mail"
                  value={content.contact.email}
                  onChange={(email) => save((c) => ({ ...c, contact: { ...c.contact, email } }))}
                />
                <SimpleField
                  label="Lien WhatsApp (ex: https://wa.me/237696899463)"
                  value={content.contact.whatsappUrl}
                  onChange={(whatsappUrl) => save((c) => ({ ...c, contact: { ...c.contact, whatsappUrl } }))}
                />
                <SimpleField
                  label="Identifiant réseaux (@handle)"
                  value={content.contact.socialHandle}
                  onChange={(socialHandle) => save((c) => ({ ...c, contact: { ...c.contact, socialHandle } }))}
                />
              </div>
              <BilingualField
                label="Adresse physique"
                value={content.contact.address}
                onChange={(address) => save((c) => ({ ...c, contact: { ...c.contact, address } }))}
              />

              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#efe7e0] bg-[#fcfaf8] p-3.5">
                <input
                  type="checkbox"
                  className="size-4 accent-[#713443]"
                  checked={content.contact.floatingWhatsappEnabled}
                  onChange={(e) =>
                    save((c) => ({
                      ...c,
                      contact: { ...c.contact, floatingWhatsappEnabled: e.target.checked },
                    }))
                  }
                />
                <span className="text-sm font-semibold">Afficher le bouton WhatsApp flottant en bas à droite</span>
              </label>

              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <span className={adminLabelClass}>Réseaux sociaux ({content.contact.socials.length})</span>
                  <button
                    type="button"
                    onClick={() =>
                      save((c) => ({
                        ...c,
                        contact: {
                          ...c.contact,
                          socials: [
                            ...c.contact.socials,
                            { id: `soc-${Date.now()}`, label: "Nouveau réseau", url: "https://" },
                          ],
                        },
                      }))
                    }
                    className="rounded-lg bg-[#713443] px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    + Ajouter un réseau
                  </button>
                </div>
                {content.contact.socials.map((soc, idx) => (
                  <div key={soc.id} className="grid gap-3 rounded-xl border border-[#efe7e0] bg-[#fcfaf8] p-3 sm:grid-cols-[1fr_2fr_auto] sm:items-end">
                    <SimpleField
                      label="Nom"
                      value={soc.label}
                      onChange={(label) =>
                        save((c) => ({
                          ...c,
                          contact: {
                            ...c.contact,
                            socials: c.contact.socials.map((s, i) => (i === idx ? { ...s, label } : s)),
                          },
                        }))
                      }
                    />
                    <SimpleField
                      label="URL"
                      value={soc.url}
                      onChange={(url) =>
                        save((c) => ({
                          ...c,
                          contact: {
                            ...c.contact,
                            socials: c.contact.socials.map((s, i) => (i === idx ? { ...s, url } : s)),
                          },
                        }))
                      }
                    />
                    <button
                      type="button"
                      onClick={() =>
                        save((c) => ({
                          ...c,
                          contact: {
                            ...c.contact,
                            socials: c.contact.socials.filter((_, i) => i !== idx),
                          },
                        }))
                      }
                      className="rounded-lg border border-red-200 bg-white px-3 py-2 text-xs text-red-700 hover:bg-red-50"
                    >
                      Supprimer
                    </button>
                  </div>
                ))}
              </div>
            </SectionCard>
          </>
        )}

        {activeTab === "home" && (
          <>
            <SectionCard title="Section Hero (Diaporama principal)">
              <div className="grid gap-4 sm:grid-cols-2">
                <SimpleField
                  label="Grand titre principal (H1)"
                  value={content.home.hero.title}
                  onChange={(title) => save((c) => ({ ...c, home: { ...c.home, hero: { ...c.home.hero, title } } }))}
                />
                <SimpleField
                  label="Durée entre diapositives (ms)"
                  type="number"
                  value={String(content.home.hero.slideIntervalMs)}
                  onChange={(val) =>
                    save((c) => ({
                      ...c,
                      home: { ...c.home, hero: { ...c.home.hero, slideIntervalMs: Number(val) || 5000 } },
                    }))
                  }
                />
              </div>
              <BilingualField
                label="Kicker (haut gauche)"
                value={content.home.hero.kicker}
                onChange={(kicker) => save((c) => ({ ...c, home: { ...c.home, hero: { ...c.home.hero, kicker } } }))}
              />
              <BilingualField
                label="Surtitre au-dessus du H1"
                value={content.home.hero.eyebrow}
                onChange={(eyebrow) => save((c) => ({ ...c, home: { ...c.home, hero: { ...c.home.hero, eyebrow } } }))}
              />
              <BilingualField
                label="Label bas droite (ex: 08 univers · une maison)"
                value={content.home.hero.indexLabel}
                onChange={(indexLabel) =>
                  save((c) => ({ ...c, home: { ...c.home, hero: { ...c.home.hero, indexLabel } } }))
                }
              />
              <BilingualField
                label="Bouton scroll bas gauche"
                value={content.home.hero.scrollLabel}
                onChange={(scrollLabel) =>
                  save((c) => ({ ...c, home: { ...c.home, hero: { ...c.home.hero, scrollLabel } } }))
                }
              />
            </SectionCard>

            <SectionCard title="Section Notre Histoire">
              <div className="grid gap-4 sm:grid-cols-2">
                <SimpleField
                  label="Monogramme"
                  value={content.home.intro.monogram}
                  onChange={(monogram) =>
                    save((c) => ({ ...c, home: { ...c.home, intro: { ...c.home.intro, monogram } } }))
                  }
                />
              </div>
              <BilingualField
                label="Label de section"
                value={content.home.intro.label}
                onChange={(label) => save((c) => ({ ...c, home: { ...c.home, intro: { ...c.home.intro, label } } }))}
              />
              <BilingualField
                label="Surtitre (Eyebrow)"
                value={content.home.intro.eyebrow}
                onChange={(eyebrow) =>
                  save((c) => ({ ...c, home: { ...c.home, intro: { ...c.home.intro, eyebrow } } }))
                }
              />
              <BilingualField
                label="Début du titre"
                value={content.home.intro.titleStart}
                onChange={(titleStart) =>
                  save((c) => ({ ...c, home: { ...c.home, intro: { ...c.home.intro, titleStart } } }))
                }
              />
              <BilingualField
                label="Mot mis en valeur (italique rose)"
                value={content.home.intro.titleEmphasis}
                onChange={(titleEmphasis) =>
                  save((c) => ({ ...c, home: { ...c.home, intro: { ...c.home.intro, titleEmphasis } } }))
                }
              />
              <BilingualField
                label="Fin du titre"
                value={content.home.intro.titleEnd}
                onChange={(titleEnd) =>
                  save((c) => ({ ...c, home: { ...c.home, intro: { ...c.home.intro, titleEnd } } }))
                }
              />
              <BilingualField
                label="Texte d'accompagnement (colonne droite)"
                value={content.home.intro.asideText}
                onChange={(asideText) =>
                  save((c) => ({ ...c, home: { ...c.home, intro: { ...c.home.intro, asideText } } }))
                }
                multiline
              />
            </SectionCard>

            <SectionCard
              title="Section Nos Valeurs"
              actions={
                <button
                  type="button"
                  onClick={() =>
                    save((c) => ({
                      ...c,
                      home: {
                        ...c.home,
                        valuesSection: {
                          ...c.home.valuesSection,
                          items: [...c.home.valuesSection.items, { fr: "Nouvelle valeur", en: "New value" }],
                        },
                      },
                    }))
                  }
                  className="rounded-lg bg-[#713443] px-3 py-1.5 text-xs font-semibold text-white"
                >
                  + Ajouter une valeur
                </button>
              }
            >
              <BilingualField
                label="Label"
                value={content.home.valuesSection.label}
                onChange={(label) =>
                  save((c) => ({ ...c, home: { ...c.home, valuesSection: { ...c.home.valuesSection, label } } }))
                }
              />
              <BilingualField
                label="Titre ligne 1"
                value={content.home.valuesSection.titleLine1}
                onChange={(titleLine1) =>
                  save((c) => ({ ...c, home: { ...c.home, valuesSection: { ...c.home.valuesSection, titleLine1 } } }))
                }
              />
              <BilingualField
                label="Titre ligne 2"
                value={content.home.valuesSection.titleLine2}
                onChange={(titleLine2) =>
                  save((c) => ({ ...c, home: { ...c.home, valuesSection: { ...c.home.valuesSection, titleLine2 } } }))
                }
              />
              <BilingualField
                label="Description"
                value={content.home.valuesSection.description}
                onChange={(description) =>
                  save((c) => ({ ...c, home: { ...c.home, valuesSection: { ...c.home.valuesSection, description } } }))
                }
                multiline
              />
              <div className="space-y-3 pt-2">
                {content.home.valuesSection.items.map((valItem, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <div className="flex-1">
                      <BilingualField
                        label={`Valeur #${idx + 1}`}
                        value={valItem}
                        onChange={(nextVal) =>
                          save((c) => ({
                            ...c,
                            home: {
                              ...c.home,
                              valuesSection: {
                                ...c.home.valuesSection,
                                items: c.home.valuesSection.items.map((it, i) => (i === idx ? nextVal : it)),
                              },
                            },
                          }))
                        }
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        save((c) => ({
                          ...c,
                          home: {
                            ...c.home,
                            valuesSection: {
                              ...c.home.valuesSection,
                              items: c.home.valuesSection.items.filter((_, i) => i !== idx),
                            },
                          },
                        }))
                      }
                      className="mt-2 rounded-lg border border-red-200 px-2.5 py-1.5 text-xs text-red-700 hover:bg-red-50"
                    >
                      Suppr.
                    </button>
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard title="Entête section Nos Univers">
              <BilingualField
                label="Label"
                value={content.home.universesSection.label}
                onChange={(label) =>
                  save((c) => ({
                    ...c,
                    home: { ...c.home, universesSection: { ...c.home.universesSection, label } },
                  }))
                }
              />
              <BilingualField
                label="Titre ligne 1"
                value={content.home.universesSection.titleLine1}
                onChange={(titleLine1) =>
                  save((c) => ({
                    ...c,
                    home: { ...c.home, universesSection: { ...c.home.universesSection, titleLine1 } },
                  }))
                }
              />
              <BilingualField
                label="Titre ligne 2 (italique rose)"
                value={content.home.universesSection.titleEmphasis}
                onChange={(titleEmphasis) =>
                  save((c) => ({
                    ...c,
                    home: { ...c.home, universesSection: { ...c.home.universesSection, titleEmphasis } },
                  }))
                }
              />
              <BilingualField
                label="Description"
                value={content.home.universesSection.description}
                onChange={(description) =>
                  save((c) => ({
                    ...c,
                    home: { ...c.home, universesSection: { ...c.home.universesSection, description } },
                  }))
                }
                multiline
              />
            </SectionCard>

            <SectionCard
              title="Section Pourquoi Yolanda"
              actions={
                <button
                  type="button"
                  onClick={() =>
                    save((c) => ({
                      ...c,
                      home: {
                        ...c.home,
                        whySection: {
                          ...c.home.whySection,
                          items: [
                            ...c.home.whySection.items,
                            {
                              id: `why-${Date.now()}`,
                              number: String(c.home.whySection.items.length + 1).padStart(2, "0"),
                              title: { fr: "Nouveau point fort", en: "New highlight" },
                              text: { fr: "Description...", en: "Description..." },
                            },
                          ],
                        },
                      },
                    }))
                  }
                  className="rounded-lg bg-[#713443] px-3 py-1.5 text-xs font-semibold text-white"
                >
                  + Ajouter un point
                </button>
              }
            >
              <BilingualField
                label="Label"
                value={content.home.whySection.label}
                onChange={(label) =>
                  save((c) => ({ ...c, home: { ...c.home, whySection: { ...c.home.whySection, label } } }))
                }
              />
              <BilingualField
                label="Titre ligne 1"
                value={content.home.whySection.titleLine1}
                onChange={(titleLine1) =>
                  save((c) => ({ ...c, home: { ...c.home, whySection: { ...c.home.whySection, titleLine1 } } }))
                }
              />
              <BilingualField
                label="Titre ligne 2"
                value={content.home.whySection.titleLine2}
                onChange={(titleLine2) =>
                  save((c) => ({ ...c, home: { ...c.home, whySection: { ...c.home.whySection, titleLine2 } } }))
                }
              />
              <BilingualField
                label="Mot en valeur (italique)"
                value={content.home.whySection.titleEmphasis}
                onChange={(titleEmphasis) =>
                  save((c) => ({ ...c, home: { ...c.home, whySection: { ...c.home.whySection, titleEmphasis } } }))
                }
              />

              <div className="space-y-4 pt-2">
                {content.home.whySection.items.map((item, idx) => (
                  <div key={item.id} className="rounded-xl border border-[#e2d7ce] bg-[#fcfaf8] p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#713443]">Point {item.number}</span>
                      <button
                        type="button"
                        onClick={() =>
                          save((c) => ({
                            ...c,
                            home: {
                              ...c.home,
                              whySection: {
                                ...c.home.whySection,
                                items: c.home.whySection.items.filter((_, i) => i !== idx),
                              },
                            },
                          }))
                        }
                        className="text-xs text-red-700 hover:underline"
                      >
                        Supprimer
                      </button>
                    </div>
                    <SimpleField
                      label="Numéro"
                      value={item.number}
                      onChange={(number) =>
                        save((c) => ({
                          ...c,
                          home: {
                            ...c.home,
                            whySection: {
                              ...c.home.whySection,
                              items: c.home.whySection.items.map((w, i) => (i === idx ? { ...w, number } : w)),
                            },
                          },
                        }))
                      }
                    />
                    <BilingualField
                      label="Titre"
                      value={item.title}
                      onChange={(title) =>
                        save((c) => ({
                          ...c,
                          home: {
                            ...c.home,
                            whySection: {
                              ...c.home.whySection,
                              items: c.home.whySection.items.map((w, i) => (i === idx ? { ...w, title } : w)),
                            },
                          },
                        }))
                      }
                    />
                    <BilingualField
                      label="Texte"
                      value={item.text}
                      onChange={(text) =>
                        save((c) => ({
                          ...c,
                          home: {
                            ...c.home,
                            whySection: {
                              ...c.home.whySection,
                              items: c.home.whySection.items.map((w, i) => (i === idx ? { ...w, text } : w)),
                            },
                          },
                        }))
                      }
                      multiline
                    />
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard title="Section Sur-mesure (Bespoke)">
              <SimpleField
                label="Monogramme géant en arrière-plan"
                value={content.home.bespokeSection.monogram}
                onChange={(monogram) =>
                  save((c) => ({ ...c, home: { ...c.home, bespokeSection: { ...c.home.bespokeSection, monogram } } }))
                }
              />
              <BilingualField
                label="Surtitre"
                value={content.home.bespokeSection.eyebrow}
                onChange={(eyebrow) =>
                  save((c) => ({ ...c, home: { ...c.home, bespokeSection: { ...c.home.bespokeSection, eyebrow } } }))
                }
              />
              <BilingualField
                label="Titre ligne 1"
                value={content.home.bespokeSection.titleLine1}
                onChange={(titleLine1) =>
                  save((c) => ({ ...c, home: { ...c.home, bespokeSection: { ...c.home.bespokeSection, titleLine1 } } }))
                }
              />
              <BilingualField
                label="Titre ligne 2 (italique rose)"
                value={content.home.bespokeSection.titleEmphasis}
                onChange={(titleEmphasis) =>
                  save((c) => ({
                    ...c,
                    home: { ...c.home, bespokeSection: { ...c.home.bespokeSection, titleEmphasis } },
                  }))
                }
              />
              <BilingualField
                label="Texte du bouton"
                value={content.home.bespokeSection.ctaLabel}
                onChange={(ctaLabel) =>
                  save((c) => ({ ...c, home: { ...c.home, bespokeSection: { ...c.home.bespokeSection, ctaLabel } } }))
                }
              />
            </SectionCard>
          </>
        )}

        {activeTab === "universes" && (
          <UniversesEditor
            universes={content.universes}
            onChange={(universes) => save((c) => ({ ...c, universes }))}
          />
        )}

        {activeTab === "faq" && (
          <>
            <SectionCard
              title="Questions fréquentes (FAQ)"
              actions={
                <button
                  type="button"
                  onClick={() =>
                    save((c) => ({
                      ...c,
                      home: {
                        ...c.home,
                        faqSection: {
                          ...c.home.faqSection,
                          items: [
                            ...c.home.faqSection.items,
                            {
                              id: `faq-${Date.now()}`,
                              question: { fr: "Nouvelle question ?", en: "New question?" },
                              answer: { fr: "Réponse...", en: "Answer..." },
                            },
                          ],
                        },
                      },
                    }))
                  }
                  className="rounded-lg bg-[#713443] px-3 py-1.5 text-xs font-semibold text-white"
                >
                  + Ajouter une question
                </button>
              }
            >
              <SimpleField
                label="Surtitre (Eyebrow)"
                value={content.home.faqSection.eyebrow}
                onChange={(eyebrow) =>
                  save((c) => ({ ...c, home: { ...c.home, faqSection: { ...c.home.faqSection, eyebrow } } }))
                }
              />
              <BilingualField
                label="Titre de la FAQ"
                value={content.home.faqSection.title}
                onChange={(title) =>
                  save((c) => ({ ...c, home: { ...c.home, faqSection: { ...c.home.faqSection, title } } }))
                }
              />
              <BilingualField
                label="Description"
                value={content.home.faqSection.description}
                onChange={(description) =>
                  save((c) => ({ ...c, home: { ...c.home, faqSection: { ...c.home.faqSection, description } } }))
                }
                multiline
              />
              <BilingualField
                label="Lien vers Contact"
                value={content.home.faqSection.contactLink}
                onChange={(contactLink) =>
                  save((c) => ({ ...c, home: { ...c.home, faqSection: { ...c.home.faqSection, contactLink } } }))
                }
              />

              <div className="space-y-4 pt-2">
                {content.home.faqSection.items.map((item, idx) => (
                  <div key={item.id} className="rounded-xl border border-[#e2d7ce] bg-[#fcfaf8] p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#713443]">Question #{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() =>
                          save((c) => ({
                            ...c,
                            home: {
                              ...c.home,
                              faqSection: {
                                ...c.home.faqSection,
                                items: c.home.faqSection.items.filter((_, i) => i !== idx),
                              },
                            },
                          }))
                        }
                        className="text-xs text-red-700 hover:underline"
                      >
                        Supprimer
                      </button>
                    </div>
                    <BilingualField
                      label="Question"
                      value={item.question}
                      onChange={(question) =>
                        save((c) => ({
                          ...c,
                          home: {
                            ...c.home,
                            faqSection: {
                              ...c.home.faqSection,
                              items: c.home.faqSection.items.map((q, i) => (i === idx ? { ...q, question } : q)),
                            },
                          },
                        }))
                      }
                    />
                    <BilingualField
                      label="Réponse"
                      value={item.answer}
                      onChange={(answer) =>
                        save((c) => ({
                          ...c,
                          home: {
                            ...c.home,
                            faqSection: {
                              ...c.home.faqSection,
                              items: c.home.faqSection.items.map((q, i) => (i === idx ? { ...q, answer } : q)),
                            },
                          },
                        }))
                      }
                      multiline
                    />
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard
              title="Témoignages clients"
              actions={
                <button
                  type="button"
                  onClick={() =>
                    save((c) => ({
                      ...c,
                      home: {
                        ...c.home,
                        testimonialsSection: {
                          ...c.home.testimonialsSection,
                          items: [
                            ...c.home.testimonialsSection.items,
                            {
                              id: `test-${Date.now()}`,
                              author: "Client(e)",
                              universeId: c.universes[0]?.id ?? "",
                              quote: { fr: "Nouveau témoignage...", en: "New testimonial..." },
                            },
                          ],
                        },
                      },
                    }))
                  }
                  className="rounded-lg bg-[#713443] px-3 py-1.5 text-xs font-semibold text-white"
                >
                  + Ajouter un témoignage
                </button>
              }
            >
              <BilingualField
                label="Mention au-dessus des témoignages"
                value={content.home.testimonialsSection.disclaimer}
                onChange={(disclaimer) =>
                  save((c) => ({
                    ...c,
                    home: {
                      ...c.home,
                      testimonialsSection: { ...c.home.testimonialsSection, disclaimer },
                    },
                  }))
                }
              />
              <div className="space-y-4 pt-2">
                {content.home.testimonialsSection.items.map((item, idx) => (
                  <div key={item.id} className="rounded-xl border border-[#e2d7ce] bg-[#fcfaf8] p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#713443]">Témoignage #{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() =>
                          save((c) => ({
                            ...c,
                            home: {
                              ...c.home,
                              testimonialsSection: {
                                ...c.home.testimonialsSection,
                                items: c.home.testimonialsSection.items.filter((_, i) => i !== idx),
                              },
                            },
                          }))
                        }
                        className="text-xs text-red-700 hover:underline"
                      >
                        Supprimer
                      </button>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <SimpleField
                        label="Nom du client"
                        value={item.author}
                        onChange={(author) =>
                          save((c) => ({
                            ...c,
                            home: {
                              ...c.home,
                              testimonialsSection: {
                                ...c.home.testimonialsSection,
                                items: c.home.testimonialsSection.items.map((tItem, i) =>
                                  i === idx ? { ...tItem, author } : tItem
                                ),
                              },
                            },
                          }))
                        }
                      />
                      <div>
                        <label className={adminLabelClass}>Univers associé</label>
                        <select
                          className={adminInputClass}
                          value={item.universeId}
                          onChange={(e) =>
                            save((c) => ({
                              ...c,
                              home: {
                                ...c.home,
                                testimonialsSection: {
                                  ...c.home.testimonialsSection,
                                  items: c.home.testimonialsSection.items.map((tItem, i) =>
                                    i === idx ? { ...tItem, universeId: e.target.value } : tItem
                                  ),
                                },
                              },
                            }))
                          }
                        >
                          {content.universes.map((u) => (
                            <option key={u.id} value={u.id}>
                              {u.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <BilingualField
                      label="Citation"
                      value={item.quote}
                      onChange={(quote) =>
                        save((c) => ({
                          ...c,
                          home: {
                            ...c.home,
                            testimonialsSection: {
                              ...c.home.testimonialsSection,
                              items: c.home.testimonialsSection.items.map((tItem, i) =>
                                i === idx ? { ...tItem, quote } : tItem
                              ),
                            },
                          },
                        }))
                      }
                      multiline
                    />
                  </div>
                ))}
              </div>
            </SectionCard>
          </>
        )}

        {activeTab === "pages" && (
          <>
            <SectionCard
              title="Page Espace Partenaire"
              actions={
                <button
                  type="button"
                  onClick={() =>
                    save((c) => ({
                      ...c,
                      partnerPage: {
                        ...c.partnerPage,
                        benefits: [
                          ...c.partnerPage.benefits,
                          {
                            id: `ben-${Date.now()}`,
                            title: { fr: "Nouvel avantage", en: "New benefit" },
                            text: { fr: "Description...", en: "Description..." },
                          },
                        ],
                      },
                    }))
                  }
                  className="rounded-lg bg-[#713443] px-3 py-1.5 text-xs font-semibold text-white"
                >
                  + Ajouter un avantage
                </button>
              }
            >
              <BilingualField
                label="Surtitre Hero"
                value={content.partnerPage.eyebrow}
                onChange={(eyebrow) => save((c) => ({ ...c, partnerPage: { ...c.partnerPage, eyebrow } }))}
              />
              <BilingualField
                label="Titre Hero"
                value={content.partnerPage.title}
                onChange={(title) => save((c) => ({ ...c, partnerPage: { ...c.partnerPage, title } }))}
              />
              <BilingualField
                label="Description Hero"
                value={content.partnerPage.description}
                onChange={(description) => save((c) => ({ ...c, partnerPage: { ...c.partnerPage, description } }))}
                multiline
              />
              <BilingualField
                label="Titre des avantages"
                value={content.partnerPage.benefitsTitle}
                onChange={(benefitsTitle) => save((c) => ({ ...c, partnerPage: { ...c.partnerPage, benefitsTitle } }))}
              />
              {content.partnerPage.benefits.map((ben, idx) => (
                <div key={ben.id} className="rounded-xl border border-[#e2d7ce] bg-[#fcfaf8] p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#713443]">Avantage #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() =>
                        save((c) => ({
                          ...c,
                          partnerPage: {
                            ...c.partnerPage,
                            benefits: c.partnerPage.benefits.filter((_, i) => i !== idx),
                          },
                        }))
                      }
                      className="text-xs text-red-700 hover:underline"
                    >
                      Supprimer
                    </button>
                  </div>
                  <BilingualField
                    label="Titre"
                    value={ben.title}
                    onChange={(title) =>
                      save((c) => ({
                        ...c,
                        partnerPage: {
                          ...c.partnerPage,
                          benefits: c.partnerPage.benefits.map((bItem, i) => (i === idx ? { ...bItem, title } : bItem)),
                        },
                      }))
                    }
                  />
                  <BilingualField
                    label="Description"
                    value={ben.text}
                    onChange={(text) =>
                      save((c) => ({
                        ...c,
                        partnerPage: {
                          ...c.partnerPage,
                          benefits: c.partnerPage.benefits.map((bItem, i) => (i === idx ? { ...bItem, text } : bItem)),
                        },
                      }))
                    }
                    multiline
                  />
                </div>
              ))}
              <BilingualField
                label="Titre du formulaire"
                value={content.partnerPage.formTitle}
                onChange={(formTitle) => save((c) => ({ ...c, partnerPage: { ...c.partnerPage, formTitle } }))}
              />
              <BilingualField
                label="Note champs obligatoires"
                value={content.partnerPage.formRequiredNote}
                onChange={(formRequiredNote) =>
                  save((c) => ({ ...c, partnerPage: { ...c.partnerPage, formRequiredNote } }))
                }
              />
              <BilingualField
                label="Note WhatsApp"
                value={content.partnerPage.formWhatsappNote}
                onChange={(formWhatsappNote) =>
                  save((c) => ({ ...c, partnerPage: { ...c.partnerPage, formWhatsappNote } }))
                }
                multiline
              />
              <BilingualField
                label="Bouton d'envoi"
                value={content.partnerPage.formSubmitLabel}
                onChange={(formSubmitLabel) =>
                  save((c) => ({ ...c, partnerPage: { ...c.partnerPage, formSubmitLabel } }))
                }
              />
            </SectionCard>

            <SectionCard title="Page Contact">
              <SimpleField
                label="Label de section"
                value={content.contactPage.label}
                onChange={(label) => save((c) => ({ ...c, contactPage: { ...c.contactPage, label } }))}
              />
              <BilingualField
                label="Titre ligne 1"
                value={content.contactPage.titleLine1}
                onChange={(titleLine1) => save((c) => ({ ...c, contactPage: { ...c.contactPage, titleLine1 } }))}
              />
              <BilingualField
                label="Titre ligne 2 (italique)"
                value={content.contactPage.titleEmphasis}
                onChange={(titleEmphasis) =>
                  save((c) => ({ ...c, contactPage: { ...c.contactPage, titleEmphasis } }))
                }
              />
              <BilingualField
                label="Description"
                value={content.contactPage.description}
                onChange={(description) => save((c) => ({ ...c, contactPage: { ...c.contactPage, description } }))}
                multiline
              />
            </SectionCard>

            <SectionCard title="Textes globaux des pages Univers & Modale Produit">
              <div className="grid gap-4 md:grid-cols-2">
                <BilingualField
                  label="Bouton retour"
                  value={content.universePage.backLabel}
                  onChange={(backLabel) => save((c) => ({ ...c, universePage: { ...c.universePage, backLabel } }))}
                />
                <BilingualField
                  label="Label scroll"
                  value={content.universePage.scrollLabel}
                  onChange={(scrollLabel) => save((c) => ({ ...c, universePage: { ...c.universePage, scrollLabel } }))}
                />
                <BilingualField
                  label="Préfixe expérience"
                  value={content.universePage.experiencePrefix}
                  onChange={(experiencePrefix) =>
                    save((c) => ({ ...c, universePage: { ...c.universePage, experiencePrefix } }))
                  }
                />
                <BilingualField
                  label="Label sélection"
                  value={content.universePage.selectionLabel}
                  onChange={(selectionLabel) =>
                    save((c) => ({ ...c, universePage: { ...c.universePage, selectionLabel } }))
                  }
                />
                <BilingualField
                  label="Titre sélection"
                  value={content.universePage.selectionTitle}
                  onChange={(selectionTitle) =>
                    save((c) => ({ ...c, universePage: { ...c.universePage, selectionTitle } }))
                  }
                />
                <BilingualField
                  label="Sous-titre sélection"
                  value={content.universePage.selectionSubtitle}
                  onChange={(selectionSubtitle) =>
                    save((c) => ({ ...c, universePage: { ...c.universePage, selectionSubtitle } }))
                  }
                />
                <BilingualField
                  label="CTA bas de page (eyebrow)"
                  value={content.universePage.ctaEyebrow}
                  onChange={(ctaEyebrow) => save((c) => ({ ...c, universePage: { ...c.universePage, ctaEyebrow } }))}
                />
                <BilingualField
                  label="CTA bas de page (ligne 1)"
                  value={content.universePage.ctaTitleLine1}
                  onChange={(ctaTitleLine1) =>
                    save((c) => ({ ...c, universePage: { ...c.universePage, ctaTitleLine1 } }))
                  }
                />
                <BilingualField
                  label="CTA bas de page (italique)"
                  value={content.universePage.ctaTitleEmphasis}
                  onChange={(ctaTitleEmphasis) =>
                    save((c) => ({ ...c, universePage: { ...c.universePage, ctaTitleEmphasis } }))
                  }
                />
                <BilingualField
                  label="Bouton CTA bas de page"
                  value={content.universePage.ctaButton}
                  onChange={(ctaButton) => save((c) => ({ ...c, universePage: { ...c.universePage, ctaButton } }))}
                />
                <BilingualField
                  label="Modale : label sélection"
                  value={content.universePage.modalSelectionLabel}
                  onChange={(modalSelectionLabel) =>
                    save((c) => ({ ...c, universePage: { ...c.universePage, modalSelectionLabel } }))
                  }
                />
                <BilingualField
                  label="Modale : bouton commander"
                  value={content.universePage.modalOrderButton}
                  onChange={(modalOrderButton) =>
                    save((c) => ({ ...c, universePage: { ...c.universePage, modalOrderButton } }))
                  }
                />
              </div>
              <BilingualField
                label="Modale : description par défaut (si non renseignée sur le produit)"
                value={content.universePage.modalDefaultDescription}
                onChange={(modalDefaultDescription) =>
                  save((c) => ({ ...c, universePage: { ...c.universePage, modalDefaultDescription } }))
                }
                multiline
              />
            </SectionCard>
          </>
        )}

        {activeTab === "backup" && (
          <SectionCard
            title="Sécurité & Identifiants Admin"
            description="Modifiez l'adresse e-mail et le mot de passe d'accès au back-office."
          >
            <form onSubmit={handleCredentialsSave} className="max-w-md space-y-4">
              <div>
                <label className={adminLabelClass}>Nouvel e-mail admin</label>
                <input
                  type="email"
                  required
                  className={adminInputClass}
                  value={newAdminEmail}
                  onChange={(e) => setNewAdminEmail(e.target.value)}
                />
              </div>
              <div>
                <label className={adminLabelClass}>Nouveau mot de passe</label>
                <input
                  type="password"
                  required
                  className={adminInputClass}
                  value={newAdminPassword}
                  onChange={(e) => setNewAdminPassword(e.target.value)}
                  placeholder="Saisir un nouveau mot de passe"
                />
              </div>
              <button
                type="submit"
                className="rounded-full bg-[#713443] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#512432]"
              >
                Mettre à jour les identifiants
              </button>
            </form>
          </SectionCard>
        )}
      </main>
    </div>
  );
}
