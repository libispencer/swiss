window.TRIP_DATA = {
  meta: {
    title: "Switzerland Trip Hub",
    dates: "Sun 6 June – Tue 15 June 2027",
    nights: 9,
    days: 10,
    travelers: "2 adults",
    returnDeadline: "Return 15 June 2027",
    fxRate: 1.16, // 1 CHF = $1.16 USD
    budgetCap: 5500
  },

  flightTiers: [
    {
      id: "lite",
      label: "Economy Lite — $900 (2 adults)",
      name: "Economy Lite",
      priceUsd: 900,
      protectEstUsd: 0,
      summary: "Personal bag + 1 cabin bag. No checked suitcase included, non-refundable.",
      pros: ["Lowest upfront fare ($450/person)", "Same exact LY347/LY348 flight times"],
      cons: ["No big checked bag (needed for kosher pantry/pots)", "No free changes or refund"],
      url: "https://www.elal.com"
    },
    {
      id: "classic",
      label: "Economy Classic + Protect — $1,160 + ~$200 Protect",
      name: "Economy Classic + Protect",
      priceUsd: 1160,
      protectEstUsd: 200,
      summary: "1× 23 kg checked bag per person + cabin & personal bag. Recommended with EL AL Protect (~$160–$240 for two).",
      pros: ["Saves $216 vs original May 30–Jun 8 dates", "More checked baggage than needed (only 1 big bag total)", "EL AL Protect covers cancel-for-any-reason voucher up to 48 hrs pre-departure"],
      cons: ["Check Protect price at checkout — if > $150/person, Flex is better", "Verify exact voucher rules before buying"],
      url: "https://www.elal.com"
    },
    {
      id: "flex",
      label: "Economy Flex (Protect incl.) — $1,460 (2 adults)",
      name: "Economy Flex",
      priceUsd: 1460,
      protectEstUsd: 0,
      summary: "Includes EL AL Protect, 2× cabin bags + 1× 23 kg checked bag per person, seat selection, and free rebooking.",
      pros: ["Better value than Classic + Protect if Protect exceeds $150/person", "Seat selection and easier rebooking included"],
      cons: ["+$300 more upfront than Classic base fare"],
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
      cons: ["Compact 20 m² & small bath", "No post-checkout luggage storage (no issue — take bags to Brienz!)", "Family with 2 young kids upstairs"],
      url: "https://www.airbnb.com/rooms/29800993?adults=2&check_in=2027-06-06&check_out=2027-06-10&currency=CHF",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Matten+bei+Interlaken+Switzerland",
      statusTag: "Leading Pick",
      declined: false
    },
    {
      id: "villa_sonnenhof",
      name: "Backpackers Villa Sonnenhof",
      area: "Central Interlaken",
      platform: "Direct (villa.ch / bookworldhostels)",
      priceChf: 779,
      rating: "9.0/10 (3,105 reviews)",
      cancelDeadline: "Free cancel until 10:00 AM arrival day",
      walkInfo: "~10 min walk to Interlaken Ost & West",
      keyType: "Electronic keycards (no Shabbat in Base 1 — 100% OK!)",
      kitchen: "Huge shared guest kitchen + breakfast included",
      bathroom: "Private ensuite double room",
      bed: "Comfort small double bed",
      pros: ["Highest rating & cheapest option (CHF 779)", "Free cancel morning of arrival + pay on arrival", "Free luggage storage & breakfast included"],
      cons: ["Shared guest kitchen instead of private kitchenette", "Creaky floors / warm rooms (no A/C)"],
      url: "https://interlaken.bookworldhostels.com",
      secondaryUrl: "https://villa.ch/en/book/",
      secondaryLabel: "villa.ch Booking Page",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Backpackers+Villa+Sonnenhof+Interlaken",
      statusTag: "Top Alternative",
      declined: false
    },
    {
      id: "apt_heidi",
      name: "Apartment Heidi at Marktplatz",
      area: "Central Interlaken",
      platform: "Airbnb",
      priceChf: 852,
      rating: "4.80/5 (5 rev; host 4.68 / 1,077 stays)",
      cancelDeadline: "Free cancel before 5 June 2027",
      walkInfo: "3–5 min walk to Interlaken West",
      keyType: "Lockbox physical key",
      kitchen: "Full private kitchen + fridge",
      bathroom: "1 separate private bathroom",
      bed: "1BR apartment, 1 double bed",
      pros: ["Separate 1-bedroom layout + blackout blinds", "Ultra-close to Interlaken West station", "Late June 5 free cancellation"],
      cons: ["Only 5 reviews on this specific unit", "+CHF 65–73 vs Regina / Villa Sonnenhof"],
      url: "https://www.airbnb.com/rooms/1791318532859593495?adults=2&check_in=2027-06-06&check_out=2027-06-10&currency=CHF",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Marktplatz+Interlaken+Switzerland",
      statusTag: "Backup",
      declined: false
    },
    {
      id: "gasthof_hirschen",
      name: "Gasthof Hirschen",
      area: "Wilderswil",
      platform: "Booking.com / Direct",
      priceChf: 856,
      rating: "8.7/10 (806 reviews)",
      cancelDeadline: "Free cancel ~4 weeks prior (verify live terms)",
      walkInfo: "3 min walk to Wilderswil station",
      keyType: "Reception check-in",
      kitchen: "No kitchen (breakfast included)",
      bathroom: "Private attached bathroom",
      bed: "2 twin beds (15 m²)",
      pros: ["Traditional Swiss guesthouse charm", "3 min to Wilderswil station + breakfast included"],
      cons: ["No kitchen for kosher dinners", "Extra train hop to Interlaken Ost for Kandersteg & Meiringen"],
      url: "https://www.booking.com/hotel/ch/gasthof-hirschen-wilderswil.html",
      secondaryUrl: "https://en.hirschenwilderswil.ch",
      secondaryLabel: "Direct Website",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Gasthof+Hirschen+Wilderswil",
      statusTag: "Hotel Backup",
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
      keyType: "Lockbox physical key (confirm lower floor/lights/fridge)",
      kitchen: "Full kitchenette (stovetop, oven, fridge, kettle, coffee maker)",
      bathroom: "1 private bathroom (26 m² Studio Apartment)",
      bed: "1 full double bed",
      pros: ["Instant Booking.com hold — no Airbnb new-account risk!", "Best in-city Shabbat/Shavuot walk + 13 min to station", "Proven 9.3/10 rating + late June 5 free cancellation"],
      cons: ["+CHF 295 vs Stans (CHF 1,251 without free Genius login)", "No A/C (fan provided); compact bath without exhaust fan"],
      url: "https://www.booking.com/hotel/ch/appartements-hofquartier.html?checkin=2027-06-10&checkout=2027-06-15&group_adults=2&no_rooms=1&selected_currency=CHF",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Appartements+Hofquartier+Lucerne",
      statusTag: "Top In-City Hold",
      declined: false
    },
    {
      id: "charming_horw",
      name: "Charming Apt (Horw / Tribschen)",
      area: "Horw border (Lucerne South)",
      platform: "Airbnb",
      priceChf: 991,
      rating: "4.90/5 (42 reviews)",
      cancelDeadline: "Free cancel before 27 May 2027",
      walkInfo: "31 min Chabad · 36 min Shul · 5 min uphill to bus (10 min to Bhf)",
      keyType: "Lockbox physical key (confirm both doors/lights)",
      kitchen: "Full kitchen (4-burner electric stove, oven, fridge/freezer)",
      bathroom: "1 private bathroom",
      bed: "1 double bed (160 cm) + fold-out",
      pros: ["10–15 min to Lake Lucerne & Tribschen Park", "Saves CHF 135 vs Hofquartier Genius", "Safe residential walk to city"],
      cons: ["Earlier May 27 cancel deadline + Request to book", "No A/C/fan, light curtains, 5-min uphill walk to bus stop"],
      url: "https://www.airbnb.com/rooms/1407726853012134224?check_in=2027-06-10&check_out=2027-06-15&guests=2&currency=CHF",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Tribschen+Lucerne+Switzerland",
      statusTag: "In-City Alt",
      declined: false
    },
    {
      id: "stans_apt",
      name: "Stans Ground-Floor 2-Room Apt",
      area: "Stans (Nidwalden)",
      platform: "Airbnb",
      priceChf: 831,
      rating: "4.75/5 (69 reviews · Guest favorite)",
      cancelDeadline: "Free cancel before 5 June 2027",
      walkInfo: "5–10 min flat walk to Stans Bf · 27 min direct to Titlis · 15–21 min to Luzern HB · ~1h45 to ZRH",
      keyType: "Host physical key handoff (confirm both doors!)",
      kitchen: "Private kitchen (stove + fridge)",
      bathroom: "1 private bathroom",
      bed: "1 king bed (+ 2 sofa beds in 2nd room)",
      pros: ["Ground floor — zero stairs or elevator on Shabbat/Shavuot!", "Direct 27-min train to Engelberg / Mt. Titlis", "Spacious 2-room layout with king bed & quiet setting"],
      cons: ["New Airbnb account — include warm intro message + ID verification", "No A/C or washer; 1 older note saying photos looked slightly brighter"],
      url: "https://www.airbnb.com/rooms/33127436?check_in=2027-06-10&check_out=2027-06-15&guests=2&currency=CHF",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Stans+Bahnhof+Switzerland",
      statusTag: "Leading Pick",
      declined: false
    },
    {
      id: "sattel_duplex",
      name: "Sattel Modern 2.5-Room Duplex",
      area: "Sattel (Schwyz / Stoos side)",
      platform: "Airbnb",
      priceChf: 586,
      rating: "5.0/5 (260 reviews · Top 5%)",
      cancelDeadline: "Free cancel before 27 May 2027",
      walkInfo: "~15 min walk to Sattel Bf (2 min bus) · 27 min to Stoosbahn · 1h38 to ZRH · ~1h50 to Titlis",
      keyType: "Lockbox physical key",
      kitchen: "Full V-Zug kitchen (induction stove, oven, fridge/freezer, dishwasher)",
      bathroom: "1.5 private baths (bathtub)",
      bed: "1 queen bed",
      pros: ["Saves CHF 245 (~$284) vs Stans!", "Perfect 5.0 rating across 260 reviews + modern kitchen", "27 min to Stoos Ridge & fastest to Zurich Airport"],
      cons: ["Longer transit on Thu from Brienz (~2h10) and Sun to Titlis (~1h50)", "Check potential noise note & mattress gap"],
      url: "https://www.airbnb.com/rooms/35212547?check_in=2027-06-10&check_out=2027-06-15&guests=2&currency=CHF",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Sattel+Bahnhof+Switzerland",
      statusTag: "Best Saver",
      declined: false
    },
    {
      id: "studio_mythen",
      name: "Studio Mythen",
      area: "Schwyz / Rickenbach",
      platform: "Booking.com",
      priceChf: 645,
      rating: "9.4/10 (32 reviews)",
      cancelDeadline: "Free cancel before 27 May 2027",
      walkInfo: "2-min walk to bus · 24 min bus 503→501 to Stoosbahn · Schwyz Bf 1h14 to ZRH",
      keyType: "Physical key (Booking.com Key access)",
      kitchen: "Full kitchen (stovetop, oven, fridge, kettle, toaster)",
      bathroom: "1 private bathroom",
      bed: "2 twin beds",
      pros: ["No Airbnb review history required!", "9.4/10 rating, CHF 645 all-in, super close to Stoos Ridge"],
      cons: ["2 twin beds (not queen/king)", "42-min walk to Schwyz Bf (relies on local bus)"],
      url: "https://www.booking.com/hotel/ch/ferienwohnung-studio.html?checkin=2027-06-10&checkout=2027-06-15&group_adults=2&no_rooms=1&selected_currency=CHF",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Rickenbach+Schwyz+Switzerland",
      statusTag: "No-Airbnb Backup",
      declined: false
    },
    {
      id: "malters_studio",
      name: "Malters Guest Studio",
      area: "Malters (12 min west of Lucerne)",
      platform: "Airbnb",
      priceChf: 760,
      rating: "5.0/5 (9 reviews)",
      cancelDeadline: "Free cancel before 11 May 2027",
      walkInfo: "10 min walk to Malters Bf · 12–13 min to Luzern HB · 1h02 to Titlis",
      keyType: "Host physical key handoff (check-in 16:00–20:00)",
      kitchen: "Full new (2026) kitchen (stove, oven, fridge, microwave, dishwasher)",
      bathroom: "1 private bathroom (35 m²)",
      bed: "1 queen bed",
      pros: ["Brand-new 2026 single-level studio with full kitchen", "Only 12–13 min direct train to Luzern HB"],
      cons: ["Earlier May 11 cancellation deadline", "Small review sample (9 reviews)"],
      url: "https://www.airbnb.com/rooms/1631764811455577918?check_in=2027-06-10&check_out=2027-06-15&guests=2&currency=CHF",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Malters+Bahnhof+Switzerland",
      statusTag: "Backup",
      declined: false
    },
    {
      id: "hotel_alpha",
      name: "Hotel Alpha Direct — Private Bath",
      area: "Central Lucerne (Zähringerstrasse 24)",
      platform: "Direct Hotel-Spider",
      priceChf: 861,
      rating: "8.3/10 (2,787 reviews)",
      cancelDeadline: "Free cancel on BAR rate (verify exact cutoff)",
      walkInfo: "3 min Synagogue · 6 min Chabad · 12 min Luzern HB",
      keyType: "Physical metal key (Chabad-recommended)",
      kitchen: "No kitchen (breakfast included, kettle on request)",
      bathroom: "Private shower/WC (open 10–15 June!)",
      bed: "Double or twin room",
      pros: ["No Airbnb account needed; Chabad-recommended", "Steps from Synagogue & Chabad if you ever prefer Chabad Shavuot/Shabbat meals"],
      cons: ["No kitchen for self-catering", "Would add ~$195–$390 if paying for Chabad meals"],
      url: "https://reservations.hotel-spider.com/015583044f57cec6",
      secondaryUrl: "https://www.chabadluzern.com",
      secondaryLabel: "Chabad Lucerne",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Hotel+Alpha+Lucerne+Switzerland",
      statusTag: "In-City Backup",
      declined: false
    },
    {
      id: "sachseln_declined",
      name: "Sachseln Renovated Chalet Apt",
      area: "Sachseln (Obwalden)",
      platform: "Airbnb",
      priceChf: 715,
      rating: "4.97/5 (103 reviews)",
      cancelDeadline: "Declined by host",
      walkInfo: "10 min walk to Sachseln Bf",
      keyType: "Lockbox physical key",
      kitchen: "Full Siemens kitchen",
      bathroom: "1 private bath",
      bed: "1 queen bed",
      pros: ["Great rating and price"],
      cons: ["Declined 28 Dec 2026 because Airbnb account is new without prior recommendations."],
      url: "https://www.airbnb.com/rooms/50026449?check_in=2027-06-10&check_out=2027-06-15&guests=2&currency=CHF",
      statusTag: "Declined",
      declined: true
    }
  ],

  bookings: [
    {
      id: "flights",
      category: "Flights",
      title: "EL AL Nonstop TLV ↔ ZRH",
      subtitle: "LY347 (07:50→11:15) · LY348 (12:30→17:25)",
      deadline: "Target: Book Jan 2027 while fare holds",
      summaryMeta: "2 adults · Sun 6 Jun → Tue 15 Jun",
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
      title: "Interlaken / Matten (4 Nights)",
      subtitle: "Sun 6 – Thu 10 June · Electronic locks OK",
      deadline: "Free cancel before 1 Jun (Studio Regina)",
      summaryMeta: "Studio Regina / Villa Sonnenhof / Heidi / Hirschen",
      defaultStatus: "Not Started",
      hostMessageTitle: "Copyable Message to Studio Regina (Matten)",
      hostMessage: `Hi!\n\nYour studio in Matten looks great and we would love to book it for June 6–10, 2027 (2 adults). Before we reserve, could you please confirm two quick things?\n\n1. Arrival & Kitchenette: We're arriving Sunday evening (likely between 18:00 and 20:00) — is self check-in flexible for an evening arrival? Also, could you confirm the kitchenette has a working stovetop/hotplate and mini-fridge? (We keep kosher, so we bring our own small pot/utensils, cover the counter we use, and always leave everything spotless.)\n2. Tourist tax & Guest Card: Is the local Interlaken tourist tax included in the Airbnb price or paid separately on arrival, and will we receive the Interlaken Guest Card for local buses?\n\nThank you so much — looking forward to staying with you!`,
      notesPrompt: "Host reply, tourist tax confirmation, check-in instructions."
    },
    {
      id: "base2",
      category: "Base 2 Lodging",
      title: "Stans / Schwyz / Lucerne (5 Nights)",
      subtitle: "Thu 10 – Tue 15 June · Shavuot + Shabbat",
      deadline: "Free cancel before 5 Jun (Stans Apt)",
      summaryMeta: "Physical key + kitchen (Sachseln declined)",
      defaultStatus: "Not Started",
      hostMessageTitle: "Copyable Message to Base 2 Host (Stans Ground-Floor)",
      hostMessage: `Hi!\n\nYour ground-floor apartment in Stans looks wonderful, and we would love to stay with you from June 10–15, 2027 (2 adults).\n\nWe're a quiet, responsible couple traveling from Israel to hike in Switzerland — we're new to Airbnb (we created our account for this trip, so we don't have reviews yet), and we always treat places we stay in with great care and leave everything spotless.\n\nBecause we will be observing a Jewish holiday and Shabbat during our stay (Thursday evening June 10 through Saturday evening June 12), we won't be using electronics during those 48 hours and just wanted to check a few quick details before booking:\n\n1. Keys: Do the entrance and apartment doors open with a regular physical metal key (no electronic keypad or smart lock)?\n2. Lights: Are there any automatic / motion-sensor lights at the entrance, hallway, or bathroom — and if so, can they be turned off?\n3. Fridge light: Can the refrigerator light be switched off (or does it have a door switch we can temporarily tape down)?\n4. Candles: Would it be okay to light two small tealight candles on a metal tray on the kitchen table/counter on Thursday and Friday evenings?\n5. Kitchen & Arrival: We'd arrive Thursday afternoon (around 15:00–16:00) and keep kosher (we bring our own small pot/utensils and cover the counter we use). Could you confirm the stovetop/fridge are ready to use and whether local tourist tax is included?\n\nThank you so much — we'd be delighted to stay with you!`,
      notesPrompt: "Physical key/lights/fridge/candles reply & check-in time."
    },
    {
      id: "half_fare",
      category: "Rail Pass",
      title: "Swiss Half Fare Cards (×2)",
      subtitle: "CHF 150/person · Valid 1 month (50% off trains/lifts)",
      deadline: "Buy a few days before departure (early June 2027)",
      summaryMeta: "CHF 300 (~$348) · Set up SBB Mobile co-passenger",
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
    { id: "interlaken", name: "Interlaken / Matten (Base 1)", coords: [46.6788, 7.8662], group: "base", badge: "1", day: "Sun 6 – Thu 10 Jun (4 nights)", desc: "Studio Regina (CHF 787) / Villa Sonnenhof (CHF 779) / Apt Heidi (CHF 852). Central hub for all Bernese Oberland days.", links: [{ label: "Studio Regina", url: "https://www.airbnb.com/rooms/29800993?adults=2&check_in=2027-06-06&check_out=2027-06-10&currency=CHF" }, { label: "Villa Sonnenhof", url: "https://interlaken.bookworldhostels.com" }] },
    { id: "aare", name: "Aare Gorge (Meiringen)", coords: [46.7186, 8.2215], group: "base1", badge: "G", day: "Mon 7 Jun (flex)", desc: "Dramatic limestone canyon boardwalk (08:30–17:30). ~31 min direct train from Interlaken Ost.", links: [{ label: "Aare Gorge", url: "https://aareschlucht.ch/en" }] },
    { id: "rosenlaui", name: "Rosenlaui Glacier Gorge", coords: [46.6774, 8.1489], group: "base1", badge: "R", day: "Mon 7 Jun (flex)", desc: "Thundering glacial gorge (09:00–18:00) on the scenic Grosse Scheidegg PostBus route.", links: [{ label: "Rosenlaui Gorge", url: "https://rosenlauischlucht.ch/en/" }] },
    { id: "trummelbach", name: "Trümmelbach Falls", coords: [46.5698, 7.9154], group: "base1", badge: "T", day: "Mon 7 Jun (flex / Wed backup)", desc: "Ten glacial waterfalls inside the mountain (09:00–17:00), great even in rain!", links: [{ label: "Trümmelbach Falls", url: "https://www.truemmelbachfaelle.ch/e/" }] },
    { id: "oeschinensee", name: "Oeschinensee (Kandersteg)", coords: [46.4988, 7.7294], group: "base1", badge: "O", day: "Tue 8 Jun (flex)", desc: "Turquoise alpine lake walk (gondola 08:30–18:00; check 2027 slot rules). Optional hand-braked coaster.", links: [{ label: "Oeschinensee", url: "https://www.oeschinensee.ch/en/" }] },
    { id: "first", name: "Grindelwald-First & Bachalpsee", coords: [46.6626, 8.0539], group: "base1", badge: "F", day: "Wed 9 Jun (flex)", desc: "Early gondola (08:00–18:00), iconic Bachalpsee hike, optional First Flyer.", links: [{ label: "Grindelwald-First", url: "https://www.jungfrau.ch/en-gb/grindelwaldfirst/" }] },
    { id: "brienz", name: "Brienz (Free Luggage + Brunngasse)", coords: [46.7544, 8.0379], group: "optional", badge: "B", day: "Thu 10 Jun", desc: "Free bag storage at Tourist Office across from station + historic carved-chalet Brunngasse stroll.", links: [{ label: "SBB Timetable", url: "https://www.sbb.ch/en" }] },
    { id: "ballenberg", name: "Ballenberg Open-Air Museum", coords: [46.7510, 8.0885], group: "optional", badge: "M", day: "Thu 10 Jun (Plan A)", desc: "100+ historic Swiss chalets, crafts & farm animals (10:00–17:00, CHF 32, 10% off online). 10-min bus from Brienz.", links: [{ label: "Ballenberg", url: "https://ballenberg.ch/en/" }] },
    { id: "giessbach", name: "Giessbach Falls", coords: [46.7347, 8.0241], group: "optional", badge: "W", day: "Thu 10 Jun (Plan B, no boat)", desc: "15-min bus from Brienz to walk behind 14-tier waterfalls + hike ~5 km Giessbach→Brienz trail.", links: [{ label: "Giessbach", url: "https://www.giessbach.ch/en/" }] },
    { id: "lungern", name: "Lake Lungern", coords: [46.7867, 8.1575], group: "optional", badge: "L", day: "Thu 10 Jun (Plan C)", desc: "Emerald-green alpine lake with flat peaceful shoreline walk right on the Brienz→Stans train line.", links: [{ label: "SBB Timetable", url: "https://www.sbb.ch/en" }] },
    { id: "stans", name: "Stans (Base 2)", coords: [46.9571, 8.3661], group: "base", badge: "2", day: "Thu 10 – Tue 15 Jun (5 nights)", desc: "Ground-floor 2-room apt (CHF 831) — zero stairs on Shabbat/Shavuot, 27 min direct to Titlis, 15 min to Luzern HB.", links: [{ label: "Stans Apt", url: "https://www.airbnb.com/rooms/33127436?check_in=2027-06-10&check_out=2027-06-15&guests=2&currency=CHF" }] },
    { id: "titlis", name: "Mt. Titlis (Engelberg)", coords: [46.7720, 8.4378], group: "base2", badge: "M", day: "Sun 13 Jun (flex)", desc: "Rotating cable car (08:30–17:00, last up 15:30), Cliff Walk, Glacier Cave & Ice Flyer. 27 min direct from Stans!", links: [{ label: "Mt. Titlis", url: "https://www.titlis.ch/en" }] },
    { id: "stoos", name: "Stoos Ridge (Klingenstock–Fronalpstock)", coords: [46.9688, 8.6373], group: "base2", badge: "S", day: "Mon 14 Jun (flex finale)", desc: "Klingenstock chairlift opens Sat 12 June 2027! Iconic panoramic ridge hike for your Peak-End finale.", links: [{ label: "Stoos", url: "https://www.stoos.ch/en" }] },
    { id: "lucerne", name: "Lucerne (Shul / Chabad / Hofquartier)", coords: [47.0493, 8.3046], group: "hub", badge: "★", day: "City / Base 2 Hold", desc: "Synagogue Bruchstrasse 51 & Chabad Pilatusstrasse 20 (no eruv in Lucerne). Hofquartier (CHF 1,126 Genius) & Hotel Alpha (CHF 861) backups.", links: [{ label: "Hofquartier", url: "https://www.booking.com/hotel/ch/appartements-hofquartier.html?checkin=2027-06-10&checkout=2027-06-15&group_adults=2&no_rooms=1&selected_currency=CHF" }, { label: "Chabad Lucerne", url: "https://www.chabadluzern.com" }] },
    { id: "sattel", name: "Sattel Duplex (Backup Base 2)", coords: [47.0807, 8.6348], group: "optional", badge: "B2", day: "Backup Base 2", desc: "5.0/5 (260 rev), CHF 586 — 27 min to Stoosbahn, 1h38 to ZRH.", links: [{ label: "Sattel Duplex", url: "https://www.airbnb.com/rooms/35212547?check_in=2027-06-10&check_out=2027-06-15&guests=2&currency=CHF" }] }
  ],

  routePolyline: [
    [47.4582, 8.5555], // ZRH
    [47.0493, 8.3046], // Lucerne (rail corridor)
    [46.9571, 8.3661], // Stans (passing through)
    [46.7867, 8.1575], // Lungern
    [46.7544, 8.0379], // Brienz
    [46.6788, 7.8662]  // Interlaken/Matten
  ],

  returnPolyline: [
    [46.9571, 8.3661], // Stans
    [47.0493, 8.3046], // Lucerne
    [47.4582, 8.5555]  // ZRH
  ],

  itinerary: [
    {
      dayNum: 1,
      dateLabel: "Sun 6 Jun",
      weekday: "Day 1",
      base: "Base 1 · Interlaken",
      cardType: "travel",
      title: "✈️🚆 Arrival in Zurich → Train Straight to Interlaken",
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
      title: "🌊🏞️ Aare Gorge + Rosenlaui Glacier Gorge + Trümmelbach Falls",
      summary: "Gentler Day 2 warm-up with dramatic water gorges & Grosse Scheidegg PostBus.",
      badges: ["Weather-Flex (Mon–Wed)", "Rain-Friendly"],
      transit: "Interlaken Ost → Meiringen (31 min) · PostBus · Lauterbrunnen → Interlaken Ost (22 min)",
      costEst: "Aare ~CHF 12 · Rosenlaui ~CHF 10 · Trümmelbach ~CHF 15 (+ Half Fare bus/trains)",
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
      title: "🚡💧 Oeschinensee Alpine Lake (Kandersteg)",
      summary: "Gondola up (08:30–18:00), emerald lake walk & optional hand-braked mountain coaster.",
      badges: ["Weather-Flex (Mon–Wed)", "Check 2027 Slot Rules"],
      transit: "Interlaken Ost → Spiez → Kandersteg: ~55–70 min (1 transfer)",
      costEst: "Gondola ~CHF 17–20/p round trip (Half Fare) · Optional coaster extra",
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
      title: "🥾🏔️ Grindelwald-First & Bachalpsee Hike",
      summary: "Early gondola (08:00–18:00), panoramic Bachalpsee alpine lake hike & optional First Flyer.",
      badges: ["Weather-Flex (Mon–Wed)", "Alpine Highlight"],
      transit: "Interlaken Ost → Grindelwald (33–35 min direct BOB train) + gondola",
      costEst: "First gondola ~CHF 34–38/p (Half Fare) · First Flyer optional extra",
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
      title: "🚆🏛️ Brienz Stop (Ballenberg OR Giessbach Trail) → Stans + Erev Shavuot 🕯️",
      summary: "No boat, no advance booking! Store bags free in Brienz, pick Plan A or B morning-of, arrive Base 2 ~15:00–15:30.",
      badges: ["Erev Shavuot (~21:00)", "No Pre-Booking"],
      transit: "Interlaken Ost → Brienz (18 min) → Stans (~1h15 via Hergiswil)",
      costEst: "Ballenberg CHF 32/ad (10% off online) OR Giessbach bus + free trail",
      weatherNote: "Cloudy/museum mood → Plan A (Ballenberg). Sunny/trail mood → Plan B (Giessbach Falls → Brienz trail). See Swaps tab!",
      mapPinId: "ballenberg",
      highlights: [
        "Check out ~08:30–09:00 → train to Brienz (18 min) → leave luggage FREE at Brienz Tourist Office (station lockers backup).",
        "Plan A: 10-min bus to Ballenberg Swiss Open-Air Museum (3–4 hrs outdoors) + 25-min Brunngasse chalet stroll.",
        "Plan B (no boat): 15-min bus to Giessbach Falls, walk behind waterfalls, hike ~5 km Giessbach→Brienz lakeside trail.",
        "Arrive Stans ~15:00–15:30 (5.5+ hrs before ~21:00 Shavuot candle lighting). Set up Eruv Tavshilin!"
      ],
      links: [
        { label: "Ballenberg Museum", url: "https://ballenberg.ch/en/" },
        { label: "Giessbach Falls", url: "https://www.giessbach.ch/en/" },
        { label: "SBB Timetable", url: "https://www.sbb.ch/en" }
      ]
    },
    {
      dayNum: 6,
      dateLabel: "Fri 11 Jun",
      weekday: "Day 6",
      base: "Base 2 · Stans",
      cardType: "holiday",
      title: "🕯️🌸 Shavuot (Yom Tov — 48-Hr Block Starts)",
      summary: "Self-catered holiday meals (via Eruv Tavshilin) + relaxed village & countryside walks in Stans.",
      badges: ["Shavuot", "Zero Transit"],
      transit: "On foot only — no trains or electronics",
      costEst: "$0 (self-catered)",
      weatherNote: "Built-in psychological recovery day mid-trip! Light candles for Shabbat before sunset (~21:00).",
      mapPinId: "stans",
      highlights: [
        "Enjoy self-catered Shavuot meals cooked/warmed via Thursday's Eruv Tavshilin.",
        "Gentle walking loops right from Stans: historic village square, Stanserhorn base meadows, and valley paths.",
        "*(If staying in Lucerne instead: Chabad meals + Old Town bridges, Musegg Wall, Lakefront & Lion Monument; no eruv in Lucerne.)*"
      ],
      links: [
        { label: "Chabad Lucerne (info)", url: "https://www.chabadluzern.com" },
        { label: "Google Maps: Stans", url: "https://www.google.com/maps/search/?api=1&query=Stans+Switzerland" }
      ]
    },
    {
      dayNum: 7,
      dateLabel: "Sat 12 Jun",
      weekday: "Day 7",
      base: "Base 2 · Stans",
      cardType: "holiday",
      title: "🕯️🌿 Shabbat in Stans",
      summary: "Full rest day, quiet scenic walks & savoring before the big Sun/Mon mountain finale.",
      badges: ["Shabbat", "Zero Transit"],
      transit: "On foot only — no trains or electronics",
      costEst: "$0 (self-catered)",
      weatherNote: "Note: Stoos Klingenstock chairlift officially opens today — ready for Sun/Mon!",
      mapPinId: "stans",
      highlights: [
        "Relaxed Shabbat morning & afternoon with no schedules or packing.",
        "Note: ground-floor Stans apartment means zero stairs or elevator worries.",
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
      base: "Base 2 · Stans",
      cardType: "normal",
      title: "❄️🚠 Mt. Titlis (Glacier, Cliff Walk & Ice Flyer)",
      summary: "Direct 27-min train from Stans to Engelberg! Cable cars 08:30–17:00 (last up 15:30).",
      badges: ["Weather-Flex (Sun–Mon)", "Direct from Stans!"],
      transit: "Stans → Engelberg: 27–29 min direct (Zentralbahn RE44 / IR42)",
      costEst: "Cable car ~CHF 51–55/p (Half Fare) · Ice Flyer optional",
      weatherNote: "Early start for crisp glacier visibility before clouds build. Swap with Stoos Ridge if Sunday looks clearer for hiking.",
      mapPinId: "titlis",
      highlights: [
        "Huge Stans perk: direct 27-minute train to Engelberg — half the travel time from Lucerne!",
        "Includes Titlis Cliff Walk suspension bridge & Glacier Cave.",
        "Ice Flyer chairlift operates 09:30–16:00, weather permitting."
      ],
      links: [
        { label: "Mt. Titlis Official", url: "https://www.titlis.ch/en" },
        { label: "Google Maps", url: "https://www.google.com/maps/search/?api=1&query=Titlis+Engelberg" }
      ]
    },
    {
      dayNum: 9,
      dateLabel: "Mon 14 Jun",
      weekday: "Day 9",
      base: "Base 2 · Stans",
      cardType: "normal",
      title: "⛰️🥾 Stoos Ridge Hike (Klingenstock → Fronalpstock)",
      summary: "Iconic panoramic ridge hike — unlocked by shifting to 6–15 June! Your Peak-End finale.",
      badges: ["Peak-End Finale", "Weather-Flex (Sun–Mon)"],
      transit: "Stans → Luzern → Schwyz → Bus 501 → Stoosbahn (~1h35–1h50)",
      costEst: "Stoos Peak Experience ~CHF 30–35/p (Half Fare)",
      weatherNote: "Check Stoos webcam & trail status before leaving — ridge trails require dry, safe conditions.",
      mapPinId: "stoos",
      highlights: [
        "Unlocked specifically by the 6–15 June dates (Klingenstock opens Sat 12 June 2027).",
        "Steepest funicular (gentle seated ride!) + chairlift to Klingenstock → ~2.5-hr ridge hike with 360° lake & alpine views to Fronalpstock.",
        "Return to Stans for a calm final dinner & easy packing before Tuesday morning."
      ],
      links: [
        { label: "Stoos Official", url: "https://www.stoos.ch/en" },
        { label: "Google Maps", url: "https://www.google.com/maps/search/?api=1&query=Stoos+Fronalpstock" }
      ]
    },
    {
      dayNum: 10,
      dateLabel: "Tue 15 Jun",
      weekday: "Day 10",
      base: "Departure",
      cardType: "travel",
      title: "🚆✈️ Fly Home — Stans → Zurich Airport → EL AL LY348",
      summary: "Leave apartment ~07:05–07:15 → ZRH ~09:15–09:30 (~3 hrs buffer for EL AL security) → 12:30 flight.",
      badges: ["3+ Hr EL AL Buffer", "Trains Every 30 Min"],
      transit: "Stans → Luzern HB (15–21 min) → ZRH Airport (1h03–1h15) · ~1h45–2h00 door-to-door",
      costEst: "Included in train budget (~CHF 22/p Half Fare)",
      weatherNote: "Catching the 07:25/07:35 train leaves 3+ hrs before 12:30 takeoff — even 1 missed train keeps ~2h40 buffer.",
      mapPinId: "zrh",
      highlights: [
        "Check out ~07:05–07:15; walk 5–10 min (flat) to Stans Bahnhof.",
        "Train via Luzern HB directly beneath Zurich Airport terminal (~09:15–09:30 arrival).",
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
        "3–4 hrs outdoors + quick 25-min stroll on Brienz's carved-chalet Brunngasse → train to Stans (~15:00–15:30)."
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
        "30–90 min easy stroll + quick hop to Stans for extra-early Erev Shavuot cooking time."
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
        "Stoos Ridge needs dry, safe visibility — check the live Stoos webcam Saturday night after Havdalah (~22:15).",
        "Mt. Titlis is fantastic on clear mornings (08:30–11:30 before summit clouds build). Swap Sun/Mon freely so the clearest hiking day lands on Stoos Ridge!",
        "Zero pre-booking on either lift, so swapping costs nothing."
      ]
    }
  ],

  rainBackups: [
    { title: "Ballenberg Open-Air Museum", desc: "Historic indoor chalets & craft workshops — great mixed/rain option (10:00–17:00).", url: "https://ballenberg.ch/en/" },
    { title: "Aare Gorge", desc: "Sheltered limestone canyon walls with dramatic roaring water even in steady rain.", url: "https://aareschlucht.ch/en" },
    { title: "Trümmelbach Falls", desc: "Entirely inside the mountain rock face — rain makes the glacial falls even louder!", url: "https://www.truemmelbachfaelle.ch/e/" },
    { title: "Glasi Hergiswil (Glassworks)", desc: "Right next to Stans (Mon–Fri 09:00–17:00, closed Sunday) — interactive glassblowing & museum.", url: "https://www.glasi.ch/en/" }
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

  droppedItems: [
    { item: "Lindt Home of Chocolate", reason: "Dropped to simplify arrival day — go straight ZRH → Interlaken with no Zurich HB locker stop." },
    { item: "Gelmerbahn Funicular", reason: "Dropped — steep open-air roller-coaster-style ride isn't preferred; replaced with Ballenberg / Giessbach trail." },
    { item: "Stanserhorn CabriO", reason: "Traded for Stoos Ridge (Klingenstock–Fronalpstock), unlocked by shifting to 6–15 June." },
    { item: "Lake Lucerne & Lake Brienz Boats", reason: "Skipped to keep schedule and transit simpler and lower cost." },
    { item: "Rental Car (Zurich Airport)", reason: "Costs $300–$1,100 MORE than trains for 2 adults (fuel, parking, lost 50% lift discounts), idle on Shabbat/Chag, banned on Grosse Scheidegg." },
    { item: "Schilthorn", reason: "Avoids paying twice for a high glacier viewpoint alongside Mt. Titlis." },
    { item: "BEATUS Solbad / E-bikes / Mountain Carts / Rowboat", reason: "Trimmed to stay well under the $5,500 budget cap and keep days relaxed." },
    { item: "Sachseln Renovated Chalet Apt", reason: "Declined by host on 28 Dec 2026 due to new Airbnb account without prior recommendations." }
  ],

  budgetBase: [
    { id: "half_fare", label: "Swiss Half Fare Cards (×2)", note: "CHF 300 total (CHF 150/person, 1 month)", usd: 348 },
    { id: "transit", label: "Trains & Buses (Half Fare)", note: "Est. $380–$480 (midpoint)", usd: 430 },
    { id: "lifts", label: "Lifts & Attractions", note: "Ballenberg, Titlis, Stoos, First, Oeschinensee, Gorges ($450–$540)", usd: 495 },
    { id: "food", label: "Food (Kosher Pantry + Fresh)", note: "Fish-free dry pantry + local eggs/produce ($400–$550)", usd: 475 },
    { id: "insurance", label: "Travel / Cancellation Insurance", note: "Israeli policy w/ Tzav 8/9 & Trip Guaranty ($150–$250)", usd: 200 },
    { id: "misc", label: "Lockers / Misc", note: "Backup lockers & small items ($30–$60)", usd: 45 }
  ],

  kosherLinks: [
    { label: "Swiss Kosher Lists Portal (SIG · Coop/Migros/ICZ/IRGZ)", url: "https://swissjews.ch/en/jewishlife/religion/kosher/kosherlists/" },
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
      { id: "t2", label: "Message & lock free-cancellation Base 1 & Base 2 holds" },
      { id: "t3", label: "Book EL AL 6–15 June flights (check Classic + Protect vs Flex)" },
      { id: "t4", label: "Buy Israeli travel/cancellation insurance WITHIN 7 DAYS of flights" },
      { id: "t5", label: "Spring 2027: Check Oeschinensee gondola rules & Grosse Scheidegg bus" },
      { id: "t6", label: "Late May 2027: Double-check free-cancellation deadlines before charges" },
      { id: "t7", label: "Few days pre-trip: Buy Half Fare Cards & check Alpine webcams" }
    ]
  }
};
