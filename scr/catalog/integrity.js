document.addEventListener("DOMContentLoaded", async () => {
  const metricsNode = document.querySelector("#integrity-metrics");
  const list = document.querySelector("#integrity-list");
  const search = document.querySelector("#integrity-search");
  const filter = document.querySelector("#integrity-filter");
  const count = document.querySelector("#integrity-count");
  const updated = document.querySelector("#integrity-updated");
  const method = document.querySelector("#integrity-method");
  if (!metricsNode || !list) return;

  const escapeHTML = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;",
    })[char]);

  const legacyPattern = /(qiwi|чувствуйте себя как дома|подпишитесь на меня|если вы вдруг захотите поддержать|photocakelink@gmail\.com|passport\.yandex\.ru)/i;
  const zeroDuration = (value) => !value || /^0{1,2}:0{2}$/.test(String(value).trim());

  try {
    const sources = [
      ["works", "../data/works.json"],
      ["media", "../data/media.json"],
      ["videos", "../data/video_context.json"],
      ["relations", "../data/video_relations.json"],
      ["assetCandidates", "../data/asset_candidates.json"],
      ["siteStatus", "../data/site_status.json"],
    ];
    const loaded = await Promise.all(sources.map(async ([key, url]) => {
      const response = await fetch(url);
      if (!response.ok) throw new Error("Could not read " + url);
      return [key, await response.json()];
    }));
    const data = Object.fromEntries(loaded);
    const allWorks = data.works.works || [];
    const works = allWorks.filter((work) => work.visibility !== "private");
    const workById = new Map(allWorks.map((work) => [work.id, work]));
    const mediaMap = data.media.works || {};
    const videoRows = data.videos.rows || [];
    const relationRows = data.relations.rows || [];
    const relationById = new Map(relationRows.map((row) => [row.videoId, row]));
    const selectedCount = (entry) => Array.isArray(entry?.items) ? entry.items.length : 0;
    const selectedWorks = works.filter((work) => selectedCount(mediaMap[work.id]) > 0);
    const sourceOnly = videoRows.filter((row) => !relationById.get(row.videoId)?.canonicalWorkId);
    const legacyRows = videoRows.filter((row) => legacyPattern.test(row.description || ""));
    const zeroRows = videoRows.filter((row) => zeroDuration(row.duration));
    const invalidRows = relationRows.filter((row) => row.canonicalWorkId && !workById.has(row.canonicalWorkId));
    const joinMismatches = videoRows.filter((row) =>
      (row.canonicalWorkId || null) !== (relationById.get(row.videoId)?.canonicalWorkId || null),
    );
    const mediaRows = works.filter((work) => selectedCount(mediaMap[work.id]) === 0);
    const candidateCount = Object.values(data.assetCandidates.works || {}).reduce(
      (sum, entries) => sum + (Array.isArray(entries) ? entries.length : 0), 0,
    );
    const canonicalCount = relationRows.filter((row) => row.canonicalWorkId).length;
    const statusJoinCount = Number(data.siteStatus.video_canonical_joins || 0);

    const metrics = [
      ["CANONICAL WORKS", works.length, "records in public work manifest"],
      ["VIDEO SOURCES", videoRows.length, "source rows in provenance register"],
      ["SOURCE-ONLY", sourceOnly.length, "no canonical work ID assigned"],
      ["SELECTED MEDIA", selectedWorks.length, "works with display files registered"],
      ["ZERO-DURATION", zeroRows.length, "video rows requiring availability review"],
      ["ASSET CANDIDATES", candidateCount, "unconfirmed visual matches"],
      ["JOIN MISMATCH", joinMismatches.length, "video_context.json vs video_relations.json"],
    ];
    metricsNode.innerHTML = metrics.map(([label, value, note]) =>
      '<article class="integrity-metric"><span>' + escapeHTML(label) + '</span><strong>' +
      escapeHTML(value) + '</strong><small>' + escapeHTML(note) + '</small></article>'
    ).join("");

    const timestamp = [data.works.updated, data.media.updated, data.videos.updated, data.relations.updated]
      .filter(Boolean).sort().at(-1) || "date not supplied";
    updated.textContent = "SOURCE SNAPSHOT / " + timestamp;
    method.textContent = works.length + " public work records, " + videoRows.length +
      " video provenance rows and " + Object.keys(mediaMap).length +
      " media-index entries checked. video_relations.json contains " + canonicalCount + " canonical joins and site_status.json reports " + statusJoinCount + ". The context/relations disagreement count is " + joinMismatches.length + ". This is a manifest-level check; remote folder contents and playback are outside its scope.";

    const findings = [];
    sourceOnly.forEach((row) => findings.push({
      type: "source-only", label: "SOURCE ONLY", title: row.title, id: row.videoId,
      detail: row.candidateWorkId
        ? "Candidate hint: " + row.candidateWorkId + ". No canonical join is asserted."
        : "No canonical work ID or candidate hint is recorded.",
      url: row.url, priority: "REVIEW",
    }));
    legacyRows.forEach((row) => findings.push({
      type: "legacy", label: "LEGACY COPY SIGNAL", title: row.title, id: row.videoId,
      detail: "Description matches a known historical contact / support phrase in the archive export. This is a heuristic signal; compare with current YouTube metadata before editing.",
      url: row.url, priority: "REVIEW",
    }));
    zeroRows.forEach((row) => findings.push({
      type: "zero-duration", label: "ZERO DURATION", title: row.title, id: row.videoId,
      detail: "The source register reports " + (row.duration || "no duration") + ". Check current availability before any action.",
      url: row.url, priority: "CHECK",
    }));
    invalidRows.forEach((row) => findings.push({
      type: "invalid-link", label: "INVALID JOIN", title: row.title, id: row.videoId,
      detail: "Canonical work ID " + row.canonicalWorkId + " is not present in the work manifest.",
      url: "https://www.youtube.com/watch?v=" + encodeURIComponent(row.videoId), priority: "CHECK",
    }));
    joinMismatches.forEach((row) => {
      const relation = relationById.get(row.videoId) || {};
      findings.push({
        type: "join-mismatch", label: "JOIN DISAGREEMENT", title: row.title, id: row.videoId,
        detail: "video_context.json: " + (row.canonicalWorkId || "no canonical ID") + "; video_relations.json: " + (relation.canonicalWorkId || "no canonical ID") + ". Review provenance before changing either register.",
        url: row.url, priority: "CHECK",
      });
    });

    // DVAR is elevated because the creator has identified it as the next source-media review.
    const dvar = findings.find((item) => item.id === "LKpVG9MCpA8");
    if (dvar) {
      dvar.priority = "NEXT";
      dvar.detail = "N19 priority: inspect the original drawing video / representative stills before writing a factual synopsis. The archive has no canonical join for this source row; no selected display files are registered anywhere in data/media.json yet.";
    }

    const params = new URLSearchParams(location.search);
    if (search) search.value = params.get("q") || "";
    if (filter && [...filter.options].some((option) => option.value === params.get("finding")))
      filter.value = params.get("finding");

    const render = () => {
      const query = (search?.value || "").trim().toLowerCase();
      const type = filter?.value || "all";
      const mediaFindings = mediaRows.map((work) => ({
        type: "missing-media", label: "NO DISPLAY MEDIA", title: work.title, id: work.id,
        detail: "No selected display file is registered for this work in data/media.json. This does not prove source files are absent.",
        url: "record.html?id=" + encodeURIComponent(work.id), priority: "RECOVERY",
      }));
      const sourceFindings = type === "missing-media" ? mediaFindings : findings;
      const visible = sourceFindings.filter((item) => {
        const matchesType = type === "all" || item.type === type;
        const matchesQuery = !query || [item.title, item.id, item.detail, item.label].join(" ").toLowerCase().includes(query);
        return matchesType && matchesQuery;
      });
      count.textContent = String(visible.length).padStart(3, "0") + " / " +
        String(sourceFindings.length).padStart(3, "0") + " FINDINGS";
      list.innerHTML = visible.map((item) =>
        '<article class="integrity-row integrity-row--' + escapeHTML(item.priority.toLowerCase()) + '">' +
          '<div class="integrity-class">' + escapeHTML(item.label) + '</div>' +
          '<div class="integrity-record"><strong>' + escapeHTML(item.title) + '</strong><code>' +
          escapeHTML(item.id) + '</code></div>' +
          '<p class="integrity-observation">' + escapeHTML(item.detail) + '</p>' +
          '<div class="integrity-state"><span>' + escapeHTML(item.priority) + '</span>' +
          (item.url.startsWith("http") ? '<a href="' + escapeHTML(item.url) + '" target="_blank" rel="noopener">OPEN SOURCE ↗</a>' :
          '<a href="' + escapeHTML(item.url) + '">OPEN RECORD ↗</a>') + '</div></article>'
      ).join("") || '<p class="small-note">NO FINDINGS MATCH THIS FILTER.</p>';
    };

    const writeUrl = () => {
      const next = new URL(location.href);
      if (search?.value.trim()) next.searchParams.set("q", search.value.trim());
      else next.searchParams.delete("q");
      if (filter?.value && filter.value !== "all") next.searchParams.set("finding", filter.value);
      else next.searchParams.delete("finding");
      history.replaceState(null, "", next);
    };
    search?.addEventListener("input", () => { writeUrl(); render(); });
    filter?.addEventListener("change", () => { writeUrl(); render(); });
    render();
  } catch (error) {
    console.error(error);
    updated.textContent = "SOURCE ERROR";
    metricsNode.innerHTML = '<p class="small-note">The integrity source files could not be loaded.</p>';
    list.innerHTML = '<p class="small-note">No findings can be calculated until all source registers are available.</p>';
  }
});
