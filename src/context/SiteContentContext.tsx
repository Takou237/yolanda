import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { DEFAULT_ADMIN_CREDENTIALS, defaultSiteContent } from "../data/defaultSiteContent";
import type { AdminCredentials, SiteContent } from "../types/cms";

const CONTENT_STORAGE_KEY = "yolanda_cms_content_v1";
const TOKEN_STORAGE_KEY = "yolanda_admin_token_v1";
const EMAIL_STORAGE_KEY = "yolanda_admin_email_v1";

export const API_BASE_URL = (import.meta.env.VITE_API_URL || "http://127.0.0.1:8000").replace(/\/+$/, "");

function mergeContent(parsed: Partial<SiteContent> | null | undefined): SiteContent {
  if (!parsed || typeof parsed !== "object") return defaultSiteContent;
  return {
    ...defaultSiteContent,
    ...parsed,
    brand: { ...defaultSiteContent.brand, ...parsed.brand },
    contact: { ...defaultSiteContent.contact, ...parsed.contact },
    navigation: { ...defaultSiteContent.navigation, ...parsed.navigation },
    home: {
      ...defaultSiteContent.home,
      ...parsed.home,
      hero: { ...defaultSiteContent.home.hero, ...parsed.home?.hero },
      intro: { ...defaultSiteContent.home.intro, ...parsed.home?.intro },
      valuesSection: { ...defaultSiteContent.home.valuesSection, ...parsed.home?.valuesSection },
      universesSection: { ...defaultSiteContent.home.universesSection, ...parsed.home?.universesSection },
      whySection: { ...defaultSiteContent.home.whySection, ...parsed.home?.whySection },
      bespokeSection: { ...defaultSiteContent.home.bespokeSection, ...parsed.home?.bespokeSection },
      faqSection: { ...defaultSiteContent.home.faqSection, ...parsed.home?.faqSection },
      testimonialsSection: { ...defaultSiteContent.home.testimonialsSection, ...parsed.home?.testimonialsSection },
    },
    universePage: { ...defaultSiteContent.universePage, ...parsed.universePage },
    partnerPage: { ...defaultSiteContent.partnerPage, ...parsed.partnerPage },
    contactPage: { ...defaultSiteContent.contactPage, ...parsed.contactPage },
    universes: Array.isArray(parsed.universes) ? parsed.universes : defaultSiteContent.universes,
  };
}

function loadCachedContent(): SiteContent {
  try {
    const raw = localStorage.getItem(CONTENT_STORAGE_KEY);
    if (!raw) return defaultSiteContent;
    return mergeContent(JSON.parse(raw) as Partial<SiteContent>);
  } catch {
    return defaultSiteContent;
  }
}

interface ActionResult {
  ok: boolean;
  error?: string;
}

interface SiteContentContextValue {
  content: SiteContent;
  setContent: (next: SiteContent | ((prev: SiteContent) => SiteContent)) => Promise<ActionResult>;
  resetToDefaults: () => Promise<ActionResult>;
  importJson: (jsonString: string) => Promise<ActionResult>;
  exportJson: () => string;
  uploadImage: (file: File) => Promise<{ ok: boolean; url?: string; error?: string }>;
  isAdminAuthenticated: boolean;
  adminEmail: string;
  login: (email: string, password: string) => Promise<ActionResult>;
  logout: () => Promise<void>;
  updateAdminCredentials: (next: AdminCredentials) => Promise<ActionResult>;
}

