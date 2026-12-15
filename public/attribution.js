/*!
 * SGC attribution.js — IronBeak
 *
 * Captures Meta / ad click identifiers on landing and keeps them for 30 days,
 * so an order placed days after the ad click still traces back to that ad.
 *
 * Exposes: window.__SGC_ATTRIBUTION__  (plain object, or null)
 *
 * Install: put this in index.html BEFORE the app bundle, e.g.
 *   <script src="/attribution.js"></script>
 */
(function () {
  "use strict";

  var STORAGE_KEY = "sgc_attribution_v1";
  var TTL_DAYS = 30;
  var TTL_MS = TTL_DAYS * 24 * 60 * 60 * 1000;

  // Query params worth keeping. Meta click ids + standard UTM + CES url_tags.
  var TRACKED = [
    "fbclid",
    "ad_id",
    "adset_id",
    "campaign_id",
    "ad_name",
    "adset_name",
    "campaign_name",
    "placement",
    "site_source_name",
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "gclid",
    "ttclid",
  ];

  function safeGet() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return null;
      if (!parsed.first_seen_at) return null;
      if (Date.now() - parsed.first_seen_at > TTL_MS) {
        localStorage.removeItem(STORAGE_KEY);
        return null;
      }
      return parsed;
    } catch (e) {
      return null;
    }
  }

  function safeSet(obj) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
    } catch (e) {
      /* private mode / quota — attribution is best-effort, never block the page */
    }
  }

  function readParams() {
    var out = {};
    try {
      var sp = new URLSearchParams(window.location.search);
      for (var i = 0; i < TRACKED.length; i++) {
        var k = TRACKED[i];
        var v = sp.get(k);
        if (v) out[k] = String(v).slice(0, 200); // cap length, notes have limits
      }
    } catch (e) {
      /* ignore */
    }
    return out;
  }

  function hasAny(obj) {
    for (var k in obj) if (Object.prototype.hasOwnProperty.call(obj, k)) return true;
    return false;
  }

  function build() {
    var stored = safeGet();
    var fresh = readParams();
    var now = Date.now();

    // No ad params in the URL: keep whatever we already had.
    if (!hasAny(fresh)) return stored;

    // First touch ever — record it and stop.
    if (!stored) {
      var first = {
        first_seen_at: now,
        last_seen_at: now,
        first: fresh,
        last: fresh,
        landing_page: String(window.location.pathname || "").slice(0, 120),
      };
      safeSet(first);
      return first;
    }

    // Returning visitor arriving from a new ad: first touch stays, last touch updates.
    stored.last = fresh;
    stored.last_seen_at = now;
    safeSet(stored);
    return stored;
  }

  function flatten(record) {
    if (!record) return null;

    var out = {};
    var last = record.last || {};
    var first = record.first || {};

    // Last touch wins for the primary ids — that's the click that converted.
    for (var k in last) {
      if (Object.prototype.hasOwnProperty.call(last, k)) out[k] = last[k];
    }

    // Keep first-touch ad id when it differs, for multi-touch analysis.
    if (first.ad_id && first.ad_id !== last.ad_id) {
      out.first_ad_id = first.ad_id;
    }
    if (first.campaign_id && first.campaign_id !== last.campaign_id) {
      out.first_campaign_id = first.campaign_id;
    }

    out.first_seen = new Date(record.first_seen_at).toISOString().slice(0, 10);

    return hasAny(out) ? out : null;
  }

  var record = build();
  window.__SGC_ATTRIBUTION__ = flatten(record);

  // Small helper in case the app wants to re-read after client-side navigation.
  window.__SGC_REFRESH_ATTRIBUTION__ = function () {
    window.__SGC_ATTRIBUTION__ = flatten(build());
    return window.__SGC_ATTRIBUTION__;
  };
})();
