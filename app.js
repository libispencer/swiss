(function () {
  "use strict";

  const DATA = window.TRIP_DATA;
  const STORAGE_KEY = "switzerland_trip_2027_state_v1";
  const THEME_KEY = "switzerland_trip_2027_theme_v1";

  function applyTheme(theme) {
    const t = theme === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = t;
    const btn = document.getElementById("theme-toggle-btn");
    if (btn) {
      btn.textContent = t === "dark" ? "☀" : "☾";
      btn.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", t === "dark" ? "#070a0d" : "#f2f6f7");
  }

  function loadInitialTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "dark" || saved === "light") return saved;
    } catch {
      // Ignore storage errors
    }
    return "light";
  }

  const DEFAULT_STATE = {
    selectedFlightId: "classic",
    selectedBase1Id: "studio_regina",
    selectedBase2Id: "hofquartier",
    selectedThuPlan: "plan_a",
    optionalThrills: {
      oeschinensee_coaster: false,
      first_flyer: false
    },
    bookingMeta: {
      flights: { status: "Not Started", confirmation: "", notes: "" },
      insurance: { status: "Not Started", confirmation: "", notes: "" },
      base1: { status: "Booked", confirmation: "", notes: "" },
      base2: { status: "Booked", confirmation: "", notes: "" },
      half_fare: { status: "Not Started", confirmation: "", notes: "" },
      spring_checks: { status: "Not Started", confirmation: "", notes: "" }
    },
    checks: { t2: true },
    expandedDays: { 1: true, 5: true, 9: true },
    expandedPacking: { shabbat_gear: true, pantry_pack: true },
    _migratedNightsBooked: true
  };

  const VALID_PAGES = ["bookings", "map", "itinerary", "budget", "pack"];
  const LEGACY_HASH_MAP = {
    "map-section": "map",
    days: "itinerary",
    swaps: "itinerary",
    packing: "pack"
  };

  let state = loadState();
  let mapInstance = null;
  let markerLayer = null;
  let markersById = {};
  let miniMapsByDay = {};
  let activeMapFilter = "all";
  let activeSwapTab = "thu10";
  let activeModalBookingId = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return clone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      const merged = {
        ...clone(DEFAULT_STATE),
        ...parsed,
        optionalThrills: { ...DEFAULT_STATE.optionalThrills, ...(parsed.optionalThrills || {}) },
        bookingMeta: { ...DEFAULT_STATE.bookingMeta, ...(parsed.bookingMeta || {}) },
        checks: { ...DEFAULT_STATE.checks, ...(parsed.checks || {}) },
        expandedDays: { ...DEFAULT_STATE.expandedDays, ...(parsed.expandedDays || {}) },
        expandedPacking: { ...DEFAULT_STATE.expandedPacking, ...(parsed.expandedPacking || {}) }
      };
      if (!parsed._migratedNightsBooked) {
        merged.bookingMeta.base1 = { ...merged.bookingMeta.base1, status: "Booked" };
        merged.bookingMeta.base2 = { ...merged.bookingMeta.base2, status: "Booked" };
        merged.checks.t2 = true;
        merged._migratedNightsBooked = true;
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
        } catch {
          // Ignore storage quota errors
        }
      }
      return merged;
    } catch {
      return clone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      const el = document.getElementById("save-indicator");
      if (el) {
        el.textContent = "Saved locally";
      }
    } catch {
      // Ignore storage quota errors
    }
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function chfToUsd(chf) {
    return Math.round(chf * DATA.meta.fxRate);
  }

  function fmtUsd(amount) {
    return "$" + Math.round(amount).toLocaleString("en-US");
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getSelectedFlight() {
    return DATA.flightTiers.find((f) => f.id === state.selectedFlightId) || DATA.flightTiers[1];
  }

  function getSelectedBase1() {
    return DATA.base1Options.find((o) => o.id === state.selectedBase1Id) || DATA.base1Options[0];
  }

  function getSelectedBase2() {
    return DATA.base2Options.find((o) => o.id === state.selectedBase2Id) || DATA.base2Options[0];
  }

  function statusBadgeClass(status) {
    switch (status) {
      case "Booked": return "badge-success";
      case "On Hold": return "badge-info";
      case "Messaged": return "badge-warn";
      default: return "badge-neutral";
    }
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  function calculateBudget() {
    const flight = getSelectedFlight();
    const b1 = getSelectedBase1();
    const b2 = getSelectedBase2();
    const b1Usd = chfToUsd(b1.priceChf);
    const b2Usd = chfToUsd(b2.priceChf);

    const rows = [
      {
        label: `EL AL Flights — ${flight.name}`,
        note: "LY347 / LY348 (6–15 Jun, 2 adults)",
        usd: flight.priceUsd
      }
    ];

    if (flight.protectEstUsd > 0) {
      rows.push({
        label: "EL AL Protect (Est. for 2)",
        note: "Range $160–$240; verify vs Flex at checkout",
        usd: flight.protectEstUsd
      });
    }

    rows.push(
      {
        label: `Base 1: ${b1.name}`,
        note: `4 nights (6–10 Jun) · CHF ${b1.priceChf.toLocaleString("en-US")}`,
        usd: b1Usd
      },
      {
        label: `Base 2: ${b2.name}`,
        note: `5 nights (10–15 Jun) · CHF ${b2.priceChf.toLocaleString("en-US")}`,
        usd: b2Usd
      }
    );

    DATA.budgetBase.forEach((item) => {
      rows.push({ label: item.label, note: item.note, usd: item.usd });
    });

    DATA.optionalThrills.forEach((thrill) => {
      if (state.optionalThrills[thrill.id]) {
        rows.push({
          label: `Optional: ${thrill.title}`,
          note: "Toggled ON (2 adults, Half Fare est.)",
          usd: thrill.estUsd
        });
      }
    });

    const total = rows.reduce((sum, r) => sum + r.usd, 0);
    const remaining = DATA.meta.budgetCap - total;
    return { rows, total, remaining, flight, b1, b2, b1Usd, b2Usd };
  }

  function renderHeaderAndHero() {
    const calc = calculateBudget();
    document.getElementById("header-total-usd").textContent = fmtUsd(calc.total);
    const pill = document.getElementById("header-budget-pill");
    if (calc.remaining >= 0) {
      pill.textContent = `${fmtUsd(calc.remaining)} left`;
      pill.classList.remove("over-budget");
    } else {
      pill.textContent = `${fmtUsd(Math.abs(calc.remaining))} over`;
      pill.classList.add("over-budget");
    }

    document.getElementById("hero-lodging-pair").textContent =
      `${calc.b1.name.split(" ")[0] === "Apartment" ? "Apt Heidi" : calc.b1.name.replace("Backpackers ", "")} + ${calc.b2.name.replace(" Ground-Floor 2-Room Apt", " Apt").replace(" Modern 2.5-Room Duplex", " Duplex").replace("Appartements ", "")}`;
    document.getElementById("hero-lodging-cost").textContent =
      `CHF ${(calc.b1.priceChf + calc.b2.priceChf).toLocaleString("en-US")} (~${fmtUsd(calc.b1Usd + calc.b2Usd)}) total`;

    document.getElementById("hero-flight-summary").textContent = `LY347 / LY348 · ${calc.flight.name.replace("Economy ", "")}`;

    const statuses = Object.values(state.bookingMeta);
    const readyCount = statuses.filter((s) => s.status === "Booked" || s.status === "On Hold").length;
    document.getElementById("hero-progress").textContent = `${readyCount} / ${DATA.bookings.length} Done`;
    const progressBar = document.getElementById("hero-progress-bar");
    if (progressBar) {
      progressBar.style.width = `${Math.round((readyCount / DATA.bookings.length) * 100)}%`;
    }
  }

  function renderBookings() {
    const grid = document.getElementById("bookings-grid");
    const calc = calculateBudget();

    grid.innerHTML = DATA.bookings
      .map((b) => {
        const meta = state.bookingMeta[b.id] || { status: "Not Started", confirmation: "" };
        let dynamicTitle = b.title;
        let dynamicSub = b.subtitle;
        let priceText = "";

        if (b.id === "flights") {
          dynamicSub = `LY347 / LY348 · ${calc.flight.name}`;
          priceText = fmtUsd(calc.flight.priceUsd + calc.flight.protectEstUsd);
        } else if (b.id === "insurance") {
          priceText = "Est. $150–$250";
        } else if (b.id === "base1") {
          dynamicTitle = calc.b1.name;
          dynamicSub = `${calc.b1.area} · ${calc.b1.platform} · 6–10 Jun`;
          priceText = `CHF ${calc.b1.priceChf} (~${fmtUsd(calc.b1Usd)})`;
        } else if (b.id === "base2") {
          dynamicTitle = calc.b2.name;
          dynamicSub = `${calc.b2.area} · ${calc.b2.platform} · 10–15 Jun`;
          priceText = `CHF ${calc.b2.priceChf} (~${fmtUsd(calc.b2Usd)})`;
        } else if (b.id === "half_fare") {
          priceText = "CHF 300 (~$348)";
        } else if (b.id === "spring_checks") {
          priceText = "Pay on day";
        }

        const deadlineText =
          b.id === "base1"
            ? calc.b1.cancelDeadline
            : b.id === "base2"
            ? calc.b2.cancelDeadline
            : b.deadline;

        return `
          <button class="booking-card" type="button" data-booking-id="${escapeHtml(b.id)}">
            <div class="booking-card-top">
              <span class="booking-category">${escapeHtml(b.category)}</span>
              <span class="badge ${statusBadgeClass(meta.status)}">${escapeHtml(meta.status)}</span>
            </div>
            <h3>${escapeHtml(dynamicTitle)}</h3>
            <p class="booking-subtitle">${escapeHtml(dynamicSub)}</p>
            <div class="booking-meta">
              <span class="booking-deadline">${escapeHtml(deadlineText)}</span>
              ${meta.confirmation ? `<span>Conf: <strong>${escapeHtml(meta.confirmation)}</strong></span>` : `<span>${escapeHtml(b.summaryMeta)}</span>`}
            </div>
            <div class="booking-card-foot">
              <span class="booking-price">${escapeHtml(priceText)}</span>
              <span class="card-arrow-btn" aria-hidden="true">↗</span>
            </div>
          </button>
        `;
      })
      .join("");

    grid.querySelectorAll(".booking-card").forEach((btn) => {
      btn.addEventListener("click", () => openBookingModal(btn.dataset.bookingId));
    });
  }

  function openBookingModal(bookingId) {
    activeModalBookingId = bookingId;
    const booking = DATA.bookings.find((b) => b.id === bookingId);
    if (!booking) return;

    const meta = state.bookingMeta[bookingId] || { status: "Not Started", confirmation: "", notes: "" };
    document.getElementById("modal-category-badge").textContent = booking.category;
    document.getElementById("modal-title").textContent = booking.title;

    let optionsHtml = "";

    if (bookingId === "flights") {
      optionsHtml = `
        <div class="modal-section">
          <h4>Compare EL AL Fare Tiers (2 Adults, LY347 / LY348)</h4>
          <div class="option-list">
            ${DATA.flightTiers
              .map((tier) => {
                const isActive = state.selectedFlightId === tier.id;
                return `
                  <div class="option-item ${isActive ? "active-option" : ""}">
                    <div class="option-head">
                      <h5 class="option-title">${escapeHtml(tier.name)} ${isActive ? '<span class="badge badge-success">Active</span>' : ""}</h5>
                      <span class="option-price">${fmtUsd(tier.priceUsd)}${tier.protectEstUsd ? ` + ~${fmtUsd(tier.protectEstUsd)} Protect` : ""}</span>
                    </div>
                    <p class="option-specs">${escapeHtml(tier.summary)}</p>
                    <div class="pros-cons">
                      <div class="pros-box"><strong>Pros:</strong> ${tier.pros.map(escapeHtml).join(" · ")}</div>
                      <div class="cons-box"><strong>Watch:</strong> ${tier.cons.map(escapeHtml).join(" · ")}</div>
                    </div>
                    <div class="option-actions">
                      <button class="btn btn-sm ${isActive ? "btn-secondary" : "btn-primary"}" data-select-flight="${escapeHtml(tier.id)}" type="button">
                        ${isActive ? "Selected" : "Set as Active Option"}
                      </button>
                      <a class="btn btn-sm btn-glacier" href="${escapeHtml(tier.url)}" target="_blank" rel="noopener noreferrer">Open EL AL ↗</a>
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      `;
    } else if (bookingId === "base1" || bookingId === "base2") {
      const opt = bookingId === "base1" ? getSelectedBase1() : getSelectedBase2();
      const datesLabel = bookingId === "base1" ? "Sun 6 – Thu 10 Jun · 4 nights" : "Thu 10 – Tue 15 Jun · 5 nights";
      optionsHtml = `
        <div class="modal-section">
          <h4>Selected Stay (${datesLabel})</h4>
          <div class="option-item active-option">
            <div class="option-head">
              <div>
                <h5 class="option-title">${escapeHtml(opt.name)}</h5>
                <small style="color:var(--text-muted)">${escapeHtml(opt.area)} · ${escapeHtml(opt.platform)} · ${escapeHtml(opt.rating)}</small>
              </div>
              <span class="option-price">CHF ${opt.priceChf.toLocaleString("en-US")} (~${fmtUsd(chfToUsd(opt.priceChf))})</span>
            </div>
            <p class="option-specs">
              <strong>Bed/Bath:</strong> ${escapeHtml(opt.bed)} · ${escapeHtml(opt.bathroom)}<br/>
              <strong>Kitchen:</strong> ${escapeHtml(opt.kitchen)}<br/>
              <strong>Key &amp; Walk:</strong> ${escapeHtml(opt.keyType)} · ${escapeHtml(opt.walkInfo)}<br/>
              <strong>Cancel:</strong> <span class="booking-deadline">${escapeHtml(opt.cancelDeadline)}</span>
            </p>
            <div class="option-actions">
              <a class="btn btn-sm btn-glacier" href="${escapeHtml(opt.url)}" target="_blank" rel="noopener noreferrer">Open Listing ↗</a>
              ${opt.mapsUrl ? `<a class="btn btn-sm btn-secondary" href="${escapeHtml(opt.mapsUrl)}" target="_blank" rel="noopener noreferrer">Google Maps ↗</a>` : ""}
            </div>
          </div>
        </div>
      `;
    }

    const linksHtml =
      booking.links && booking.links.length
        ? `
        <div class="modal-section">
          <h4>Helpful Links</h4>
          <div class="modal-links-row">
            ${booking.links
              .map((l) => `<a class="btn btn-sm btn-glacier" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} ↗</a>`)
              .join("")}
          </div>
        </div>
      `
        : "";

    const messageHtml = booking.hostMessage
      ? `
        <div class="modal-section">
          <div class="card-header-row" style="margin-bottom:8px;">
            <h4 style="margin:0;">${escapeHtml(booking.hostMessageTitle)}</h4>
            <button class="btn btn-sm btn-primary" id="copy-host-msg-btn" type="button">Copy Message</button>
          </div>
          <div class="message-box" id="host-msg-text">${escapeHtml(booking.hostMessage)}</div>
        </div>
      `
      : "";

    const body = document.getElementById("modal-body");
    body.innerHTML = `
      <div class="modal-section">
        <h4>Your Booking Tracker (Saved in Browser)</h4>
        <div class="tracking-form">
          <label class="field-group">
            <span>Status</span>
            <select id="modal-status-select">
              ${["Not Started", "Messaged", "On Hold", "Booked"]
                .map((s) => `<option value="${s}" ${meta.status === s ? "selected" : ""}>${s}</option>`)
                .join("")}
            </select>
          </label>
          <label class="field-group">
            <span>Confirmation / Reference #</span>
            <input id="modal-conf-input" type="text" placeholder="e.g. HMABC123 / PNR" value="${escapeHtml(meta.confirmation || "")}" />
          </label>
          <label class="field-group full-span">
            <span>Notes</span>
            <textarea id="modal-notes-input" rows="2" placeholder="${escapeHtml(booking.notesPrompt || "Add notes...")}">${escapeHtml(meta.notes || "")}</textarea>
          </label>
        </div>
      </div>
      ${optionsHtml}
      ${messageHtml}
      ${linksHtml}
    `;

    // Wire tracking inputs
    const updateMeta = () => {
      state.bookingMeta[bookingId] = {
        status: document.getElementById("modal-status-select").value,
        confirmation: document.getElementById("modal-conf-input").value.trim(),
        notes: document.getElementById("modal-notes-input").value
      };
      saveState();
      renderBookings();
      renderHeaderAndHero();
    };
    document.getElementById("modal-status-select").addEventListener("change", updateMeta);
    document.getElementById("modal-conf-input").addEventListener("input", updateMeta);
    document.getElementById("modal-notes-input").addEventListener("input", updateMeta);

    // Wire copy message button
    const copyBtn = document.getElementById("copy-host-msg-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        copyText(booking.hostMessage);
      });
    }

    // Wire option selectors
    body.querySelectorAll("[data-select-flight]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedFlightId = btn.dataset.selectFlight;
        saveState();
        refreshAll();
        openBookingModal("flights");
        showToast("Updated active flight tier & budget.");
      });
    });

    body.querySelectorAll("[data-select-base1]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedBase1Id = btn.dataset.selectBase1;
        saveState();
        refreshAll();
        openBookingModal("base1");
        showToast("Updated Base 1 lodging & live budget.");
      });
    });

    body.querySelectorAll("[data-select-base2]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedBase2Id = btn.dataset.selectBase2;
        saveState();
        refreshAll();
        openBookingModal("base2");
        showToast("Updated Base 2 lodging & live budget.");
      });
    });

    document.getElementById("detail-modal-backdrop").hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    document.getElementById("detail-modal-backdrop").hidden = true;
    document.body.style.overflow = "";
    activeModalBookingId = null;
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast("Message copied to clipboard!"))
        .catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast("Message copied to clipboard!");
    } catch {
      showToast("Select and copy the message manually.");
    }
    ta.remove();
  }

  // Overview Map (Leaflet)
  function initMap() {
    const mapEl = document.getElementById("overview-map");
    if (!window.L) {
      mapEl.innerHTML = `<div style="padding:36px;text-align:center;color:var(--text-muted);">
        <strong>Map couldn't load (offline or CDN blocked).</strong><br/>
        You can still use all Google Maps links inside the Bookings &amp; Itinerary cards below!
      </div>`;
      return;
    }

    mapInstance = L.map("overview-map", { scrollWheelZoom: false }).setView([46.92, 8.22], 9);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 18
    }).addTo(mapInstance);

    // Main rail route line: ZRH -> Lucerne/Stans -> Brienz -> Interlaken
    L.polyline(DATA.routePolyline, {
      color: "#0f4c5c",
      weight: 4,
      opacity: 0.8
    }).addTo(mapInstance);

    L.polyline(DATA.returnPolyline, {
      color: "#0284c7",
      weight: 3,
      opacity: 0.75,
      dashArray: "8, 8"
    }).addTo(mapInstance);

    markerLayer = L.layerGroup().addTo(mapInstance);
    renderMapMarkers("all");

    document.querySelectorAll(".filter-btn[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn[data-filter]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeMapFilter = btn.dataset.filter;
        renderMapMarkers(activeMapFilter);
      });
    });

    document.getElementById("map-fit-btn").addEventListener("click", () => {
      fitVisibleMarkers();
    });
  }

  function makePinIcon(group, badgeText) {
    const cls = `pin-marker pin-${group}`;
    const size = group === "base" ? [32, 32] : [28, 28];
    return L.divIcon({
      className: "",
      html: `<div class="${cls}"><span>${escapeHtml(badgeText)}</span></div>`,
      iconSize: size,
      iconAnchor: [size[0] / 2, size[1]],
      popupAnchor: [0, -size[1] + 4]
    });
  }

  function renderMapMarkers(filter) {
    if (!markerLayer) return;
    markerLayer.clearLayers();
    markersById = {};

    const filtered = DATA.locations.filter((loc) => {
      if (filter === "all") return true;
      if (filter === "bases") return loc.group === "base" || loc.group === "hub";
      return loc.group === filter;
    });

    filtered.forEach((loc) => {
      const marker = L.marker(loc.coords, { icon: makePinIcon(loc.group, loc.badge) });
      const linksHtml = (loc.links || [])
        .map((l) => `<a class="btn btn-sm btn-glacier" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} ↗</a>`)
        .join("");

      const detailTrigger =
        loc.id === "interlaken"
          ? `<button class="btn btn-sm btn-primary" type="button" data-open-booking="base1">Open Base 1</button>`
          : loc.id === "stans" || loc.id === "lucerne"
          ? `<button class="btn btn-sm btn-primary" type="button" data-open-booking="base2">Open Base 2</button>`
          : "";

      marker.bindPopup(`
        <div>
          <h4 class="popup-title">${escapeHtml(loc.name)}</h4>
          <p class="popup-meta">${escapeHtml(loc.day)}</p>
          <p class="popup-desc">${escapeHtml(loc.desc)}</p>
          <div class="popup-actions">
            ${detailTrigger}
            ${linksHtml}
            <a class="btn btn-sm btn-secondary" href="https://www.google.com/maps/search/?api=1&query=${loc.coords[0]},${loc.coords[1]}" target="_blank" rel="noopener noreferrer">Google Maps ↗</a>
          </div>
        </div>
      `);

      marker.on("popupopen", () => {
        const popupEl = marker.getPopup().getElement();
        if (!popupEl) return;
        const btn = popupEl.querySelector("[data-open-booking]");
        if (btn) {
          btn.addEventListener("click", () => openBookingModal(btn.dataset.openBooking));
        }
      });

      marker.addTo(markerLayer);
      markersById[loc.id] = marker;
    });

    fitVisibleMarkers();
  }

  function fitVisibleMarkers() {
    if (!mapInstance || !markerLayer) return;
    const layers = markerLayer.getLayers();
    if (!layers.length) return;
    const group = L.featureGroup(layers);
    mapInstance.fitBounds(group.getBounds().pad(0.18));
  }

  function focusPinOnMap(pinId) {
    navigateToPage("map");
    if (!mapInstance) return;

    if (!markersById[pinId]) {
      document.querySelectorAll(".filter-btn[data-filter]").forEach((b) => {
        b.classList.toggle("active", b.dataset.filter === "all");
      });
      activeMapFilter = "all";
      renderMapMarkers("all");
    }

    const marker = markersById[pinId];
    if (marker) {
      setTimeout(() => {
        mapInstance.invalidateSize();
        mapInstance.setView(marker.getLatLng(), 11, { animate: true });
        marker.openPopup();
      }, 250);
    }
  }

  // Itinerary
  function renderItinerary() {
    Object.values(miniMapsByDay).forEach((entry) => {
      try {
        if (entry && entry.map) entry.map.remove();
      } catch {
        // Ignore teardown errors
      }
    });
    miniMapsByDay = {};

    const container = document.getElementById("itinerary-list");
    container.innerHTML = DATA.itinerary
      .map((day) => {
        const isOpen = !!state.expandedDays[day.dayNum];
        const cardCls =
          day.cardType === "holiday"
            ? "holiday-card"
            : day.cardType === "travel"
            ? "travel-card"
            : "";

        return `
          <article class="day-card ${cardCls} ${isOpen ? "open" : ""}" data-day="${day.dayNum}">
            <button class="day-header" type="button" aria-expanded="${isOpen}">
              <div class="day-left">
                <div class="day-date-pill">
                  <small>${escapeHtml(day.weekday)}</small>
                  ${escapeHtml(day.dateLabel)}
                </div>
                <div class="day-title-wrap">
                  <h3>${escapeHtml(day.title)}</h3>
                  <p>${escapeHtml(day.summary)}</p>
                </div>
              </div>
              <div class="day-right">
                <span class="badge ${day.cardType === "holiday" ? "badge-purple" : "badge-alpine"}">${escapeHtml(day.base)}</span>
                <span class="chevron" aria-hidden="true">▾</span>
              </div>
            </button>
            <div class="day-body">
              <div class="day-details-grid">
                <div>
                  <ul class="day-highlights">
                    ${day.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
                  </ul>
                  <div class="day-links">
                    <button class="btn btn-sm btn-primary" type="button" data-show-pin="${escapeHtml(day.mapPinId)}">Show on Map</button>
                    ${day.links
                      .map((l) => `<a class="btn btn-sm btn-glacier" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} ↗</a>`)
                      .join("")}
                  </div>
                </div>
                <div class="day-info-box">
                  <div><strong>Tags:</strong> ${day.badges.map((b) => `<span class="badge badge-neutral">${escapeHtml(b)}</span>`).join(" ")}</div>
                  <div><strong>🚆 Transit:</strong> ${escapeHtml(day.transit)}</div>
                  <div><strong>💰 Est. Cost:</strong> ${escapeHtml(day.costEst)}</div>
                  <div><strong>🌤️ Tip / Weather:</strong> ${escapeHtml(day.weatherNote)}</div>
                </div>
              </div>
              ${day.collapsible ? `
                <details class="day-collapsible">
                  <summary>
                    <div class="day-collapsible-head">
                      <strong>${escapeHtml(day.collapsible.title)}</strong>
                      <span>${escapeHtml(day.collapsible.subtitle)}</span>
                    </div>
                    <span class="day-collapsible-chevron" aria-hidden="true">▾</span>
                  </summary>
                  <div class="day-collapsible-body">
                    <p class="day-collapsible-note">${escapeHtml(day.collapsible.note)}</p>
                    <ol class="day-collapsible-list">
                      ${day.collapsible.items.map((item) => `
                        <li>
                          <div class="day-collapsible-item-head">
                            <strong>${escapeHtml(item.place)}</strong>
                            <span class="badge badge-neutral">${escapeHtml(item.kind)}</span>
                          </div>
                          <p>${escapeHtml(item.detail)}</p>
                        </li>
                      `).join("")}
                    </ol>
                    ${day.collapsible.tip ? `<p class="day-collapsible-tip">${escapeHtml(day.collapsible.tip)}</p>` : ""}
                    ${day.collapsible.miniMap ? `
                      <div class="mini-map-actions">
                        <button class="btn btn-sm btn-secondary" type="button" data-toggle-minimap="${day.dayNum}">🗺️ Show Walking Mini-Map</button>
                        <a class="btn btn-sm btn-glacier" href="${escapeHtml(day.collapsible.miniMap.googleMapsWalkUrl)}" target="_blank" rel="noopener noreferrer">Open Loop in Google Maps ↗</a>
                      </div>
                      <div class="mini-map-wrap" id="mini-map-wrap-${day.dayNum}" hidden>
                        <div class="mini-map-canvas" id="mini-map-${day.dayNum}" aria-label="Walking loop mini-map"></div>
                      </div>
                    ` : ""}
                  </div>
                </details>
              ` : ""}
            </div>
          </article>
        `;
      })
      .join("");

    container.querySelectorAll(".day-header").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".day-card");
        const dayNum = Number(card.dataset.day);
        const nowOpen = !card.classList.contains("open");
        card.classList.toggle("open", nowOpen);
        btn.setAttribute("aria-expanded", String(nowOpen));
        state.expandedDays[dayNum] = nowOpen;
        saveState();
      });
    });

    container.querySelectorAll("[data-show-pin]").forEach((btn) => {
      btn.addEventListener("click", () => focusPinOnMap(btn.dataset.showPin));
    });

    container.querySelectorAll("[data-toggle-minimap]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dayNum = Number(btn.dataset.toggleMinimap);
        const day = DATA.itinerary.find((d) => d.dayNum === dayNum);
        const wrap = document.getElementById(`mini-map-wrap-${dayNum}`);
        if (!day || !day.collapsible || !day.collapsible.miniMap || !wrap) return;

        const willShow = wrap.hidden;
        wrap.hidden = !willShow;
        btn.textContent = willShow ? "Hide Walking Mini-Map" : "🗺️ Show Walking Mini-Map";
        if (!willShow) return;

        const canvasId = `mini-map-${dayNum}`;
        const canvas = document.getElementById(canvasId);
        if (!window.L) {
          canvas.innerHTML = `<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:0.8rem;">Mini-map couldn't load offline — use the Google Maps button above.</div>`;
          return;
        }

        if (!miniMapsByDay[dayNum]) {
          const stops = day.collapsible.miniMap.stops;
          const loopCoords = stops.map((s) => s.coords).concat([stops[0].coords]);
          const m = L.map(canvasId, { scrollWheelZoom: false });
          L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: "&copy; OpenStreetMap",
            maxZoom: 19
          }).addTo(m);
          L.polyline(loopCoords, {
            color: "#0f4c5c",
            weight: 3,
            opacity: 0.85,
            dashArray: "6, 6"
          }).addTo(m);

          const group = L.featureGroup();
          stops.forEach((s) => {
            const marker = L.marker(s.coords, {
              icon: makePinIcon(s.isBase ? "base" : "base2", s.badge)
            }).bindPopup(`
              <div>
                <h4 class="popup-title">${escapeHtml(s.name)}</h4>
                <p class="popup-desc" style="margin-bottom:0;">${escapeHtml(s.note)}</p>
              </div>
            `);
            marker.addTo(group);
          });
          group.addTo(m);
          miniMapsByDay[dayNum] = { map: m, bounds: group.getBounds() };
        }

        const entry = miniMapsByDay[dayNum];
        setTimeout(() => {
          entry.map.invalidateSize();
          entry.map.fitBounds(entry.bounds.pad(0.15));
        }, 50);
      });
    });
  }

  // Swaps & Decisions Tabs
  function renderSwapsTab() {
    const panel = document.getElementById("swaps-panel");
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      const isActive = btn.dataset.tab === activeSwapTab;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    if (activeSwapTab === "thu10") {
      panel.innerHTML = `
        <div class="swap-grid">
          ${DATA.thursdaySwaps
            .map((p) => {
              const selected = state.selectedThuPlan === p.id;
              return `
                <div class="swap-card ${selected ? "selected-swap" : ""}">
                  <div class="card-header-row" style="margin-bottom:4px;">
                    <span class="badge ${selected ? "badge-success" : "badge-info"}">${selected ? "Preferred Plan" : escapeHtml(p.tag)}</span>
                  </div>
                  <h3>${escapeHtml(p.title)}</h3>
                  <ul>
                    ${p.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
                  </ul>
                  <div class="swap-card-footer">
                    <button class="btn btn-sm ${selected ? "btn-secondary" : "btn-primary"}" type="button" data-thu-plan="${escapeHtml(p.id)}">
                      ${selected ? "Selected" : "Mark Preferred"}
                    </button>
                    ${p.links.map((l) => `<a class="btn btn-sm btn-glacier" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} ↗</a>`).join("")}
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>
      `;
      panel.querySelectorAll("[data-thu-plan]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.selectedThuPlan = btn.dataset.thuPlan;
          saveState();
          renderSwapsTab();
          showToast("Saved Thursday 10 June preference.");
        });
      });
    } else if (activeSwapTab === "weather") {
      panel.innerHTML = `
        <div class="swap-grid-2">
          ${DATA.weatherSwaps
            .map(
              (w) => `
              <div class="swap-card">
                <span class="badge badge-alpine" style="align-self:flex-start;">${escapeHtml(w.badge)}</span>
                <h3>${escapeHtml(w.title)}</h3>
                <ul>${w.rules.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}</ul>
              </div>
            `
            )
            .join("")}
        </div>
      `;
    } else if (activeSwapTab === "rain") {
      panel.innerHTML = `
        <div class="swap-grid-2">
          ${DATA.rainBackups
            .map(
              (r) => `
              <div class="swap-card">
                <h3>${escapeHtml(r.title)}</h3>
                <p>${escapeHtml(r.desc)}</p>
                <div class="swap-card-footer">
                  <a class="btn btn-sm btn-glacier" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">Official Info ↗</a>
                </div>
              </div>
            `
            )
            .join("")}
        </div>
      `;
    } else if (activeSwapTab === "thrills") {
      panel.innerHTML = `
        <div class="swap-grid-2">
          ${DATA.optionalThrills
            .map((t) => {
              const checked = !!state.optionalThrills[t.id];
              return `
                <div class="swap-card ${checked ? "selected-swap" : ""}">
                  <div class="toggle-row">
                    <div>
                      <h3>${escapeHtml(t.title)}</h3>
                      <p style="margin-top:4px;">${escapeHtml(t.desc)}</p>
                    </div>
                    <label class="switch" aria-label="Toggle ${escapeHtml(t.title)}">
                      <input type="checkbox" data-thrill-id="${escapeHtml(t.id)}" ${checked ? "checked" : ""} />
                      <span class="slider"></span>
                    </label>
                  </div>
                  <div class="swap-card-footer">
                    <span class="badge ${checked ? "badge-success" : "badge-neutral"}">${checked ? `Included in budget (+${fmtUsd(t.estUsd)} for 2)` : `Excluded (adds +${fmtUsd(t.estUsd)} if turned on)`}</span>
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>
      `;
      panel.querySelectorAll("[data-thrill-id]").forEach((input) => {
        input.addEventListener("change", () => {
          state.optionalThrills[input.dataset.thrillId] = input.checked;
          saveState();
          renderSwapsTab();
          renderBudget();
          renderHeaderAndHero();
          showToast(input.checked ? "Added optional activity to budget." : "Removed optional activity from budget.");
        });
      });
    }
  }

  // Budget & Quick Selectors
  function renderQuickSelectors() {
    const fSel = document.getElementById("quick-flight-select");
    if (!fSel) return;
    fSel.innerHTML = DATA.flightTiers
      .map((f) => `<option value="${escapeHtml(f.id)}" ${state.selectedFlightId === f.id ? "selected" : ""}>${escapeHtml(f.label)}</option>`)
      .join("");
  }

  function renderBudget() {
    const calc = calculateBudget();
    const tbody = document.getElementById("budget-tbody");
    tbody.innerHTML = calc.rows
      .map(
        (r) => `
        <tr>
          <td><strong>${escapeHtml(r.label)}</strong></td>
          <td style="color:var(--text-muted);font-size:0.82rem;">${escapeHtml(r.note)}</td>
          <td class="num">${fmtUsd(r.usd)}</td>
        </tr>
      `
      )
      .join("");

    document.getElementById("budget-total-cell").textContent = fmtUsd(calc.total);
    const remCell = document.getElementById("budget-remaining-cell");
    const remRow = remCell.closest("tr");
    const badge = document.getElementById("budget-status-badge");
    const fill = document.getElementById("budget-bar-fill");
    const pct = Math.min(100, (calc.total / DATA.meta.budgetCap) * 100);
    fill.style.width = `${pct.toFixed(1)}%`;
    fill.classList.remove("near-cap", "over-cap");

    if (calc.remaining >= 0) {
      remCell.textContent = `+${fmtUsd(calc.remaining)} buffer`;
      remRow.classList.remove("over");
      badge.textContent = `${fmtUsd(calc.remaining)} under ${fmtUsd(DATA.meta.budgetCap)} cap`;
      badge.className = calc.remaining < 180 ? "badge badge-warn" : "badge badge-success";
      if (calc.remaining < 180) fill.classList.add("near-cap");
    } else {
      remCell.textContent = `-${fmtUsd(Math.abs(calc.remaining))} over`;
      remRow.classList.add("over");
      badge.textContent = `${fmtUsd(Math.abs(calc.remaining))} over ${fmtUsd(DATA.meta.budgetCap)} cap`;
      badge.className = "badge badge-danger";
      fill.classList.add("over-cap");
    }

    document.getElementById("budget-bar-spent").textContent = `${fmtUsd(calc.total)} estimated (${Math.round((calc.total / DATA.meta.budgetCap) * 100)}%)`;

    const bigNum = document.getElementById("budget-big-total");
    if (bigNum) bigNum.textContent = fmtUsd(calc.total);

    const breakdownBar = document.getElementById("budget-breakdown-bar");
    const breakdownLegend = document.getElementById("budget-breakdown-legend");
    if (breakdownBar && breakdownLegend && calc.total > 0) {
      const lodgingUsd = calc.b1Usd + calc.b2Usd;
      const flightsUsd = calc.flight.priceUsd + calc.flight.protectEstUsd;
      const transitLiftsUsd = calc.rows
        .filter((r) => /Half Fare|Trains|Lifts|Optional:/i.test(r.label))
        .reduce((s, r) => s + r.usd, 0);
      const otherUsd = Math.max(0, calc.total - lodgingUsd - flightsUsd - transitLiftsUsd);

      const buckets = [
        { label: "Lodging", usd: lodgingUsd, color: "var(--cat-lodging)" },
        { label: "Flights", usd: flightsUsd, color: "var(--cat-flights)" },
        { label: "Transit & Lifts", usd: transitLiftsUsd, color: "var(--cat-transit)" },
        { label: "Food, Ins & Misc", usd: otherUsd, color: "var(--cat-other)" }
      ];

      breakdownBar.innerHTML = buckets
        .map((b) => `<div class="breakdown-seg" style="width:${((b.usd / calc.total) * 100).toFixed(1)}%;background:${b.color};" title="${escapeHtml(b.label)}: ${fmtUsd(b.usd)}"></div>`)
        .join("");

      breakdownLegend.innerHTML = buckets
        .map((b) => `<span><i style="background:${b.color};"></i>${escapeHtml(b.label)} <strong>${Math.round((b.usd / calc.total) * 100)}%</strong></span>`)
        .join("");
    }
  }

  // Checklists
  function renderChecklist(key, containerId, countId) {
    const items = DATA.checklists[key];
    const container = document.getElementById(containerId);
    let done = 0;

    container.innerHTML = items
      .map((item) => {
        const checked = !!state.checks[item.id];
        if (checked) done++;
        return `
          <label class="check-row ${checked ? "checked" : ""}">
            <input type="checkbox" data-check-id="${escapeHtml(item.id)}" ${checked ? "checked" : ""} />
            <span>${escapeHtml(item.label)}</span>
          </label>
        `;
      })
      .join("");

    document.getElementById(countId).textContent = `${done}/${items.length}`;

    container.querySelectorAll("[data-check-id]").forEach((cb) => {
      cb.addEventListener("change", () => {
        state.checks[cb.dataset.checkId] = cb.checked;
        saveState();
        renderChecklist(key, containerId, countId);
      });
    });
  }

  function renderKosherLinks() {
    const bar = document.getElementById("kosher-links-bar");
    if (!bar || !DATA.kosherLinks) return;
    bar.innerHTML = DATA.kosherLinks
      .map(
        (l) =>
          `<a class="btn btn-sm btn-glacier" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} ↗</a>`
      )
      .join("");
  }

  function renderPackingList() {
    const container = document.getElementById("packing-groups");
    if (!container || !DATA.packingGroups) return;

    let totalItems = 0;
    let totalDone = 0;

    container.innerHTML = DATA.packingGroups
      .map((group) => {
        const isOpen = !!state.expandedPacking[group.id];
        let doneInGroup = 0;
        group.items.forEach((item) => {
          totalItems++;
          if (state.checks[item.id]) {
            doneInGroup++;
            totalDone++;
          }
        });

        const badgeCls = doneInGroup === group.items.length ? "badge-success" : "badge-neutral";
        return `
          <article class="packing-group ${isOpen ? "open" : ""}" data-packing-id="${escapeHtml(group.id)}">
            <button class="packing-group-header" type="button" aria-expanded="${isOpen}">
              <div class="packing-group-title">
                <h3>${escapeHtml(group.title)}</h3>
                <p>${escapeHtml(group.subtitle)}</p>
              </div>
              <div class="packing-group-right">
                <span class="badge ${badgeCls}">${doneInGroup}/${group.items.length}</span>
                <span class="chevron" aria-hidden="true">▾</span>
              </div>
            </button>
            <div class="packing-group-body">
              <div class="packing-items-grid">
                ${group.items
                  .map((item) => {
                    const checked = !!state.checks[item.id];
                    return `
                      <label class="check-row ${checked ? "checked" : ""}">
                        <input type="checkbox" data-packing-check-id="${escapeHtml(item.id)}" ${checked ? "checked" : ""} />
                        <span>${escapeHtml(item.label)}</span>
                      </label>
                    `;
                  })
                  .join("")}
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    const totalBadge = document.getElementById("packing-total-count");
    if (totalBadge) {
      totalBadge.textContent = `${totalDone}/${totalItems} packed`;
      totalBadge.className = totalDone === totalItems && totalItems > 0 ? "badge badge-success" : "badge badge-alpine";
    }

    container.querySelectorAll(".packing-group-header").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".packing-group");
        const gid = card.dataset.packingId;
        const nowOpen = !card.classList.contains("open");
        card.classList.toggle("open", nowOpen);
        btn.setAttribute("aria-expanded", String(nowOpen));
        state.expandedPacking[gid] = nowOpen;
        saveState();
      });
    });

    container.querySelectorAll("[data-packing-check-id]").forEach((cb) => {
      cb.addEventListener("change", () => {
        state.checks[cb.dataset.packingCheckId] = cb.checked;
        saveState();
        renderPackingList();
      });
    });
  }

  function refreshAll() {
    renderHeaderAndHero();
    renderBookings();
    renderQuickSelectors();
    renderBudget();
    renderChecklist("shabbat", "checklist-shabbat", "shabbat-count");
    renderChecklist("timeline", "checklist-timeline", "timeline-count");
    renderKosherLinks();
    renderPackingList();
  }

  function wireGlobalEvents() {
    const themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        applyTheme(next);
        try {
          localStorage.setItem(THEME_KEY, next);
        } catch {
          // Ignore storage errors
        }
      });
    }

    document.getElementById("modal-close-btn").addEventListener("click", closeModal);
    document.getElementById("detail-modal-backdrop").addEventListener("click", (e) => {
      if (e.target.id === "detail-modal-backdrop") closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && activeModalBookingId) closeModal();
    });

    document.getElementById("expand-all-days").addEventListener("click", () => {
      DATA.itinerary.forEach((d) => { state.expandedDays[d.dayNum] = true; });
      saveState();
      renderItinerary();
    });

    document.getElementById("collapse-all-days").addEventListener("click", () => {
      DATA.itinerary.forEach((d) => { state.expandedDays[d.dayNum] = false; });
      saveState();
      renderItinerary();
    });

    document.getElementById("expand-all-packing").addEventListener("click", () => {
      DATA.packingGroups.forEach((g) => { state.expandedPacking[g.id] = true; });
      saveState();
      renderPackingList();
    });

    document.getElementById("collapse-all-packing").addEventListener("click", () => {
      DATA.packingGroups.forEach((g) => { state.expandedPacking[g.id] = false; });
      saveState();
      renderPackingList();
    });

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSwapTab = btn.dataset.tab;
        renderSwapsTab();
      });
    });

    document.getElementById("quick-flight-select").addEventListener("change", (e) => {
      state.selectedFlightId = e.target.value;
      saveState();
      refreshAll();
    });

    document.getElementById("export-state-btn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "switzerland-trip-2027-backup.json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast("Exported JSON backup.");
    });

    document.getElementById("reset-state-btn").addEventListener("click", () => {
      if (!confirm("Reset all saved booking statuses, notes, selections, and checkboxes?")) return;
      state = clone(DEFAULT_STATE);
      saveState();
      refreshAll();
      renderItinerary();
      renderSwapsTab();
      showToast("Reset to default trip plan.");
    });
  }

  function getPageFromHash() {
    const raw = (window.location.hash || "").replace(/^#/, "").trim().toLowerCase();
    const mapped = LEGACY_HASH_MAP[raw] || raw;
    return VALID_PAGES.includes(mapped) ? mapped : "bookings";
  }

  function navigateToPage(pageId, { updateHash = true } = {}) {
    const target = VALID_PAGES.includes(pageId) ? pageId : "bookings";
    document.querySelectorAll(".page-view[data-page]").forEach((section) => {
      section.classList.toggle("active", section.dataset.page === target);
    });
    document.querySelectorAll("[data-page-link]").forEach((link) => {
      link.classList.toggle("active", link.dataset.pageLink === target);
    });

    if (updateHash && window.location.hash !== `#${target}`) {
      history.pushState(null, "", `#${target}`);
    }

    window.scrollTo({ top: 0, behavior: "instant" });

    if (target === "map" && mapInstance) {
      setTimeout(() => {
        mapInstance.invalidateSize();
        fitVisibleMarkers();
      }, 60);
    }
  }

  function setupRouter() {
    document.querySelectorAll("[data-page-link]").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        navigateToPage(link.dataset.pageLink);
      });
    });

    window.addEventListener("hashchange", () => {
      navigateToPage(getPageFromHash(), { updateHash: false });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyTheme(loadInitialTheme());
    refreshAll();
    renderItinerary();
    renderSwapsTab();
    wireGlobalEvents();
    initMap();
    setupRouter();
    navigateToPage(getPageFromHash(), { updateHash: false });
  });
})();
