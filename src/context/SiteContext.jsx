import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import * as api from '../services/contentService';
import { DEFAULT_SETTINGS, DEFAULT_TEXTS, DEFAULT_CLIENTS } from '../data/companyData';
import { COLLECTIONS, COLLECTION_KEYS } from '../services/collections';
import { isAdminPath } from '../lib/adminAccess';

const initialCollections = () => Object.fromEntries(COLLECTION_KEYS.map((k) => [k, COLLECTIONS[k].defaults]));

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [texts, setTexts] = useState(DEFAULT_TEXTS);
  // Editable lists: services, certificates, plans, team, gallery, accreditations.
  const [collections, setCollections] = useState(initialCollections);
  const [clients, setClients] = useState(DEFAULT_CLIENTS);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [user, setUser] = useState(null);
  // Admin UI is reachable only on /dashboard (see src/lib/adminAccess.js — not auth).
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [adminOpenRaw, setAdminOpenRaw] = useState(false);
  const adminOpen = adminUnlocked && adminOpenRaw;
  const setAdminOpen = useCallback((open) => {
    if (open) { setAdminOpenRaw(isAdminPath()); return; }
    setAdminOpenRaw(false);
    // Closing the window leaves /dashboard: the address goes back to the home page and the
    // admin entry locks again (reopen by visiting /dashboard).
    if (isAdminPath()) {
      window.history.replaceState(window.history.state, '', `/${window.location.search}${window.location.hash}`);
      setAdminUnlocked(false);
    }
  }, []);
  const [selectedServices, setSelectedServices] = useState([]);
  const [theme, setTheme] = useState('light'); // Light by default on first load

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const data = await api.loadAll();
        if (!alive) return;
        setSettings(data.settings);
        setTexts(data.texts);
        setCollections(Object.fromEntries(COLLECTION_KEYS.map((k) => [k, data[k]])));
        setClients(data.clients);
        setUser(await api.restoreSession());
      } catch (e) {
        if (alive) setLoadError(e.message);
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => { alive = false; };
  }, []);

  // Read the path on the client only (the prerendered HTML never contains the admin UI).
  // On /dashboard the login window opens by itself; back/forward navigation re-checks the
  // path, so leaving /dashboard closes and locks it again.
  useEffect(() => {
    const sync = () => {
      const ok = isAdminPath();
      setAdminUnlocked(ok);
      setAdminOpenRaw(ok);
    };
    sync();
    const onPop = () => sync();
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const setCollection = useCallback((key, items) => setCollections((c) => ({ ...c, [key]: items })), []);
  const setServices = useCallback((items) => setCollection('services', items), [setCollection]);

  const toggleTheme = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), []);

  // Called by every «طلب عرض سعر» button: preselect the service and scroll to the RFQ form.
  const requestQuote = useCallback((serviceId) => {
    if (serviceId) setSelectedServices((prev) => (prev.includes(serviceId) ? prev : [...prev, serviceId]));
    document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const login = useCallback(async (email, password) => {
    const u = await api.signIn(email, password);
    setUser(u);
    return u;
  }, []);

  const logout = useCallback(async () => {
    await api.signOut();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      settings, setSettings, texts, setTexts, clients, setClients,
      collections, setCollection, services: collections.services, setServices,
      loading, loadError, theme, toggleTheme, user, login, logout,
      adminOpen, setAdminOpen, adminUnlocked, selectedServices, setSelectedServices, requestQuote,
      dataMode: api.mode,
    }),
    [settings, texts, collections, setCollection, setServices, clients, loading, loadError, theme, toggleTheme, user, login, logout, adminOpen, setAdminOpen, adminUnlocked, selectedServices, requestQuote],
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export const useSite = () => {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside <SiteProvider>');
  return ctx;
};
