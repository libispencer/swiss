(function () {
  "use strict";

  const DATA = window.TRIP_DATA;
  const STORAGE_KEY = "switzerland_trip_2027_state_v1";

  const DEFAULT_STATE = {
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
    expandedDays: { 1: true },
    expandedPacking: { shabbat_gear: true, pantry_pack: true },
    _migratedNightsBooked: true
  };

  const VALID_PAGES = ["home", "bookings", "map", "itinerary", "budget", "pack"];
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
  let activePackingFilter = "all";
  let activeWebcamId = "first";
  let webcamLoaded = false;
  let activeItineraryView = "list";
  let activeItinFilter = "all";
  let splitMapInstance = null;
  let splitMarkersById = {};
  let convTargetCur = "ILS";
  let convReversed = false;
  let selectedCalDate = 6;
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
    return DATA.flightTiers[0];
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

  function getBudgetBuckets(calc) {
    const lodgingUsd = calc.b1Usd + calc.b2Usd;
    const flightsUsd = calc.flight.priceUsd + calc.flight.protectEstUsd;
    const transitLiftsUsd = calc.rows
      .filter((r) => /Half Fare|Trains|Lifts|Optional:/i.test(r.label))
      .reduce((s, r) => s + r.usd, 0);
    const otherUsd = Math.max(0, calc.total - lodgingUsd - flightsUsd - transitLiftsUsd);
    return [
      { key: "lodging", label: "Lodging", usd: lodgingUsd, color: "var(--cat-lodging)" },
      { key: "flights", label: "Flights", usd: flightsUsd, color: "var(--cat-flights)" },
      { key: "transit", label: "Transit & Lifts", usd: transitLiftsUsd, color: "var(--cat-transit)" },
      { key: "other", label: "Food, Ins & Misc", usd: otherUsd, color: "var(--cat-other)" }
    ];
  }

  function bucketColorForRow(label) {
    if (/Base 1|Base 2/i.test(label)) return "var(--cat-lodging)";
    if (/EL AL/i.test(label)) return "var(--cat-flights)";
    if (/Half Fare|Trains|Lifts|Optional:/i.test(label)) return "var(--cat-transit)";
    return "var(--cat-other)";
  }

  function getBookingStatus(bookingId) {
    const found = DATA.bookings.find((b) => b.id === bookingId);
    return (found && found.defaultStatus) || "Not Started";
  }

  function renderCountdown() {
    const numEl = document.getElementById("countdown-num");
    const unitEl = document.getElementById("countdown-unit");
    const subEl = document.getElementById("countdown-sub");
    const todayBtn = document.getElementById("home-today-btn");
    if (!numEl || !unitEl || !subEl) return;

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const start = new Date(2027, 5, 6); // Sun 6 Jun 2027
    const end = new Date(2027, 5, 15);  // Tue 15 Jun 2027

    if (today < start) {
      const days = Math.round((start - today) / 86400000);
      const weeks = Math.round(days / 7);
      numEl.textContent = String(days);
      unitEl.textContent = days === 1 ? "day to takeoff" : "days to takeoff";
      subEl.textContent = `~${weeks} weeks · Sun 6 Jun · LY347 07:50 TLV → ZRH`;
      if (todayBtn) todayBtn.hidden = true;
    } else if (today <= end) {
      const dayNum = Math.round((today - start) / 86400000) + 1;
      const day = DATA.itinerary.find((d) => d.dayNum === dayNum);
      numEl.textContent = `Day ${dayNum}`;
      unitEl.textContent = "of 10 · Live in Switzerland";
      subEl.textContent = day ? day.title : "6–15 June 2027";
      if (todayBtn) {
        todayBtn.hidden = false;
        todayBtn.dataset.todayDay = String(dayNum);
      }
    } else {
      numEl.textContent = "Done";
      unitEl.textContent = "6–15 June 2027";
      subEl.textContent = "10 days · 9 nights across Interlaken & Lucerne";
      if (todayBtn) todayBtn.hidden = true;
    }
  }

  function updateHomePackSummary() {
    const el = document.getElementById("home-pack-summary");
    const pctEl = document.getElementById("home-pack-pct");
    const ringEl = document.getElementById("home-pack-ring");
    if (!DATA.packingGroups || !DATA.checklists) return;
    let packTotal = 0;
    let packDone = 0;
    DATA.packingGroups.forEach((g) => {
      g.items.forEach((i) => {
        packTotal++;
        if (state.checks[i.id]) packDone++;
      });
    });
    const shabbatItems = DATA.checklists.shabbat || [];
    const shabbatDone = shabbatItems.filter((i) => !!state.checks[i.id]).length;
    if (el) el.textContent = `${packDone}/${packTotal} packed · ${shabbatDone}/${shabbatItems.length} Shabbat`;
    const packPct = packTotal ? Math.round((packDone / packTotal) * 100) : 0;
    if (pctEl) pctEl.textContent = `${packPct}%`;
    if (ringEl) {
      const circ = 2 * Math.PI * 11;
      ringEl.setAttribute("stroke-dashoffset", String((circ * (1 - packDone / (packTotal || 1))).toFixed(2)));
    }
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

    const readyCount = DATA.bookings.filter((b) => {
      const st = getBookingStatus(b.id);
      return st === "Booked" || st === "On Hold";
    }).length;
    const totalCount = DATA.bookings.length;
    const pct = totalCount ? readyCount / totalCount : 0;

    const progEl = document.getElementById("hero-progress");
    if (progEl) progEl.textContent = `${readyCount}/${totalCount}`;
    const bookingsBadge = document.getElementById("bookings-progress-badge");
    if (bookingsBadge) bookingsBadge.textContent = `${readyCount}/${totalCount} Booked`;
    const ringEl = document.getElementById("hero-ring-fill");
    if (ringEl) {
      const circ = 2 * Math.PI * 26; // 163.36
      ringEl.setAttribute("stroke-dashoffset", String((circ * (1 - pct)).toFixed(2)));
    }

    const homeCountEl = document.getElementById("home-readiness-count");
    if (homeCountEl) homeCountEl.textContent = `${readyCount} of ${totalCount}`;
    const homePctEl = document.getElementById("home-readiness-pct");
    if (homePctEl) homePctEl.textContent = `${Math.round(pct * 100)}%`;

    const orderedBookings = [...DATA.bookings].sort((a, b) => {
      const aDone = getBookingStatus(a.id) === "Booked" || getBookingStatus(a.id) === "On Hold" ? 0 : 1;
      const bDone = getBookingStatus(b.id) === "Booked" || getBookingStatus(b.id) === "On Hold" ? 0 : 1;
      return aDone - bDone;
    });

    const segsEl = document.getElementById("home-milestone-segs");
    if (segsEl) {
      segsEl.setAttribute("aria-valuenow", String(readyCount));
      segsEl.setAttribute("aria-valuemax", String(totalCount));
      segsEl.innerHTML = orderedBookings
        .map((b) => {
          const st = getBookingStatus(b.id);
          const done = st === "Booked" || st === "On Hold";
          return `<button type="button" class="milestone-seg ${done ? "is-done" : ""}" data-open-milestone="${escapeHtml(b.id)}" title="${escapeHtml(b.title)} — ${escapeHtml(st)}" aria-label="${escapeHtml(b.title)}: ${escapeHtml(st)}"></button>`;
        })
        .join("");
      segsEl.querySelectorAll("[data-open-milestone]").forEach((btn) => {
        btn.addEventListener("click", () => openBookingModal(btn.dataset.openMilestone));
      });
    }

    const milestonesEl = document.getElementById("hero-milestones");
    if (milestonesEl) {
      const shortLabels = {
        flights: "Flights",
        insurance: "Insurance",
        base1: "Base 1",
        base2: "Base 2",
        half_fare: "Half Fare",
        spring_checks: "Spring"
      };
      milestonesEl.innerHTML = orderedBookings
        .map((b) => {
          const st = getBookingStatus(b.id);
          const done = st === "Booked" || st === "On Hold";
          return `<button type="button" class="milestone-chip ${done ? "done" : ""}" data-open-milestone="${escapeHtml(b.id)}">
            <span>${done ? "✓" : "○"}</span>${escapeHtml(shortLabels[b.id] || b.category)}
          </button>`;
        })
        .join("");
      milestonesEl.querySelectorAll("[data-open-milestone]").forEach((btn) => {
        btn.addEventListener("click", () => openBookingModal(btn.dataset.openMilestone));
      });
    }

    const heroTotal = document.getElementById("hero-budget-total");
    if (heroTotal) heroTotal.textContent = fmtUsd(calc.total);
    const heroLeft = document.getElementById("hero-budget-left");
    const homeBudgetIcon = document.getElementById("home-budget-icon");
    if (heroLeft) {
      if (calc.remaining >= 0) {
        heroLeft.textContent = `+${fmtUsd(calc.remaining)} buffer`;
        heroLeft.className = calc.remaining < 180 ? "at-kpi-meta is-warn" : "at-kpi-meta is-ok";
      } else {
        heroLeft.textContent = `-${fmtUsd(Math.abs(calc.remaining))} over`;
        heroLeft.className = "at-kpi-meta is-over";
      }
    }
    const heroMiniBar = document.getElementById("hero-budget-mini-bar");
    if (heroMiniBar && calc.total > 0) {
      const buckets = getBudgetBuckets(calc);
      heroMiniBar.innerHTML = buckets
        .map((b) => `<div class="breakdown-seg" style="width:${((b.usd / calc.total) * 100).toFixed(1)}%;background:${b.color};"></div>`)
        .join("");
    }
  }

  function renderBookings() {
    const grid = document.getElementById("bookings-grid");
    const calc = calculateBudget();

    const icons = {
      insurance: `<svg viewBox="0 0 24 24"><path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>`,
      half_fare: `<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 10h16M8 15h4"/></svg>`,
      spring_checks: `<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16M9 15l2 2 4-4"/></svg>`
    };

    grid.innerHTML = DATA.bookings
      .map((b) => {
        const status = getBookingStatus(b.id);
        const meta = { status, confirmation: "" };

        if (b.id === "flights") {
          const priceText = fmtUsd(calc.flight.priceUsd + calc.flight.protectEstUsd);
          return `
            <button class="booking-card boarding-pass-card" type="button" data-booking-id="flights">
              <div class="booking-card-top">
                <span class="booking-category">Flights · EL AL Nonstop</span>
                <span class="badge ${statusBadgeClass(meta.status)}">${escapeHtml(meta.status)}</span>
              </div>
              <div class="flight-legs">
                <div class="flight-leg-row">
                  <div class="leg-endpoint"><strong>TLV</strong><small>07:50</small></div>
                  <div class="leg-mid"><span>LY347 · Sun 6 Jun</span><div class="leg-line"><i>✈</i></div></div>
                  <div class="leg-endpoint right"><strong>ZRH</strong><small>11:15</small></div>
                </div>
                <div class="flight-leg-row">
                  <div class="leg-endpoint"><strong>ZRH</strong><small>12:30</small></div>
                  <div class="leg-mid"><span>LY348 · Tue 15 Jun</span><div class="leg-line"><i>✈</i></div></div>
                  <div class="leg-endpoint right"><strong>TLV</strong><small>17:25</small></div>
                </div>
              </div>
              <div class="ticket-divider" aria-hidden="true"></div>
              <div class="booking-card-foot">
                <div class="ticket-foot-meta">
                  <span class="badge badge-info">${escapeHtml(calc.flight.name)}</span>
                  <span class="booking-deadline">${escapeHtml(b.deadline)}</span>
                </div>
                <div class="foot-right-group">
                  <span class="booking-price">${escapeHtml(priceText)}</span>
                  <span class="card-arrow-btn" aria-hidden="true">↗</span>
                </div>
              </div>
            </button>
          `;
        }

        if (b.id === "base1" || b.id === "base2") {
          const opt = b.id === "base1" ? calc.b1 : calc.b2;
          const usd = b.id === "base1" ? calc.b1Usd : calc.b2Usd;
          const nights = b.id === "base1" ? "4N" : "5N";
          const dates = b.id === "base1" ? "Sun 6 – Thu 10 Jun" : "Thu 10 – Tue 15 Jun";
          return `
            <button class="booking-card stay-key-card" type="button" data-booking-id="${escapeHtml(b.id)}">
              <div class="at-photo-frame stay-photo-wrap">
                ${opt.photo ? `<img src="${escapeHtml(opt.photo)}" alt="${escapeHtml(opt.name)}" loading="lazy" decoding="async" onerror="this.style.display='none'" />` : ""}
                <span class="at-photo-badge ${meta.status === "Booked" ? "is-booked" : ""}">${meta.status === "Booked" ? "✓ Booked" : escapeHtml(meta.status)} · ${nights}</span>
              </div>
              <div class="booking-card-top">
                <span class="booking-category">${escapeHtml(b.category)}</span>
                <span class="price-sub">${escapeHtml(opt.platform)}</span>
              </div>
              <h3>${escapeHtml(opt.name)}</h3>
              <p class="booking-subtitle">${escapeHtml(opt.area)} · ${dates}</p>
              <div class="stay-date-strip">
                <span class="booking-deadline">${escapeHtml(opt.cancelDeadline)}</span>
              </div>
              <div class="booking-card-foot">
                <span class="booking-price">CHF ${opt.priceChf.toLocaleString("en-US")} <small class="price-sub">~${fmtUsd(usd)}</small></span>
                <span class="card-arrow-btn" aria-hidden="true">↗</span>
              </div>
            </button>
          `;
        }

        const priceText =
          b.id === "insurance" ? "Est. $150–$250" : b.id === "half_fare" ? "CHF 300 (~$345)" : "Pay on day";
        const isSpring = b.id === "spring_checks";
        return `
          <button class="booking-card utility-card ${isSpring ? "spring-bar-card" : ""}" type="button" data-booking-id="${escapeHtml(b.id)}">
            <div class="booking-card-top">
              <div class="utility-icon-wrap">
                <span class="utility-icon" aria-hidden="true">${icons[b.id] || ""}</span>
                <span class="booking-category">${escapeHtml(b.category)}</span>
              </div>
              <span class="badge ${statusBadgeClass(meta.status)}">${escapeHtml(meta.status)}</span>
            </div>
            <h3>${escapeHtml(b.title)}</h3>
            <p class="booking-subtitle">${escapeHtml(b.subtitle)}</p>
            <div class="booking-meta">
              <span class="booking-deadline">${escapeHtml(b.deadline)}</span>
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

  function resetModalHero() {
    const modal = document.querySelector("#detail-modal-backdrop .modal");
    const hero = document.getElementById("modal-hero");
    if (modal) modal.classList.remove("is-hero-modal");
    if (hero) {
      hero.hidden = true;
      hero.innerHTML = "";
    }
  }

  function buildConditionsHtml(day) {
    return `
      <div class="at-conditions-grid">
        <div class="at-condition-item">
          <span class="at-cond-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="14" rx="3"/><path d="M4 11h16M8 21l2-4M16 21l-2-4M8 14h.01M16 14h.01"/></svg>
          </span>
          <div>
            <span class="at-cond-label">Transit Route</span>
            <p>${escapeHtml(day.transit)}</p>
          </div>
        </div>
        <div class="at-condition-item">
          <span class="at-cond-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
          </span>
          <div>
            <span class="at-cond-label">Cost Breakdown</span>
            <p>${escapeHtml(day.costEst)}</p>
          </div>
        </div>
        <div class="at-condition-item">
          <span class="at-cond-icon is-amber" aria-hidden="true">
            <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
          </span>
          <div>
            <span class="at-cond-label">Weather &amp; Tip</span>
            <p>${escapeHtml(day.weatherNote)}</p>
          </div>
        </div>
      </div>
    `;
  }

  function buildRouteTimelineHtml(highlights) {
    return `
      <ol class="at-route-timeline">
        ${highlights
          .map(
            (h, idx) => `<li><span class="at-route-node">${idx + 1}</span><p>${escapeHtml(h)}</p></li>`
          )
          .join("")}
      </ol>
    `;
  }

  function openDayModal(dayNum) {
    const day = DATA.itinerary.find((d) => d.dayNum === dayNum);
    if (!day) return;
    activeModalBookingId = null;

    const modal = document.querySelector("#detail-modal-backdrop .modal");
    const hero = document.getElementById("modal-hero");
    const body = document.getElementById("modal-body");
    const isFlex = [2, 3, 4, 8, 9].includes(day.dayNum);
    const holidayLabel = day.dayNum === 6 ? "Shavuot" : day.dayNum === 7 ? "Shabbat" : "";

    resetModalHero();
    if (modal) modal.classList.add("is-hero-modal");
    if (hero) {
      hero.hidden = false;
      hero.innerHTML = `
        ${day.photo ? `<img src="${escapeHtml(day.photo)}" alt="${escapeHtml(day.title)}" onerror="this.style.display='none'" />` : ""}
        <div class="modal-hero-scrim" aria-hidden="true"></div>
        <button class="modal-hero-close" type="button" data-close-modal aria-label="Close modal">×</button>
        <div class="modal-hero-pills">
          <span class="at-hero-chip is-solid">${escapeHtml(day.weekday)} · ${escapeHtml(day.dateLabel)}</span>
          ${day.pace ? `<span class="at-hero-chip">${escapeHtml(day.pace)}</span>` : ""}
          ${isFlex ? `<span class="at-hero-chip">Weather-Flex</span>` : ""}
          ${holidayLabel ? `<span class="at-hero-chip">${holidayLabel}</span>` : ""}
        </div>
      `;
      hero.querySelector("[data-close-modal]").addEventListener("click", closeModal);
    }

    document.getElementById("modal-title").textContent = day.title;

    body.innerHTML = `
      <div class="at-detail-head">
        <div>
          <span class="at-detail-eyebrow">${escapeHtml(day.base)}</span>
          <h2 class="at-detail-title">${escapeHtml(day.title)}</h2>
          <p class="at-detail-sub">${escapeHtml(day.summary)}</p>
        </div>
      </div>

      <div class="at-detail-stats">
        <div><span>Pace</span><strong>${escapeHtml(day.pace || "Flexible")}</strong></div>
        <div><span>Transit</span><strong>${escapeHtml(day.transitShort || "Rail")}</strong></div>
        <div><span>Est. Cost</span><strong>${escapeHtml(day.costShort || "Varies")}</strong></div>
        <div><span>Peak</span><strong>${escapeHtml(day.elevation || "—")}</strong></div>
      </div>

      ${buildConditionsHtml(day)}

      <div class="at-detail-section">
        <h4>Route &amp; Plan</h4>
        ${buildRouteTimelineHtml(day.highlights)}
      </div>

      <div class="at-detail-actions">
        <button class="btn btn-primary" type="button" id="modal-open-itin-btn">Open in Full Itinerary</button>
        <button class="btn btn-secondary" type="button" id="modal-show-map-btn">Show on Map</button>
        ${(day.links || [])
          .map((l) => `<a class="btn btn-glacier" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} ↗</a>`)
          .join("")}
      </div>
    `;

    const itinBtn = document.getElementById("modal-open-itin-btn");
    if (itinBtn) {
      itinBtn.addEventListener("click", () => {
        closeModal();
        activeItinFilter = "all";
        document.querySelectorAll("[data-itin-filter]").forEach((b) => {
          b.classList.toggle("active", b.dataset.itinFilter === "all");
        });
        state.expandedDays[day.dayNum] = true;
        saveState();
        renderItinerary();
        navigateToPage("itinerary");
        setItineraryView("list");
        setTimeout(() => {
          const card = document.querySelector(`.day-card[data-day="${day.dayNum}"]`);
          if (card) card.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60);
      });
    }

    const mapBtn = document.getElementById("modal-show-map-btn");
    if (mapBtn) {
      mapBtn.addEventListener("click", () => {
        closeModal();
        focusPinOnMap(day.mapPinId);
      });
    }

    document.getElementById("detail-modal-backdrop").hidden = false;
    document.body.style.overflow = "hidden";
  }

  function openBookingModal(bookingId) {
    activeModalBookingId = bookingId;
    const booking = DATA.bookings.find((b) => b.id === bookingId);
    if (!booking) return;

    resetModalHero();
    const status = getBookingStatus(bookingId);
    document.getElementById("modal-category-badge").textContent = booking.category;
    document.getElementById("modal-title").textContent = booking.title;

    // AllTrails Photo-Hero Lodge Detail Sheet
    if (bookingId === "base1" || bookingId === "base2") {
      const opt = bookingId === "base1" ? getSelectedBase1() : getSelectedBase2();
      const usd = chfToUsd(opt.priceChf);
      const nightsLabel = bookingId === "base1" ? "4 Nights" : "5 Nights";
      const nightsShort = bookingId === "base1" ? "4N" : "5N";
      const datesLabel = bookingId === "base1" ? "Sun 6 – Thu 10 Jun 2027" : "Thu 10 – Tue 15 Jun 2027";
      const cancelShort = String(opt.cancelDeadline || "").replace("Free cancel ", "");
      const pinId = bookingId === "base1" ? "interlaken" : "lucerne";

      const modal = document.querySelector("#detail-modal-backdrop .modal");
      const hero = document.getElementById("modal-hero");
      const body = document.getElementById("modal-body");

      if (modal) modal.classList.add("is-hero-modal");
      if (hero) {
        hero.hidden = false;
        hero.innerHTML = `
          ${opt.photo ? `<img src="${escapeHtml(opt.photo)}" alt="${escapeHtml(opt.name)}" onerror="this.style.display='none'" />` : ""}
          <div class="modal-hero-scrim" aria-hidden="true"></div>
          <button class="modal-hero-close" type="button" data-close-modal aria-label="Close modal">×</button>
          <div class="modal-hero-pills">
            <span class="at-hero-chip is-booked">✓ ${escapeHtml(status)} · ${nightsLabel}</span>
            <span class="at-hero-chip">★ ${escapeHtml(opt.rating.split(" (")[0])}</span>
          </div>
        `;
        hero.querySelector("[data-close-modal]").addEventListener("click", closeModal);
      }

      body.innerHTML = `
        <div class="at-detail-head is-split">
          <div>
            <span class="at-detail-eyebrow">${escapeHtml(booking.category)} · ${datesLabel}</span>
            <h2 class="at-detail-title">${escapeHtml(opt.name)}</h2>
            <p class="at-detail-sub">${escapeHtml(opt.area)} · ${escapeHtml(opt.rating)}</p>
          </div>
          <div class="at-detail-price">
            <strong>CHF ${opt.priceChf.toLocaleString("en-US")}</strong>
            <span>~${fmtUsd(usd)} total</span>
          </div>
        </div>

        <div class="at-detail-stats">
          <div><span>Stay</span><strong>${nightsShort}</strong></div>
          <div><span>Total</span><strong>CHF ${opt.priceChf.toLocaleString("en-US")}</strong></div>
          <div><span>Platform</span><strong>${escapeHtml(opt.platform.split(" (")[0])}</strong></div>
          <div><span>Free Cancel</span><strong>${escapeHtml(cancelShort || opt.cancelDeadline)}</strong></div>
        </div>

        <div class="at-detail-section">
          <h4>Stay Details</h4>
          <div class="at-spec-list">
            <div class="at-spec-row">
              <span class="at-cond-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M2 18v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5M2 14h20M6 11V8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3"/></svg>
              </span>
              <div><span>Bed &amp; Bath</span><strong>${escapeHtml(opt.bed)} · ${escapeHtml(opt.bathroom)}</strong></div>
            </div>
            <div class="at-spec-row">
              <span class="at-cond-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M4 3h16v18H4zM4 9h16M8 6h.01M12 6h.01M8 15h8"/></svg>
              </span>
              <div><span>Kitchenette</span><strong>${escapeHtml(opt.kitchen)}</strong></div>
            </div>
            <div class="at-spec-row">
              <span class="at-cond-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24"><circle cx="8" cy="15" r="4"/><path d="M10.85 12.15L19 4M18 5l2 2M15 8l2 2"/></svg>
              </span>
              <div><span>Key &amp; Access</span><strong>${escapeHtml(opt.keyType)}</strong></div>
            </div>
            <div class="at-spec-row">
              <span class="at-cond-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg>
              </span>
              <div><span>Walk &amp; Transit</span><strong>${escapeHtml(opt.walkInfo)}</strong></div>
            </div>
          </div>
        </div>

        <div class="at-check-columns">
          <div>
            <h4>Highlights</h4>
            <ul class="at-check-list is-pros">
              ${(opt.pros || []).map((p) => `<li><span aria-hidden="true">✓</span>${escapeHtml(p)}</li>`).join("")}
            </ul>
          </div>
          <div>
            <h4>Good to Know</h4>
            <ul class="at-check-list is-cons">
              ${(opt.cons || []).map((c) => `<li><span aria-hidden="true">!</span>${escapeHtml(c)}</li>`).join("")}
            </ul>
          </div>
        </div>

        <div class="at-detail-actions">
          <a class="btn btn-primary" href="${escapeHtml(opt.url)}" target="_blank" rel="noopener noreferrer">Open Listing ↗</a>
          <button class="btn btn-secondary" type="button" id="modal-stay-map-btn">Show on Trip Map</button>
          ${opt.mapsUrl ? `<a class="btn btn-glacier" href="${escapeHtml(opt.mapsUrl)}" target="_blank" rel="noopener noreferrer">Google Maps ↗</a>` : ""}
        </div>
      `;

      const stayMapBtn = document.getElementById("modal-stay-map-btn");
      if (stayMapBtn) {
        stayMapBtn.addEventListener("click", () => {
          closeModal();
          focusPinOnMap(pinId);
        });
      }

      document.getElementById("detail-modal-backdrop").hidden = false;
      document.body.style.overflow = "hidden";
      return;
    }

    let optionsHtml = "";

    if (bookingId === "flights") {
      const tier = getSelectedFlight();
      optionsHtml = `
        <div class="modal-section">
          <h4>Selected Flight Plan (2 Adults, LY347 / LY348)</h4>
          <div class="option-list">
            <div class="option-item active-option">
              <div class="option-head">
                <h5 class="option-title">${escapeHtml(tier.name)} <span class="badge badge-success">Locked</span></h5>
                <span class="option-price">${fmtUsd(tier.priceUsd)}${tier.protectEstUsd ? ` + ~${fmtUsd(tier.protectEstUsd)} Protect` : ""}</span>
              </div>
              <p class="option-specs">${escapeHtml(tier.summary)}</p>
              ${tier.referenceNote ? `<p class="option-specs" style="margin-top:6px;color:var(--text-muted);font-size:0.8rem;">${escapeHtml(tier.referenceNote)}</p>` : ""}
              <div class="pros-cons">
                <div class="pros-box"><strong>Pros:</strong> ${tier.pros.map(escapeHtml).join(" · ")}</div>
                <div class="cons-box"><strong>Watch:</strong> ${tier.cons.map(escapeHtml).join(" · ")}</div>
              </div>
              <div class="option-actions">
                <a class="btn btn-sm btn-glacier" href="${escapeHtml(tier.url)}" target="_blank" rel="noopener noreferrer">Open EL AL ↗</a>
              </div>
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
        <div class="card-header-row" style="margin-bottom:0;">
          <span class="badge ${statusBadgeClass(status)}">${escapeHtml(status)}</span>
          <span class="booking-deadline" style="font-size:0.8rem;">${escapeHtml(booking.deadline)}</span>
        </div>
        <p style="margin:8px 0 0;font-size:0.82rem;color:var(--text-muted);">${escapeHtml(booking.summaryMeta)}</p>
      </div>
      ${optionsHtml}
      ${messageHtml}
      ${linksHtml}
    `;

    // Wire copy message button
    const copyBtn = document.getElementById("copy-host-msg-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        copyText(booking.hostMessage);
      });
    }

    // Wire option selectors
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
    resetModalHero();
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

    const countPill = document.getElementById("map-pin-count");
    if (countPill) {
      countPill.textContent = `${filtered.length} ${filtered.length === 1 ? "pin" : "pins"} · Rail loop`;
    }

    const chipsEl = document.getElementById("map-pin-chips");
    if (chipsEl) {
      chipsEl.innerHTML = filtered
        .map(
          (loc) => `<button type="button" class="map-pin-chip" data-jump-pin="${escapeHtml(loc.id)}">
            <span class="pin-chip-dot dot-${escapeHtml(loc.group)}"></span>${escapeHtml(loc.name.split(" (")[0])}
          </button>`
        )
        .join("");
      chipsEl.querySelectorAll("[data-jump-pin]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const m = markersById[btn.dataset.jumpPin];
          if (m && mapInstance) {
            mapInstance.setView(m.getLatLng(), 12, { animate: true });
            m.openPopup();
          }
        });
      });
    }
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
    const filterMatch = (d) => {
      if (activeItinFilter === "base1") return d.dayNum <= 4;
      if (activeItinFilter === "base2") return d.dayNum >= 5;
      if (activeItinFilter === "flex") return [2, 3, 4, 8, 9].includes(d.dayNum);
      return true;
    };

    const chapters = [
      {
        title: "Interlaken & Bernese Oberland",
        meta: "Sun 6 – Wed 9 June · Studio Regina",
        days: DATA.itinerary.filter((d) => d.dayNum <= 4 && filterMatch(d))
      },
      {
        title: "Lucerne & Central Alps",
        meta: "Thu 10 – Tue 15 June · Appartements Hofquartier",
        days: DATA.itinerary.filter((d) => d.dayNum >= 5 && filterMatch(d))
      }
    ].filter((ch) => ch.days.length > 0);

    const renderDayCard = (day) => {
      const isOpen = !!state.expandedDays[day.dayNum];
      const holidayLabel = day.dayNum === 6 ? "Shavuot" : day.dayNum === 7 ? "Shabbat" : "";
      const isFlex = [2, 3, 4, 8, 9].includes(day.dayNum);

      return `
        <article class="day-card ${isOpen ? "open" : ""}" data-day="${day.dayNum}" data-map-pin="${escapeHtml(day.mapPinId || "")}">
          <button class="day-card-main day-header" type="button" aria-expanded="${isOpen}">
            <div class="day-photo-wrap">
              ${day.photo ? `<img src="${escapeHtml(day.photo)}" alt="${escapeHtml(day.title)}" loading="lazy" decoding="async" onerror="this.style.display='none'" />` : ""}
              <span class="day-photo-date">${escapeHtml(day.dateLabel)}</span>
            </div>
            <div class="day-card-info">
              <div class="day-info-top">
                <div class="day-tags-row">
                  <span class="badge badge-neutral">${escapeHtml(day.weekday)}</span>
                  ${day.cardType === "travel" ? '<span class="badge badge-pine">Transit</span>' : ""}
                  ${holidayLabel ? `<span class="badge badge-purple">${holidayLabel}</span>` : ""}
                  ${isFlex ? '<span class="badge badge-info">Weather-Flex</span>' : ""}
                </div>
                <span class="day-toggle-pill" aria-hidden="true">▾</span>
              </div>
              <h3>${escapeHtml(day.title)}</h3>
              <p class="day-card-summary">${escapeHtml(day.summary)}</p>
              <div class="day-stat-strip">
                <div class="day-stat-item"><span>Pace</span><strong>${escapeHtml(day.pace || "Flexible")}</strong></div>
                <div class="day-stat-item"><span>Transit</span><strong>${escapeHtml(day.transitShort || "Rail")}</strong></div>
                <div class="day-stat-item"><span>Cost</span><strong>${escapeHtml(day.costShort || "Varies")}</strong></div>
                <div class="day-stat-item"><span>Peak</span><strong>${escapeHtml(day.elevation || "—")}</strong></div>
              </div>
            </div>
          </button>
          <div class="day-body">
            ${buildConditionsHtml(day)}
            <div class="at-detail-section">
              <h4>Route &amp; Plan</h4>
              ${buildRouteTimelineHtml(day.highlights)}
            </div>
            <div class="at-detail-actions">
              <button class="btn btn-sm btn-primary" type="button" data-show-pin="${escapeHtml(day.mapPinId)}">Show on Map</button>
              ${day.links
                .map((l) => `<a class="btn btn-sm btn-glacier" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} ↗</a>`)
                .join("")}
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
                      <button class="btn btn-sm btn-secondary" type="button" data-toggle-minimap="${day.dayNum}">Show Walking Mini-Map</button>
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
    };

    container.innerHTML = chapters
      .map(
        (ch) => `
        <section class="itinerary-chapter">
          <div class="chapter-head">
            <h3>${escapeHtml(ch.title)}</h3>
            <span>${escapeHtml(ch.meta)}</span>
          </div>
          <div class="chapter-days-stack">
            ${ch.days.map(renderDayCard).join("")}
          </div>
        </section>
      `
      )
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
        if (nowOpen && activeItineraryView === "split" && card.dataset.mapPin) {
          focusSplitMapPin(card.dataset.mapPin);
        }
      });
    });

    container.querySelectorAll(".day-card").forEach((card) => {
      card.addEventListener("mouseenter", () => {
        if (activeItineraryView === "split" && card.dataset.mapPin) {
          focusSplitMapPin(card.dataset.mapPin);
        }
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
        btn.textContent = willShow ? "Hide Walking Mini-Map" : "Show Walking Mini-Map";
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

  function renderBudget() {
    const calc = calculateBudget();
    const ledger = document.getElementById("budget-ledger");
    if (ledger) {
      ledger.innerHTML = calc.rows
        .map((r) => {
          const color = bucketColorForRow(r.label);
          return `
            <div class="ledger-row">
              <i class="ledger-dot" style="background:${color};"></i>
              <div class="ledger-main">
                <div class="ledger-title-line">
                  <strong>${escapeHtml(r.label)}</strong>
                  <span class="ledger-usd">${fmtUsd(r.usd)}</span>
                </div>
                <small>${escapeHtml(r.note)}</small>
              </div>
            </div>
          `;
        })
        .join("");
    }

    const totalCell = document.getElementById("budget-total-cell");
    if (totalCell) totalCell.textContent = fmtUsd(calc.total);
    const remCell = document.getElementById("budget-remaining-cell");
    const remPill = document.getElementById("budget-remaining-pill");
    const badge = document.getElementById("budget-status-badge");
    const fill = document.getElementById("budget-bar-fill");
    const pctNum = Math.round((calc.total / DATA.meta.budgetCap) * 100);
    const pct = Math.min(100, (calc.total / DATA.meta.budgetCap) * 100);
    fill.style.width = `${pct.toFixed(1)}%`;
    fill.classList.remove("near-cap", "over-cap");

    if (calc.remaining >= 0) {
      if (remCell) remCell.textContent = `+${fmtUsd(calc.remaining)} buffer`;
      if (remPill) remPill.classList.remove("over");
      badge.textContent = `${fmtUsd(calc.remaining)} under ${fmtUsd(DATA.meta.budgetCap)} cap`;
      badge.className = calc.remaining < 180 ? "badge badge-warn" : "badge badge-success";
      if (calc.remaining < 180) fill.classList.add("near-cap");
    } else {
      if (remCell) remCell.textContent = `-${fmtUsd(Math.abs(calc.remaining))} over`;
      if (remPill) remPill.classList.add("over");
      badge.textContent = `${fmtUsd(Math.abs(calc.remaining))} over ${fmtUsd(DATA.meta.budgetCap)} cap`;
      badge.className = "badge badge-danger";
      fill.classList.add("over-cap");
    }

    document.getElementById("budget-bar-spent").textContent = `${fmtUsd(calc.total)} estimated (${pctNum}%)`;
    const bigNum = document.getElementById("budget-big-total");
    if (bigNum) bigNum.textContent = fmtUsd(calc.total);

    const donutPct = document.getElementById("budget-donut-pct");
    if (donutPct) donutPct.textContent = `${pctNum}%`;

    const buckets = getBudgetBuckets(calc);
    const donutSvg = document.getElementById("budget-donut-svg");
    if (donutSvg && calc.total > 0) {
      const r = 46;
      const circ = 2 * Math.PI * r; // 289.03
      const gap = 4;
      let offset = 0;
      const arcs = buckets
        .map((b) => {
          const frac = b.usd / calc.total;
          const len = Math.max(0, frac * circ - gap);
          const dashOffset = -offset;
          offset += frac * circ;
          return `<circle cx="60" cy="60" r="${r}" fill="none" stroke="${b.color}" stroke-width="11" stroke-linecap="round" stroke-dasharray="${len.toFixed(2)} ${circ.toFixed(2)}" stroke-dashoffset="${dashOffset.toFixed(2)}" />`;
        })
        .join("");
      donutSvg.innerHTML = `<circle cx="60" cy="60" r="${r}" fill="none" stroke="var(--surface-alt)" stroke-width="11" />${arcs}`;
    }

    const breakdownLegend = document.getElementById("budget-breakdown-legend");
    if (breakdownLegend && calc.total > 0) {
      breakdownLegend.innerHTML = buckets
        .map((b) => `<span><i style="background:${b.color};"></i>${escapeHtml(b.label)} <strong>${Math.round((b.usd / calc.total) * 100)}%</strong></span>`)
        .join("");
    }
  }

  // Checklists (Custom Animated Check-Tiles)
  function renderChecklist(key, containerId, countId) {
    const items = DATA.checklists[key];
    const container = document.getElementById(containerId);
    let done = 0;

    container.innerHTML = items
      .map((item) => {
        const checked = !!state.checks[item.id];
        if (checked) done++;
        return `
          <label class="check-tile ${checked ? "checked" : ""}">
            <input type="checkbox" data-check-id="${escapeHtml(item.id)}" ${checked ? "checked" : ""} />
            <span class="check-circle" aria-hidden="true">✓</span>
            <span class="check-text">${escapeHtml(item.label)}</span>
          </label>
        `;
      })
      .join("");

    document.getElementById(countId).textContent = `${done}/${items.length}`;
    const bar = document.getElementById(`${key}-progress`);
    if (bar) bar.style.width = `${Math.round((done / items.length) * 100)}%`;

    container.querySelectorAll("[data-check-id]").forEach((cb) => {
      cb.addEventListener("change", () => {
        state.checks[cb.dataset.checkId] = cb.checked;
        saveState();
        renderChecklist(key, containerId, countId);
        updateHomePackSummary();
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

    const filterBar = document.getElementById("packing-filter-bar");
    if (filterBar) {
      const shortNames = {
        shabbat_gear: "Shabbat",
        pantry_pack: "Pantry",
        buy_local: "Buy Local",
        alpine_gear: "Alpine",
        docs_tech: "Docs"
      };
      filterBar.innerHTML =
        `<button type="button" class="tab-btn ${activePackingFilter === "all" ? "active" : ""}" data-pack-filter="all">All</button>` +
        DATA.packingGroups
          .map(
            (g) => `<button type="button" class="tab-btn ${activePackingFilter === g.id ? "active" : ""}" data-pack-filter="${escapeHtml(g.id)}">${escapeHtml(shortNames[g.id] || g.title)}</button>`
          )
          .join("");
      filterBar.querySelectorAll("[data-pack-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activePackingFilter = btn.dataset.packFilter;
          renderPackingList();
        });
      });
    }

    let totalItems = 0;
    let totalDone = 0;
    DATA.packingGroups.forEach((group) => {
      group.items.forEach((item) => {
        totalItems++;
        if (state.checks[item.id]) totalDone++;
      });
    });

    const visibleGroups =
      activePackingFilter === "all"
        ? DATA.packingGroups
        : DATA.packingGroups.filter((g) => g.id === activePackingFilter);

    container.innerHTML = visibleGroups
      .map((group) => {
        const isOpen = activePackingFilter !== "all" || !!state.expandedPacking[group.id];
        const doneInGroup = group.items.filter((i) => !!state.checks[i.id]).length;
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
                      <label class="check-tile ${checked ? "checked" : ""}">
                        <input type="checkbox" data-packing-check-id="${escapeHtml(item.id)}" ${checked ? "checked" : ""} />
                        <span class="check-circle" aria-hidden="true">✓</span>
                        <span class="check-text">${escapeHtml(item.label)}</span>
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
    const pct = totalItems ? Math.round((totalDone / totalItems) * 100) : 0;
    const pPct = document.getElementById("packing-ring-pct");
    if (pPct) pPct.textContent = `${pct}%`;
    const pRing = document.getElementById("packing-ring-svg");
    if (pRing) {
      const circ = 2 * Math.PI * 26;
      pRing.setAttribute("stroke-dashoffset", String((circ * (1 - pct / 100)).toFixed(2)));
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
        updateHomePackSummary();
      });
    });
  }

  function renderWebcams() {
    const tabsEl = document.getElementById("webcam-tabs");
    const stageEl = document.getElementById("webcam-stage");
    const metaEl = document.getElementById("webcam-meta");
    const extEl = document.getElementById("webcam-external-link");
    if (!tabsEl || !stageEl || !DATA.webcams || !DATA.webcams.length) return;

    const cam = DATA.webcams.find((w) => w.id === activeWebcamId) || DATA.webcams[0];
    if (metaEl) metaEl.textContent = `${cam.elevation} · ${cam.note}`;
    if (extEl) extEl.href = cam.openUrl;

    tabsEl.innerHTML = DATA.webcams
      .map(
        (w) => `<button type="button" class="tab-btn ${w.id === cam.id ? "active" : ""}" role="tab" aria-selected="${w.id === cam.id}" data-webcam-id="${escapeHtml(w.id)}">${escapeHtml(w.label)}</button>`
      )
      .join("");

    tabsEl.querySelectorAll("[data-webcam-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeWebcamId = btn.dataset.webcamId;
        webcamLoaded = true;
        renderWebcams();
      });
    });

    if (!webcamLoaded) {
      stageEl.classList.add("is-idle");
      stageEl.innerHTML = `
        <div class="webcam-placeholder">
          <div class="webcam-placeholder-copy">
            <strong>${escapeHtml(cam.label)}</strong>
            <span>${escapeHtml(cam.elevation)} · Tap to load live feed.</span>
          </div>
          <button type="button" class="btn btn-sm btn-primary" id="load-webcam-btn">Load Live Cam</button>
        </div>
      `;
      const loadBtn = document.getElementById("load-webcam-btn");
      if (loadBtn) {
        loadBtn.addEventListener("click", () => {
          webcamLoaded = true;
          renderWebcams();
        });
      }
      return;
    }

    stageEl.classList.remove("is-idle");
    stageEl.innerHTML = `<iframe
      src="${escapeHtml(cam.embedUrl)}"
      title="${escapeHtml(cam.label)} live webcam"
      loading="lazy"
      allowfullscreen
      referrerpolicy="no-referrer-when-downgrade"
    ></iframe>`;
  }

  function refreshAll() {
    renderCountdown();
    renderHeaderAndHero();
    renderBookings();
    renderBudget();
    renderChecklist("shabbat", "checklist-shabbat", "shabbat-count");
    renderChecklist("timeline", "checklist-timeline", "timeline-count");
    renderKosherLinks();
    renderPackingList();
    updateHomePackSummary();
    renderWebcams();
  }

  function initSplitMap() {
    if (!window.L) return;
    const host = document.getElementById("itinerary-split-map");
    if (!host) return;
    if (splitMapInstance) {
      setTimeout(() => splitMapInstance.invalidateSize(), 60);
      return;
    }

    splitMapInstance = L.map("itinerary-split-map", { scrollWheelZoom: false }).setView([46.88, 8.2], 9);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap",
      maxZoom: 18
    }).addTo(splitMapInstance);

    L.polyline(DATA.routePolyline, { color: "#1f4430", weight: 4, opacity: 0.85 }).addTo(splitMapInstance);
    L.polyline(DATA.returnPolyline, { color: "#2b5f7a", weight: 3, opacity: 0.75, dashArray: "7, 7" }).addTo(splitMapInstance);

    const group = L.featureGroup();
    splitMarkersById = {};
    DATA.locations.forEach((loc) => {
      const m = L.marker(loc.coords, { icon: makePinIcon(loc.group, loc.badge) }).bindPopup(`
        <div>
          <h4 class="popup-title">${escapeHtml(loc.name)}</h4>
          <p class="popup-meta">${escapeHtml(loc.day)}</p>
          <p class="popup-desc" style="margin-bottom:0;">${escapeHtml(loc.desc)}</p>
        </div>
      `);
      m.addTo(group);
      splitMarkersById[loc.id] = m;
    });
    group.addTo(splitMapInstance);
    setTimeout(() => {
      splitMapInstance.invalidateSize();
      splitMapInstance.fitBounds(group.getBounds().pad(0.15));
    }, 80);
  }

  function focusSplitMapPin(pinId) {
    if (!splitMapInstance || !splitMarkersById[pinId]) return;
    const m = splitMarkersById[pinId];
    splitMapInstance.setView(m.getLatLng(), 11, { animate: true });
    m.openPopup();
  }

  function weatherEmoji(code) {
    if (code === 0 || code === 1) return "☀";
    if (code === 2 || code === 3) return "⛅";
    if (code >= 45 && code <= 48) return "🌫";
    if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return "🌧";
    if (code >= 71 && code <= 77) return "❄";
    if (code >= 95) return "⛈";
    return "⛅";
  }

  function fetchLiveWeather() {
    const items = [
      { id: "weather-interlaken", label: "Interlaken", lat: 46.6863, lon: 7.8632, fallback: "18°" },
      { id: "weather-lucerne", label: "Lucerne", lat: 47.0502, lon: 8.3093, fallback: "20°" }
    ];
    items.forEach((loc) => {
      const el = document.getElementById(loc.id);
      if (!el) return;
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${loc.lat}&longitude=${loc.lon}&current=temperature_2m,weather_code&timezone=Europe%2FZurich`;
      fetch(url)
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (!data || !data.current) return;
          const temp = Math.round(data.current.temperature_2m);
          const icon = weatherEmoji(data.current.weather_code);
          el.innerHTML = `<span class="at-w-icon" aria-hidden="true">${icon}</span><span>${loc.label}</span><strong>${temp}°C</strong>`;
        })
        .catch(() => {
          // Leave clean placeholder if offline or blocked
        });
    });
  }

  function initConverter() {
    const input = document.getElementById("conv-input");
    const output = document.getElementById("conv-output");
    const fromLabel = document.getElementById("conv-from-label");
    const toLabel = document.getElementById("conv-to-label");
    const note = document.getElementById("conv-rate-note");
    const swapBtn = document.getElementById("conv-swap-btn");
    if (!input || !output) return;

    const getRate = () => (convTargetCur === "ILS" ? (DATA.meta.ilsRate || 3.865) : DATA.meta.fxRate);
    const getSym = (cur) => (cur === "ILS" ? "₪" : cur === "USD" ? "$" : "CHF ");

    const update = () => {
      const rate = getRate();
      const amount = parseFloat(input.value) || 0;
      const from = convReversed ? convTargetCur : "CHF";
      const to = convReversed ? "CHF" : convTargetCur;
      const converted = convReversed ? amount / rate : amount * rate;

      if (fromLabel) fromLabel.textContent = from;
      if (toLabel) toLabel.textContent = to;
      if (note) {
        note.textContent = convTargetCur === "ILS"
          ? `1 CHF ≈ ₪${rate.toFixed(2)} (mid-market ref)`
          : `1 CHF ≈ $${rate.toFixed(2)} (mid-market ref)`;
      }
      output.textContent = `${getSym(to)}${converted.toLocaleString("en-US", {
        minimumFractionDigits: converted < 1000 ? 2 : 0,
        maximumFractionDigits: converted < 1000 ? 2 : 0
      })}`;
      document.querySelectorAll("[data-conv-cur]").forEach((b) => {
        b.classList.toggle("active", b.dataset.convCur === convTargetCur);
      });
    };

    input.addEventListener("input", update);
    document.querySelectorAll("[data-conv-cur]").forEach((btn) => {
      btn.addEventListener("click", () => {
        convTargetCur = btn.dataset.convCur;
        update();
      });
    });
    if (swapBtn) {
      swapBtn.addEventListener("click", () => {
        convReversed = !convReversed;
        update();
      });
    }
    document.querySelectorAll("[data-conv-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        convReversed = false;
        input.value = btn.dataset.convPreset;
        update();
      });
    });

    update();
  }

  function renderHomeHighlights() {
    const grid = document.getElementById("home-highlights-grid");
    if (!grid) return;

    const b1 = getSelectedBase1();
    const b2 = getSelectedBase2();
    const dayIds = [3, 4, 8, 9];
    const dayCards = dayIds
      .map((n) => DATA.itinerary.find((d) => d.dayNum === n))
      .filter(Boolean);

    const stayHtml = [
      { id: "base1", opt: b1, badge: "✓ Booked · 4N", dates: "Sun 6 – Thu 10 Jun", chf: b1.priceChf },
      { id: "base2", opt: b2, badge: "✓ Booked · 5N", dates: "Thu 10 – Tue 15 Jun", chf: b2.priceChf }
    ]
      .map(
        (s) => `
        <button type="button" class="at-photo-card" data-open-booking="${s.id}">
          <div class="at-photo-frame">
            <img src="${escapeHtml(s.opt.photo || "")}" alt="${escapeHtml(s.opt.name)}" loading="lazy" decoding="async" onerror="this.style.display='none'" />
            <span class="at-photo-badge is-booked">${s.badge}</span>
          </div>
          <div class="at-photo-meta">
            <div class="at-photo-top-row">
              <span class="at-photo-title">${escapeHtml(s.opt.name)}</span>
              <span class="at-photo-right">CHF ${s.chf.toLocaleString("en-US")}</span>
            </div>
            <span class="at-photo-sub">${escapeHtml(s.opt.area)}</span>
            <span class="at-photo-stats">${s.dates} · ${escapeHtml(s.opt.platform)}</span>
          </div>
        </button>`
      )
      .join("");

    const daysHtml = dayCards
      .map(
        (d) => `
        <button type="button" class="at-photo-card" data-open-day="${d.dayNum}">
          <div class="at-photo-frame">
            <img src="${escapeHtml(d.photo || "")}" alt="${escapeHtml(d.title)}" loading="lazy" decoding="async" onerror="this.style.display='none'" />
            <span class="at-photo-badge">${escapeHtml(d.dateLabel)}</span>
          </div>
          <div class="at-photo-meta">
            <div class="at-photo-top-row">
              <span class="at-photo-title">${escapeHtml(d.title.split(" (")[0])}</span>
              <span class="at-photo-right">${escapeHtml(d.elevation || "")}</span>
            </div>
            <span class="at-photo-sub">${escapeHtml(d.base)}</span>
            <span class="at-photo-stats">${escapeHtml(d.pace || "")} · ${escapeHtml(d.transitShort || "")} · ${escapeHtml(d.costShort || "")}</span>
          </div>
        </button>`
      )
      .join("");

    grid.innerHTML = stayHtml + daysHtml;

    grid.querySelectorAll("[data-open-booking]").forEach((btn) => {
      btn.addEventListener("click", () => openBookingModal(btn.dataset.openBooking));
    });
    grid.querySelectorAll("[data-open-day]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openDayModal(Number(btn.dataset.openDay));
      });
    });
  }

  function setItineraryView(view) {
    activeItineraryView = view === "calendar" ? "calendar" : view === "split" ? "split" : "list";
    const calEl = document.getElementById("itinerary-calendar");
    const wsEl = document.getElementById("itinerary-workspace");
    const splitPane = document.getElementById("itinerary-split-pane");
    const filterBar = document.getElementById("itinerary-filter-bar");
    const ctrlEl = document.getElementById("itinerary-list-controls");

    if (calEl) calEl.hidden = activeItineraryView !== "calendar";
    if (wsEl) {
      wsEl.hidden = activeItineraryView === "calendar";
      wsEl.classList.toggle("is-split", activeItineraryView === "split");
    }
    if (splitPane) splitPane.hidden = activeItineraryView !== "split";
    if (filterBar) filterBar.hidden = activeItineraryView === "calendar";
    if (ctrlEl) ctrlEl.hidden = activeItineraryView === "calendar";

    document.querySelectorAll("[data-itin-view]").forEach((btn) => {
      const isActive = btn.dataset.itinView === activeItineraryView;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
    if (activeItineraryView === "calendar") renderCalendarOverview();
    if (activeItineraryView === "split") initSplitMap();
  }

  function renderCalendarOverview() {
    const host = document.getElementById("itinerary-calendar");
    if (!host || !DATA.bookingRoadmap || !DATA.juneCalendar) return;

    const toneClass = (t) =>
      t === "done" ? "badge-success" : t === "action" ? "badge-warn" : t === "info" ? "badge-info" : "badge-neutral";

    const roadmapHtml = `
      <div class="cal-section">
        <div class="chapter-head">
          <h3>Booking Roadmap</h3>
          <span>Dec 2026 – Jun 2027 · Tap any item for details</span>
        </div>
        <div class="roadmap-grid">
          ${DATA.bookingRoadmap
            .map(
              (col) => `
              <div class="roadmap-card">
                <div class="roadmap-head">
                  <strong>${escapeHtml(col.period)}</strong>
                  <span class="badge ${toneClass(col.tone)}">${escapeHtml(col.tag)}</span>
                </div>
                <div class="roadmap-items">
                  ${col.items
                    .map(
                      (it) => `<button type="button" class="roadmap-item-btn" data-cal-booking="${escapeHtml(it.bookingId)}">${escapeHtml(it.label)}<span>↗</span></button>`
                    )
                    .join("")}
                </div>
              </div>
            `
            )
            .join("")}
        </div>
      </div>
    `;

    const selectedEntry = DATA.juneCalendar.find((c) => !c.muted && c.num === selectedCalDate) || DATA.juneCalendar.find((c) => c.num === 6);
    let previewHtml = "";
    if (selectedEntry && selectedEntry.dayNum) {
      const day = DATA.itinerary.find((d) => d.dayNum === selectedEntry.dayNum);
      if (day) {
        previewHtml = `
          <div class="cal-preview-card">
            <div class="cal-preview-copy">
              <span class="stat-label">${escapeHtml(day.weekday)} · ${escapeHtml(day.dateLabel)} · ${escapeHtml(day.base)}</span>
              <strong>${escapeHtml(day.title)}</strong>
              <small>${escapeHtml(day.transit)}</small>
            </div>
            <button type="button" class="btn btn-sm btn-primary" data-cal-open-day="${day.dayNum}">Open Full Day</button>
          </div>
        `;
      }
    } else if (selectedEntry && selectedEntry.bookingId) {
      previewHtml = `
        <div class="cal-preview-card">
          <div class="cal-preview-copy">
            <span class="stat-label">${selectedEntry.num} June 2027 · Pre-Trip Milestone</span>
            <strong>${escapeHtml(selectedEntry.title)}</strong>
            <small>${escapeHtml(selectedEntry.note || "")}</small>
          </div>
          <button type="button" class="btn btn-sm btn-primary" data-cal-booking="${escapeHtml(selectedEntry.bookingId)}">Open Details</button>
        </div>
      `;
    }

    const calHtml = `
      <div class="cal-section">
        <div class="chapter-head">
          <h3>June 2027 Calendar</h3>
          <span>1–15 Jun · Tap a date to preview</span>
        </div>
        <div class="cal-card">
          <div class="cal-legend">
            <span><i class="dot" style="background:var(--amber);"></i> Cutoff / Prep</span>
            <span><i class="dot" style="background:var(--primary);"></i> Transit</span>
            <span><i class="dot dot-base1"></i> Interlaken</span>
            <span><i class="dot dot-violet"></i> Shavuot / Shabbat</span>
            <span><i class="dot dot-base2"></i> Lucerne</span>
          </div>
          <div class="cal-weekdays" aria-hidden="true">
            <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
          </div>
          <div class="cal-grid">
            ${DATA.juneCalendar
              .map((cell) => {
                if (cell.muted) {
                  return `<div class="cal-cell cal-muted"><span class="cal-num">${cell.num} ${escapeHtml(cell.label)}</span></div>`;
                }
                if (cell.kind === "empty") {
                  return `<div class="cal-cell cal-empty"><span class="cal-num">${cell.num}</span></div>`;
                }
                const isSel = selectedEntry && selectedEntry.num === cell.num;
                const cls = `cal-cell cal-${cell.kind} ${isSel ? "is-selected" : ""}`;
                return `<button type="button" class="${cls}" data-cal-date="${cell.num}">
                  <span class="cal-num">${cell.num}</span>
                  <span class="cal-cell-title">${escapeHtml(cell.title)}</span>
                  <span class="cal-cell-dot" aria-hidden="true"></span>
                </button>`;
              })
              .join("")}
          </div>
          ${previewHtml}
        </div>
      </div>
    `;

    host.innerHTML = roadmapHtml + calHtml;

    host.querySelectorAll("[data-cal-booking]").forEach((btn) => {
      btn.addEventListener("click", () => openBookingModal(btn.dataset.calBooking));
    });
    host.querySelectorAll("[data-cal-date]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedCalDate = Number(btn.dataset.calDate);
        renderCalendarOverview();
      });
    });
    host.querySelectorAll("[data-cal-open-day]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dn = Number(btn.dataset.calOpenDay);
        state.expandedDays[dn] = true;
        saveState();
        renderItinerary();
        setItineraryView("list");
        setTimeout(() => {
          const card = document.querySelector(`.day-card[data-day="${dn}"]`);
          if (card) card.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 40);
      });
    });
  }

  function wireGlobalEvents() {
    document.getElementById("modal-close-btn").addEventListener("click", closeModal);
    document.getElementById("detail-modal-backdrop").addEventListener("click", (e) => {
      if (e.target.id === "detail-modal-backdrop") closeModal();
    });
    document.addEventListener("keydown", (e) => {
      const backdrop = document.getElementById("detail-modal-backdrop");
      if (e.key === "Escape" && backdrop && !backdrop.hidden) closeModal();
    });

    document.querySelectorAll("[data-itin-view]").forEach((btn) => {
      btn.addEventListener("click", () => setItineraryView(btn.dataset.itinView));
    });

    document.querySelectorAll("[data-itin-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeItinFilter = btn.dataset.itinFilter;
        document.querySelectorAll("[data-itin-filter]").forEach((b) => {
          b.classList.toggle("active", b.dataset.itinFilter === activeItinFilter);
        });
        renderItinerary();
      });
    });

    const homeCalBtn = document.getElementById("home-open-calendar");
    if (homeCalBtn) {
      homeCalBtn.addEventListener("click", () => {
        navigateToPage("itinerary");
        setItineraryView("calendar");
      });
    }

    const homeTodayBtn = document.getElementById("home-today-btn");
    if (homeTodayBtn) {
      homeTodayBtn.addEventListener("click", () => {
        const dn = Number(homeTodayBtn.dataset.todayDay || 1);
        state.expandedDays[dn] = true;
        saveState();
        renderItinerary();
        navigateToPage("itinerary");
        setItineraryView("list");
        setTimeout(() => {
          const card = document.querySelector(`.day-card[data-day="${dn}"]`);
          if (card) card.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 50);
      });
    }

    const openCalBtn = document.getElementById("open-calendar-from-bookings");
    if (openCalBtn) {
      openCalBtn.addEventListener("click", () => {
        navigateToPage("itinerary");
        setItineraryView("calendar");
      });
    }

    document.querySelectorAll("#home [data-open-booking]").forEach((btn) => {
      btn.addEventListener("click", () => openBookingModal(btn.dataset.openBooking));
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

    document.getElementById("reset-state-btn").addEventListener("click", () => {
      if (!confirm("Reset all checklist items and budget toggles?")) return;
      state = clone(DEFAULT_STATE);
      saveState();
      refreshAll();
      renderItinerary();
      renderSwapsTab();
      showToast("Reset checklists to default.");
    });
  }

  function getPageFromHash() {
    const raw = (window.location.hash || "").replace(/^#/, "").trim().toLowerCase();
    const mapped = LEGACY_HASH_MAP[raw] || raw;
    return VALID_PAGES.includes(mapped) ? mapped : "home";
  }

  function navigateToPage(pageId, { updateHash = true } = {}) {
    const target = VALID_PAGES.includes(pageId) ? pageId : "home";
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
    delete document.documentElement.dataset.theme;
    try {
      localStorage.removeItem("switzerland_trip_2027_theme_v1");
    } catch {
      // Ignore storage errors
    }
    refreshAll();
    renderHomeHighlights();
    initConverter();
    fetchLiveWeather();
    renderItinerary();
    renderSwapsTab();
    wireGlobalEvents();
    initMap();
    setupRouter();
    navigateToPage(getPageFromHash(), { updateHash: false });
  });
})();
