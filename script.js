// ============================================================
// MENADD SITE LOGIC
// ============================================================

(function () {
  function makePlaceholder(label, hueA = "#2a174d", hueB = "#f5c518") {
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${hueA}"/>
            <stop offset="100%" stop-color="#11091f"/>
          </linearGradient>
        </defs>
        <rect width="400" height="500" fill="url(#g)"/>
        <circle cx="200" cy="210" r="72" fill="none" stroke="${hueB}" stroke-opacity="0.45" stroke-width="2"/>
        <path d="M165 235 Q200 155 235 235 Q200 215 165 235 Z" fill="${hueB}" fill-opacity="0.28"/>
        <text x="200" y="340" text-anchor="middle" fill="${hueB}" font-family="sans-serif" font-size="18" font-weight="700" letter-spacing="3">${label}</text>
        <text x="200" y="368" text-anchor="middle" fill="#b8add0" font-family="sans-serif" font-size="12">Replace in config.js</text>
      </svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  const ICONS = {
    discord: '<svg viewBox="0 0 24 24"><path d="M20.3 4.4A19.8 19.8 0 0 0 15.4 3l-.7 1.4a18.2 18.2 0 0 0-5.4 0L8.6 3a19.8 19.8 0 0 0-4.9 1.4C.6 9-.2 13.5.2 18a20 20 0 0 0 6 3l1.3-2.1a13 13 0 0 1-2-.9l.5-.4a14.2 14.2 0 0 0 12 0l.5.4a13 13 0 0 1-2 .9L17.8 21a20 20 0 0 0 6-3c.5-5.2-.8-9.7-3.5-13.6ZM8.2 15.2c-1.2 0-2.1-1.1-2.1-2.4 0-1.3.9-2.4 2.1-2.4 1.2 0 2.1 1.1 2.1 2.4 0 1.3-.9 2.4-2.1 2.4Zm7.6 0c-1.2 0-2.1-1.1-2.1-2.4 0-1.3.9-2.4 2.1-2.4 1.2 0 2.1 1.1 2.1 2.4 0 1.3-.9 2.4-2.1 2.4Z"/></svg>',
    x: '<svg viewBox="0 0 24 24"><path d="M18.2 2H21l-6.6 7.5L22 22h-6l-4.7-6.2L5.9 22H3l7.1-8.1L2 2h6.1l4.2 5.6L18.2 2Zm-1 18h1.7L7 3.9H5.2L17.2 20Z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24"><path d="M16.6 5.8A4.8 4.8 0 0 1 14 2h-3.2v13.2a2.9 2.9 0 1 1-2-2.8V9.1a6.2 6.2 0 1 0 5.2 6.1V8.4a8 8 0 0 0 4.6 1.5V6.7c-.7 0-1.4-.3-2-.9Z"/></svg>',
    paw: '<svg viewBox="0 0 24 24"><path d="M8.5 8.5c1.1 0 2-1.2 2-2.7S9.6 3 8.5 3s-2 1.2-2 2.8.9 2.7 2 2.7Zm7 0c1.1 0 2-1.2 2-2.7S16.6 3 15.5 3s-2 1.2-2 2.8.9 2.7 2 2.7ZM4.8 13c1 0 1.8-1 1.8-2.3S5.8 8.4 4.8 8.4 3 9.4 3 10.7 3.8 13 4.8 13Zm14.4 0c1 0 1.8-1 1.8-2.3s-.8-2.3-1.8-2.3-1.8 1-1.8 2.3.8 2.3 1.8 2.3ZM12 11c-2.8 0-5.5 2.7-5.5 5.8 0 2 1.4 3.2 3.2 3.2 1 0 1.6-.4 2.3-.4s1.3.4 2.3.4c1.8 0 3.2-1.2 3.2-3.2C17.5 13.7 14.8 11 12 11Z"/></svg>',
    card: '<svg viewBox="0 0 24 24"><path d="M3 5h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 4v8h18V9H3Zm2 4h5v2H5v-2Z"/></svg>',
    da: '<svg viewBox="0 0 24 24"><path d="M18.2 2h-3.6l-.4.4-1.7 3.2-.5.4H6v4.6h3.2l.3.4-3.5 6.8V22h3.6l.4-.4 1.7-3.2.5-.4H18v-4.6h-3.2l-.3-.4 3.7-6.8V2Z"/></svg>',
    brush: '<svg viewBox="0 0 24 24"><path d="M7 14c-1.7 0-3 1.3-3 3 0 1.3-1.2 2-2 2 .9 1.2 2.5 2 4 2 2.2 0 4-1.8 4-4 0-1.7-1.3-3-3-3Zm13.7-9.4-1.3-1.3a1 1 0 0 0-1.4 0L9 12.3l2.7 2.7 9-9a1 1 0 0 0 0-1.4Z"/></svg>',
    reddit: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm5.8 11.4c0 .2.1.4.1.6 0 2.7-3.1 4.8-6.9 4.8-3.8 0-6.9-2.1-6.9-4.8 0-.2 0-.4.1-.6a1.5 1.5 0 0 1 2-2.1 8.4 8.4 0 0 1 4.4-1.4l.8-3.9 2.7.6a1.1 1.1 0 1 1-.2.8l-2-.4-.6 2.8a8.4 8.4 0 0 1 4.4 1.4 1.5 1.5 0 0 1 2.1 2.2Z"/></svg>'
  };

  // ==================== THEME TOGGLE ====================
  function initTheme() {
    const root = document.documentElement;
    const btn = document.getElementById("theme-toggle");
    const icon = document.getElementById("theme-icon");
    const label = document.getElementById("theme-label");

    function applyTheme(theme) {
      root.setAttribute("data-theme", theme);
      localStorage.setItem("menadd_theme", theme);
      if (theme === "light") {
        icon.textContent = "🌙";
        label.textContent = "Dark";
      } else {
        icon.textContent = "☀";
        label.textContent = "Light";
      }
    }

    const saved = localStorage.getItem("menadd_theme");
    applyTheme(saved === "light" ? "light" : "dark");

    btn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }

  // ==================== LIGHTBOX ====================
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCap = document.getElementById("lightbox-caption");

  function openLightbox(src, caption) {
    lbImg.src = src;
    lbImg.alt = caption;
    lbCap.textContent = caption;
    lightbox.classList.remove("hidden");
  }

  document.getElementById("lightbox-close").addEventListener("click", () => {
    lightbox.classList.add("hidden");
  });
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.classList.add("hidden");
  });

  // ==================== NAVIGATION ====================
  const builderState = {
    styleId: SITE_CONFIG.styles[0].id,
    formatId: SITE_CONFIG.formats[0].id,
    bgId: SITE_CONFIG.backgrounds[0].id,
    extraChars: 0,
    addons: new Set()
  };

  const views = {
    home: document.getElementById("view-home"),
    tos: document.getElementById("view-tos"),
    builder: document.getElementById("view-builder"),
    gallery: document.getElementById("view-gallery")
  };

  function showView(viewKey) {
    Object.entries(views).forEach(([key, el]) => {
      el.classList.toggle("view--active", key === viewKey);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
    history.replaceState(null, "", "#" + viewKey);
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-go]");
    if (!btn) return;
    const target = btn.getAttribute("data-go");
    const styleId = btn.getAttribute("data-style");
    if (styleId) {
      builderState.styleId = styleId;
      renderBuilderOptions();
      updateTotal();
    }
    if (views[target]) showView(target);
  });

  // ==================== INIT HOME ====================
  function initHome() {
    document.getElementById("artist-name").textContent = SITE_CONFIG.artistName;
    document.getElementById("artist-tagline").textContent = SITE_CONFIG.tagline;

    const avatarEl = document.getElementById("artist-avatar");
    avatarEl.src = SITE_CONFIG.avatarImage || makePlaceholder("MENADD", "#381d66", "#f5c518");

    const badge = document.getElementById("status-badge");
    const statusText = document.getElementById("status-text");
    if (SITE_CONFIG.commissionsOpen) {
      badge.classList.remove("is-closed");
      statusText.textContent = "commissions are open";
    } else {
      badge.classList.add("is-closed");
      statusText.textContent = "commissions closed";
    }
    document.getElementById("slots-text").textContent = SITE_CONFIG.slotsText;

    const showcase = document.getElementById("hero-showcase");
    showcase.innerHTML = SITE_CONFIG.heroPreviews
      .map(
        (card) => `
      <div class="showcase-card" data-go="${card.goTo}" data-style="${card.styleId || ""}">
        <img src="${card.image || makePlaceholder(card.label, "#2c1750", "#f5c518")}" alt="${card.label}" />
        <div class="showcase-card__meta">
          <span>${card.num}</span>
          <span>${card.label}</span>
        </div>
      </div>`
      )
      .join("");

    const socialsEl = document.getElementById("hero-socials");
    socialsEl.innerHTML = SITE_CONFIG.socials
      .map(
        (s) => `
      <a class="social-icon-btn" href="${s.url}" target="_blank" rel="noopener noreferrer" title="${s.name}" aria-label="${s.name}">
        ${ICONS[s.icon] || ICONS.card}
      </a>`
      )
      .join("");
  }

  // ==================== PRICE CARDS (T.O.S. + BUILDER) ====================
  function buildPriceCardsMarkup(withExamples) {
    return SITE_CONFIG.styles
      .map((st) => {
        let examplesHtml = "";
        if (withExamples) {
          const fallbackPreview = SITE_CONFIG.heroPreviews.find((p) => p.styleId === st.id);
          const list =
            Array.isArray(st.examples) && st.examples.length > 0
              ? st.examples
              : fallbackPreview && fallbackPreview.image
              ? [fallbackPreview.image]
              : [];

          if (list.length > 0) {
            examplesHtml = `
              <div class="price-card__examples-label">Examples (click to zoom)</div>
              <div class="price-card__examples">
                ${list
                  .map(
                    (imgPath, idx) => `
                  <button type="button" class="price-example-thumb" data-zoom-src="${imgPath}" data-zoom-caption="${st.name} • Example ${idx + 1}">
                    <img src="${imgPath}" alt="${st.name} example ${idx + 1}" loading="lazy" />
                  </button>`
                  )
                  .join("")}
              </div>`;
          }
        }

        return `
        <article class="price-card">
          <h3 class="price-card__title">${st.name}</h3>
          <p class="price-card__deadline">Deadline: ${st.deadline}</p>
          <ul class="price-card__rows">
            <li><span>Bust</span><strong>$${st.prices.bust}</strong></li>
            <li><span>Half-body</span><strong>$${st.prices.half}</strong></li>
            <li><span>Full-body</span><strong>$${st.prices.full}</strong></li>
          </ul>
          <div class="price-card__extras">
            <div>Background: ${st.bgRangeLabel}</div>
            <div>Extra character: +$${st.extraCharPrice}</div>
          </div>
          ${examplesHtml}
        </article>`;
      })
      .join("");
  }

  function initTosAndPrices() {
    const tosGrid = document.getElementById("tos-price-cards-grid");
    tosGrid.innerHTML = buildPriceCardsMarkup(true);

    // Lightbox click for price examples
    tosGrid.addEventListener("click", (e) => {
      const thumb = e.target.closest("[data-zoom-src]");
      if (!thumb) return;
      openLightbox(
        thumb.getAttribute("data-zoom-src"),
        thumb.getAttribute("data-zoom-caption")
      );
    });

    // Repeated compact price list in Order Builder (without extra images, clean like screenshot)
    document.getElementById("builder-price-cards-grid").innerHTML =
      buildPriceCardsMarkup(false);

    document.getElementById("tos-draw-list").innerHTML = SITE_CONFIG.tos.iDraw
      .map((item) => `<li>${item}</li>`)
      .join("");
    document.getElementById("tos-dont-list").innerHTML = SITE_CONFIG.tos.iDontDraw
      .map((item) => `<li>${item}</li>`)
      .join("");
    document.getElementById("tos-rules-list").innerHTML = SITE_CONFIG.tos.rules
      .map((rule) => `<li>${rule}</li>`)
      .join("");

    document.getElementById("lava-btn").href = SITE_CONFIG.lavaTopUrl;
  }

  // ==================== ORDER BUILDER ====================
  function getSelectedStyle() {
    return SITE_CONFIG.styles.find((s) => s.id === builderState.styleId);
  }

  function renderBuilderOptions() {
    const styleObj = getSelectedStyle();

    document.getElementById("builder-styles").innerHTML = SITE_CONFIG.styles
      .map(
        (st) => `
      <button type="button" class="choice-card ${st.id === builderState.styleId ? "is-selected" : ""}" data-pick-style="${st.id}">
        <span class="choice-card__title">${st.name}</span>
        <span class="choice-card__price">from $${st.prices.bust}</span>
        <span class="choice-card__desc">${st.deadline}</span>
      </button>`
      )
      .join("");

    document.getElementById("builder-formats").innerHTML = SITE_CONFIG.formats
      .map((fmt) => {
        const price = styleObj.prices[fmt.id];
        return `
        <button type="button" class="choice-card ${fmt.id === builderState.formatId ? "is-selected" : ""}" data-pick-format="${fmt.id}">
          <span class="choice-card__title">${fmt.name}</span>
          <span class="choice-card__price">$${price}</span>
        </button>`;
      })
      .join("");

    document.getElementById("builder-backgrounds").innerHTML = SITE_CONFIG.backgrounds
      .map((bg) => {
        const bgPrice = bg.prices[styleObj.id];
        return `
        <button type="button" class="choice-card ${bg.id === builderState.bgId ? "is-selected" : ""}" data-pick-bg="${bg.id}">
          <span class="choice-card__title">${bg.name}</span>
          <span class="choice-card__price">${bgPrice === 0 ? "Free ($0)" : "+$" + bgPrice}</span>
          <span class="choice-card__desc">${bg.desc}</span>
        </button>`;
      })
      .join("");

    document.getElementById("extra-char-rate-hint").textContent =
      `+$${styleObj.extraCharPrice} per additional character (${styleObj.name})`;
    document.getElementById("char-count").textContent = builderState.extraChars;

    document.getElementById("builder-addons").innerHTML = SITE_CONFIG.addons
      .map((ad) => {
        const checked = builderState.addons.has(ad.id);
        const badge =
          ad.type === "percent"
            ? `+${ad.value}%`
            : ad.value > 0
            ? `+$${ad.value}`
            : "Included";
        return `
        <label class="addon-row ${checked ? "is-checked" : ""}">
          <span class="addon-left">
            <input type="checkbox" data-pick-addon="${ad.id}" ${checked ? "checked" : ""} />
            <span>
              <div class="addon-name">${ad.name}</div>
              <div class="addon-hint">${ad.hint}</div>
            </span>
          </span>
          <span class="addon-badge">${badge}</span>
        </label>`;
      })
      .join("");
  }

  function calculateOrder() {
    const styleObj = getSelectedStyle();
    const formatObj = SITE_CONFIG.formats.find((f) => f.id === builderState.formatId);
    const bgObj = SITE_CONFIG.backgrounds.find((b) => b.id === builderState.bgId);

    const basePrice = styleObj.prices[formatObj.id];
    const extraCharTotal = builderState.extraChars * styleObj.extraCharPrice;
    const bgPrice = bgObj.prices[styleObj.id];

    const subtotal = basePrice + extraCharTotal + bgPrice;

    let addonsTotal = 0;
    const activeAddonDescriptions = [];

    SITE_CONFIG.addons.forEach((ad) => {
      if (!builderState.addons.has(ad.id)) return;
      if (ad.type === "percent") {
        const amt = Math.round((subtotal * ad.value) / 100);
        addonsTotal += amt;
        activeAddonDescriptions.push(`${ad.name} (+${ad.value}% / +$${amt})`);
      } else {
        addonsTotal += ad.value;
        activeAddonDescriptions.push(
          ad.value > 0 ? `${ad.name} (+$${ad.value})` : ad.name
        );
      }
    });

    const total = subtotal + addonsTotal;
    const deadlineText = builderState.addons.has("rush")
      ? "Priority (rush)"
      : styleObj.deadline;

    return {
      styleObj,
      formatObj,
      bgObj,
      basePrice,
      extraCharTotal,
      bgPrice,
      addonsTotal,
      total,
      deadlineText,
      activeAddonDescriptions
    };
  }

  function updateTotal() {
    const calc = calculateOrder();
    document.getElementById("total-price").textContent = `$${calc.total}`;

    const parts = [`${calc.styleObj.name} • ${calc.formatObj.name} ($${calc.basePrice})`];
    if (calc.bgPrice > 0) parts.push(`${calc.bgObj.name} (+$${calc.bgPrice})`);
    if (calc.extraCharTotal > 0)
      parts.push(`${builderState.extraChars} extra char (+$${calc.extraCharTotal})`);
    if (calc.addonsTotal > 0) parts.push(`Add-ons (+$${calc.addonsTotal})`);
    parts.push(`Est. ${calc.deadlineText}`);

    document.getElementById("total-breakdown").textContent = parts.join(" • ");
  }

  function buildOrderMessage() {
    const calc = calculateOrder();
    const charName = document.getElementById("input-char-name").value.trim();
    const refs = document.getElementById("input-refs").value.trim();
    const notes = document.getElementById("input-notes").value.trim();

    const lines = [
      "**COMMISSION REQUEST (MENADD)**",
      `• **Style:** ${calc.styleObj.name} (${calc.deadlineText})`,
      `• **Format:** ${calc.formatObj.name} ($${calc.basePrice})`,
      `• **Background:** ${calc.bgObj.name} (${calc.bgPrice === 0 ? "Free" : "+$" + calc.bgPrice})`,
      `• **Extra characters:** ${builderState.extraChars}${calc.extraCharTotal > 0 ? ` (+$${calc.extraCharTotal})` : ""}`
    ];

    if (calc.activeAddonDescriptions.length > 0) {
      lines.push(`• **Options:** ${calc.activeAddonDescriptions.join(", ")}`);
    }
    if (charName) lines.push(`• **Character name:** ${charName}`);
    if (refs) lines.push(`• **References:** ${refs}`);
    if (notes) lines.push(`• **Idea / Notes:** ${notes}`);

    lines.push(`• **Estimated Total:** $${calc.total} (Payment via Lava.top)`);
    return lines.join("\n");
  }

  function initBuilderEvents() {
    const builderEl = document.getElementById("view-builder");

    builderEl.addEventListener("click", (e) => {
      const styleBtn = e.target.closest("[data-pick-style]");
      if (styleBtn) {
        builderState.styleId = styleBtn.getAttribute("data-pick-style");
        renderBuilderOptions();
        updateTotal();
        return;
      }

      const fmtBtn = e.target.closest("[data-pick-format]");
      if (fmtBtn) {
        builderState.formatId = fmtBtn.getAttribute("data-pick-format");
        renderBuilderOptions();
        updateTotal();
        return;
      }

      const bgBtn = e.target.closest("[data-pick-bg]");
      if (bgBtn) {
        builderState.bgId = bgBtn.getAttribute("data-pick-bg");
        renderBuilderOptions();
        updateTotal();
      }
    });

    builderEl.addEventListener("change", (e) => {
      const addonInput = e.target.closest("[data-pick-addon]");
      if (!addonInput) return;
      const id = addonInput.getAttribute("data-pick-addon");
      if (addonInput.checked) builderState.addons.add(id);
      else builderState.addons.delete(id);
      renderBuilderOptions();
      updateTotal();
    });

    document.getElementById("char-minus").addEventListener("click", () => {
      if (builderState.extraChars > 0) {
        builderState.extraChars--;
        renderBuilderOptions();
        updateTotal();
      }
    });

    document.getElementById("char-plus").addEventListener("click", () => {
      if (builderState.extraChars < 5) {
        builderState.extraChars++;
        renderBuilderOptions();
        updateTotal();
      }
    });

    document.getElementById("discord-dm-link").href = SITE_CONFIG.discordDmUrl;
    document.getElementById("discord-server-link").href = SITE_CONFIG.discordServerUrl;

    async function copyText(text) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        return false;
      }
    }

    document.getElementById("submit-order-btn").addEventListener("click", async () => {
      const message = buildOrderMessage();
      await copyText(message);

      document.getElementById("order-preview-text").textContent = message;
      const box = document.getElementById("order-result-box");
      box.classList.remove("hidden");
      box.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    document.getElementById("copy-again-btn").addEventListener("click", async () => {
      const text = document.getElementById("order-preview-text").textContent;
      await copyText(text);
      const btn = document.getElementById("copy-again-btn");
      btn.textContent = "Copied!";
      setTimeout(() => (btn.textContent = "Copy again"), 1500);
    });
  }

  // ==================== GALLERY & NSFW TOGGLE ====================
 // ==================== GALLERY & NSFW TOGGLE ====================
  let showNsfw = false;
  const revealedIndividual = new Set();

  function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    grid.innerHTML = SITE_CONFIG.gallery
      .map((item, idx) => {
        const isIndividuallyRevealed = item.isNsfw && !showNsfw && revealedIndividual.has(idx);
        const isBlurred = item.isNsfw && !showNsfw && !revealedIndividual.has(idx);
        const src =
          item.image ||
          makePlaceholder(
            item.isNsfw ? "NSFW 18+" : "ARTWORK " + (idx + 1),
            item.isNsfw ? "#47142e" : "#251542",
            "#f5c518"
          );

        return `
        <article class="gallery-item ${isBlurred ? "is-blurred" : ""}" data-gallery-idx="${idx}">
          <img src="${src}" alt="${item.title}" loading="lazy" />
          ${
            isBlurred
              ? `<div class="gallery-nsfw-overlay">
                  18+ NSFW
                  <span>Click to reveal</span>
                </div>`
              : ""
          }
          ${
            isIndividuallyRevealed
              ? `<button type="button" class="gallery-reblur-btn" data-reblur-idx="${idx}">Hide 18+</button>`
              : ""
          }
          <div class="gallery-item__caption">
            <strong>${item.title}</strong>
            <span>${item.tag}</span>
          </div>
        </article>`;
      })
      .join("");
  }

  function initGallery() {
    const toggle = document.getElementById("nsfw-toggle-checkbox");
    toggle.addEventListener("change", () => {
      showNsfw = toggle.checked;
      if (!showNsfw) {
        revealedIndividual.clear();
      }
      renderGallery();
    });

    document.getElementById("gallery-grid").addEventListener("click", (e) => {
      const reblurBtn = e.target.closest("[data-reblur-idx]");
      if (reblurBtn) {
        e.stopPropagation();
        const idx = Number(reblurBtn.getAttribute("data-reblur-idx"));
        revealedIndividual.delete(idx);
        renderGallery();
        return;
      }

      const card = e.target.closest("[data-gallery-idx]");
      if (!card) return;
      const idx = Number(card.getAttribute("data-gallery-idx"));
      const item = SITE_CONFIG.gallery[idx];

      if (item.isNsfw && !showNsfw && !revealedIndividual.has(idx)) {
        revealedIndividual.add(idx);
        renderGallery();
        return;
      }

      const imgSrc = card.querySelector("img").src;
      openLightbox(imgSrc, `${item.title} — ${item.tag}`);
    });
  }

  // ==================== BOOTSTRAP ====================
  initTheme();
  initHome();
  initTosAndPrices();
  renderBuilderOptions();
  updateTotal();
  initBuilderEvents();
  renderGallery();
  initGallery();

  const initialHash = window.location.hash.replace("#", "");
  if (views[initialHash]) showView(initialHash);
})();
