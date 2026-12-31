window.TRIP_DATA = {
  meta: {
    title: "Switzerland Trip Hub",
    dates: "Sun 6 June – Tue 15 June 2027",
    nights: 9,
    days: 10,
    travelers: "2 adults",
    returnDeadline: "Return 15 June 2027",
    fxRate: 1.15, // 1 CHF = $1.15 USD (mid-market Dec 2026)
    ilsRate: 3.865, // 1 CHF = 3.865 ILS (mid-market Dec 2026)
    heroPhoto: "https://commons.wikimedia.org/wiki/Special:FilePath/Lauterbrunnen_valley_in_summer.jpg?width=1600",
    budgetCap: 6000
  },

  flightTiers: [
    {
      id: "classic",
      label: "Economy Classic + Protect — $1,160 + ~$200 Protect",
      name: "Economy Classic + Protect",
      priceUsd: 1160,
      protectEstUsd: 200,
      summary: "Live EL AL fare verified Dec 2026 ($1,160 for 2 adults; 1× 23 kg checked bag + carry-on + seat selection each) + ~$200 est. EL AL Protect at checkout.",
      referenceNote: "Reference (non-selectable): Economy Flex w/ Protect included is $1,460 (pick Flex if Protect exceeds $150/p at checkout); Economy Lite (no checked bag) is $900; SWISS nonstop Comfort Plus is $1,218.",
      pros: ["Live bookable LY347 (07:50→11:15) / LY348 (12:30→17:25)", "Cheaper & better daytime hours than SWISS nonstop", "1× 23 kg checked bag + seat selection included each"],
      cons: ["Check exact EL AL Protect price at checkout (if > $150/p, Flex is better)", "48-hr price lock is $20/p if needed"],
      url: "https://www.elal.com"
    }
  ],

  base1Options: [
    {
      id: "studio_regina",
      name: "Studio Regina",
      area: "Matten bei Interlaken",
      platform: "Airbnb",
      priceChf: 787,
      rating: "4.74/5 (143 reviews · Superhost)",
      cancelDeadline: "Free cancel before 1 June 2027",
      walkInfo: "10–15 min walk to Interlaken Ost/West",
      keyType: "Lockbox physical key (ground-floor private entry)",
      kitchen: "Private kitchenette (stove, microwave, mini-fridge)",
      bathroom: "Separate private attached bathroom",
      bed: "1 double bed (140×200 cm)",
      pros: ["Private kitchenette makes kosher cooking effortless", "Completely private ground-floor unit", "Top value under CHF 800"],
      cons: ["Compact 20 m² & small bath", "No post-checkout luggage storage (take bags to Brienz!)"],
      url: "https://www.airbnb.com/rooms/29800993?adults=2&check_in=2027-06-06&check_out=2027-06-10&currency=CHF",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Matten+bei+Interlaken+Switzerland",
      photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Brienz_and_Brienzersee_from_Brienzergrat_Trail.jpg?width=960",
      statusTag: "Booked Base 1",
      declined: false
    }
  ],

  base2Options: [
    {
      id: "hofquartier",
      name: "Appartements Hofquartier",
      area: "Lucerne (Hofkirche · 6006)",
      platform: "Booking.com (Genius)",
      priceChf: 1126,
      rating: "9.3/10 (494 reviews · Cleanliness 9.6)",
      cancelDeadline: "Free cancel before 5 June 2027",
      walkInfo: "17 min Chabad · 20 min Shul (safe bridge walk) · 13 min Luzern Bhf",
      keyType: "Lockbox physical key (confirm lower floor / lights / fridge)",
      kitchen: "Full kitchenette (stovetop, oven, fridge, kettle, coffee maker)",
      bathroom: "1 private bathroom (26 m² Studio Apartment)",
      bed: "1 full double bed",
      pros: ["Instant Booking.com hold with late June 5 free cancellation", "17–20 min scenic walk to Chabad & Synagogue; 13 min to station", "Proven 9.3/10 rating + full kitchenette"],
      cons: ["CHF 1,251 without free Genius login", "No A/C (fan provided); compact bath without exhaust fan"],
      url: "https://www.booking.com/hotel/ch/appartements-hofquartier.html?checkin=2027-06-10&checkout=2027-06-15&group_adults=2&no_rooms=1&selected_currency=CHF",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Appartements+Hofquartier+Lucerne",
      photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Luzern_Kapellbruecke.jpg?width=960",
      statusTag: "Booked Base 2",
      declined: false
    }
  ],

  bookings: [
    {
      id: "flights",
      category: "Flights",
      title: "EL AL Nonstop TLV ↔ ZRH",
      subtitle: "LY347 (07:50→11:15) · LY348 (12:30→17:25)",
      deadline: "Live now — target booking Jan 2027",
      summaryMeta: "2 adults · Classic $1,160 (+ ~$200 Protect) · Flex $1,460",
      defaultStatus: "Not Started",
      links: [
        { label: "Book on EL AL", url: "https://www.elal.com" },
        { label: "Google Flights", url: "https://www.google.com/travel/flights" }
      ],
      notesPrompt: "Record PNR, fare class, and exact EL AL Protect fee paid."
    },
    {
      id: "insurance",
      category: "Insurance",
      title: "Travel & Cancellation Insurance",
      subtitle: "Phoenix Trip Guaranty + Israeli medical/curtailment",
      deadline: "Buy within 7 days of booking flights!",
      summaryMeta: "Est. $150–$250 total (Tzav 8/9, home damage)",
      defaultStatus: "Not Started",
      links: [
        { label: "Compare Israeli Policies", url: "https://www.google.com/search?q=Israeli+travel+insurance+Tzav+8+Trip+Guaranty" }
      ],
      notesPrompt: "Policy number, insurer, and 7-day purchase deadline date."
    },
    {
      id: "base1",
      category: "Base 1 Lodging",
      title: "Studio Regina (4 Nights)",
      subtitle: "Matten bei Interlaken · Sun 6 – Thu 10 June",
      deadline: "Free cancel before 1 Jun 2027",
      summaryMeta: "Airbnb · Private bath + kitchenette",
      defaultStatus: "Booked",
      notesPrompt: "Confirmation #, tourist tax, check-in details."
    },
    {
      id: "base2",
      category: "Base 2 Lodging",
      title: "Appartements Hofquartier (5 Nights)",
      subtitle: "Lucerne 6006 · Thu 10 – Tue 15 June · Shavuot + Shabbat",
      deadline: "Free cancel before 5 Jun 2027",
      summaryMeta: "Booking.com · Studio Apt · Full kitchenette",
      defaultStatus: "Booked",
      notesPrompt: "Confirmation #, floor/stairs & Shabbat check-in notes."
    },
    {
      id: "half_fare",
      category: "Rail Pass",
      title: "Swiss Half Fare Cards (×2)",
      subtitle: "CHF 150/person · Valid 1 month (50% off trains/lifts)",
      deadline: "Buy a few days before departure (early June 2027)",
      summaryMeta: "CHF 300 (~$345) · Set up SBB Mobile co-passenger",
      defaultStatus: "Not Started",
      links: [
        { label: "Buy Swiss Half Fare Card", url: "https://www.sbb.ch/en/tickets-offers/tickets/guests-abroad/swiss-half-fare-card.html" },
        { label: "SBB Timetable & App", url: "https://www.sbb.ch/en" }
      ],
      notesPrompt: "Record SwissPass numbers & validity dates (6–15 June)."
    },
    {
      id: "spring_checks",
      category: "Spring Pre-Checks",
      title: "Oeschinensee & PostBus 2027",
      subtitle: "No Lindt or Gelmerbahn pre-bookings needed!",
      deadline: "Check March–May 2027 before departure",
      summaryMeta: "Oeschinensee gondola rules · Grosse Scheidegg bus",
      defaultStatus: "Not Started",
      links: [
        { label: "Oeschinensee Official", url: "https://www.oeschinensee.ch/en/" },
        { label: "SBB / PostBus Timetable", url: "https://www.sbb.ch/en" },
        { label: "Ballenberg Webshop (10% off)", url: "https://ballenberg.ch/en/" }
      ],
      notesPrompt: "Note if Oeschinensee requires timed gondola slot in June 2027."
    }
  ],

  locations: [
    { id: "zrh", name: "Zurich Airport (ZRH)", coords: [47.4582, 8.5555], group: "hub", badge: "✈", day: "Sun 6 & Tue 15 Jun", desc: "Arrival LY347 (11:15) & departure LY348 (12:30). Target arrival ~09:15–09:30 on Tue 15 Jun for EL AL security.", links: [{ label: "SBB Timetable", url: "https://www.sbb.ch/en" }] },
    { id: "interlaken", name: "Interlaken / Matten (Base 1)", coords: [46.6788, 7.8662], group: "base", badge: "1", day: "Sun 6 – Thu 10 Jun (4 nights)", desc: "Studio Regina (CHF 787 / Airbnb). Private kitchenette & bath, 10–15 min walk to Interlaken Ost/West.", links: [{ label: "Studio Regina", url: "https://www.airbnb.com/rooms/29800993?adults=2&check_in=2027-06-06&check_out=2027-06-10&currency=CHF" }] },
    { id: "aare", name: "Aare Gorge (Meiringen)", coords: [46.7186, 8.2215], group: "base1", badge: "G", day: "Mon 7 Jun (flex)", desc: "Dramatic limestone canyon boardwalk (08:30–17:30). ~31 min direct train from Interlaken Ost.", links: [{ label: "Aare Gorge", url: "https://aareschlucht.ch/en" }] },
    { id: "rosenlaui", name: "Rosenlaui Glacier Gorge", coords: [46.6774, 8.1489], group: "base1", badge: "R", day: "Mon 7 Jun (flex)", desc: "Thundering glacial gorge (09:00–18:00) on the scenic Grosse Scheidegg PostBus route.", links: [{ label: "Rosenlaui Gorge", url: "https://rosenlauischlucht.ch/en/" }] },
    { id: "trummelbach", name: "Trümmelbach Falls", coords: [46.5698, 7.9154], group: "base1", badge: "T", day: "Mon 7 Jun (flex / Wed backup)", desc: "Ten glacial waterfalls inside the mountain (09:00–17:00), great even in rain!", links: [{ label: "Trümmelbach Falls", url: "https://www.truemmelbachfaelle.ch/e/" }] },
    { id: "oeschinensee", name: "Oeschinensee (Kandersteg)", coords: [46.4988, 7.7294], group: "base1", badge: "O", day: "Tue 8 Jun (flex)", desc: "Turquoise alpine lake walk (gondola 08:30–18:00; check 2027 slot rules). Optional hand-braked coaster.", links: [{ label: "Oeschinensee", url: "https://www.oeschinensee.ch/en/" }] },
    { id: "first", name: "Grindelwald-First & Bachalpsee", coords: [46.6626, 8.0539], group: "base1", badge: "F", day: "Wed 9 Jun (flex)", desc: "Early gondola (08:00–18:00), iconic Bachalpsee hike, optional First Flyer.", links: [{ label: "Grindelwald-First", url: "https://www.jungfrau.ch/en-gb/grindelwaldfirst/" }] },
    { id: "brienz", name: "Brienz (Free Luggage + Brunngasse)", coords: [46.7544, 8.0379], group: "optional", badge: "B", day: "Thu 10 Jun", desc: "Free bag storage at Tourist Office across from station + historic carved-chalet Brunngasse stroll.", links: [{ label: "SBB Timetable", url: "https://www.sbb.ch/en" }] },
    { id: "ballenberg", name: "Ballenberg Open-Air Museum", coords: [46.7510, 8.0885], group: "optional", badge: "M", day: "Thu 10 Jun (Plan A)", desc: "100+ historic Swiss chalets, crafts & farm animals (10:00–17:00, CHF 32, 10% off online). 10-min bus from Brienz.", links: [{ label: "Ballenberg", url: "https://ballenberg.ch/en/" }] },
    { id: "giessbach", name: "Giessbach Falls", coords: [46.7347, 8.0241], group: "optional", badge: "W", day: "Thu 10 Jun (Plan B, no boat)", desc: "15-min bus from Brienz to walk behind 14-tier waterfalls + hike ~5 km Giessbach→Brienz trail.", links: [{ label: "Giessbach", url: "https://www.giessbach.ch/en/" }] },
    { id: "lungern", name: "Lake Lungern", coords: [46.7867, 8.1575], group: "optional", badge: "L", day: "Thu 10 Jun (Plan C)", desc: "Emerald-green alpine lake with flat peaceful shoreline walk right on the Brienz→Lucerne train line.", links: [{ label: "SBB Timetable", url: "https://www.sbb.ch/en" }] },
    { id: "lucerne", name: "Lucerne — Hofquartier (Base 2)", coords: [47.0565, 8.3134], group: "base", badge: "2", day: "Thu 10 – Tue 15 Jun (5 nights)", desc: "Appartements Hofquartier (CHF 1,126 Genius · 9.3/10). 17 min Chabad, 20 min Shul (no eruv), 13 min Luzern Bhf.", links: [{ label: "Hofquartier", url: "https://www.booking.com/hotel/ch/appartements-hofquartier.html?checkin=2027-06-10&checkout=2027-06-15&group_adults=2&no_rooms=1&selected_currency=CHF" }, { label: "Chabad Lucerne", url: "https://www.chabadluzern.com" }] },
    { id: "titlis", name: "Mt. Titlis (Engelberg)", coords: [46.7720, 8.4378], group: "base2", badge: "M", day: "Mon 14 Jun (weather-flex)", desc: "Rotating cable car (08:30–17:00, last up 15:30), Cliff Walk, Glacier Cave & Ice Flyer. ~45 min direct from Luzern Bhf!", links: [{ label: "Mt. Titlis", url: "https://www.titlis.ch/en" }] },
    { id: "glasi", name: "Glasi Hergiswil (Glassworks)", coords: [46.9834, 8.3125], group: "base2", badge: "G", day: "Mon 14 Jun afternoon (closed Sun)", desc: "Live Swiss glassblowing, museum (CHF 7), glass labyrinth (CHF 5) & optional blow-your-own ball (CHF 20). 3-min walk from Hergiswil station (right on the Engelberg → Luzern train line; Mon–Fri 09:00–17:00, lunch pause 13:00–13:30).", links: [{ label: "Glasi Hergiswil", url: "https://www.glasi.ch/en/" }] },
    { id: "stoos", name: "Stoos Ridge (Klingenstock–Fronalpstock)", coords: [46.9688, 8.6373], group: "base2", badge: "S", day: "Sun 13 Jun (weather-flex)", desc: "Klingenstock chairlift opens Sat 12 June 2027! Iconic panoramic ridge hike (~1h15–1h25 from Lucerne).", links: [{ label: "Stoos", url: "https://www.stoos.ch/en" }] }
  ],

  routePolyline: [
    [47.4582, 8.5555], // ZRH
    [47.0565, 8.3134], // Lucerne (Hofquartier)
    [46.7867, 8.1575], // Lungern
    [46.7544, 8.0379], // Brienz
    [46.6788, 7.8662]  // Interlaken/Matten
  ],

  returnPolyline: [
    [47.0565, 8.3134], // Lucerne
    [47.4582, 8.5555]  // ZRH
  ],

  bookingRoadmap: [
    {
      id: "done",
      period: "Dec 2026",
      tag: "Done",
      tone: "done",
      items: [
        { label: "Studio Regina (6–10 Jun)", bookingId: "base1" },
        { label: "Hofquartier (10–15 Jun)", bookingId: "base2" }
      ]
    },
    {
      id: "jan",
      period: "Jan 2027",
      tag: "Next Up",
      tone: "action",
      items: [
        { label: "Book EL AL LY347 / LY348", bookingId: "flights" },
        { label: "Buy insurance within 7 days", bookingId: "insurance" }
      ]
    },
    {
      id: "spring",
      period: "Mar–May 2027",
      tag: "Spring",
      tone: "neutral",
      items: [
        { label: "Oeschinensee gondola rules", bookingId: "spring_checks" },
        { label: "Grosse Scheidegg bus 2027", bookingId: "spring_checks" }
      ]
    },
    {
      id: "early_jun",
      period: "1–5 Jun 2027",
      tag: "Pre-Trip",
      tone: "info",
      items: [
        { label: "1 Jun: Studio Regina cutoff", bookingId: "base1" },
        { label: "Buy Half Fare Cards (×2)", bookingId: "half_fare" },
        { label: "5 Jun: Hofquartier cutoff", bookingId: "base2" }
      ]
    }
  ],

  juneCalendar: [
    { num: 30, label: "May", muted: true },
    { num: 31, label: "May", muted: true },
    { num: 1, title: "Cutoff · Base 1", kind: "deadline", bookingId: "base1", note: "Free cancellation deadline for Studio Regina (Interlaken)" },
    { num: 2, title: "Half Fare Cards", kind: "prep", bookingId: "half_fare", note: "Buy 2× Swiss Half Fare Cards on SBB a few days pre-trip" },
    { num: 3, kind: "empty" },
    { num: 4, kind: "empty" },
    { num: 5, title: "Cutoff · Base 2", kind: "deadline", bookingId: "base2", note: "Free cancellation deadline for Appartements Hofquartier (Lucerne)" },
    { num: 6, title: "Arrive → Interlaken", kind: "transit", dayNum: 1 },
    { num: 7, title: "Aare + Gorges", kind: "base1", dayNum: 2 },
    { num: 8, title: "Oeschinensee", kind: "base1", dayNum: 3 },
    { num: 9, title: "First & Bachalpsee", kind: "base1", dayNum: 4 },
    { num: 10, title: "Brienz → Lucerne", kind: "transit", dayNum: 5 },
    { num: 11, title: "Shavuot", kind: "holiday", dayNum: 6 },
    { num: 12, title: "Shabbat", kind: "holiday", dayNum: 7 },
    { num: 13, title: "Stoos Ridge", kind: "base2", dayNum: 8 },
    { num: 14, title: "Titlis + Glasi", kind: "base2", dayNum: 9 },
    { num: 15, title: "Fly Home LY348", kind: "transit", dayNum: 10 },
    { num: 16, kind: "empty" },
    { num: 17, kind: "empty" },
    { num: 18, kind: "empty" },
    { num: 19, kind: "empty" }
  ],

  webcams: [
    {
      id: "first",
      label: "Grindelwald-First",
      elevation: "1,955 m · Schreckfeld",
      note: "Base 1 · Wed 9 Jun (weather-flex)",
      embedUrl: "https://jungfrau.roundshot.com/first-schreckfeld/",
      openUrl: "https://jungfrau.roundshot.com/first-schreckfeld/"
    },
    {
      id: "oeschinensee",
      label: "Oeschinensee",
      elevation: "1,678 m · Gondola & Coaster",
      note: "Base 1 · Tue 8 Jun (weather-flex)",
      embedUrl: "https://oeschinensee.roundshot.com/rodelbahn-sommer/",
      openUrl: "https://oeschinensee.roundshot.com/rodelbahn-sommer/"
    },
    {
      id: "titlis",
      label: "Mt. Titlis",
      elevation: "3,020 m · Summit Glacier",
      note: "Base 2 · Mon 14 Jun (weather-flex)",
      embedUrl: "https://titlis.roundshot.com/titlis/",
      openUrl: "https://titlis.roundshot.com/titlis/"
    },
    {
      id: "stoos",
      label: "Stoos / Fronalpstock",
      elevation: "1,922 m · Ridge Panorama",
      note: "Base 2 · Sun 13 Jun (weather-flex)",
      embedUrl: "https://webtv.feratel.com/webtv/?design=v5&cam=4115&t=9&c1=0",
      openUrl: "https://www.stoos.ch/en/pages/webcams"
    }
  ],

  itinerary: [
    {
      dayNum: 1,
      dateLabel: "Sun 6 Jun",
      weekday: "Day 1",
      base: "Base 1 · Interlaken",
      cardType: "travel",
      title: "Arrival in Zurich → Train Straight to Interlaken",
      photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Brienz_and_Brienzersee_from_Brienzergrat_Trail.jpg?width=960",
      pace: "Travel · Easy",
      transitShort: "2h15 rail",
      elevation: "568m",
      costShort: "~CHF 40/p",
      summary: "Land ZRH 11:15, skip Lindt & lockers, arrive Interlaken ~14:30–15:15. Groceries + easy evening stroll.",
      badges: ["Travel Day", "No Lockers Needed"],
      transit: "ZRH → Interlaken Ost/West: ~2h15 (SBB every 30 min, 1 easy change)",
      costEst: "Trains ~CHF 38–42/p (Half Fare)",
      weatherNote: "Easy decompression afternoon per trip-design research.",
      mapPinId: "zrh",
      highlights: [
        "Arrive Zurich Airport (ZRH) on EL AL LY347 at 11:15.",
        "Board train straight from beneath the airport terminal to Interlaken (no Zurich HB locker stop needed since Lindt is dropped).",
        "Arrive ~14:30–15:15, check into Base 1, pick up fresh eggs/produce at Coop or Migros, and enjoy a relaxed stroll around Höhematte park."
      ],
      links: [
        { label: "SBB Timetable", url: "https://www.sbb.ch/en" },
        { label: "Google Maps: Interlaken", url: "https://www.google.com/maps/search/?api=1&query=Hohematte+Interlaken" }
      ]
    },
    {
      dayNum: 2,
      dateLabel: "Mon 7 Jun",
      weekday: "Day 2",
      base: "Base 1 · Interlaken",
      cardType: "normal",
      title: "Aare Gorge + Rosenlaui Glacier Gorge + Trümmelbach Falls",
      photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Aareschlucht_159_7_8.jpg?width=960",
      pace: "Easy · Gorges",
      transitShort: "31m + bus",
      elevation: "1,330m",
      costShort: "CHF 43/p",
      summary: "Gentler Day 2 warm-up with dramatic water gorges & Grosse Scheidegg PostBus.",
      badges: ["Weather-Flex (Mon–Wed)", "Rain-Friendly"],
      transit: "Interlaken Ost → Meiringen (31 min) · PostBus · Lauterbrunnen → Interlaken Ost (22 min)",
      costEst: "Aare CHF 13 · Rosenlaui CHF 12 · Trümmelbach CHF 18 (+ Half Fare bus/trains)",
      weatherNote: "Save clear blue skies for First & Oeschinensee; move Gorges to whichever day is cloudier.",
      mapPinId: "aare",
      highlights: [
        "Aare Gorge (08:30–17:30): dramatic cliffside boardwalk above rushing turquoise glacier water.",
        "Ride the Grosse Scheidegg PostBus (private cars banned!) to Rosenlaui Glacier Gorge (09:00–18:00) — verify exact 2027 timetable in spring.",
        "Hit Trümmelbach Falls (09:00–17:00) on the way back through Lauterbrunnen if timing allows (backup: Wed afternoon)."
      ],
      links: [
        { label: "Aare Gorge", url: "https://aareschlucht.ch/en" },
        { label: "Rosenlaui Gorge", url: "https://rosenlauischlucht.ch/en/" },
        { label: "Trümmelbach Falls", url: "https://www.truemmelbachfaelle.ch/e/" }
      ]
    },
    {
      dayNum: 3,
      dateLabel: "Tue 8 Jun",
      weekday: "Day 3",
      base: "Base 1 · Interlaken",
      cardType: "normal",
      title: "Oeschinensee Alpine Lake (Kandersteg)",
      photo: "https://commons.wikimedia.org/wiki/Special:FilePath/20190725_Oeschinensee-Panorama,_Kandersteg_(06540-42_stitch).jpg?width=960",
      pace: "Moderate · Lake",
      transitShort: "55–70m",
      elevation: "1,578m",
      costShort: "CHF 16.5/p",
      summary: "Gondola up (08:30–18:00), emerald lake walk & optional hand-braked mountain coaster.",
      badges: ["Weather-Flex (Mon–Wed)", "Check 2027 Slot Rules"],
      transit: "Interlaken Ost → Spiez → Kandersteg: ~55–70 min (1 transfer)",
      costEst: "Gondola CHF 16.50/p round trip (Half Fare; verify Q1 '27 summer rates) · Optional coaster extra",
      weatherNote: "Coaster closes when wet. Check upper loop snow conditions early June.",
      mapPinId: "oeschinensee",
      highlights: [
        "Early train via Spiez to Kandersteg; walk ~15 min to the Oeschinensee gondola.",
        "Scenic lakeside walk (and upper viewpoints if snow-free in early June).",
        "Optional hand-braked mountain coaster (toggle in Swaps & Decisions); rowboat dropped."
      ],
      links: [
        { label: "Oeschinensee Official", url: "https://www.oeschinensee.ch/en/" },
        { label: "Google Maps", url: "https://www.google.com/maps/search/?api=1&query=Oeschinensee+Kandersteg" }
      ]
    },
    {
      dayNum: 4,
      dateLabel: "Wed 9 Jun",
      weekday: "Day 4",
      base: "Base 1 · Interlaken",
      cardType: "normal",
      title: "Grindelwald-First & Bachalpsee Hike",
      photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Bachalpsee_summer.jpg?width=960",
      pace: "Moderate · Hike",
      transitShort: "35m + lift",
      elevation: "2,265m",
      costShort: "CHF 39/p",
      summary: "Early gondola (08:00–18:00), panoramic Bachalpsee alpine lake hike & optional First Flyer.",
      badges: ["Weather-Flex (Mon–Wed)", "Alpine Highlight"],
      transit: "Interlaken Ost → Grindelwald (33–35 min direct BOB train) + gondola",
      costEst: "First gondola CHF 38–40/p (Half Fare) · First Flyer optional extra",
      weatherNote: "Check morning webcams for Eiger/Schreckhorn visibility; Bachalpsee may still have small snow patches.",
      mapPinId: "first",
      highlights: [
        "Aim for the 08:00 gondola to beat midday clouds and crowds.",
        "Hike out-and-back to Bachalpsee (~2 hrs total, steady scenic path).",
        "Optional First Flyer seated zipline (Mountain Carts dropped); Trümmelbach Falls can also slot here if skipped Mon."
      ],
      links: [
        { label: "Grindelwald-First", url: "https://www.jungfrau.ch/en-gb/grindelwaldfirst/" },
        { label: "Google Maps", url: "https://www.google.com/maps/search/?api=1&query=Bachalpsee+Grindelwald" }
      ]
    },
    {
      dayNum: 5,
      dateLabel: "Thu 10 Jun",
      weekday: "Day 5",
      base: "Transition → Base 2",
      cardType: "travel",
      title: "Brienz Stop → Lucerne Old Town Shops + Erev Shavuot",
      photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Ballenberg_Freilichtmuseum2.JPG?width=960",
      pace: "Travel · Culture",
      transitShort: "1h45 rail",
      elevation: "640m",
      costShort: "CHF 32/p",
      summary: "Store bags free in Brienz (Ballenberg or Giessbach trail), arrive Hofquartier ~15:00–15:30, then Old Town souvenir walk before Shavuot.",
      badges: ["Erev Shavuot (~21:00)", "Thu Late Shopping", "No Pre-Booking"],
      transit: "Interlaken Ost → Brienz (18 min) → Luzern Bhf (~1h25) + 13 min walk",
      costEst: "Ballenberg CHF 32/ad (10% off online) OR Giessbach bus + free trail",
      weatherNote: "Cloudy/museum mood → Plan A (Ballenberg). Sunny/trail mood → Plan B (Giessbach Falls → Brienz trail). See Swaps tab!",
      mapPinId: "ballenberg",
      highlights: [
        "Plan A (direct to Ballenberg): Check out ~08:35–08:40 → ~09:04 train Interlaken Ost → Brienz (~09:21) → FREE luggage drop at Brienz Tourist Office (opens 08:00; lunch break 11:20–12:20 so pick up after 12:20; 24/7 station lockers backup) → ~09:36 PostBus 151 → arrive Ballenberg West ~09:50 right before 10:00 opening.",
        "Optional early Brunngasse stroll: Check out ~08:05–08:10 → ~08:33 train to Brienz (~08:53) → drop bags free → relaxed 20–25 min stroll along historic carved-chalet Brunngasse & Lake Brienz → still catch the ~09:36 PostBus 151 for ~09:50 Ballenberg arrival (recheck exact 2027 SBB minutes in spring).",
        "Plan B (no boat): 15-min bus to Giessbach Falls, walk behind waterfalls, hike ~5 km Giessbach→Brienz lakeside trail (no 10:00 wait — arrive Lucerne ~13:30–14:00!).",
        "Arrive Lucerne (Appartements Hofquartier) ~15:00–15:30 (5.5+ hrs before ~21:00 Shavuot candle lighting). Set up Eruv Tavshilin!",
        "Optional 16:00–19:30 Old Town souvenir & photo walk (Thursday late shopping until 20:00–21:00) — expand the street & shop guide below."
      ],
      links: [
        { label: "Ballenberg Museum", url: "https://ballenberg.ch/en/" },
        { label: "Giessbach Falls", url: "https://www.giessbach.ch/en/" },
        { label: "Old Town Loop (Maps)", url: "https://www.google.com/maps/search/?api=1&query=Hirschenplatz+Lucerne" },
        { label: "SBB Timetable", url: "https://www.sbb.ch/en" }
      ],
      collapsible: {
        title: "Lucerne Old Town Souvenir Walk (Streets & Shops)",
        subtitle: "16:00–20:30 · ~1.5 km geographic loop from Hofquartier",
        note: "Listed in exact counter-clockwise walking order (H → 1–7 → H) — zero backtracking, and lines up with Thursday closing times:",
        items: [
          { place: "Hertensteinstrasse", kind: "Street", detail: "~4 min SW from Hofquartier; lively pedestrian street lined with specialty stores and Swiss staples." },
          { place: "Weggisgasse", kind: "Street", detail: "Heart of Old Town shopping (watches, jewelry, gifts). Standout shop: Schweizer Heimatwerk for authentic Swiss crafts & textiles." },
          { place: "Hirschenplatz", kind: "Square", detail: "Standout shop: Victorinox Flagship (Hirschenplatz 12, closes 18:30 Thu) — build & custom-engrave a Swiss Army Knife on the spot." },
          { place: "Weinmarkt", kind: "Square", detail: "Lucerne's prettiest painted fresco square with smaller independent boutiques." },
          { place: "Kornmarkt", kind: "Square", detail: "Old Town Hall & Reuss riverfront; great golden-hour photos." },
          { place: "Kapellgasse → Kapellplatz", kind: "Street & Square", detail: "Classic souvenir shops right by Chapel Bridge." },
          { place: "Schwanenplatz", kind: "Square", detail: "Lakefront watch & gift shops, then a ~7-min walk back to Hofquartier (+ Coop Löwencenter open until 21:00 Thu)." }
        ],
        tip: "Timing tip: Geographic order and best-time order match! Hit Victorinox (closes 18:30) & small boutiques first, then loop back via Chapel Bridge & Schwanenplatz for golden-hour photos and late-night Thursday shops (20:00–21:00). Most shops close Sundays.",
        miniMap: {
          stops: [
            { badge: "H", name: "Appartements Hofquartier (Dreilindenstrasse 9)", note: "Lucerne 6006 · Start SW toward Hertensteinstrasse", coords: [47.0565, 8.3134], isBase: true },
            { badge: "1", name: "1. Hertensteinstrasse", note: "Pedestrian shopping street (~4 min from Hofquartier)", coords: [47.0548, 8.3088] },
            { badge: "2", name: "2. Weggisgasse", note: "Schweizer Heimatwerk & Old Town shops", coords: [47.0535, 8.3064] },
            { badge: "3", name: "3. Hirschenplatz (Victorinox)", note: "Victorinox Flagship No. 12 — closes 18:30 Thu", coords: [47.0534, 8.3044] },
            { badge: "4", name: "4. Weinmarkt", note: "Painted fresco square & small boutiques", coords: [47.0531, 8.3036] },
            { badge: "5", name: "5. Kornmarkt", note: "Old Town Hall & Reuss riverfront", coords: [47.0525, 8.3049] },
            { badge: "6", name: "6. Kapellgasse & Kapellplatz", note: "Souvenir shops & Chapel Bridge", coords: [47.0524, 8.3073] },
            { badge: "7", name: "7. Schwanenplatz", note: "Lakefront shops → 7 min back to Hofquartier", coords: [47.0536, 8.3086] }
          ],
          googleMapsWalkUrl: "https://www.google.com/maps/dir/?api=1&origin=Dreilindenstrasse+9,+6006+Luzern,+Switzerland&destination=Dreilindenstrasse+9,+6006+Luzern,+Switzerland&waypoints=Hertensteinstrasse+30,+6004+Luzern|Weggisgasse+20,+6004+Luzern|Hirschenplatz+12,+6004+Luzern|Weinmarkt,+6004+Luzern|Kornmarkt,+6004+Luzern|Kapellgasse+14,+6004+Luzern|Schwanenplatz,+6004+Luzern&travelmode=walking"
        }
      }
    },
    {
      dayNum: 6,
      dateLabel: "Fri 11 Jun",
      weekday: "Day 6",
      base: "Base 2 · Lucerne",
      cardType: "holiday",
      title: "Shavuot (Yom Tov — 48-Hr Block Starts)",
      photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Luzern_Kapellbruecke.jpg?width=960",
      pace: "Restful · Walk",
      transitShort: "On foot",
      elevation: "436m",
      costShort: "$0",
      summary: "Chabad/Shul (17–20 min scenic walk) + Old Town bridges & Musegg Wall right out the door.",
      badges: ["Shavuot", "No Eruv in Lucerne"],
      transit: "On foot only — 17 min Chabad · 20 min Shul",
      costEst: "$0 (self-catered via Eruv Tavshilin)",
      weatherNote: "Built-in recovery day mid-trip! Light candles for Shabbat before sunset (~21:00).",
      mapPinId: "lucerne",
      highlights: [
        "Walk to Chabad (Pilatusstrasse 20, ~17 min) or Synagogue (Bruchstrasse 51, ~20 min) via bright Old Town & Seebrücke.",
        "Explore Chapel Bridge, Spreuer Bridge, Old Town squares & panoramic Musegg Wall towers.",
        "Self-catered Shavuot meals via Thursday's Eruv Tavshilin (note: no eruv in Lucerne)."
      ],
      links: [
        { label: "Chabad Lucerne", url: "https://www.chabadluzern.com" },
        { label: "Hofquartier Listing", url: "https://www.booking.com/hotel/ch/appartements-hofquartier.html?checkin=2027-06-10&checkout=2027-06-15&group_adults=2&no_rooms=1&selected_currency=CHF" }
      ]
    },
    {
      dayNum: 7,
      dateLabel: "Sat 12 Jun",
      weekday: "Day 7",
      base: "Base 2 · Lucerne",
      cardType: "holiday",
      title: "Shabbat in Lucerne",
      photo: "https://commons.wikimedia.org/wiki/Special:FilePath/The_Vierwaldst%C3%A4ttersee_in_Luzern,_Switzerland.jpg?width=960",
      pace: "Restful · Walk",
      transitShort: "On foot",
      elevation: "436m",
      costShort: "$0",
      summary: "Lakefront promenade, Lion Monument & Ufschötti park — restful day before Sun/Mon finale.",
      badges: ["Shabbat", "Zero Transit"],
      transit: "On foot only — no trains or electronics",
      costEst: "$0 (self-catered)",
      weatherNote: "Stoos Klingenstock chairlift officially opens today — ready for Sun/Mon!",
      mapPinId: "lucerne",
      highlights: [
        "Easy walks right from Hofquartier: Lion Monument (5 min), Lakefront promenade & Ufschötti lakeside park.",
        "Optional walk to Shul/Chabad along bright, safe Old Town streets (no eruv in Lucerne).",
        "After Havdalah (~22:15), check Sunday/Monday webcams & weather to choose order for Mt. Titlis vs. Stoos Ridge."
      ],
      links: [
        { label: "Stoos Opening Info", url: "https://www.stoos.ch/en" },
        { label: "Mt. Titlis Webcams", url: "https://www.titlis.ch/en" }
      ]
    },
    {
      dayNum: 8,
      dateLabel: "Sun 13 Jun",
      weekday: "Day 8",
      base: "Base 2 · Lucerne",
      cardType: "normal",
      title: "Stoos Ridge Hike (Klingenstock → Fronalpstock)",
      photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Fronalpstock_big.jpg?width=960",
      pace: "Moderate · Ridge",
      transitShort: "1h20 + lift",
      elevation: "1,922m",
      costShort: "CHF 46/p",
      summary: "Iconic panoramic ridge hike (Klingenstock opens Sat 12 Jun) — swap with Mon if weather looks clearer!",
      badges: ["Weather-Flex (Sun–Mon)", "Opens Sat 12 Jun"],
      transit: "Luzern Bhf → Schwyz → Bus 501 → Stoosbahn (~1h15–1h25)",
      costEst: "Stoos Peak Experience CHF 46/p online / CHF 48 desk (Half Fare)",
      weatherNote: "Check live Stoos webcam & trail status Saturday night after Havdalah (~22:15) — ridge trails need dry, clear conditions; swap Sun/Mon freely if Monday looks better.",
      mapPinId: "stoos",
      highlights: [
        "Unlocked by the 6–15 June dates (Klingenstock chairlift opens Sat 12 June 2027) — and putting Stoos on Sunday frees Monday afternoon for Glasi Hergiswil (closed Sundays).",
        "Steepest funicular (gentle seated ride!) + chairlift to Klingenstock → ~2.5-hr ridge hike with 360° lake & alpine views to Fronalpstock.",
        "Check weather/webcams Saturday night after Havdalah (~22:15) — swap with Mt. Titlis on Monday if Monday has clearer hiking skies."
      ],
      links: [
        { label: "Stoos Official", url: "https://www.stoos.ch/en" },
        { label: "Google Maps", url: "https://www.google.com/maps/search/?api=1&query=Stoos+Fronalpstock" }
      ]
    },
    {
      dayNum: 9,
      dateLabel: "Mon 14 Jun",
      weekday: "Day 9",
      base: "Base 2 · Lucerne",
      cardType: "normal",
      title: "Mt. Titlis + Glasi Hergiswil (Glassworks)",
      photo: "https://commons.wikimedia.org/wiki/Special:FilePath/TitlisVonSchoneggGesehen.jpg?width=960",
      pace: "Easy · Glacier",
      transitShort: "45m direct",
      elevation: "3,020m",
      costShort: "CHF 51/p",
      summary: "Early Titlis cable car (08:30), then hop off the return train right at Hergiswil (~14:30–16:30) for live glassblowing!",
      badges: ["Weather-Flex (Sun–Mon)", "Direct Train", "Glasi Open Mon"],
      transit: "Luzern Bhf → Engelberg (~45 min direct IR42) → hop off at Hergiswil (~34 min) → 10 min to Luzern",
      costEst: "Titlis CHF 51/p online (Half Fare; +CHF 12 Ice Flyer) · Glasi CHF 7 museum / CHF 5 labyrinth / CHF 20 ball",
      weatherNote: "Check Titlis webcams early for clear glacier views before clouds build. Note: Glasi is closed Sundays (Mon–Fri 09:00–17:00, glassblower lunch break 13:00–13:30) — if you swap Titlis to Sunday for weather, Glasi can still fit Monday afternoon after an early Stoos start.",
      mapPinId: "titlis",
      highlights: [
        "Early start: 13-min walk to Luzern Bhf → direct ~45-min train to Engelberg for the 08:30 Mt. Titlis cable car, Cliff Walk, Glacier Cave & Ice Flyer (09:30–16:00).",
        "Finish Titlis ~13:00–13:30 → ride the Engelberg→Luzern train straight to Hergiswil (~34 min, 3-min walk to Glasi — zero detour!).",
        "Spend ~14:30–16:30 at Glasi Hergiswil watching live glassblowing (until 17:00), museum & glass labyrinth, then 10-min train back to Lucerne for your final evening & packing."
      ],
      links: [
        { label: "Mt. Titlis Official", url: "https://www.titlis.ch/en" },
        { label: "Glasi Hergiswil", url: "https://www.glasi.ch/en/" },
        { label: "Google Maps", url: "https://www.google.com/maps/search/?api=1&query=Titlis+Engelberg" }
      ]
    },
    {
      dayNum: 10,
      dateLabel: "Tue 15 Jun",
      weekday: "Day 10",
      base: "Departure",
      cardType: "travel",
      title: "Fly Home — Lucerne → Zurich Airport → EL AL LY348",
      photo: "https://commons.wikimedia.org/wiki/Special:FilePath/ZB_HGe_101_Meiringen_-_Br%C3%BCnig-Hasliberg.jpg?width=960",
      pace: "Travel · Return",
      transitShort: "1h10 rail",
      elevation: "432m",
      costShort: "~CHF 19/p",
      summary: "Leave Hofquartier ~07:45 → ZRH ~09:15 (~3 hrs buffer for EL AL security) → 12:30 flight.",
      badges: ["3+ Hr EL AL Buffer", "Direct Airport Train"],
      transit: "13-min walk → Luzern Bhf → ZRH Airport (1h03–1h15) · ~1h30 door-to-door",
      costEst: "Included in train budget (~CHF 19/p Half Fare)",
      weatherNote: "Direct IR trains run every hour (and via Zürich HB every 30 min).",
      mapPinId: "zrh",
      highlights: [
        "Check out ~07:45; 13-min walk to Luzern Bahnhof.",
        "Train straight beneath Zurich Airport terminal (~09:15–09:25 arrival).",
        "EL AL LY348 departs 12:30 ZRH → lands 17:25 TLV."
      ],
      links: [
        { label: "EL AL Website", url: "https://www.elal.com" },
        { label: "SBB Timetable", url: "https://www.sbb.ch/en" }
      ]
    }
  ],

  thursdaySwaps: [
    {
      id: "plan_a",
      title: "Plan A: Ballenberg Open-Air Museum + Brienz Brunngasse",
      tag: "Recommended Change of Pace",
      bullets: [
        "Store suitcase FREE at Brienz Tourist Office (across from station).",
        "10-min bus to Ballenberg (opens 10:00; 100+ historic Swiss chalets, crafts & animals; CHF 32, 10% off online).",
        "3–4 hrs outdoors + quick 25-min stroll on Brienz's carved-chalet Brunngasse → train to Lucerne (~15:00–15:30)."
      ],
      links: [{ label: "Ballenberg Official", url: "https://ballenberg.ch/en/" }]
    },
    {
      id: "plan_b",
      title: "Plan B: Bus to Giessbach Falls + Lakeside Trail",
      tag: "Trail Instead (No Boat)",
      bullets: [
        "Store suitcase FREE at Brienz Tourist Office.",
        "15-min bus from Brienz to Giessbach Falls → walk behind the 14-tier waterfalls.",
        "Hike the gentle ~5 km (1h15–1h30) Giessbach → Brienz lakeside trail right back to your bags."
      ],
      links: [{ label: "Giessbach Falls", url: "https://www.giessbach.ch/en/" }]
    },
    {
      id: "plan_c",
      title: "Plan C: Emerald Lake Lungern Shoreline Walk",
      tag: "Low-Key / Short Day",
      bullets: [
        "Ride straight past Brienz and hop off at Lungern (flat peaceful alpine lake right on the rail line).",
        "30–90 min easy stroll + quick hop to Lucerne for extra-early Erev Shavuot cooking time."
      ],
      links: [{ label: "SBB Timetable", url: "https://www.sbb.ch/en" }]
    }
  ],

  weatherSwaps: [
    {
      title: "Base 1 Flexibility (Mon 7 – Wed 9 June)",
      badge: "3-Day Swap Pool",
      rules: [
        "Put your clearest blue-sky morning on Grindelwald-First (Bachalpsee) — clouds wipe out Eiger views fastest.",
        "Put your 2nd-best clear/dry day on Oeschinensee (the turquoise water pops brightest in sun; coaster closes when wet).",
        "Save Gorges (Aare + Rosenlaui + Trümmelbach) for the cloudiest or drizzliest day — waterfalls actually look stronger after rain!"
      ]
    },
    {
      title: "Base 2 Flexibility (Sun 13 – Mon 14 June)",
      badge: "2-Day Swap Pool",
      rules: [
        "Default order is Sun = Stoos Ridge / Mon = Mt. Titlis + Glasi Hergiswil (because Glasi is closed Sundays and sits right on the Engelberg → Luzern train line).",
        "Always check live webcams Saturday night after Havdalah (~22:15): Stoos Ridge needs dry, safe visibility, and Mt. Titlis is sharpest early (08:30–11:30 before summit clouds build).",
        "Swap Sun/Mon freely whenever weather favors Stoos on Monday — with an early Stoos start, the 10-min hop from Luzern Bhf to Glasi still fits before 17:00. Zero pre-booking on any of these, so swapping costs nothing."
      ]
    }
  ],

  rainBackups: [
    { title: "Ballenberg Open-Air Museum", desc: "Historic indoor chalets & craft workshops — great mixed/rain option (10:00–17:00).", url: "https://ballenberg.ch/en/" },
    { title: "Aare Gorge", desc: "Sheltered limestone canyon walls with dramatic roaring water even in steady rain.", url: "https://aareschlucht.ch/en" },
    { title: "Trümmelbach Falls", desc: "Entirely inside the mountain rock face — rain makes the glacial falls even louder!", url: "https://www.truemmelbachfaelle.ch/e/" },
    { title: "Glasi Hergiswil (Glassworks)", desc: "10 min by train from Luzern Bhf right on the Mt. Titlis line (Mon–Fri 09:00–17:00, closed Sunday) — live glassblowing, museum (CHF 7) & glass labyrinth (CHF 5).", url: "https://www.glasi.ch/en/" }
  ],

  optionalThrills: [
    {
      id: "oeschinensee_coaster",
      title: "Oeschinensee Hand-Braked Mountain Coaster",
      desc: "Paid on-site; you control speed with a hand brake (closes when wet). Turn off if skipping roller-coaster-style rides.",
      estUsd: 16
    },
    {
      id: "first_flyer",
      title: "Grindelwald-First Flyer (Seated Zipline)",
      desc: "Seated harness zipline from First to Schreckfeld — pay morning-of if feeling adventurous and weather permits.",
      estUsd: 36
    }
  ],

  budgetBase: [
    { id: "half_fare", label: "Swiss Half Fare Cards (×2)", note: "CHF 300 total (CHF 150/person, 1 month · SBB official)", usd: 345 },
    { id: "transit", label: "Trains & Buses (Half Fare)", note: "Est. $380–$480 (midpoint)", usd: 430 },
    { id: "lifts", label: "Lifts & Attractions", note: "Ballenberg, Titlis (CHF 51), Stoos (CHF 46), First (CHF 39), Oeschinensee, Gorges, Glasi (~$545–$595)", usd: 565 },
    { id: "food", label: "Food (Kosher Pantry + Fresh)", note: "Fish-free dry pantry + local eggs/produce ($400–$550)", usd: 475 },
    { id: "insurance", label: "Travel / Cancellation Insurance", note: "Israeli policy w/ Tzav 8/9 & Trip Guaranty ($150–$250)", usd: 200 },
    { id: "misc", label: "Lockers / Misc", note: "Backup lockers & small items ($30–$60)", usd: 45 }
  ],

  kosherLinks: [
    { label: "Swiss Kosher Lists (SIG)", url: "https://swissjews.ch/en/jewishlife/religion/kosher/kosherlists/" },
    { label: "IRGZ Zurich Koscherliste", url: "https://www.irgz.ch/" },
    { label: "ICZ Zurich", url: "https://www.icz.org/" }
  ],

  packingGroups: [
    {
      id: "shabbat_gear",
      title: "Shabbat & Shavuot Essentials",
      subtitle: "Prayers, candles, Havdalah & Shabbat prep items",
      defaultOpen: true,
      items: [
        { id: "pk_s1", label: "Siddur (with Shabbat & Shavuot / Yom Tov prayers)" },
        { id: "pk_s2", label: "Havdalah candle (braided)" },
        { id: "pk_s3", label: "Besamim (spices) & small kiddush cup" },
        { id: "pk_s4", label: "Shabbat & Yom Tov tealights (4–6) + small metal tray + matches/lighter" },
        { id: "pk_s5", label: "Shabbat tape (to tape down fridge light switch)" },
        { id: "pk_s6", label: "Foil / disposable mats to cover kosher prep surfaces" }
      ]
    },
    {
      id: "pantry_pack",
      title: "Kosher Kitchen & Fish-Free Pantry (Pack From Home)",
      subtitle: "Bring dry goods in your checked bag — no meat/dairy per Swiss customs",
      defaultOpen: true,
      items: [
        { id: "pk_p1", label: "Small travel pot + lid + sponge & dish soap" },
        { id: "pk_p2", label: "Travel knife, peeler, small cutting board & utensils" },
        { id: "pk_p3", label: "Reusable water bottles, picnic containers & ziplock bags" },
        { id: "pk_p4", label: "Red/green lentils & chickpeas (no fish)" },
        { id: "pk_p5", label: "Canned/dried beans & instant legumes" },
        { id: "pk_p6", label: "Tahini & nut butters (peanut/almond)" },
        { id: "pk_p7", label: "Oats, crackers/rice cakes, pasta/rice & energy bars" },
        { id: "pk_p8", label: "Spices, salt, olive oil & herbal tea bags" }
      ]
    },
    {
      id: "buy_local",
      title: "Buy Locally in Switzerland (Coop / Migros / Aldi / Lidl)",
      subtitle: "Fresh foods & kosher-listed supermarket items",
      defaultOpen: false,
      items: [
        { id: "pk_l1", label: "Install \"Swiss Kosher\" barcode app (SIG) before shopping" },
        { id: "pk_l2", label: "Fresh eggs (no meat/dairy from home per Swiss customs)" },
        { id: "pk_l3", label: "Fresh produce & fruit (tomatoes, cucumbers, peppers, avocados, apples/berries)" },
        { id: "pk_l4", label: "Kosher-listed bread, dairy & snacks (verify via Swiss Kosher List)" },
        { id: "pk_l5", label: "Kosher grape juice / wine for Kiddush & Havdalah" }
      ]
    },
    {
      id: "alpine_gear",
      title: "Alpine Hiking & Weather Gear (500 m – 3,020 m)",
      subtitle: "June valley warmth + snow/glacier temps on Mt. Titlis & Stoos Ridge",
      defaultOpen: false,
      items: [
        { id: "pk_a1", label: "Broken-in waterproof hiking shoes/boots" },
        { id: "pk_a2", label: "Warm layers: fleece + packable down jacket (for Mt. Titlis & Stoos Ridge)" },
        { id: "pk_a3", label: "Waterproof rain jacket" },
        { id: "pk_a4", label: "Quick-dry hiking pants & breathable layers" },
        { id: "pk_a5", label: "Warm hat & light gloves (Mt. Titlis snow / Ice Flyer)" },
        { id: "pk_a6", label: "Sunglasses, high-SPF sunscreen & lip balm (glacier glare)" },
        { id: "pk_a7", label: "20–30 L daypack + rain cover" }
      ]
    },
    {
      id: "docs_tech",
      title: "Documents, Tech & Travel Logistics",
      subtitle: "Swiss adapters, transit apps & backup essentials",
      defaultOpen: false,
      items: [
        { id: "pk_d1", label: "Passports + offline/printed bookings & travel insurance docs" },
        { id: "pk_d2", label: "Swiss Half Fare Cards + SBB Mobile app (co-passenger setup)" },
        { id: "pk_d3", label: "Type J Swiss 3-pin plug adapter (recessed Swiss outlets)" },
        { id: "pk_d4", label: "Power bank + phone charging cables" },
        { id: "pk_d5", label: "No-FX credit cards + small CHF coins (station lockers / gorges)" },
        { id: "pk_d6", label: "Basic first-aid kit, blister plasters & personal meds" }
      ]
    }
  ],

  checklists: {
    shabbat: [
      { id: "sh1", label: "Physical metal keys for BOTH main entrance & apartment door" },
      { id: "sh2", label: "No automatic / motion-sensor lights (or ability to disable)" },
      { id: "sh3", label: "Fridge light switchable off or door switch tapeable" },
      { id: "sh4", label: "Permission to light 2 small tealight candles on a metal tray" },
      { id: "sh5", label: "Local tourist tax & Guest Card confirmed + Eruv Tavshilin prep" }
    ],
    timeline: [
      { id: "t2", label: "All 9 nights booked (Studio Regina + Appartements Hofquartier)" },
      { id: "t3", label: "Book EL AL 6–15 June flights (check Classic + Protect vs Flex)" },
      { id: "t4", label: "Buy Israeli travel/cancellation insurance WITHIN 7 DAYS of flights" },
      { id: "t5", label: "Spring 2027: Check Oeschinensee gondola rules & Grosse Scheidegg bus" },
      { id: "t6", label: "Late May 2027: Double-check free-cancellation deadlines before charges" },
      { id: "t7", label: "Few days pre-trip: Buy Half Fare Cards & check Alpine webcams" }
    ]
  }
};
