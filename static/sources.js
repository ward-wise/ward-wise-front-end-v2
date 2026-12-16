// Live counts for /sources.
//
// sources.json (rendered into the page as #source-map) says which source each measure comes from. The
// API only gives one loose label per measure ("PurpleAir + Landsat"), so the map turns a label, or a
// single measure where its label is too broad, into source ids. "main" sources supply what is
// measured; "helps" sources correct or model it and are listed apart, outside the count.
(function () {
  "use strict";

  const mapNode = document.getElementById("source-map");
  if (!mapNode) return;
  const map = JSON.parse(mapNode.textContent);
  const api = window.WardWiseExplorer;
  const esc = api.escapeHtml;

  const rows = [...document.querySelectorAll(".src-row")];
  const homes = rows.map((row) => row.parentElement);
  const groups = [...document.querySelectorAll(".src-group[data-publisher]")];
  const ranked = document.getElementById("src-ranked");
  const search = document.getElementById("src-search");
  const order = document.getElementById("src-order");
  const none = document.getElementById("src-none");
  const status = document.getElementById("src-status");
  const unsorted = document.getElementById("src-unsorted");
  const searchText = new Map(rows.map((row) => [row, row.textContent.toLowerCase()]));
  const counts = new Map();

  const byLabel = (a, b) => a.label.localeCompare(b.label);
  const measureList = (metrics) => `<ul class="src-measures">${[...metrics].sort(byLabel)
    .map((m) => `<li><a href="/dictionary#metric-entry-${encodeURIComponent(m.metric_id)}">${esc(m.label)}</a></li>`).join("")}</ul>`;
  const plural = (n) => `${n} measure${n === 1 ? "" : "s"}`;

  function usesOf(metric) {
    if (Object.hasOwn(map.metrics, metric.metric_id)) return map.metrics[metric.metric_id];
    return Object.hasOwn(map.labels, metric.source) ? map.labels[metric.source] : null;
  }

  function fill(metrics) {
    const main = new Map();
    const helps = new Map();
    const missing = [];
    const add = (target, id, metric) => target.set(id, [...(target.get(id) || []), metric]);
    metrics.forEach((metric) => {
      const uses = usesOf(metric);
      if (!uses) { missing.push(metric); return; }
      uses.main.forEach((id) => add(main, id, metric));
      (uses.helps || []).forEach((id) => add(helps, id, metric));
    });

    document.getElementById("src-total-measures").textContent = metrics.length;
    rows.forEach((row) => {
      const own = main.get(row.dataset.source) || [];
      const helped = helps.get(row.dataset.source) || [];
      counts.set(row, own.length);
      row.querySelector("[data-count]").textContent = own.length ? plural(own.length) : "";
      row.querySelector("[data-measures]").innerHTML =
        (own.length ? `<h3 class="src-sub">Measures from this source</h3>${measureList(own)}` : "")
        + (helped.length ? `<h3 class="src-sub">Also helps us estimate</h3>${measureList(helped)}` : "");
      searchText.set(row, `${searchText.get(row)} ${[...own, ...helped].map((m) => m.label).join(" ").toLowerCase()}`);
    });
    if (missing.length) {
      unsorted.hidden = false;
      unsorted.querySelector("ul").outerHTML = measureList(missing);
    }
    order.disabled = false;
  }

  function filter() {
    const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    rows.forEach((row) => {
      row.hidden = !terms.every((term) => searchText.get(row).includes(term));
      if (!row.hidden) shown += 1;
    });
    const isRanked = order.value === "count";
    groups.forEach((group) => { group.hidden = isRanked || !group.querySelector(".src-row:not([hidden])"); });
    ranked.hidden = !isRanked || shown === 0;
    none.hidden = shown > 0;
    status.textContent = terms.length
      ? `${shown} of ${rows.length} sources`
      : "A measure built from two sources counts under both.";
  }

  function applyOrder() {
    if (order.value === "count") {
      const list = ranked.querySelector(".src-list");
      [...rows].sort((a, b) => counts.get(b) - counts.get(a)).forEach((row) => list.append(row));
    } else {
      rows.forEach((row, index) => homes[index].append(row));
    }
    filter();
  }

  // /sources#source-acs opens that source.
  function reveal() {
    const row = location.hash.startsWith("#source-") ? document.getElementById(location.hash.slice(1)) : null;
    if (!row) return;
    row.open = true;
    row.scrollIntoView({ block: "center" });
  }

  search.addEventListener("input", filter);
  order.addEventListener("change", applyOrder);
  window.addEventListener("hashchange", reveal);

  // The manifest carries the same catalog as /api/metrics at a seventh of the size.
  api.fetchJson("/api/explorer/manifest", "Unable to load the measures.")
    .then((manifest) => { fill(manifest.metrics); filter(); })
    .catch(() => { status.textContent = "Couldn't load the measures just now, so the counts are missing. Try again in a minute."; })
    .finally(reveal);
})();