const SiteContentContext = createContext<SiteContentContextValue | null>(null);

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContentState] = useState<SiteContent>(loadCachedContent);
  const [token, setToken] = useState<string | null>(() => {
    try {
      return sessionStorage.getItem(TOKEN_STORAGE_KEY);
    } catch {
      return null;
    }
  });
  const [adminEmail, setAdminEmail] = useState<string>(() => {
    try {
      return sessionStorage.getItem(EMAIL_STORAGE_KEY) || DEFAULT_ADMIN_CREDENTIALS.email;
    } catch {
      return DEFAULT_ADMIN_CREDENTIALS.email;
    }
  });

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE_URL}/api/site-content`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { content?: Partial<SiteContent> | null } | null) => {
        if (!active || !data?.content) return;
        const merged = mergeContent(data.content);
        setContentState(merged);
        try {
          localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(merged));
        } catch {
          // Ignore cache write errors
        }
      })
      .catch(() => {
        // Fallback silently to cached/default content if backend is offline
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === CONTENT_STORAGE_KEY) {
        setContentState(loadCachedContent());
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const persistRemoteAndCache = async (next: SiteContent): Promise<ActionResult> => {
    setContentState(next);
    try {
      localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore localStorage quota warnings when backend is primary
    }

    if (!token) {
      return { ok: false, error: "Session expirée. Veuillez vous reconnecter." };
    }

    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/site-content`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ content: next }),
      });

      if (res.status === 401) {
        setToken(null);
        sessionStorage.removeItem(TOKEN_STORAGE_KEY);
        return { ok: false, error: "Session expirée. Reconnectez-vous." };
      }

      if (!res.ok) {
        return { ok: false, error: `Erreur serveur (${res.status}) lors de l'enregistrement.` };
      }

      return { ok: true };
    } catch {
      return {
        ok: false,
        error: "Impossible de joindre le serveur Laravel. Vérifiez VITE_API_URL.",
      };
    }
  };

  const setContent = async (updater: SiteContent | ((prev: SiteContent) => SiteContent)): Promise<ActionResult> => {
    const next = typeof updater === "function" ? updater(content) : updater;
    return persistRemoteAndCache(next);
  };

  const resetToDefaults = async (): Promise<ActionResult> => {
    localStorage.removeItem(CONTENT_STORAGE_KEY);
    setContentState(defaultSiteContent);

    if (!token) return { ok: true };
    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/site-content/reset`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) return { ok: false, error: `Erreur serveur (${res.status}).` };
      return { ok: true };
    } catch {
      return { ok: false, error: "Serveur Laravel injoignable." };
    }
  };

  const exportJson = () => JSON.stringify(content, null, 2);

  const importJson = async (jsonString: string): Promise<ActionResult> => {
    try {
      const parsed = JSON.parse(jsonString) as Partial<SiteContent>;
      if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.universes)) {
        return { ok: false, error: "Format JSON invalide : la propriété 'universes' est manquante." };
      }
      return persistRemoteAndCache(mergeContent(parsed));
    } catch {
      return { ok: false, error: "Impossible de lire le fichier JSON." };
    }
  };

  const uploadImage = async (file: File): Promise<{ ok: boolean; url?: string; error?: string }> => {
    if (!token) {
      return { ok: false, error: "Authentification requise pour téléverser une image." };
    }
    const formData = new FormData();
    formData.append("image", file);
    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/upload`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });
      const data = (await res.json()) as { url?: string; message?: string };
      if (!res.ok || !data.url) {
        return { ok: false, error: data.message || "Échec du téléversement de l'image." };
      }
      return { ok: true, url: data.url };
    } catch {
      return { ok: false, error: "Impossible de joindre le serveur Laravel pour téléverser l'image." };
    }
  };

  const login = async (email: string, password: string): Promise<ActionResult> => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = (await res.json()) as { token?: string; email?: string; message?: string };
      if (!res.ok || !data.token) {
        return { ok: false, error: data.message || "Identifiants incorrects." };
      }

      setToken(data.token);
      setAdminEmail(data.email || email);
      try {
        sessionStorage.setItem(TOKEN_STORAGE_KEY, data.token);
        sessionStorage.setItem(EMAIL_STORAGE_KEY, data.email || email);
      } catch {
        // Ignore sessionStorage errors
      }
      return { ok: true };
    } catch {
      return { ok: false, error: "Impossible de joindre le serveur Laravel." };
    }
  };

  const logout = async () => {
    if (token) {
      try {
        await fetch(`${API_BASE_URL}/api/admin/logout`, {
          method: "POST",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
      } catch {
        // Ignore network errors on logout
      }
    }
    setToken(null);
    try {
      sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const updateAdminCredentials = async (next: AdminCredentials): Promise<ActionResult> => {
    if (!token) return { ok: false, error: "Non authentifié." };
    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/credentials`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(next),
      });
      const data = (await res.json()) as { email?: string; message?: string };
      if (!res.ok) {
        return { ok: false, error: data.message || "Erreur lors de la mise à jour des identifiants." };
      }
      if (data.email) {
        setAdminEmail(data.email);
        sessionStorage.setItem(EMAIL_STORAGE_KEY, data.email);
      }
      return { ok: true };
    } catch {
      return { ok: false, error: "Impossible de joindre le serveur Laravel." };
    }
  };

  return (
    <SiteContentContext.Provider
      value={{
        content,
        setContent,
        resetToDefaults,
        importJson,
        exportJson,
        uploadImage,
        isAdminAuthenticated: Boolean(token),
        adminEmail,
        login,
        logout,
        updateAdminCredentials,
      }}
    >
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  const ctx = useContext(SiteContentContext);
  if (!ctx) {
    throw new Error("useSiteContent must be used inside SiteContentProvider");
  }
  return ctx;
}
