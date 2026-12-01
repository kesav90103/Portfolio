/**
 * dom.js — DOM Utility Layer
 * ─────────────────────────────────────────────────────────────────────────────
 * Thin wrappers around native DOM APIs. Keeps component code clean and readable.
 * No external dependencies.
 * ─────────────────────────────────────────────────────────────────────────────
 */
(function (Portfolio) {
  'use strict';

  Portfolio.DOM = {

    /** Query a single element (default context: document) */
    $(selector, ctx) {
      return (ctx || document).querySelector(selector);
    },

    /** Query all elements as a real Array */
    $$(selector, ctx) {
      return Array.from((ctx || document).querySelectorAll(selector));
    },

    /** Toggle a class. Pass force=true/false to force on/off */
    toggleClass(el, cls, force) {
      if (!el) return;
      el.classList.toggle(cls, force);
    },

    /** Add one or more classes */
    addClass(el, ...cls) {
      if (!el) return;
      el.classList.add(...cls);
    },

    /** Remove one or more classes */
    removeClass(el, ...cls) {
      if (!el) return;
      el.classList.remove(...cls);
    },

    /** Check if element has a class */
    hasClass(el, cls) {
      return el ? el.classList.contains(cls) : false;
    },

    /**
     * Render an HTML string into a container.
     * Accepts selector string or element reference.
     */
    render(container, html) {
      const el = typeof container === 'string'
        ? document.querySelector(container)
        : container;
      if (el) el.innerHTML = html;
      return el;
    },

    /**
     * Append an HTML string to the end of a container.
     */
    append(container, html) {
      const el = typeof container === 'string'
        ? document.querySelector(container)
        : container;
      if (el) el.insertAdjacentHTML('beforeend', html);
      return el;
    },

    /**
     * Event delegation — attach a listener on a parent that fires
     * only when the event target matches `selector`.
     */
    delegate(parent, eventType, selector, handler) {
      parent.addEventListener(eventType, function (e) {
        const target = e.target.closest(selector);
        if (target && parent.contains(target)) {
          handler.call(target, e, target);
        }
      });
    },

    /**
     * Wait for the next animation frame (useful for triggering
     * CSS transitions after dynamic DOM insertion).
     */
    nextFrame(callback) {
      requestAnimationFrame(() => requestAnimationFrame(callback));
    },

    /** Get element's bounding rect */
    rect(el) {
      return el ? el.getBoundingClientRect() : null;
    },
  };

})(window.Portfolio);
