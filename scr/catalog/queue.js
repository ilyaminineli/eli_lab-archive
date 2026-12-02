document.addEventListener("DOMContentLoaded", async () => {
  const list = document.querySelector("#queue-list");
  if (!list) return;

  const search = document.querySelector("#queue-search");
  const priority = document.querySelector("#queue-priority");
  const count = document.querySelector("#queue-count");
  const escapeHTML = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[char],
    );

  const priorityLabel = {
    HIGH: "HIGH / SOURCE EVIDENCE",
    MEDIUM: "MEDIUM / SPARSE DOSSIER",
    LOW: "LOW / MAINTENANCE",
  };

  try {
    const [worksResponse, dossiersResponse, mediaResponse] = await Promise.all([
      fetch("../data/works.json"),
      fetch("../data/dossiers.json"),
      fetch("../data/media.json"),
    ]);
    if (!worksResponse.ok) throw new Error("WORK MANIFEST UNAVAILABLE.");

    const manifest = await worksResponse.json();
    const dossiers = dossiersResponse.ok
      ? await dossiersResponse.json()
      : { works: {} };
    const media = mediaResponse.ok ? await mediaResponse.json() : { works: {} };

    const rows = manifest.works
      .filter((work) => work.visibility !== "private")
      .map((work) => {
        const dossier = dossiers.works?.[work.id] || {};
        const mediaEntry = media.works?.[work.id] || {};
        const missing = [];
        const hasSources = Boolean(
          (work.sources || []).length ||
          (work.external_sources || []).length ||
          (dossier.source_links || []).length ||
          (dossier.source_credit_lines || []).length,
        );
        const hasSelectedMedia = Boolean(
          (mediaEntry.items || []).length ||
          (dossier.selected_images || []).length ||
          work.thumbnail,
        );

        if (!hasSources) missing.push("source links / provenance");
        if (!(dossier.process || []).length) missing.push("process history");
        if (!(dossier.materials || []).length) missing.push("materials");
        if (!(dossier.chronology || []).length) missing.push("chronology");
        if (!(dossier.technical_notes || []).length)
          missing.push("technical notes");
        if (!(dossier.archival_notes || []).length)
          missing.push("archival notes");
        if (!hasSelectedMedia) missing.push("selected media");
        if ((dossier.questions_to_resolve || []).length)
          missing.push("open archival questions");

        if (!missing.length) return null;

        let level = "LOW";
        if (!hasSources || (dossier.questions_to_resolve || []).length)
          level = "HIGH";
        else if (
          !(dossier.process || []).length ||
          !(dossier.materials || []).length ||
          !(dossier.chronology || []).length ||
          !(dossier.technical_notes || []).length
        )
          level = "MEDIUM";

        return {
          id: work.id,
          title: work.title || work.id,
          year: work.year || "—",
          description: work.description || "",
          status: work.status || "unclassified",
          level,
          missing,
        };
      })
      .filter(Boolean)
      .sort((a, b) => {
        const order = { HIGH: 0, MEDIUM: 1, LOW: 2 };
        return (
          order[a.level] - order[b.level] ||
          String(b.year).localeCompare(String(a.year)) ||
          a.title.localeCompare(b.title)
        );
      });

    const render = () => {
      const query = String(search?.value || "")
        .trim()
        .toLowerCase();
      const selectedPriority = priority?.value || "all";
      const visible = rows.filter((row) => {
        const matchesPriority =
          selectedPriority === "all" || row.level === selectedPriority;
        const haystack = [
          row.id,
          row.title,
          row.year,
          row.description,
          row.status,
          row.level,
          ...row.missing,
        ]
          .join(" ")
          .toLowerCase();
        return matchesPriority && (!query || haystack.includes(query));
      });

      if (count)
        count.textContent =
          String(visible.length).padStart(3, "0") +
          " / " +
          String(rows.length).padStart(3, "0") +
          " QUEUE ITEMS";

      list.innerHTML = visible
        .map(
          (row) =>
            '<article class="archive-work queue-entry">' +
            '<div class="archive-work-info">' +
            "<div>" +
            '<p class="archive-work-meta">' +
            escapeHTML(String(row.year)) +
            " / " +
            escapeHTML(row.level) +
            " / " +
            escapeHTML(row.status).toUpperCase() +
            "</p>" +
            '<h2><a href="record.html?id=' +
            encodeURIComponent(row.id) +
            '">' +
            escapeHTML(row.title) +
            "</a></h2>" +
            '<p class="archive-work-description">' +
            escapeHTML(row.missing.join(" · ")) +
            "</p>" +
            (row.description
              ? '<p class="archive-work-description">' +
                escapeHTML(row.description) +
                "</p>"
              : "") +
            '<p class="archive-work-meta">' +
            escapeHTML(priorityLabel[row.level]) +
            "</p>" +
            "</div>" +
            '<a class="text-link" href="record.html?id=' +
            encodeURIComponent(row.id) +
            '">OPEN RECORD ↗</a>' +
            "</div>" +
            "</article>",
        )
        .join("");

      if (!visible.length) {
        list.innerHTML =
          '<p class="small-note">NO QUEUE ITEMS MATCH THE CURRENT FILTER.</p>';
      }
    };

    search?.addEventListener("input", render);
    priority?.addEventListener("change", render);
    render();
  } catch (error) {
    console.error(error);
    list.innerHTML =
      '<p class="small-note">THE DETAIL QUEUE COULD NOT BE LOADED.</p>';
    if (count) count.textContent = "OFFLINE";
  }
});
