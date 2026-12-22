import { createContext, useContext, useEffect, useRef, useState, type FormEvent } from "react";
import { useSiteContent } from "../context/SiteContentContext";
import type { BilingualText, Language, UniverseItem } from "../types/cms";

type View = "home" | "contact" | "universe" | "partner";

const LanguageContext = createContext<Language>("fr");
const pickText = (language: Language, value: BilingualText) => (language === "en" ? value.en : value.fr);
const choose = (language: Language, fr: string, en: string) => (language === "en" ? en : fr);

function useLanguage() {
  const language = useContext(LanguageContext);
  return {
    language,
    t: (fr: string, en: string) => choose(language, fr, en),
    b: (value: BilingualText) => pickText(language, value),
  };
}

function buildWhatsappUrl(baseUrl: string, message: string) {
  const cleanBase = baseUrl.trim() || "https://wa.me/237696899463";
  const separator = cleanBase.includes("?") ? "&" : "?";
  return `${cleanBase}${separator}text=${encodeURIComponent(message)}`;
}

function HomeQuestions({ onContact }: { onContact: () => void }) {
  const { b } = useLanguage();
  const { content } = useSiteContent();
  const faq = content.home.faqSection;

  return (
    <section className="section-pad border-t border-black/15 bg-[#eee4dd] py-16 md:py-24" aria-labelledby="faq-title">
      <div className="mx-auto grid max-w-6xl items-start gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] md:gap-12 lg:gap-20">
        <div>
          <p className="text-sm uppercase tracking-widest text-[#854455]">{faq.eyebrow}</p>
          <h2 id="faq-title" className="mt-4 font-[family-name:var(--serif)] text-5xl leading-none md:text-6xl">
            {b(faq.title)}
          </h2>
          <p className="mt-5 max-w-xs text-base leading-relaxed text-[#514742]">{b(faq.description)}</p>
          <button type="button" onClick={onContact} className="mt-4 min-h-11 text-sm font-semibold text-[#713443] underline underline-offset-4">
            {b(faq.contactLink)} <span aria-hidden="true">↗</span>
          </button>
        </div>
        <div className="overflow-hidden rounded-2xl border border-[#d9c4ba] bg-[#fbf5ef] px-4 sm:px-7">
          {faq.items.map((item, index) => (
            <details name="yolanda-faq" className="group border-b border-[#d9c4ba] last:border-b-0" key={item.id}>
              <summary className="grid min-h-16 cursor-pointer list-none grid-cols-[auto_1fr_auto] items-center gap-3 rounded-sm py-3 text-base font-medium focus-visible:outline-offset-[-2px] sm:gap-5 [&::-webkit-details-marker]:hidden">
                <span aria-hidden="true" className="text-sm tabular-nums text-[#854455]">{String(index + 1).padStart(2, "0")}</span>
                {b(item.question)}
                <span className="grid size-8 place-items-center rounded-full bg-[#ead9d9] text-xl text-[#713443] group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="pb-5 pl-7 text-base leading-relaxed text-[#514742] sm:pl-9">{b(item.answer)}</p>
            </details>
          ))}
        </div>
      </div>
      <Testimonials />
    </section>
  );
}

function Testimonials() {
  const { t, b } = useLanguage();
  const { content } = useSiteContent();
  const testimonials = content.home.testimonialsSection;
  const track = useRef<HTMLUListElement>(null);
  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    if (paused || testimonials.items.length < 2) return;
    const timer = window.setInterval(() => {
      if (!track.current?.matches(":hover, :focus-within")) move(1);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused, testimonials.items.length]);

  function move(direction: number) {
    const row = track.current;
    const first = row?.children[0];
    const second = row?.children[1];
    if (!row || !first || !second) return;
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    const end = row.scrollWidth - row.clientWidth;
    const left = direction > 0 && row.scrollLeft >= end - 2 ? 0
      : direction < 0 && row.scrollLeft <= 2 ? end
      : Math.max(0, Math.min(end, row.scrollLeft + direction * step));
    row.scrollTo({ left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  const control = "inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[#854455] px-3 text-sm font-medium text-[#713443] hover:bg-white";

  if (!testimonials.items.length) return null;

  return (
    <div className="mx-auto mt-12 max-w-6xl border-t border-[#d9c4ba] pt-6 md:mt-16">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-[#514742]">{b(testimonials.disclaimer)}</p>
        <div className="flex gap-2">
          <button type="button" className={control} onClick={() => move(-1)} aria-label={t("Témoignage précédent", "Previous testimonial")}>←</button>
          <button type="button" className={control} onClick={() => setPaused(!paused)}>{paused ? t("Relancer", "Resume") : "Pause"}</button>
          <button type="button" className={control} onClick={() => move(1)} aria-label={t("Témoignage suivant", "Next testimonial")}>→</button>
        </div>
      </div>
      <ul ref={track} tabIndex={0} aria-label={t("Exemples de témoignages à faire défiler", "Scrollable sample testimonials")} className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 focus-visible:outline-2 focus-visible:outline-offset-4">
        {testimonials.items.map((item) => {
          const universeName = content.universes.find((u) => u.id === item.universeId)?.name ?? item.universeId;
          const quoteText = b(item.quote);
          return (
            <li key={item.id} className="flex min-h-48 w-[min(84%,21rem)] shrink-0 snap-start flex-col justify-between gap-5 rounded-sm bg-[#fbf5ef] p-6">
              <blockquote className="font-[family-name:var(--serif)] text-2xl leading-snug">{t(`« ${quoteText} »`, `“${quoteText}”`)}</blockquote>
              <p className="text-sm text-[#713443]"><strong>{item.author}</strong>{universeName ? ` · ${universeName}` : ""}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Header({
  view,
  onNavigate,
  onOpenUniverse,
  onLanguage,
}: {
  view: View;
  onNavigate: (view: View) => void;
  onOpenUniverse: (universe: UniverseItem) => void;
  onLanguage: (language: Language) => void;
}) {
  const { t, b, language } = useLanguage();
  const { content } = useSiteContent();
  const [menuOpen, setMenuOpen] = useState(false);
  const [worldsOpen, setWorldsOpen] = useState(false);

  const navigate = (next: View) => {
    onNavigate(next);
    setMenuOpen(false);
    setWorldsOpen(false);
  };

  return (
    <header className="site-header">
      <button className="brand min-h-11" onClick={() => navigate("home")} aria-label={t(`Accueil ${content.brand.name}`, `${content.brand.name} home`)}>
        <img className="brand-logo" src={content.brand.headerLogo} alt="" />
        <span>{content.brand.headerName}</span>
      </button>
      <nav id="primary-navigation" className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label={t("Navigation principale", "Main navigation")}>
        <button className={view === "home" ? "active" : ""} aria-current={view === "home" ? "page" : undefined} onClick={() => navigate("home")}>
          {b(content.navigation.home)}
        </button>
        <div className="universe-menu">
          <button
            className={view === "universe" ? "active" : ""}
            onClick={() => setWorldsOpen(!worldsOpen)}
            aria-expanded={worldsOpen}
            aria-controls="universe-navigation"
          >
            {b(content.navigation.collections)} <span aria-hidden="true">{worldsOpen ? "−" : "+"}</span>
          </button>
          <div id="universe-navigation" className={`mega-menu ${worldsOpen ? "is-open" : ""}`} inert={!worldsOpen}>
            <p>{b(content.navigation.megaMenuTitle)}</p>
            <div>
              {content.universes.map((universe) => (
                <button
                  key={universe.id}
                  onClick={() => {
                    onOpenUniverse(universe);
                    setWorldsOpen(false);
                    setMenuOpen(false);
                  }}
                >
                  <span>{universe.number}</span>
                  {universe.name}
                </button>
              ))}
            </div>
          </div>
        </div>
        <button className={view === "partner" ? "active" : ""} aria-current={view === "partner" ? "page" : undefined} onClick={() => navigate("partner")}>
          {b(content.navigation.partner)}
        </button>
        <button className={view === "contact" ? "active" : ""} aria-current={view === "contact" ? "page" : undefined} onClick={() => navigate("contact")}>
          {b(content.navigation.contact)}
        </button>
      </nav>
      <div className="flex items-center justify-self-end gap-2 sm:gap-3">
        <select className="min-h-11 rounded-full border border-black/25 bg-transparent px-2 text-sm font-medium" aria-label={t("Langue du site", "Website language")} value={language} onChange={(event) => onLanguage(event.target.value as Language)}>
          <option value="fr" lang="fr">FR</option>
          <option value="en" lang="en">EN</option>
        </select>
        <a className="header-order" href={content.contact.whatsappUrl} target="_blank" rel="noreferrer">
          {b(content.navigation.orderButton)} <span aria-hidden="true">↗</span>
        </a>
        <button
          className="menu-toggle"
          onClick={() => { setMenuOpen(!menuOpen); setWorldsOpen(false); }}
          aria-label={menuOpen ? t("Fermer le menu", "Close menu") : t("Ouvrir le menu", "Open menu")}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          <span /><span />
        </button>
      </div>
    </header>
  );
}

function Home({ onOpenUniverse, onContact }: { onOpenUniverse: (u: UniverseItem) => void; onContact: () => void }) {
  const { t, b, language } = useLanguage();
  const { content } = useSiteContent();
  const [heroIndex, setHeroIndex] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const universesList = content.universes;
  const safeIndex = universesList.length ? heroIndex % universesList.length : 0;

  useEffect(() => {
    if (heroPaused || universesList.length < 2) return;
    const delay = Math.max(1500, content.home.hero.slideIntervalMs || 5000);
    const timer = window.setTimeout(() => setHeroIndex((current) => (current + 1) % universesList.length), delay);
    return () => window.clearTimeout(timer);
  }, [safeIndex, heroPaused, universesList.length, content.home.hero.slideIntervalMs]);

  const heroUniverse = universesList[safeIndex];
  const { hero, intro, valuesSection, universesSection, whySection, bespokeSection } = content.home;

  return (
    <main>
      <section className="hero">
        {universesList.map((universe, index) => (
          <div
            className={`hero-photo ${index === safeIndex ? "is-active" : ""}`}
            key={universe.id}
            style={{ backgroundImage: `url("${universe.image}")` }}
          />
        ))}
        <div className="hero-overlay" />
        <div className="hero-kicker">{b(hero.kicker)}</div>
        <div className="hero-title-wrap">
          <p>{b(hero.eyebrow)}</p>
          <h1>{hero.title}</h1>
          {heroUniverse && (
            <>
              <div className="rotator">
                <span key={heroUniverse.id} className="active-word">{heroUniverse.name}</span>
              </div>
              <div className="mx-auto mt-3 grid w-full max-w-xl text-sm leading-relaxed sm:text-lg">
                {universesList.map((u) => (
                  <p key={u.id} aria-hidden={u.id !== heroUniverse.id} className={`col-start-1 row-start-1 ${u.id === heroUniverse.id ? "motion-safe:animate-[fade-up_.6s_both]" : "invisible"}`}>
                    {u.slideCaption[language].map((line, i) => <span className="block" key={i}>{line}</span>)}
                  </p>
                ))}
              </div>
            </>
          )}
        </div>
        {universesList.length > 0 && (
          <div className="hero-dots" role="group" aria-label={t("Commandes du diaporama", "Slideshow controls")}>
            {universesList.map((universe, index) => (
              <button
                key={universe.id}
                className={index === safeIndex ? "active" : ""}
                onClick={() => setHeroIndex(index)}
                aria-label={t(`Afficher ${universe.name}`, `Show ${universe.name}`)}
                aria-pressed={index === safeIndex}
              />
            ))}
            <button
              type="button"
              className="hero-play"
              onClick={() => setHeroPaused((paused) => !paused)}
              aria-label={heroPaused ? t("Relancer le diaporama", "Resume slideshow") : t("Mettre le diaporama en pause", "Pause slideshow")}
            >{heroPaused ? "▶" : "Ⅱ"}</button>
          </div>
        )}
        <button className="scroll-cue" onClick={() => document.querySelector("#intro")?.scrollIntoView({ behavior: "smooth" })}>
          <span>{b(hero.scrollLabel)}</span>
          <i>↓</i>
        </button>
        <p className="hero-index">{b(hero.indexLabel)}</p>
      </section>

      <section className="intro section-pad" id="intro">
        <div className="section-label reveal">{b(intro.label)}</div>
        <div className="intro-copy reveal">
          <p className="eyebrow">{b(intro.eyebrow)}</p>
          <h2>
            {b(intro.titleStart)} <em>{b(intro.titleEmphasis)}</em>{b(intro.titleEnd)}
          </h2>
        </div>
        <div className="intro-aside reveal">
          <div className="monogram">{intro.monogram}</div>
          <p>{b(intro.asideText)}</p>
        </div>
      </section>

      <section className="section-pad bg-[#1d1c1d] py-16 text-white md:py-24" aria-labelledby="values-title">
        <div className="mx-auto grid max-w-6xl items-center gap-9 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-16">
          <div className="md:col-start-2 md:row-start-1">
            <p className="text-sm uppercase tracking-widest text-[#efb3bf]">{b(valuesSection.label)}</p>
            <h2 id="values-title" className="mt-5 font-[family-name:var(--serif)] text-[clamp(2.3rem,5.5vw,5.5rem)] leading-none tracking-tight">
              {b(valuesSection.titleLine1)}<br />{b(valuesSection.titleLine2)}
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#e5d7d4]">{b(valuesSection.description)}</p>
          </div>
          <ul className="border-l border-[#795b61] pl-5 text-left font-[family-name:var(--serif)] text-[clamp(1.4rem,2.7vw,2.5rem)] leading-tight text-[#efb3bf] md:col-start-1 md:row-start-1 md:pl-8">
            {valuesSection.items.map((item, index) => (
              <li key={`${item.fr}-${index}`}>
                {b(item)}
                {index < valuesSection.items.length - 1 && <span className="my-1.5 block pl-1 text-xs text-[#d99d79]" aria-hidden="true">✦</span>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="universes section-pad scroll-mt-20" id="universes">
        <div className="universes-head reveal">
          <div className="section-label">{b(universesSection.label)}</div>
          <h2>{b(universesSection.titleLine1)}<br /><em>{b(universesSection.titleEmphasis)}</em></h2>
          <p>{b(universesSection.description)}</p>
        </div>
        <div className="universe-list">
          {universesList.map((universe) => (
            <button
              key={universe.id}
              className={`universe-row theme-${universe.palette} reveal`}
              onClick={() => onOpenUniverse(universe)}
            >
              <span className="u-number">{universe.number}</span>
              <span className="u-name">{universe.name}</span>
              <span className="u-desc">{b(universe.eyebrow)}</span>
              <span className="u-arrow">↗</span>
              <span className="u-orb">
                <img src={universe.image} alt="" loading="lazy" />
                <i>{universe.visual}</i>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="why section-pad">
        <div className="why-title reveal">
          <div className="section-label light">{b(whySection.label)}</div>
          <h2>{b(whySection.titleLine1)}<br />{b(whySection.titleLine2)} <em>{b(whySection.titleEmphasis)}</em></h2>
        </div>
        <div className="why-grid">
          {whySection.items.map((item) => (
            <article key={item.id} className="reveal">
              <span>{item.number}</span>
              <h3>{b(item.title)}</h3>
              <p>{b(item.text)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bespoke section-pad reveal">
        <div className="bespoke-mark">{bespokeSection.monogram}</div>
        <p>{b(bespokeSection.eyebrow)}</p>
        <h2>{b(bespokeSection.titleLine1)}<br /><em>{b(bespokeSection.titleEmphasis)}</em></h2>
        <button className="pill-button" onClick={onContact}>
          {b(bespokeSection.ctaLabel)} <span>↗</span>
        </button>
      </section>
      <HomeQuestions onContact={onContact} />
    </main>
  );
}

function UniversePage({
  universe,
  onBack,
  onProduct,
}: {
  universe: UniverseItem;
  onBack: () => void;
  onProduct: (index: number) => void;
}) {
  const { t, b, language } = useLanguage();
  const { content } = useSiteContent();
  const pageCopy = content.universePage;
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  const normalize = (value: string) => value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();

  const filteredProducts = universe.products
    .map((product, index) => {
      const priceStr = b(product.price);
      return {
        index,
        id: product.id,
        name: b(product.name),
        meta: b(product.meta),
        price: priceStr,
        image: product.image || universe.image,
        rawFrName: product.name.fr,
        rawEnName: product.name.en,
        amount: /\d/.test(priceStr) ? Number(priceStr.replace(/\D/g, "")) : null,
      };
    })
    .filter(({ id, name, meta, rawFrName, rawEnName }) => {
      const selectedCat = category === "all" ? null : universe.categories[Number(category)];
      const matchesCategory = !selectedCat || selectedCat.productIds.includes(id);
      const matchesSearch = normalize(`${name} ${meta} ${rawFrName} ${rawEnName}`).includes(normalize(search));
      return matchesCategory && matchesSearch;
    })
    .sort((a, bItem) => {
      if (sort === "default" || (a.amount === null && bItem.amount === null)) return a.index - bItem.index;
      if (a.amount === null || bItem.amount === null) return a.amount === null ? 1 : -1;
      return (sort === "asc" ? a.amount - bItem.amount : bItem.amount - a.amount) || a.index - bItem.index;
    });

  return (
    <main className={`universe-page page-${universe.palette}`}>
      <section className="world-hero">
        <div className="world-no">{universe.number}</div>
        <button className="back-link" onClick={onBack}>{b(pageCopy.backLabel)}</button>
        <div className="world-copy">
          <p>{b(universe.eyebrow)}</p>
          <h1>{universe.name}</h1>
          <h2>{b(universe.title)}</h2>
        </div>
        <div className="world-art" aria-hidden="true">
          <img src={universe.image} alt="" />
          <i />
        </div>
        <div className="world-scroll">{b(pageCopy.scrollLabel)} <span>↓</span></div>
      </section>
      <section className="world-story section-pad">
        <div className="section-label">
          {language === "en" ? `${pageCopy.experiencePrefix.en} · ${universe.name}` : `${pageCopy.experiencePrefix.fr} ${universe.name}`}
        </div>
        <div>
          <h2>{b(universe.description)}</h2>
          <p>{b(universe.note)}</p>
          <a className="text-link" href={content.contact.whatsappUrl} target="_blank" rel="noreferrer">
            {b(universe.cta)} <span>↗</span>
          </a>
        </div>
      </section>
      {universe.orderProcess.enabled && (
        <section className="order-process section-pad">
          <div className="order-process-head">
            <div className="section-label">{b(universe.orderProcess.label)}</div>
            <h2>{b(universe.orderProcess.title)}</h2>
            <p>{b(universe.orderProcess.description)}</p>
          </div>
          <div className="steps-grid">
            {universe.orderProcess.steps.map((step, idx) => (
              <article key={`${step.number}-${idx}`}>
                <span>{step.number}</span>
                <h3>{b(step.title)}</h3>
                <p>{b(step.text)}</p>
              </article>
            ))}
          </div>
          <a
            className="pill-button"
            href={buildWhatsappUrl(
              content.contact.whatsappUrl,
              t(
                `Bonjour ${content.brand.name}, je souhaite commander chez ${content.brand.name} ${universe.name}.`,
                `Hello ${content.brand.name}, I would like to order from ${content.brand.name} ${universe.name}.`
              )
            )}
            target="_blank"
            rel="noreferrer"
          >
            {b(universe.orderProcess.ctaLabel)} <span>↗</span>
          </a>
        </section>
      )}
      <section className="products section-pad">
        <div className="products-head">
          <div>
            <div className="section-label">{b(pageCopy.selectionLabel)}</div>
            <h2>{b(pageCopy.selectionTitle)}</h2>
          </div>
          <p>{b(pageCopy.selectionSubtitle)}</p>
        </div>
        <div className="mb-5 grid gap-4 rounded-2xl border border-[#d9c4ba] bg-[#fbf5ef] p-4 sm:p-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <label className={labelStyle}>{t("Rechercher un article", "Search products")}
            <input type="search" className={fieldStyle} value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t("Nom ou mot-clé", "Name or keyword")} />
          </label>
          <label className={labelStyle}>{t("Catégorie", "Category")}
            <select className={fieldStyle} value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="all">{t("Toutes les catégories", "All categories")}</option>
              {universe.categories.map((cat, index) => <option key={cat.id} value={index}>{b(cat.name)}</option>)}
            </select>
          </label>
          <label className={labelStyle}>{t("Trier par", "Sort by")}
            <select className={fieldStyle} value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="default">{t(`Sélection ${content.brand.name}`, `${content.brand.name} selection`)}</option>
              <option value="asc">{t("Prix croissant", "Price: low to high")}</option>
              <option value="desc">{t("Prix décroissant", "Price: high to low")}</option>
            </select>
          </label>
        </div>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-x-4">
          <p role="status" className="text-sm text-[#514742]">
            {filteredProducts.length} {filteredProducts.length === 1 ? t("article", "product") : t("articles", "products")}
          </p>
          {(search || category !== "all" || sort !== "default") && (
            <button type="button" className="min-h-11 text-sm font-semibold text-[#713443] underline underline-offset-4" onClick={() => { setSearch(""); setCategory("all"); setSort("default"); }}>
              {t("Réinitialiser les filtres", "Reset filters")}
            </button>
          )}
        </div>
        {!filteredProducts.length && <p className="mb-8 text-base">{t("Aucun article ne correspond à ces filtres.", "No products match these filters.")}</p>}
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-6 lg:grid-cols-4">
          {filteredProducts.map(({ index, id, ...product }) => (
            <article className="product-card" key={id}>
              <button onClick={() => onProduct(index)} aria-label={t(`Voir ${product.name} — ${product.price}`, `View ${product.name} — ${product.price}`)}>
                <div className={`product-visual product-${(index % 3) + 1}`}>
                  <img src={product.image} alt="" loading="lazy" />
                  <i>{String(index + 1).padStart(2, "0")}</i>
                </div>
                <div className="product-info">
                  <div>
                    <h3>{product.name}</h3>
                    <p>{product.meta}</p>
                  </div>
                  <strong className="mt-2 block text-lg leading-tight font-semibold text-[#713443] sm:text-xl">{product.price}</strong>
                </div>
              </button>
            </article>
          ))}
        </div>
      </section>
      <section className="world-cta section-pad">
        <p>{b(pageCopy.ctaEyebrow)}</p>
        <h2>{b(pageCopy.ctaTitleLine1)}<br /><em>{b(pageCopy.ctaTitleEmphasis)}</em></h2>
        <a className="pill-button" href={content.contact.whatsappUrl} target="_blank" rel="noreferrer">
          {b(pageCopy.ctaButton)} <span>↗</span>
        </a>
      </section>
    </main>
  );
}

const labelStyle = "grid min-w-0 gap-2 text-sm font-semibold text-[#514742]";
const fieldStyle = "min-h-11 w-full min-w-0 rounded-lg border border-[#ad938a] bg-white px-3 py-2 text-base font-normal text-[#1d1c1d] placeholder:text-[#6b605a]";

function Partner() {
  const { t, b, language } = useLanguage();
  const { content } = useSiteContent();
  const partner = content.partnerPage;
  const fields = [
    { name: "name", label: t("Nom complet", "Full name"), type: "text", auto: "name", required: true, max: 100 },
    { name: "business", label: t("Entreprise ou marque", "Business or brand"), type: "text", auto: "organization", required: false, max: 100 },
    { name: "phone", label: t("Téléphone / WhatsApp", "Phone / WhatsApp"), type: "tel", auto: "tel", required: true, max: 40 },
    { name: "email", label: t("Adresse e-mail", "Email address"), type: "email", auto: "email", required: false, max: 150 },
  ];

  function sendProposal(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const universe = content.universes.find(({ id }) => id === value("universe"));
    if (!universe) return;
    const proposal = event.currentTarget.elements.namedItem("proposal") as HTMLTextAreaElement;
    if (!value("proposal")) {
      proposal.setCustomValidity(t("Veuillez décrire votre proposition.", "Please describe your proposal."));
      proposal.reportValidity();
      return;
    }
    const labels = fields.flatMap(({ label, name }) => (value(name) ? [`${label}: ${value(name)}`] : []));
    const message = [
      t(`Bonjour ${content.brand.name}, voici ma proposition de collaboration :`, `Hello ${content.brand.name}, here is my partnership proposal:`),
      "",
      ...labels,
      `${t("Univers", "Collection")}: ${universe.name}`,
      "",
      `${t("Proposition", "Proposal")}: ${value("proposal")}`,
    ].join("\n");
    window.location.assign(buildWhatsappUrl(content.contact.whatsappUrl, message));
  }

  return (
    <main className="bg-[#f4f0e9] pt-[78px]">
      <section className="section-pad bg-[#231b20] py-16 text-white md:py-24" aria-labelledby="partner-title">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-medium tracking-widest text-[#efb3bf] uppercase">{b(partner.eyebrow)}</p>
          <h1 id="partner-title" className="mt-5 max-w-4xl font-[family-name:var(--serif)] text-[clamp(3rem,8vw,7rem)] leading-[.98] tracking-tight">{b(partner.title)}</h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#f0dddf] md:text-lg">{b(partner.description)}</p>
        </div>
      </section>
      <section className="section-pad py-14 md:py-24">
        <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div>
            <h2 className="font-[family-name:var(--serif)] text-4xl leading-tight md:text-5xl">{b(partner.benefitsTitle)}</h2>
            <ol className="mt-6 border-b border-[#d9c4ba]">
              {partner.benefits.map((benefit, index) => (
                <li key={benefit.id} className="grid grid-cols-[auto_1fr] gap-4 border-t border-[#d9c4ba] py-5">
                  <span className="pt-0.5 text-sm font-semibold text-[#854455]" aria-hidden="true">0{index + 1}</span>
                  <div>
                    <h3 className="text-lg font-semibold">{b(benefit.title)}</h3>
                    <p className="mt-1 text-base leading-relaxed text-[#514742]">{b(benefit.text)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <form lang={language} onSubmit={sendProposal} className="min-w-0 rounded-2xl border border-[#d9c4ba] bg-[#fbf5ef] p-5 sm:p-8" aria-labelledby="proposal-title">
            <h2 id="proposal-title" className="font-[family-name:var(--serif)] text-4xl leading-tight">{b(partner.formTitle)}</h2>
            <p className="mt-2 text-sm text-[#514742]">{b(partner.formRequiredNote)}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {fields.map(({ name, label, type, auto, required, max }) => (
                <label className={labelStyle} key={name}>
                  {label}{required ? " *" : ""}
                  <input className={fieldStyle} name={name} type={type} autoComplete={auto} required={required} maxLength={max} pattern={required ? ".*\\S.*" : undefined} />
                </label>
              ))}
              <label className={`${labelStyle} sm:col-span-2`}>
                {t("Univers souhaité", "Preferred collection")} *
                <select name="universe" defaultValue="" required className={fieldStyle}>
                  <option value="" disabled>{t("Sélectionnez un univers", "Choose a collection")}</option>
                  {content.universes.map(({ id, name }) => <option value={id} key={id}>{name}</option>)}
                </select>
              </label>
              <label className={`${labelStyle} sm:col-span-2`}>
                {t("Décrivez votre collaboration", "Describe your partnership idea")} *
                <textarea className={`${fieldStyle} min-h-32 resize-y`} name="proposal" required maxLength={800} rows={4} onChange={(event) => event.currentTarget.setCustomValidity("")} placeholder={t(`Votre activité, votre idée et ce que vous souhaitez proposer à ${content.brand.name}…`, `Your business, your idea and what you would like to offer ${content.brand.name}…`)} />
              </label>
            </div>
            <p id="proposal-note" className="mt-5 text-sm leading-relaxed text-[#514742]">{b(partner.formWhatsappNote)}</p>
            <button type="submit" aria-describedby="proposal-note" className="mt-6 inline-flex min-h-11 items-center justify-center gap-3 rounded-full bg-[#713443] px-5 py-3 text-sm font-semibold text-white hover:bg-[#512432]">
              {b(partner.formSubmitLabel)} <span aria-hidden="true">↗</span>
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

function Contact() {
  const { t, b, language } = useLanguage();
  const { content } = useSiteContent();
  const { contact, contactPage, brand } = content;

  return (
    <main className="contact-page">
      <section className="contact-hero section-pad">
        <div className="section-label light">{contactPage.label}</div>
        <h1>{b(contactPage.titleLine1)}<br /><em>{b(contactPage.titleEmphasis)}</em></h1>
        <p>{b(contactPage.description)}</p>
      </section>
      <section className="contact-grid section-pad">
        <a href={contact.whatsappUrl} target="_blank" rel="noreferrer">
          <span>01 · {t("Téléphone & WhatsApp", "Phone & WhatsApp")}</span>
          <strong>{contact.phone}</strong>
          <i>↗</i>
        </a>
        <a href={`mailto:${contact.email}`}>
          <span>02 · {t("E-mail", "Email")}</span>
          <strong>{contact.email}</strong>
          <i>↗</i>
        </a>
        <div>
          <span>03 · {t("Adresse", "Address")}</span>
          <strong>{b(contact.address)}</strong>
          <i>CM</i>
        </div>
        <div>
          <span>04 · {t("Réseaux sociaux", "Social media")}</span>
          <strong>{contact.socialHandle}</strong>
          <nav>
            {contact.socials.map((social) => (
              <a key={social.id} href={social.url} target="_blank" rel="noreferrer">{social.label}</a>
            ))}
          </nav>
        </div>
      </section>
      <section className="contact-note">
        <img
          src={language === "fr" ? brand.contactLogoFr : brand.contactLogoEn}
          alt={`${brand.name} — ${b(brand.slogan)}`}
          width={1080}
          height={1080}
          loading="lazy"
          className="h-auto w-[min(72vw,18rem)] rounded-full border-4 border-white/30 bg-white shadow-xl"
        />
        {language === "en" && <p className="mt-5 text-sm font-semibold tracking-widest uppercase">{brand.slogan.en}</p>}
      </section>
    </main>
  );
}

function Footer({ onNavigate, onCollections }: { onNavigate: (view: View) => void; onCollections: () => void }) {
  const { t, b } = useLanguage();
  const { content } = useSiteContent();
  const { brand, navigation, contact } = content;

  return (
    <footer className="footer section-pad">
      <div className="footer-brand">
        <img className="footer-logo" src={brand.footerLogo} alt="" />
        <h2>{brand.headerName}</h2>
        <p>{b(brand.slogan)}</p>
      </div>
      <div className="footer-links">
        <div>
          <span>Navigation</span>
          <button onClick={() => onNavigate("home")}>{b(navigation.home)}</button>
          <button onClick={onCollections}>{b(navigation.collections)}</button>
          <button onClick={() => onNavigate("partner")}>{b(navigation.partner)}</button>
          <button onClick={() => onNavigate("contact")}>{b(navigation.contact)}</button>
        </div>
        <div>
          <span>{t("Nous suivre", "Follow us")}</span>
          {contact.socials.map((social) => (
            <a key={social.id} href={social.url} target="_blank" rel="noreferrer">{social.label} ↗</a>
          ))}
        </div>
        <div className="col-span-2 min-w-0 sm:col-span-1">
          <span>{t("Coordonnées", "Contact details")}</span>
          <address className="grid min-w-0 gap-1 text-sm not-italic">
            <a className="inline-flex min-h-11 items-center" href={`tel:${contact.phone.replace(/\s+/g, "")}`}>{contact.phone}</a>
            <p className="flex min-h-11 items-center">{b(contact.address)}</p>
            <a className="inline-flex min-h-11 min-w-0 items-center [overflow-wrap:anywhere]" href={`mailto:${contact.email}`}>{contact.email}</a>
          </address>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {brand.copyright}</span>
        <span>{b(brand.locationShort)}</span>
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  const { b } = useLanguage();
  const { content } = useSiteContent();
  if (!content.contact.floatingWhatsappEnabled) return null;

  return (
    <a
      className="fixed right-4 z-40 grid size-14 place-items-center rounded-full border border-white/30 bg-[#12634d] text-white shadow-lg hover:bg-[#0c4838] focus-visible:outline-[#12634d] sm:right-6"
      style={{ bottom: "max(1rem, env(safe-area-inset-bottom))" }}
      href={content.contact.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label={b(content.contact.floatingWhatsappLabel)}
    >
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" aria-hidden="true">
        <path d="M21 11.8a9 9 0 0 1-13.6 7.8L3 21l1.4-4.3A9 9 0 1 1 21 11.8Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <path fill="currentColor" d="M8.2 7.3c.3-.3.9-.3 1.1.1l1 1.8c.1.3 0 .5-.2.7l-.6.7c.6 1.3 1.6 2.3 2.9 2.9l.7-.7c.2-.2.4-.3.7-.1l1.8.9c.4.2.4.8.2 1.2-.4.8-1.2 1.3-2 1.2-2.5-.3-6.7-4.3-6.8-6.9 0-.7.5-1.4 1.2-1.8Z" />
      </svg>
    </a>
  );
}

export default function PublicSite() {
  const { content } = useSiteContent();
  const [view, setView] = useState<View>("home");
  const [language, setLanguage] = useState<Language>("fr");
  const [activeUniverseId, setActiveUniverseId] = useState<string>(content.universes[0]?.id ?? "");
  const [productIndex, setProductIndex] = useState<number | null>(null);
  const modal = useRef<HTMLDialogElement>(null);

  const activeUniverse = content.universes.find((u) => u.id === activeUniverseId) ?? content.universes[0];
  const selectedProductRaw = productIndex === null || !activeUniverse ? null : activeUniverse.products[productIndex] ?? null;

  const t = (fr: string, en: string) => choose(language, fr, en);
  const b = (value: BilingualText) => pickText(language, value);

  const navigate = (next: View) => {
    setView(next);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const openUniverse = (universe: UniverseItem) => {
    setActiveUniverseId(universe.id);
    setProductIndex(null);
    navigate("universe");
  };

  function showCollections() {
    setView("home");
    requestAnimationFrame(() => document.querySelector("#universes")?.scrollIntoView());
  }

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = pickText(language, content.brand.siteTitle);
  }, [language, content.brand.siteTitle]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("revealed")),
      { threshold: 0.12 },
    );
    const elements = document.querySelectorAll(".reveal");
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [view, content.universes.length]);

  useEffect(() => {
    if (!selectedProductRaw) return;
    const dialog = modal.current;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = "";
    };
  }, [selectedProductRaw]);

  return (
    <LanguageContext.Provider value={language}>
      <div className="app-shell">
        <Header view={view} onNavigate={navigate} onOpenUniverse={openUniverse} onLanguage={setLanguage} />
        {view === "home" && <Home onOpenUniverse={openUniverse} onContact={() => navigate("contact")} />}
        {view === "universe" && activeUniverse && (
          <UniversePage
            key={activeUniverse.id}
            universe={activeUniverse}
            onBack={showCollections}
            onProduct={setProductIndex}
          />
        )}
        {view === "partner" && <Partner />}
        {view === "contact" && <Contact />}
        <Footer onNavigate={navigate} onCollections={showCollections} />
        <FloatingWhatsApp />
        {selectedProductRaw && activeUniverse && (
          <dialog ref={modal} className="product-modal" aria-label={b(selectedProductRaw.name)} onCancel={() => setProductIndex(null)}>
            <button className="modal-close" type="button" onClick={() => setProductIndex(null)} aria-label={t("Fermer", "Close")}>×</button>
            <div className="modal-visual">
              {selectedProductRaw.image ? (
                <img src={selectedProductRaw.image} alt={b(selectedProductRaw.name)} className="h-full w-full object-cover" />
              ) : (
                <span>{activeUniverse.visual}</span>
              )}
            </div>
            <div className="modal-copy">
              <p>{activeUniverse.name} · {b(content.universePage.modalSelectionLabel)}</p>
              <h2>{b(selectedProductRaw.name)}</h2>
              <h3>{b(selectedProductRaw.meta)}</h3>
              <p>
                {selectedProductRaw.description && (selectedProductRaw.description.fr || selectedProductRaw.description.en)
                  ? b(selectedProductRaw.description)
                  : b(content.universePage.modalDefaultDescription)}
              </p>
              <strong className="block text-3xl font-semibold text-[#713443]">{b(selectedProductRaw.price)}</strong>
              <a
                className="pill-button"
                href={buildWhatsappUrl(
                  content.contact.whatsappUrl,
                  t(`Bonjour ${content.brand.name}, je souhaite commander : ${b(selectedProductRaw.name)}`, `Hello ${content.brand.name}, I would like to order: ${b(selectedProductRaw.name)}`)
                )}
                target="_blank"
                rel="noreferrer"
              >
                {b(content.universePage.modalOrderButton)} <span>↗</span>
              </a>
            </div>
          </dialog>
        )}
      </div>
    </LanguageContext.Provider>
  );
}
