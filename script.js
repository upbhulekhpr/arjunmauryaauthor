(function () {
  const data = window.ARJUN_WIKI_DATA;
  if (!data) return;

  function setSmartImage(imgEl, srcPath, label) {
    const clean = srcPath.replace(/^\/+/, "");
    const parts = clean.split("/");
    const encoded = parts.map((p, idx) => (idx === 0 ? p : encodeURIComponent(p))).join("/");
    const candidates = [
      encoded,
      clean,
      encoded.replace(/\.jpg$/i, ".jpeg"),
      encoded.replace(/\.jpeg$/i, ".jpg")
    ];
    let index = 0;

    imgEl.src = candidates[0];
    imgEl.onerror = () => {
      index += 1;
      if (index < candidates.length) {
        imgEl.src = candidates[index];
      } else {
        imgEl.style.display = "none";
        if (!imgEl.nextElementSibling || !imgEl.nextElementSibling.classList.contains("img-missing-note")) {
          const note = document.createElement("div");
          note.className = "img-missing-note";
          note.textContent = `Image not found: ${clean} (${label})`;
          imgEl.parentNode.appendChild(note);
        }
      }
    };
  }

  document.title = `${data.title} - ${data.siteName}`;
  document.getElementById("article-title").textContent = data.title;
  document.getElementById("article-tagline").textContent = data.tagline;

  const logoEl = document.getElementById("site-logo");
  if (logoEl) setSmartImage(logoEl, data.logo, "Logo");

  const infobox = document.getElementById("infobox-table");
  const rowsHtml = data.infobox.rows
    .map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`)
    .join("");
  infobox.innerHTML = `
    <tr><th colspan="2" class="infobox-title">${data.title}</th></tr>
    <tr>
      <td colspan="2" class="infobox-image">
        <img id="infobox-img" alt="${data.title}" />
        <div class="caption">${data.infobox.caption}</div>
      </td>
    </tr>
    <tr><th colspan="2" class="infobox-header">Profile Details</th></tr>
    ${rowsHtml}
  `;
  setSmartImage(document.getElementById("infobox-img"), data.infobox.image, "Infobox");

  const tocList = document.getElementById("toc-list");
  const sectionsContainer = document.getElementById("article-sections");

  data.sections.forEach((sec) => {
    const li = document.createElement("li");
    li.innerHTML = `<a href="#${sec.id}">${sec.heading}</a>`;
    tocList.appendChild(li);

    const sectionEl = document.createElement("section");
    sectionEl.innerHTML = `<h2 id="${sec.id}">${sec.heading}</h2>${sec.html}`;
    sectionsContainer.appendChild(sectionEl);
  });

  const galleryGrid = document.getElementById("gallery-grid");
  data.gallery.forEach((item) => {
    const card = document.createElement("div");
    card.className = "gallery-card";
    const img = document.createElement("img");
    img.alt = item.caption;
    const p = document.createElement("p");
    p.textContent = item.caption;
    card.append(img, p);
    galleryGrid.appendChild(card);
    setSmartImage(img, item.src, "Gallery");
  });

  const searchInput = document.getElementById("wiki-search-input");
  const searchBtn = document.getElementById("wiki-search-btn");
  function runSearch() {
    const query = (searchInput.value || "").trim().toLowerCase();
    const sections = sectionsContainer.querySelectorAll("section");
    sections.forEach((sec) => {
      if (!query) {
        sec.style.display = "";
        return;
      }
      const match = sec.textContent.toLowerCase().includes(query);
      sec.style.display = match ? "" : "none";
    });
  }
  searchBtn.addEventListener("click", runSearch);
  searchInput.addEventListener("input", runSearch);

  document.querySelectorAll('input[name="text-size"]').forEach((radio) => {
    radio.addEventListener("change", (e) => {
      document.body.classList.remove("font-small", "font-standard", "font-large");
      document.body.classList.add("font-" + e.target.value);
    });
  });

  document.querySelectorAll('input[name="page-width"]').forEach((radio) => {
    radio.addEventListener("change", (e) => {
      document.body.classList.remove("width-standard", "width-wide");
      document.body.classList.add("width-" + e.target.value);
    });
  });

  document.querySelectorAll('input[name="color-theme"]').forEach((radio) => {
    radio.addEventListener("change", (e) => {
      document.body.classList.remove("theme-light", "theme-dark");
      document.body.classList.add("theme-" + e.target.value);
    });
  });

  function bindToggle(btnId, targetId) {
    const btn = document.getElementById(btnId);
    const target = document.getElementById(targetId);
    if (!btn || !target) return;
    btn.addEventListener("click", () => {
      const isHidden = target.style.display === "none";
      target.style.display = isHidden ? "" : "none";
      btn.textContent = isHidden ? "hide" : "show";
    });
  }
  bindToggle("toggle-toc", "toc-list");
  bindToggle("toggle-appearance", "appearance-controls");

  document.getElementById("page-footer").innerHTML =
    `Retrieved from <strong>${data.siteName}</strong> • Source archive: Mr. Arjun Maurya (22-page PDF).`;
})();
/* === PASTE AT THE VERY BOTTOM OF script.js (SIMPLE) === */
(function () {
  const infobox = document.getElementById("infobox-table");
  const firstSection = document.querySelector("#article-sections > section");
  if (!infobox || !firstSection) return;

  const parent = infobox.parentNode;
  while (firstSection.firstChild) {
    parent.insertBefore(firstSection.firstChild, infobox.nextSibling);
  }
  firstSection.remove();
})();
/* === PASTE AT THE VERY BOTTOM OF script.js (Footer update) === */
(function () {
  const footer = document.getElementById("page-footer");
  if (!footer) return;

  // Option A: Clean Wikipedia-style footer text
  footer.innerHTML =
    "This page was last edited on 29 December 2026 • Content is available under Arjun Wiki terms.";
})();