/**
 * store.js — Application State Manager
 * ─────────────────────────────────────────────────────────────────────────────
 * Lightweight reactive state store with pub/sub pattern.
 *
 * Usage:
 *   Portfolio.Store.set('navOpen', true);
 *   Portfolio.Store.get('navOpen');       // → true
 *   const unsub = Portfolio.Store.subscribe('navOpen', (val) => { ... });
 *   unsub(); // stop listening
 * ─────────────────────────────────────────────────────────────────────────────
 */
(function (Portfolio) {
  'use strict';

  function createStore(initialState) {
    let _state = Object.assign({}, initialState);
    const _subs = new Map(); // key → Set<callback>

    const store = {
      /** Read a state slice by key, or get the whole state object */
      get(key) {
        return key !== undefined ? _state[key] : Object.assign({}, _state);
      },

      /** Update a single key and notify subscribers if value changed */
      set(key, value) {
        const prev = _state[key];
        if (prev === value) return;
        _state[key] = value;
        _publish(key, value, prev);
      },

      /** Update multiple keys at once */
      update(patch) {
        Object.entries(patch).forEach(([k, v]) => store.set(k, v));
      },

      /**
       * Subscribe to changes on a specific key.
       * Use '*' to listen to all changes.
       * Returns an unsubscribe function.
       */
      subscribe(key, callback) {
        if (!_subs.has(key)) _subs.set(key, new Set());
        _subs.get(key).add(callback);
        return () => _subs.get(key).delete(callback);
      },
    };

    function _publish(key, value, prev) {
      if (_subs.has(key)) {
        _subs.get(key).forEach(cb => cb(value, prev));
      }
      if (_subs.has('*')) {
        _subs.get('*').forEach(cb => cb({ key, value, prev }));
      }
    }

    return store;
  }

  // ── Initial application state ─────────────────────────────────────────────
  let savedTheme = 'dark';
  try {
    const stored = localStorage.getItem('portfolio_theme');
    if (stored === 'light' || stored === 'dark') savedTheme = stored;
  } catch (_) {}

  Portfolio.Store = createStore({
    data:          null,      // Portfolio content (set by API.load)
    activeSection: 'hero',    // ID of section currently in viewport
    navOpen:       false,     // Mobile navigation open/closed
    theme:         savedTheme,// 'dark' | 'light' (CodeForge theme toggle)
    resumeOpen:    false,     // Resume preview & download modal
    skillFilter:   'All',     // Active skill category filter
    loading:       true,      // App loading state
  });

})(window.Portfolio);
