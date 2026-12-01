/**
 * api.js — Data Access Layer
 * ─────────────────────────────────────────────────────────────────────────────
 * Components NEVER read Portfolio.data directly.
 * They always call API methods. This decouples the data shape from the UI:
 * if the data structure changes, only this file needs updating.
 *
 * Data flow:  portfolio.js (raw data)  →  API  →  Store  →  Components
 * ─────────────────────────────────────────────────────────────────────────────
 */
(function (Portfolio) {
  'use strict';

  Portfolio.API = {

    /**
     * Load portfolio data into the store.
     * Returns a Promise so the app can await it before rendering.
     * In a real backend scenario, replace this with a fetch() call.
     */
    load() {
      return new Promise((resolve, reject) => {
        try {
          if (!Portfolio.data) throw new Error('portfolio.js data not found');
          Portfolio.Store.set('data', Portfolio.data);
          Portfolio.Store.set('loading', false);
          resolve(Portfolio.data);
        } catch (err) {
          reject(err);
        }
      });
    },

    // ── Section getters ─────────────────────────────────────────────────────

    getMeta()      { return Portfolio.Store.get('data').meta;      },
    getNav()       { return Portfolio.Store.get('data').nav;       },
    getHero()      { return Portfolio.Store.get('data').hero;      },
    getAbout()     { return Portfolio.Store.get('data').about;     },
    getEducation() { return Portfolio.Store.get('data').education; },
    getSkills()    { return Portfolio.Store.get('data').skills;    },
    getProjects()  { return Portfolio.Store.get('data').projects;  },
    getJourney()   { return Portfolio.Store.get('data').journey;   },
    getInterests() { return Portfolio.Store.get('data').interests; },

    /** Contact info derived from meta */
    getContact() {
      const m = this.getMeta();
      return { email: m.email, github: m.github, linkedin: m.linkedin };
    },

    // ── Filtered / derived getters ──────────────────────────────────────────

    /** Find a project by its ID */
    getProjectById(id) {
      return this.getProjects().find(p => p.id === id) || null;
    },

    /** Get all completed projects */
    getCompletedProjects() {
      return this.getProjects().filter(p => p.status === 'done');
    },

    /** Get all in-progress projects */
    getActiveProjects() {
      return this.getProjects().filter(p => p.status === 'active');
    },

    /** Get a skill group by category name */
    getSkillsByCategory(category) {
      return this.getSkills().find(g => g.category === category) || null;
    },

    /** Flat list of all skill items */
    getAllSkillItems() {
      return this.getSkills().flatMap(group => group.items);
    },

    /** Unified resume payload built from the entire portfolio */
    getResumeData() {
      return {
        meta:      this.getMeta(),
        about:     this.getAbout(),
        education: this.getEducation(),
        skills:    this.getSkills(),
        projects:  this.getProjects(),
        interests: this.getInterests(),
      };
    },
  };

})(window.Portfolio);
