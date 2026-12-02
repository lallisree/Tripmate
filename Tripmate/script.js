/* ==========================================================================
   TRIPMATE (TRAVEL-TIME) - APPLICATION CORE
   Centralized destination catalog, auth, trip planning, itinerary builder,
   budget calculator, bookings, and UI helpers.
   ========================================================================== */

const DESTINATIONS = {
    ooty: {
        id: "ooty",
        name: "Ooty",
        subtitle: "Queen of the Nilgiris",
        state: "Tamil Nadu",
        location: "Nilgiri Hills, Tamil Nadu",
        category: "Hill Station",
        tags: ["Family", "Honeymoon", "Relaxation"],
        bestTime: "October - June",
        duration: "3 Days / 2 Nights",
        pricePerPerson: 5999,
        originalPrice: 7499,
        offerBadge: "20% OFF",
        rating: 4.8,
        hotelPerNight: 2200,
        foodPerDay: 750,
        transportEst: 2800,
        activitiesEst: 1500,
        image: "https://i.pinimg.com/736x/60/81/60/6081606799c9de22ff6404a2ba37ede1.jpg",
        description:
            "Nestled in the Nilgiri Hills, Ooty charms visitors with misty eucalyptus forests, sprawling tea estates, colonial heritage, and the iconic Nilgiri Mountain Railway.",
        highlights: [
            "Ooty Lake & Boathouse",
            "Government Botanical Garden",
            "Doddabetta Peak Viewpoint",
            "Nilgiri Mountain Toy Train",
            "Coonoor & Sim's Park Tea Estates"
        ],
        itineraryDays: [
            ["🚗 Arrival & Check-in at Nilgiri Resort", "🚣 Evening Boating at Ooty Lake", "🛍️ Charring Cross Local Market Stroll"],
            ["🌿 Morning Walk at Botanical Garden", "⛰️ Panoramic Views from Doddabetta Peak", "🫖 Tea Factory & Chocolate Museum Tour"],
            ["🚂 Heritage Toy Train Ride to Coonoor", "🌸 Sim's Park & Dolphin's Nose Viewpoint", "🍴 Traditional South Indian Dinner & Departure"]
        ]
    },
    munnar: {
        id: "munnar",
        name: "Munnar",
        subtitle: "Emerald Tea Valleys of Kerala",
        state: "Kerala",
        location: "Idukki District, Kerala",
        category: "Tea & Mist",
        tags: ["Honeymoon", "Relaxation", "Family"],
        bestTime: "September - May",
        duration: "3 Days / 2 Nights",
        pricePerPerson: 6499,
        originalPrice: 7999,
        offerBadge: "BESTSELLER",
        rating: 4.9,
        hotelPerNight: 2500,
        foodPerDay: 800,
        transportEst: 3200,
        activitiesEst: 1800,
        image: "https://i.pinimg.com/736x/04/95/5a/04955a44d63b56fc05acfd7dc5dd3754.jpg",
        description:
            "Munnar sits at the confluence of three mountain streams in the Western Ghats, carpeted with rolling emerald tea plantations, misty valleys, and rare Neelakurinji blooms.",
        highlights: [
            "Eravikulam National Park",
            "Tata Tea Museum",
            "Mattupetty Dam & Echo Point",
            "Top Station Sunrise",
            "Attukad Waterfalls"
        ],
        itineraryDays: [
            ["🚗 Scenic Drive past Cheeyappara Waterfalls", "🏨 Hilltop Resort Check-in", "🌅 Sunset Walk through Tea Plantations"],
            ["🐐 Eravikulam National Park Wildlife Safari", "🫖 Tata Tea Museum & Tasting", "🌊 Mattupetty Dam Speed Boating & Echo Point"],
            ["🌄 Sunrise at Top Station", "🌺 Rose Garden & Spice Market Shopping", "🍛 Kerala Sadhya Lunch & Departure"]
        ]
    },
    manali: {
        id: "manali",
        name: "Manali",
        subtitle: "Snow Peaks & Himalayan Adventure",
        state: "Himachal Pradesh",
        location: "Kullu Valley, Himachal Pradesh",
        category: "Adventure",
        tags: ["Adventure", "Honeymoon", "Family"],
        bestTime: "October - June",
        duration: "4 Days / 3 Nights",
        pricePerPerson: 9999,
        originalPrice: 12499,
        offerBadge: "20% OFF",
        rating: 4.9,
        hotelPerNight: 3000,
        foodPerDay: 950,
        transportEst: 4800,
        activitiesEst: 3200,
        image: "https://i.pinimg.com/736x/77/6a/87/776a87d321f386d5a32709c87e798cb0.jpg",
        description:
            "Set along the Beas River with dramatic snow-dusted Himalayan peaks, Manali is India's premier destination for paragliding, snow sports, riverside cafes, and mountain passes.",
        highlights: [
            "Solang Valley Adventure Sports",
            "Atal Tunnel & Sissu Valley",
            "Hadimba Devi Cedar Temple",
            "Old Manali Riverside Cafes",
            "Vashisht Hot Water Springs"
        ],
        itineraryDays: [
            ["🚗 Arrival in Kullu Valley & Hotel Check-in", "🌲 Hadimba Devi Temple & Van Vihar", "☕ Evening Cafe Hopping in Old Manali"],
            ["🎿 Solang Valley Paragliding & Ziplining", "❄️ Snow Point Exploration", "🔥 Bonfire & Himachali Folk Dinner"],
            ["🛣️ Drive through Atal Tunnel to Sissu Waterfall", "🏔️ Lahaul Valley Glacier Views", "🛍️ Mall Road Shopping"],
            ["♨️ Vashisht Hot Springs Visit", "🌊 Beas Riverbank Walk", "🚌 Departure"]
        ]
    },
    kodaikanal: {
        id: "kodaikanal",
        name: "Kodaikanal",
        subtitle: "Princess of Hill Stations",
        state: "Tamil Nadu",
        location: "Palani Hills, Tamil Nadu",
        category: "Lakes & Forests",
        tags: ["Relaxation", "Family", "Honeymoon"],
        bestTime: "September - May",
        duration: "3 Days / 2 Nights",
        pricePerPerson: 5499,
        originalPrice: 6499,
        offerBadge: "VALUE DEAL",
        rating: 4.7,
        hotelPerNight: 1900,
        foodPerDay: 700,
        transportEst: 2500,
        activitiesEst: 1400,
        image: "https://i.pinimg.com/736x/16/a4/8e/16a48ecebf7a3d702448f5f1be043a5a.jpg",
        description:
            "Perched high in the Palani Hills, Kodaikanal offers star-shaped glacial lakes, pine-scented walking trails, dramatic valley cliffs, and homemade artisanal chocolates.",
        highlights: [
            "Kodaikanal Star Lake & Cycling",
            "Coaker's Walk Cliff Path",
            "Pillar Rocks & Guna Caves",
            "Pine Forest & Bryant Park",
            "Dolphin's Nose Trek"
        ],
        itineraryDays: [
            ["🚗 Arrival & Lakeside Resort Check-in", "🚲 Cycling & Boating at Kodaikanal Lake", "🌅 Evening Mist Walk at Coaker's Walk"],
            ["🌲 Pine Forest & Guna Caves Trail", "🪨 Pillar Rocks & Green Valley View", "🌺 Bryant Park Botanical Tour"],
            ["🥾 Morning Trek to Dolphin's Nose", "🍫 Homemade Chocolate & Eucalyptus Oil Shopping", "🚗 Return Journey"]
        ]
    },
    coorg: {
        id: "coorg",
        name: "Coorg",
        subtitle: "Scotland of India & Coffee Trails",
        state: "Karnataka",
        location: "Kodagu District, Karnataka",
        category: "Coffee & Wildlife",
        tags: ["Relaxation", "Adventure", "Family"],
        bestTime: "October - March",
        duration: "3 Days / 2 Nights",
        pricePerPerson: 6999,
        originalPrice: 8299,
        offerBadge: "15% OFF",
        rating: 4.8,
        hotelPerNight: 2400,
        foodPerDay: 850,
        transportEst: 3000,
        activitiesEst: 2000,
        image: "https://i.pinimg.com/736x/05/b9/80/05b980b0dacb60d07999c3175d35b2f6.jpg",
        description:
            "Famous for aromatic coffee estates, misty hills, cascading waterfalls, and warm Kodava hospitality, Coorg blends tranquil plantation stays with rich heritage.",
        highlights: [
            "Abbey Falls",
            "Raja's Seat Sunset Point",
            "Dubare Elephant Camp",
            "Namdroling Golden Temple",
            "Guided Coffee Estate Walk"
        ],
        itineraryDays: [
            ["🚗 Check-in at Coffee Plantation Homestay", "☕ Guided Coffee & Spice Estate Walk", "🌅 Sunset Panorama at Raja's Seat"],
            ["🐘 Morning Visit to Dubare Elephant Camp", "🛕 Namdroling Monastery (Golden Temple)", "💦 Abbey Falls Visit"],
            ["⛰️ Mandalpatti Jeep Safari", "🍯 Kodagu Honey, Coffee & Spice Shopping", "🍴 Authentic Pandi Curry / Coorg Feast & Departure"]
        ]
    },
    wayanad: {
        id: "wayanad",
        name: "Wayanad",
        subtitle: "Waterfalls, Caves & Misty Peaks",
        state: "Kerala",
        location: "Western Ghats, Kerala",
        category: "Nature & Wildlife",
        tags: ["Adventure", "Family", "Relaxation"],
        bestTime: "October - May",
        duration: "3 Days / 2 Nights",
        pricePerPerson: 5999,
        originalPrice: 7199,
        offerBadge: "POPULAR",
        rating: 4.8,
        hotelPerNight: 2100,
        foodPerDay: 750,
        transportEst: 2900,
        activitiesEst: 1700,
        image: "https://i.pinimg.com/1200x/a6/b5/8b/a6b58bc0f558b1787527ca89e929b64c.jpg",
        description:
            "Wayanad is a lush green paradise of ancient petroglyph caves, bamboo forests, wildlife sanctuaries, heart-shaped mountain lakes, and roaring waterfalls.",
        highlights: [
            "Edakkal Prehistoric Caves",
            "Chembra Peak Heart Lake",
            "Banasura Sagar Dam",
            "Soochipara Waterfalls",
            "Muthanga Wildlife Sanctuary"
        ],
        itineraryDays: [
            ["🚗 Arrival via Thamarassery Ghat Hairpins", "💦 Soochipara Waterfalls Trek", "🌄 Pookode Lake Kayaking"],
            ["🪨 Edakkal Caves Ancient Petroglyphs", "💧 Banasura Sagar Dam & Zip Line", "🌿 Bamboo Village & Craft Tour"],
            ["🚙 Morning Wildlife Safari at Muthanga", "🛍️ Wayanad Spices & Bamboo Shopping", "🚗 Return Journey"]
        ]
    }
};

/* ==========================================================================
   UTILITY HELPERS
   ========================================================================== */

function escapeHTML(str) {
    if (str === null || str === undefined) return "";
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function formatINR(amount) {
    return "₹" + Number(amount || 0).toLocaleString("en-IN");
}

function getQueryParam(name) {
    const params = new URLSearchParams(window.location.search);
    return params.get(name);
}

function findDestinationByKeyOrName(value) {
    if (!value) return null;
    const key = value.trim().toLowerCase();
    if (DESTINATIONS[key]) return DESTINATIONS[key];
    return (
        Object.values(DESTINATIONS).find(
            (d) => d.name.toLowerCase() === key
        ) || null
    );
}

function showToast(message, type = "info") {
    let container = document.getElementById("toast-container");
    if (!container) {
        container = document.createElement("div");
        container.id = "toast-container";
        document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    const icons = {
        success: "✅",
        error: "⚠️",
        info: "ℹ️"
    };
    toast.innerHTML = `<span>${icons[type] || "ℹ️"}</span><span>${escapeHTML(message)}</span>`;
    container.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add("show"));

    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 300);
    }, 3200);
}

/* ==========================================================================
   NAVIGATION, AUTH STATE & SHARED CHROME
   ========================================================================== */

function getCurrentUser() {
    try {
        const raw = localStorage.getItem("tripmate_current_user");
        if (raw) return JSON.parse(raw);
    } catch (e) {
        // ignore parse errors
    }
    const legacyName = localStorage.getItem("username");
    const legacyEmail = localStorage.getItem("email");
    if (legacyName) {
        return { username: legacyName, email: legacyEmail || "" };
    }
    return null;
}

function getUsersList() {
    try {
        return JSON.parse(localStorage.getItem("tripmate_users")) || [];
    } catch (e) {
        return [];
    }
}

function logoutUser() {
    localStorage.removeItem("tripmate_current_user");
    localStorage.removeItem("username");
    localStorage.removeItem("email");
    showToast("Logged out successfully.", "info");
    setTimeout(() => {
        window.location.href = "index.html";
    }, 500);
}

function initNavbar() {
    const nav = document.querySelector("nav");
    if (!nav) return;

    // Highlight active page link
    const currentFile =
        window.location.pathname.split("/").pop() || "index.html";
    const navLinks = nav.querySelectorAll("ul li a");
    navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        if (href && href.split("?")[0].split("#")[0] === currentFile) {
            link.classList.add("active");
        }
    });

    // Update Auth / Register button area
    const authContainer = nav.querySelector(".nav-auth");
    const user = getCurrentUser();
    if (authContainer) {
        if (user) {
            authContainer.innerHTML = `
                <div class="user-pill">
                    <span class="user-avatar">${escapeHTML(user.username.charAt(0).toUpperCase())}</span>
                    <span class="user-name">${escapeHTML(user.username)}</span>
                    <button type="button" class="logout-btn" onclick="logoutUser()" title="Sign Out">
                        <i data-lucide="log-out" class="icon-sm"></i> Logout
                    </button>
                </div>
            `;
        } else {
            authContainer.innerHTML = `<a href="login.html" class="register-btn icon-inline"><i data-lucide="user-plus" class="icon-sm"></i> Login / Register</a>`;
        }
    }

    // Mobile hamburger toggle
    const menuToggle = nav.querySelector(".menu-toggle");
    const navList = nav.querySelector("ul");
    if (menuToggle && navList) {
        menuToggle.addEventListener("click", () => {
            navList.classList.toggle("open");
            menuToggle.classList.toggle("open");
        });
    }
    refreshLucideIcons();
}

/* ==========================================================================
   DESTINATIONS CATALOG & FILTERING (destinations.html)
   ========================================================================== */

function initDestinationsPage() {
    const grid = document.getElementById("destinationsGrid");
    if (!grid) return;

    const searchInput = document.getElementById("destSearch");
    const categorySelect = document.getElementById("destCategory");
    const priceSelect = document.getElementById("destPrice");
    const countLabel = document.getElementById("destCount");

    function renderGrid() {
        const query = (searchInput?.value || "").trim().toLowerCase();
        const category = categorySelect?.value || "all";
        const maxPrice = Number(priceSelect?.value || 0);

        const list = Object.values(DESTINATIONS).filter((dest) => {
            const matchesQuery =
                !query ||
                dest.name.toLowerCase().includes(query) ||
                dest.state.toLowerCase().includes(query) ||
                dest.subtitle.toLowerCase().includes(query) ||
                dest.highlights.some((h) => h.toLowerCase().includes(query));

            const matchesCategory =
                category === "all" ||
                dest.tags.includes(category) ||
                dest.category.toLowerCase().includes(category.toLowerCase());

            const matchesPrice =
                !maxPrice || dest.pricePerPerson <= maxPrice;

            return matchesQuery && matchesCategory && matchesPrice;
        });

        if (countLabel) {
            countLabel.textContent = `Showing ${list.length} of ${Object.keys(DESTINATIONS).length} destinations`;
        }

        if (list.length === 0) {
            grid.innerHTML = `
                <div class="empty-state" style="grid-column: 1 / -1;">
                    <h3>No matching destinations found</h3>
                    <p>Try clearing your search or adjusting the price and travel style filters.</p>
                    <button type="button" onclick="resetDestinationFilters()">Reset Filters</button>
                </div>
            `;
            return;
        }

        grid.innerHTML = list
            .map(
                (dest) => `
            <article class="card destination-card">
                <div class="card-img-wrap">
                    <img src="${escapeHTML(dest.image)}" alt="${escapeHTML(dest.name)}" loading="lazy"
                         onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22240%22><rect width=%22100%25%22 height=%22100%25%22 fill=%22%233b1f0b%22/><text x=%2250%25%22 y=%2250%25%22 fill=%22%23fff%22 font-size=%2224%22 text-anchor=%22middle%22 dy=%22.3em%22>${escapeHTML(dest.name)}</text></svg>'">
                    <span class="badge-offer">${escapeHTML(dest.offerBadge)}</span>
                    <span class="badge-rating">★ ${dest.rating}</span>
                </div>
                <div class="card-content">
                    <div class="card-meta">
                        <span>📍 ${escapeHTML(dest.state)}</span>
                        <span>⏱️ ${escapeHTML(dest.duration)}</span>
                    </div>
                    <h3>${escapeHTML(dest.name)}</h3>
                    <p>${escapeHTML(dest.subtitle)}</p>
                    <div class="card-tags">
                        ${dest.tags.map((t) => `<span class="tag">${escapeHTML(t)}</span>`).join("")}
                    </div>
                    <div class="card-footer">
                        <div class="price-box">
                            <span class="price-old">${formatINR(dest.originalPrice)}</span>
                            <span class="price-now">${formatINR(dest.pricePerPerson)}</span>
                            <small>/person</small>
                        </div>
                        <a href="destination-details.html?place=${encodeURIComponent(dest.id)}">
                            <button type="button">View Details <i data-lucide="arrow-right" class="icon-sm"></i></button>
                        </a>
                    </div>
                </div>
            </article>
        `
            )
            .join("");

        initTiltCards(grid);
        refreshLucideIcons();
        if (window.gsap && !prefersReducedMotion()) {
            gsap.fromTo(
                grid.querySelectorAll(".card"),
                { y: 24, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.55, stagger: 0.08, ease: "power2.out", clearProps: "transform" }
            );
        }
    }

    window.resetDestinationFilters = () => {
        if (searchInput) searchInput.value = "";
        if (categorySelect) categorySelect.value = "all";
        if (priceSelect) priceSelect.value = "0";
        renderGrid();
    };

    const initialTag = getQueryParam("tag");
    if (initialTag && categorySelect) {
        categorySelect.value = initialTag;
    }

    searchInput?.addEventListener("input", renderGrid);
    categorySelect?.addEventListener("change", renderGrid);
    priceSelect?.addEventListener("change", renderGrid);

    renderGrid();
}

/* ==========================================================================
   DESTINATION DETAILS (destination-details.html)
   ========================================================================== */

function initDestinationDetailsPage() {
    const detailsRoot = document.getElementById("destinationDetailsRoot");
    if (!detailsRoot) return;

    const placeParam = getQueryParam("place") || "ooty";
    const dest = findDestinationByKeyOrName(placeParam) || DESTINATIONS.ooty;

    document.title = `${dest.name} | Tripmate`;

    const titleEl = document.getElementById("placeName");
    const subtitleEl = document.getElementById("placeSubtitle");
    const imgEl = document.getElementById("placeImage");
    const aboutEl = document.getElementById("placeAbout");
    const locEl = document.getElementById("placeLocation");
    const bestTimeEl = document.getElementById("placeBestTime");
    const priceEl = document.getElementById("placePrice");
    const durationEl = document.getElementById("placeDuration");
    const placesEl = document.getElementById("placeHighlights");
    const planLink = document.getElementById("planTripLink");
    const bookLink = document.getElementById("bookTripLink");
    const quickSwitch = document.getElementById("otherDestinations");

    if (titleEl) titleEl.textContent = `${dest.name} — ${dest.subtitle}`;
    if (subtitleEl) subtitleEl.textContent = `${dest.location} • ★ ${dest.rating} Rated • ${dest.offerBadge}`;
    if (imgEl) {
        imgEl.src = dest.image;
        imgEl.alt = dest.name;
    }
    if (aboutEl) aboutEl.textContent = dest.description;
    if (locEl) locEl.textContent = dest.location;
    if (bestTimeEl) bestTimeEl.textContent = dest.bestTime;
    if (priceEl) {
        priceEl.innerHTML = `<span class="price-old">${formatINR(dest.originalPrice)}</span> <strong>${formatINR(dest.pricePerPerson)}</strong> per person`;
    }
    if (durationEl) durationEl.textContent = dest.duration;

    if (placesEl) {
        placesEl.innerHTML = dest.highlights
            .map((h) => `<li>⭐ ${escapeHTML(h)}</li>`)
            .join("");
    }

    if (planLink) {
        planLink.href = `trip-planner.html?place=${encodeURIComponent(dest.id)}`;
    }
    if (bookLink) {
        bookLink.href = `booking.html?place=${encodeURIComponent(dest.id)}`;
    }

    if (quickSwitch) {
        quickSwitch.innerHTML = Object.values(DESTINATIONS)
            .filter((d) => d.id !== dest.id)
            .map(
                (d) => `
                <a href="destination-details.html?place=${encodeURIComponent(d.id)}" class="mini-dest-chip">
                    <span>${escapeHTML(d.name)}</span>
                    <small>${formatINR(d.pricePerPerson)}</small>
                </a>
            `
            )
            .join("");
    }
}

/* ==========================================================================
   STEP 4: CREATE TRIP (trip-planner.html)
   ========================================================================== */

function initTripPlannerPage() {
    const destSelect = document.getElementById("destination");
    if (!destSelect) return;

    const placeParam = getQueryParam("place");
    if (placeParam) {
        const dest = findDestinationByKeyOrName(placeParam);
        if (dest) {
            destSelect.value = dest.name;
        }
    } else {
        const savedDest = localStorage.getItem("destination");
        if (savedDest) destSelect.value = savedDest;
    }

    const startDateInput = document.getElementById("startDate");
    if (startDateInput) {
        const today = new Date().toISOString().split("T")[0];
        startDateInput.min = today;
        if (!startDateInput.value) {
            const savedDate = localStorage.getItem("startDate");
            startDateInput.value = savedDate || today;
        }
    }
}

function createTrip() {
    const destination = document.getElementById("destination")?.value || "";
    const days = Number(document.getElementById("days")?.value || 0);
    const people = Number(document.getElementById("people")?.value || 0);
    const travelType = document.getElementById("travelType")?.value || "Family";
    const budget = Number(document.getElementById("budget")?.value || 10000);
    const startDate = document.getElementById("startDate")?.value || "";

    if (!destination || days < 1 || people < 1) {
        showToast("Please select a destination and valid days & travelers.", "error");
        return;
    }

    if (days > 21) {
        showToast("Maximum trip length is 21 days.", "error");
        return;
    }

    localStorage.setItem("destination", destination);
    localStorage.setItem("days", String(days));
    localStorage.setItem("people", String(people));
    localStorage.setItem("travelType", travelType);
    localStorage.setItem("budget", String(budget));
    if (startDate) localStorage.setItem("startDate", startDate);

    // Clear old custom itinerary notes when a fresh plan is created
    localStorage.removeItem("tripmate_custom_activities");

    showToast("Itinerary generated! Redirecting...", "success");
    setTimeout(() => {
        window.location.href = "itinerary.html";
    }, 350);
}

/* ==========================================================================
   STEP 5: DISPLAY & CUSTOMIZE ITINERARY (itinerary.html)
   ========================================================================== */

function getTravelTypeExtras(travelType) {
    const map = {
        Family: "👨‍👩‍👧‍👦 Family picnic & scenic photo stop",
        Adventure: "🧗 Guided trek / outdoor adventure sport",
        Honeymoon: "🕯️ Candlelight dinner & private sunset viewpoint",
        Relaxation: "🧘 Leisure spa / misty terrace tea time"
    };
    return map[travelType] || "📸 Scenic local exploration";
}

function displayItinerary() {
    const itineraryEl = document.getElementById("itinerary");
    if (!itineraryEl) return;

    const destination = localStorage.getItem("destination");
    const days = Number(localStorage.getItem("days"));
    const people = Number(localStorage.getItem("people")) || 2;
    const travelType = localStorage.getItem("travelType") || "Family";
    const budget = Number(localStorage.getItem("budget")) || 0;

    const headingEl = document.getElementById("tripHeading");
    const summaryEl = document.getElementById("itinerarySummary");

    if (!destination || !days) {
        if (headingEl) headingEl.textContent = "No active trip plan yet";
        itineraryEl.innerHTML = `
            <div class="empty-state">
                <h3>Ready to build your schedule?</h3>
                <p>Choose your destination, duration, and travel style in the Trip Planner first.</p>
                <a href="trip-planner.html"><button type="button">Open Trip Planner</button></a>
            </div>
        `;
        return;
    }

    const destData = findDestinationByKeyOrName(destination);

    if (headingEl) {
        headingEl.innerHTML = `
            <strong>${escapeHTML(destination)}</strong> • ${days} Day${days > 1 ? "s" : ""} •
            ${people} Traveler${people > 1 ? "s" : ""} • ${escapeHTML(travelType)}
            ${budget ? ` • Target Budget: ${formatINR(budget)}` : ""}
        `;
    }

    if (summaryEl && destData) {
        const estPerPerson = destData.pricePerPerson;
        const estGroup = estPerPerson * people;
        summaryEl.innerHTML = `
            <div class="itinerary-banner">
                <img src="${escapeHTML(destData.image)}" alt="${escapeHTML(destData.name)}">
                <div>
                    <span class="badge-offer">${escapeHTML(destData.offerBadge)}</span>
                    <h3>${escapeHTML(destData.name)} — ${escapeHTML(destData.subtitle)}</h3>
                    <p>${escapeHTML(destData.description)}</p>
                    <p class="est-line">Package Estimate: <strong>${formatINR(estGroup)}</strong> total (${formatINR(estPerPerson)}/person)</p>
                </div>
            </div>
        `;
    }

    let customActivities = {};
    try {
        customActivities =
            JSON.parse(localStorage.getItem("tripmate_custom_activities")) || {};
    } catch (e) {
        customActivities = {};
    }

    itineraryEl.innerHTML = "";

    for (let i = 1; i <= days; i++) {
        let dayItems = [];
        if (destData && destData.itineraryDays[i - 1]) {
            dayItems = [...destData.itineraryDays[i - 1]];
        } else if (i === 1) {
            dayItems = [
                `🚗 Arrival in ${destination} & Hotel Check-in`,
                "🌄 Evening Local Sightseeing",
                getTravelTypeExtras(travelType)
            ];
        } else if (i === days) {
            dayItems = [
                "🌅 Sunrise Point & Breakfast",
                "🛍️ Local Handicraft & Spice Shopping",
                "🚗 Check-out & Departure"
            ];
        } else {
            dayItems = [
                `🌿 Full-day ${destination} Sightseeing`,
                getTravelTypeExtras(travelType),
                "🍴 Regional Cuisine Dinner"
            ];
        }

        if (i === 2 && destData && days > 2 && !destData.itineraryDays[i - 1]) {
            dayItems.push(getTravelTypeExtras(travelType));
        } else if (destData && i === 1) {
            dayItems.push(getTravelTypeExtras(travelType));
        }

        const userAdded = customActivities[`day_${i}`] || [];
        const allItems = [...dayItems, ...userAdded];

        const card = document.createElement("div");
        card.className = "day-card";
        card.innerHTML = `
            <div class="day-card-header">
                <h3>Day ${i}</h3>
                <span class="day-badge">${escapeHTML(travelType)} Plan</span>
            </div>
            <ul class="day-activities">
                ${allItems
                    .map(
                        (item, idx) => `
                    <li>
                        <span>${escapeHTML(item)}</span>
                        ${
                            idx >= dayItems.length
                                ? `<button type="button" class="remove-act-btn" onclick="removeCustomActivity(${i}, ${idx - dayItems.length})" title="Remove">✕</button>`
                                : ""
                        }
                    </li>
                `
                    )
                    .join("")}
            </ul>
            <div class="add-activity-row">
                <input type="text" id="customAct_${i}" placeholder="Add custom note or stop for Day ${i}...">
                <button type="button" class="btn-secondary" onclick="addCustomActivity(${i})">+ Add</button>
            </div>
        `;
        itineraryEl.appendChild(card);
    }
    refreshLucideIcons();
    if (window.ScrollTrigger) {
        ScrollTrigger.refresh();
    }
}

function addCustomActivity(dayNum) {
    const input = document.getElementById(`customAct_${dayNum}`);
    const val = (input?.value || "").trim();
    if (!val) {
        showToast("Enter an activity before adding.", "error");
        return;
    }

    let customActivities = {};
    try {
        customActivities =
            JSON.parse(localStorage.getItem("tripmate_custom_activities")) || {};
    } catch (e) {
        customActivities = {};
    }

    const key = `day_${dayNum}`;
    if (!Array.isArray(customActivities[key])) customActivities[key] = [];
    customActivities[key].push("📌 " + val);

    localStorage.setItem(
        "tripmate_custom_activities",
        JSON.stringify(customActivities)
    );
    showToast(`Added activity to Day ${dayNum}.`, "success");
    displayItinerary();
}

function removeCustomActivity(dayNum, customIndex) {
    let customActivities = {};
    try {
        customActivities =
            JSON.parse(localStorage.getItem("tripmate_custom_activities")) || {};
    } catch (e) {
        return;
    }
    const key = `day_${dayNum}`;
    if (Array.isArray(customActivities[key])) {
        customActivities[key].splice(customIndex, 1);
        localStorage.setItem(
            "tripmate_custom_activities",
            JSON.stringify(customActivities)
        );
        displayItinerary();
    }
}

/* ==========================================================================
   STEP 6: BUDGET CALCULATOR (budget.html)
   ========================================================================== */

function initBudgetPage() {
    const peopleEl = document.getElementById("budgetPeople");
    if (!peopleEl) return;

    const savedPeople = Number(localStorage.getItem("people"));
    const savedDays = Number(localStorage.getItem("days"));
    const savedDest = localStorage.getItem("destination");
    const destData = findDestinationByKeyOrName(savedDest);

    if (savedPeople > 0) peopleEl.value = savedPeople;
    if (savedDays > 0) document.getElementById("budgetDays").value = savedDays;

    if (destData) {
        document.getElementById("hotel").value = destData.hotelPerNight;
        document.getElementById("food").value = destData.foodPerDay;
        document.getElementById("transport").value = destData.transportEst;
        document.getElementById("activities").value = destData.activitiesEst;

        const hintEl = document.getElementById("budgetPlanHint");
        if (hintEl) {
            hintEl.textContent = `Pre-filled estimates for your ${destData.name} trip (${savedDays || 3} days, ${savedPeople || 2} people).`;
        }
    }

    calculateBudget(true);
}

function calculateBudget(silent = false) {
    const people = Math.max(1, Number(document.getElementById("budgetPeople")?.value || 1));
    const days = Math.max(1, Number(document.getElementById("budgetDays")?.value || 1));
    const hotel = Math.max(0, Number(document.getElementById("hotel")?.value || 0));
    const food = Math.max(0, Number(document.getElementById("food")?.value || 0));
    const transport = Math.max(0, Number(document.getElementById("transport")?.value || 0));
    const activities = Math.max(0, Number(document.getElementById("activities")?.value || 0));

    const nights = Math.max(0, days - 1);
    const roomsNeeded = Math.max(1, Math.ceil(people / 2));
    const hotelTotal = hotel * nights * roomsNeeded;
    const foodTotal = food * days * people;
    const total = hotelTotal + foodTotal + transport + activities;
    const perPerson = Math.round(total / people);

    localStorage.setItem("calculatedBudgetTotal", String(total));

    const plannedBudget = Number(localStorage.getItem("budget") || 0);
    let budgetStatusHTML = "";
    if (plannedBudget > 0) {
        const diff = plannedBudget - total;
        if (diff >= 0) {
            budgetStatusHTML = `<div class="budget-badge under">✅ Within your target budget (${formatINR(diff)} remaining)</div>`;
        } else {
            budgetStatusHTML = `<div class="budget-badge over">⚠️ ${formatINR(Math.abs(diff))} above your target budget</div>`;
        }
    }

    const safeTotal = total || 1;
    const pct = (val) => Math.round((val / safeTotal) * 100);

    const resultEl = document.getElementById("budgetResult");
    if (resultEl) {
        resultEl.innerHTML = `
            <div class="budget-summary-head">
                <h2>💰 Estimated Trip Cost</h2>
                <span class="total-pill">${formatINR(total)}</span>
            </div>
            <p class="per-person-note">${formatINR(perPerson)} per person • ${roomsNeeded} room(s) × ${nights} night(s)</p>
            ${budgetStatusHTML}

            <div class="cost-bar">
                <div style="width:${pct(hotelTotal)}%; background:#3b1f0b;" title="Hotel"></div>
                <div style="width:${pct(foodTotal)}%; background:#d95d5d;" title="Food"></div>
                <div style="width:${pct(transport)}%; background:#e69f5c;" title="Transport"></div>
                <div style="width:${pct(activities)}%; background:#5c8a72;" title="Activities"></div>
            </div>

            <div class="cost-breakdown-grid">
                <div><span class="dot" style="background:#3b1f0b;"></span> Hotel Stay: <strong>${formatINR(hotelTotal)}</strong></div>
                <div><span class="dot" style="background:#d95d5d;"></span> Food & Dining: <strong>${formatINR(foodTotal)}</strong></div>
                <div><span class="dot" style="background:#e69f5c;"></span> Transportation: <strong>${formatINR(transport)}</strong></div>
                <div><span class="dot" style="background:#5c8a72;"></span> Activities: <strong>${formatINR(activities)}</strong></div>
            </div>

            <div class="budget-actions">
                <a href="booking.html"><button type="button">Proceed to Book This Trip →</button></a>
            </div>
        `;
    }

    if (!silent) {
        showToast(`Total estimated cost: ${formatINR(total)}`, "success");
    }
}

/* ==========================================================================
   STEP 7: BOOK TRIP (booking.html)
   ========================================================================== */

function initBookingPage() {
    const destEl = document.getElementById("bookingDestination");
    if (!destEl) return;

    const placeParam = getQueryParam("place");
    const destFromParam = findDestinationByKeyOrName(placeParam);
    const savedDest = localStorage.getItem("destination");

    if (destFromParam) {
        destEl.value = destFromParam.name;
    } else if (savedDest) {
        destEl.value = savedDest;
    }

    const user = getCurrentUser();
    if (user) {
        const nameInput = document.getElementById("bookingName");
        const emailInput = document.getElementById("bookingEmail");
        if (nameInput && !nameInput.value) nameInput.value = user.username || "";
        if (emailInput && !emailInput.value) emailInput.value = user.email || "";
    }

    const dateInput = document.getElementById("travelDate");
    if (dateInput) {
        const today = new Date().toISOString().split("T")[0];
        dateInput.min = today;
        const savedStart = localStorage.getItem("startDate");
        dateInput.value = savedStart && savedStart >= today ? savedStart : today;
    }

    const travelersInput = document.getElementById("bookingPeople");
    const daysInput = document.getElementById("bookingDays");
    if (travelersInput && localStorage.getItem("people")) {
        travelersInput.value = localStorage.getItem("people");
    }
    if (daysInput && localStorage.getItem("days")) {
        daysInput.value = localStorage.getItem("days");
    }

    updateBookingEstimate();
    destEl.addEventListener("change", updateBookingEstimate);
    travelersInput?.addEventListener("input", updateBookingEstimate);
    daysInput?.addEventListener("input", updateBookingEstimate);
}

function updateBookingEstimate() {
    const previewEl = document.getElementById("bookingSummaryPreview");
    if (!previewEl) return;

    const destName = document.getElementById("bookingDestination")?.value || "Ooty";
    const people = Math.max(1, Number(document.getElementById("bookingPeople")?.value || 2));
    const days = Math.max(1, Number(document.getElementById("bookingDays")?.value || 3));
    const destData = findDestinationByKeyOrName(destName) || DESTINATIONS.ooty;

    const packageCost = destData.pricePerPerson * people + Math.max(0, days - 3) * 1200 * people;
    previewEl.innerHTML = `
        <div class="booking-preview-card">
            <img src="${escapeHTML(destData.image)}" alt="${escapeHTML(destData.name)}">
            <div>
                <h4>${escapeHTML(destData.name)} (${escapeHTML(destData.state)})</h4>
                <p>${days} Day(s) • ${people} Traveler(s)</p>
                <p class="preview-total">Estimated Package: <strong>${formatINR(packageCost)}</strong></p>
            </div>
        </div>
    `;
}

function bookTrip() {
    const name = (document.getElementById("bookingName")?.value || "").trim();
    const email = (document.getElementById("bookingEmail")?.value || "").trim();
    const phone = (document.getElementById("bookingPhone")?.value || "").trim();
    const destination = document.getElementById("bookingDestination")?.value || "";
    const date = document.getElementById("travelDate")?.value || "";
    const people = Math.max(1, Number(document.getElementById("bookingPeople")?.value || 2));
    const days = Math.max(1, Number(document.getElementById("bookingDays")?.value || 3));
    const notes = (document.getElementById("bookingNotes")?.value || "").trim();

    if (!name || !email || !phone || !date) {
        showToast("Please fill in all required booking fields.", "error");
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast("Please enter a valid email address.", "error");
        return;
    }

    if (!/^[0-9+\-\s]{7,15}$/.test(phone)) {
        showToast("Please enter a valid phone number.", "error");
        return;
    }

    const destData = findDestinationByKeyOrName(destination);
    const calculatedTotal =
        Number(localStorage.getItem("calculatedBudgetTotal")) ||
        (destData ? destData.pricePerPerson * people + Math.max(0, days - 3) * 1200 * people : 0);

    const trip = {
        id: "TM-" + Math.floor(100000 + Math.random() * 900000),
        name,
        email,
        phone,
        destination,
        date,
        people,
        days,
        travelType: localStorage.getItem("travelType") || "Leisure",
        totalCost: calculatedTotal,
        notes,
        status: "Confirmed",
        createdAt: new Date().toLocaleDateString("en-IN")
    };

    let trips = [];
    try {
        trips = JSON.parse(localStorage.getItem("trips")) || [];
    } catch (e) {
        trips = [];
    }

    trips.unshift(trip);
    localStorage.setItem("trips", JSON.stringify(trips));

    showToast(`Trip ${trip.id} confirmed!`, "success");
    setTimeout(() => {
        window.location.href = "my-trips.html";
    }, 600);
}

/* ==========================================================================
   STEP 8: AUTH - REGISTER & LOGIN (login.html)
   ========================================================================== */

let authMode = "register";

function switchAuthMode(mode) {
    authMode = mode;
    const titleEl = document.getElementById("authTitle");
    const usernameWrap = document.getElementById("usernameFieldWrap");
    const submitBtn = document.getElementById("authSubmitBtn");
    const toggleText = document.getElementById("authToggleText");
    const regTab = document.getElementById("tabRegister");
    const loginTab = document.getElementById("tabLogin");

    if (mode === "login") {
        if (titleEl) titleEl.textContent = "Welcome Back";
        if (usernameWrap) usernameWrap.style.display = "none";
        if (submitBtn) submitBtn.textContent = "Login";
        if (toggleText) {
            toggleText.innerHTML = `New to Tripmate? <button type="button" class="link-btn" onclick="switchAuthMode('register')">Create an account</button>`;
        }
        loginTab?.classList.add("active");
        regTab?.classList.remove("active");
    } else {
        if (titleEl) titleEl.textContent = "Create Account";
        if (usernameWrap) usernameWrap.style.display = "block";
        if (submitBtn) submitBtn.textContent = "Register";
        if (toggleText) {
            toggleText.innerHTML = `Already have an account? <button type="button" class="link-btn" onclick="switchAuthMode('login')">Login here</button>`;
        }
        regTab?.classList.add("active");
        loginTab?.classList.remove("active");
    }
}

function handleAuthSubmit() {
    const username = (document.getElementById("username")?.value || "").trim();
    const email = (document.getElementById("email")?.value || "").trim().toLowerCase();
    const password = document.getElementById("password")?.value || "";

    if (!email || !password || (authMode === "register" && !username)) {
        showToast("Please fill in all fields.", "error");
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast("Please enter a valid email address.", "error");
        return;
    }

    if (password.length < 4) {
        showToast("Password must be at least 4 characters.", "error");
        return;
    }

    const users = getUsersList();

    if (authMode === "register") {
        const exists = users.find((u) => u.email === email);
        if (exists) {
            showToast("An account with this email already exists. Please login.", "error");
            switchAuthMode("login");
            return;
        }
        const newUser = { username, email, password };
        users.push(newUser);
        localStorage.setItem("tripmate_users", JSON.stringify(users));
        localStorage.setItem(
            "tripmate_current_user",
            JSON.stringify({ username, email })
        );
        localStorage.setItem("username", username);
        localStorage.setItem("email", email);

        showToast(`Welcome aboard, ${username}!`, "success");
        setTimeout(() => {
            window.location.href = "my-trips.html";
        }, 500);
    } else {
        const found = users.find(
            (u) => u.email === email && u.password === password
        );
        if (!found) {
            showToast("Invalid email or password.", "error");
            return;
        }
        localStorage.setItem(
            "tripmate_current_user",
            JSON.stringify({ username: found.username, email: found.email })
        );
        localStorage.setItem("username", found.username);
        localStorage.setItem("email", found.email);

        showToast(`Welcome back, ${found.username}!`, "success");
        setTimeout(() => {
            window.location.href = "my-trips.html";
        }, 500);
    }
}

// Keep legacy function name working if invoked directly
function registerUser() {
    handleAuthSubmit();
}

/* ==========================================================================
   STEP 9: DISPLAY & MANAGE MY TRIPS (my-trips.html)
   ========================================================================== */

function displayMyTrips() {
    const container = document.getElementById("myTrips");
    if (!container) return;

    const draftSection = document.getElementById("draftPlanSection");
    const draftDest = localStorage.getItem("destination");
    const draftDays = localStorage.getItem("days");
    const draftPeople = localStorage.getItem("people");
    const draftType = localStorage.getItem("travelType");

    if (draftSection) {
        if (draftDest && draftDays) {
            draftSection.innerHTML = `
                <div class="draft-banner">
                    <div>
                        <span class="tag">Active Planned Itinerary</span>
                        <h3>🗺️ ${escapeHTML(draftDest)} — ${escapeHTML(draftDays)} Days (${escapeHTML(draftPeople || "2")} Travelers • ${escapeHTML(draftType || "Leisure")})</h3>
                    </div>
                    <div class="draft-actions">
                        <a href="itinerary.html"><button type="button" class="btn-secondary">View Itinerary</button></a>
                        <a href="booking.html"><button type="button">Book Now</button></a>
                    </div>
                </div>
            `;
        } else {
            draftSection.innerHTML = "";
        }
    }

    let trips = [];
    try {
        trips = JSON.parse(localStorage.getItem("trips")) || [];
    } catch (e) {
        trips = [];
    }

    if (trips.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <h2>🧳 No Booked Trips Yet</h2>
                <p>Explore our curated hill stations, create a custom itinerary, and confirm your first booking.</p>
                <div style="display:flex; gap:12px; justify-content:center; flex-wrap:wrap;">
                    <a href="destinations.html"><button type="button" class="btn-secondary">Browse Destinations</button></a>
                    <a href="trip-planner.html"><button type="button">Plan a Trip</button></a>
                </div>
            </div>
        `;
        return;
    }

    container.innerHTML = trips
        .map((trip, index) => {
            const destData = findDestinationByKeyOrName(trip.destination);
            const isCancelled = trip.status === "Cancelled";
            return `
            <div class="day-card trip-record ${isCancelled ? "cancelled" : ""}">
                <div class="trip-record-head">
                    <div>
                        <span class="trip-id">${escapeHTML(trip.id || "BOOKING #" + (index + 1))}</span>
                        <h2>🧳 ${escapeHTML(trip.destination)}</h2>
                    </div>
                    <span class="status-pill ${isCancelled ? "status-cancelled" : "status-confirmed"}">
                        ${escapeHTML(trip.status || "Confirmed")}
                    </span>
                </div>
                <div class="trip-record-grid">
                    <p><strong>Traveler:</strong> ${escapeHTML(trip.name)}</p>
                    <p><strong>Travel Date:</strong> ${escapeHTML(trip.date)}</p>
                    <p><strong>Email:</strong> ${escapeHTML(trip.email)}</p>
                    <p><strong>Phone:</strong> ${escapeHTML(trip.phone)}</p>
                    ${trip.days ? `<p><strong>Duration:</strong> ${escapeHTML(trip.days)} Day(s) • ${escapeHTML(trip.people || 2)} Guest(s)</p>` : ""}
                    ${trip.totalCost ? `<p><strong>Estimated Cost:</strong> ${formatINR(trip.totalCost)}</p>` : ""}
                </div>
                ${trip.notes ? `<p class="trip-notes"><strong>Notes:</strong> ${escapeHTML(trip.notes)}</p>` : ""}
                <div class="trip-record-actions">
                    ${
                        destData
                            ? `<a href="destination-details.html?place=${encodeURIComponent(destData.id)}"><button type="button" class="btn-secondary">Destination Info</button></a>`
                            : ""
                    }
                    ${
                        !isCancelled
                            ? `<button type="button" class="btn-warning" onclick="cancelBookedTrip(${index})">Cancel Booking</button>`
                            : ""
                    }
                    <button type="button" class="btn-danger" onclick="deleteBookedTrip(${index})">Remove</button>
                </div>
            </div>
        `;
        })
        .join("");
}

function cancelBookedTrip(index) {
    let trips = JSON.parse(localStorage.getItem("trips")) || [];
    if (!trips[index]) return;
    trips[index].status = "Cancelled";
    localStorage.setItem("trips", JSON.stringify(trips));
    showToast("Booking marked as cancelled.", "info");
    displayMyTrips();
}

function deleteBookedTrip(index) {
    let trips = JSON.parse(localStorage.getItem("trips")) || [];
    trips.splice(index, 1);
    localStorage.setItem("trips", JSON.stringify(trips));
    showToast("Trip removed from your list.", "info");
    displayMyTrips();
}

/* ==========================================================================
   STEP 10: CONTACT (contact.html)
   ========================================================================== */

function initContactPage() {
    const user = getCurrentUser();
    if (!user) return;
    const nameEl = document.getElementById("contactName");
    const emailEl = document.getElementById("contactEmail");
    if (nameEl && !nameEl.value) nameEl.value = user.username || "";
    if (emailEl && !emailEl.value) emailEl.value = user.email || "";
}

function sendMessage() {
    const name = (document.getElementById("contactName")?.value || "").trim();
    const email = (document.getElementById("contactEmail")?.value || "").trim();
    const message = (document.getElementById("contactMessage")?.value || "").trim();

    if (!name || !email || !message) {
        showToast("Please enter your name, email, and message.", "error");
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast("Please provide a valid email address.", "error");
        return;
    }

    const statusEl = document.getElementById("contactStatus");
    if (statusEl) {
        statusEl.innerHTML = `
            <div class="result" style="margin-top:16px;">
                <strong>✅ Message Received!</strong>
                <p>Thank you, ${escapeHTML(name)}. Our travel concierge will respond to ${escapeHTML(email)} within 24 hours.</p>
            </div>
        `;
    }

    document.getElementById("contactMessage").value = "";
    showToast("Thank you! Your message has been sent.", "success");
}

/* ==========================================================================
   ANIMATION ENGINE: LUCIDE, LENIS, THREE.JS, 3D TILT, GSAP + SPLITTEXT
   ========================================================================== */

let lenisInstance = null;

function prefersReducedMotion() {
    return (
        typeof window !== "undefined" &&
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
}

function refreshLucideIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
        window.lucide.createIcons();
    }
}

function initNavbarScroll() {
    const nav = document.querySelector("nav");
    if (!nav) return;

    const onScroll = () => {
        const y = lenisInstance ? lenisInstance.scroll : window.scrollY;
        if (y > 24) {
            nav.classList.add("scrolled");
        } else {
            nav.classList.remove("scrolled");
        }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
}

function initSmoothScroll() {
    if (prefersReducedMotion() || typeof window.Lenis !== "function") return;

    lenisInstance = new window.Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true
    });

    if (window.ScrollTrigger) {
        lenisInstance.on("scroll", window.ScrollTrigger.update);
    }

    lenisInstance.on("scroll", () => {
        const nav = document.querySelector("nav");
        if (!nav) return;
        nav.classList.toggle("scrolled", lenisInstance.scroll > 24);
    });

    if (window.gsap) {
        window.gsap.ticker.add((time) => {
            lenisInstance.raf(time * 1000);
        });
        window.gsap.ticker.lagSmoothing(0);
    } else {
        function raf(time) {
            lenisInstance.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
    }
}

function initTiltCards(scope = document) {
    if (
        prefersReducedMotion() ||
        !window.matchMedia("(pointer: fine)").matches
    ) {
        return;
    }

    const cards = scope.querySelectorAll(".card");
    cards.forEach((card) => {
        if (card.dataset.tiltBound === "true") return;
        card.dataset.tiltBound = "true";

        let glare = card.querySelector(".tilt-glare");
        if (!glare) {
            glare = document.createElement("div");
            glare.className = "tilt-glare";
            card.appendChild(glare);
        }

        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const px = x / rect.width;
            const py = y / rect.height;

            const rotateX = (0.5 - py) * 9;
            const rotateY = (px - 0.5) * 9;

            card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-6px) scale3d(1.015, 1.015, 1.015)`;
            glare.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(255, 255, 255, 0.22), transparent 58%)`;
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "";
            glare.style.background = "";
        });
    });
}

function initThreeHero() {
    const heroEl = document.querySelector(".hero");
    if (!heroEl || prefersReducedMotion() || !window.THREE) return;

    const canvas = document.createElement("canvas");
    canvas.id = "hero-canvas";
    heroEl.insertBefore(canvas, heroEl.firstChild);

    let renderer;
    try {
        renderer = new THREE.WebGLRenderer({
            canvas,
            alpha: true,
            antialias: true,
            powerPreference: "high-performance"
        });
    } catch (e) {
        canvas.remove();
        return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        55,
        heroEl.clientWidth / Math.max(1, heroEl.clientHeight),
        0.1,
        100
    );
    camera.position.set(0, 2.2, 10);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(heroEl.clientWidth, heroEl.clientHeight);

    // Low-poly undulating mountain ridge wireframe
    const terrainGeo = new THREE.PlaneGeometry(34, 18, 36, 20);
    terrainGeo.rotateX(-Math.PI / 2.25);

    const posAttr = terrainGeo.attributes.position;
    const baseY = new Float32Array(posAttr.count);
    for (let i = 0; i < posAttr.count; i++) {
        const x = posAttr.getX(i);
        const z = posAttr.getZ(i);
        const ridge =
            Math.sin(x * 0.35) * 1.1 +
            Math.cos(z * 0.45) * 0.8 +
            Math.sin((x + z) * 0.25) * 0.9;
        posAttr.setY(i, ridge - 2.3);
        baseY[i] = ridge - 2.3;
    }
    terrainGeo.computeVertexNormals();

    const terrainMat = new THREE.MeshBasicMaterial({
        color: 0xffb199,
        wireframe: true,
        transparent: true,
        opacity: 0.16
    });
    const terrain = new THREE.Mesh(terrainGeo, terrainMat);
    scene.add(terrain);

    // Floating warm mist/starlight particles
    const particleCount = 110;
    const pGeo = new THREE.BufferGeometry();
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
        pPositions[i * 3] = (Math.random() - 0.5) * 24;
        pPositions[i * 3 + 1] = Math.random() * 8 - 1.5;
        pPositions[i * 3 + 2] = (Math.random() - 0.5) * 14;
    }
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));

    const pMat = new THREE.PointsMaterial({
        color: 0xffd7c9,
        size: 0.08,
        transparent: true,
        opacity: 0.72
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    let targetX = 0;
    let targetY = 2.2;
    heroEl.addEventListener("pointermove", (e) => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 1.4;
        const ny = (e.clientY / window.innerHeight - 0.5) * 0.6;
        targetX = nx;
        targetY = 2.2 - ny;
    });

    const onResize = () => {
        if (!heroEl.isConnected) return;
        const w = heroEl.clientWidth;
        const h = Math.max(1, heroEl.clientHeight);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let rafId = null;

    function animate() {
        rafId = requestAnimationFrame(animate);
        if (document.hidden) return;

        const t = clock.getElapsedTime();
        for (let i = 0; i < posAttr.count; i++) {
            const x = posAttr.getX(i);
            const z = posAttr.getZ(i);
            posAttr.setY(i, baseY[i] + Math.sin(t * 0.6 + x * 0.3 + z * 0.2) * 0.18);
        }
        posAttr.needsUpdate = true;

        particles.rotation.y = t * 0.035;
        particles.position.y = Math.sin(t * 0.4) * 0.15;

        camera.position.x += (targetX - camera.position.x) * 0.04;
        camera.position.y += (targetY - camera.position.y) * 0.04;
        camera.lookAt(0, 0.2, 0);

        renderer.render(scene, camera);
    }
    animate();

    window.addEventListener("beforeunload", () => {
        if (rafId) cancelAnimationFrame(rafId);
        renderer.dispose();
    });
}

function initThreeAmbient() {
    if (document.querySelector(".hero") || prefersReducedMotion() || !window.THREE) {
        return;
    }

    const canvas = document.createElement("canvas");
    canvas.id = "ambient-canvas";
    document.body.insertBefore(canvas, document.body.firstChild);

    let renderer;
    try {
        renderer = new THREE.WebGLRenderer({
            canvas,
            alpha: true,
            antialias: false,
            powerPreference: "low-power"
        });
    } catch (e) {
        canvas.remove();
        return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        50,
        window.innerWidth / Math.max(1, window.innerHeight),
        0.1,
        50
    );
    camera.position.z = 12;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const count = 55;
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 22;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const mat = new THREE.PointsMaterial({
        color: 0xd95d5d,
        size: 0.09,
        transparent: true,
        opacity: 0.35
    });
    const points = new THREE.Points(geo, mat);
    scene.add(points);

    window.addEventListener("resize", () => {
        camera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    const clock = new THREE.Clock();
    function animate() {
        requestAnimationFrame(animate);
        if (document.hidden) return;
        const t = clock.getElapsedTime();
        points.rotation.y = t * 0.025;
        points.rotation.x = Math.sin(t * 0.2) * 0.04;
        renderer.render(scene, camera);
    }
    animate();
}

function initAnimations() {
    if (prefersReducedMotion() || !window.gsap) return;

    const { gsap } = window;
    if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);
    if (window.SplitText) gsap.registerPlugin(window.SplitText);

    // 1. Hero Entrance & SplitText
    const heroTitle = document.querySelector(".hero-content h1");
    const heroSub = document.querySelector(".hero-content h3");
    if (heroTitle) {
        const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

        heroTl.from(".hero-eyebrow", { y: 18, opacity: 0, duration: 0.6 });

        if (window.SplitText) {
            const splitTitle = window.SplitText.create(heroTitle, { type: "words,chars" });
            heroTl.from(
                splitTitle.chars,
                {
                    y: 36,
                    opacity: 0,
                    rotateX: -30,
                    stagger: 0.028,
                    duration: 0.75
                },
                "-=0.35"
            );

            if (heroSub) {
                const splitSub = window.SplitText.create(heroSub, { type: "lines" });
                heroTl.from(
                    splitSub.lines,
                    { y: 20, opacity: 0, stagger: 0.1, duration: 0.65 },
                    "-=0.45"
                );
            }
        } else {
            heroTl.from(heroTitle, { y: 28, opacity: 0, duration: 0.75 }, "-=0.35");
            if (heroSub) {
                heroTl.from(heroSub, { y: 20, opacity: 0, duration: 0.65 }, "-=0.45");
            }
        }

        heroTl
            .from(
                ".hero-actions a",
                { y: 20, opacity: 0, stagger: 0.12, duration: 0.55, clearProps: "transform" },
                "-=0.35"
            )
            .from(
                ".hero-stats > div",
                { y: 18, opacity: 0, stagger: 0.1, duration: 0.5, clearProps: "transform" },
                "-=0.3"
            );
    }

    // 2. Section Titles with SplitText + ScrollTrigger
    document.querySelectorAll(".section-title").forEach((block) => {
        const heading = block.querySelector("h2");
        const desc = block.querySelector("p");

        if (heading && window.SplitText) {
            const splitH = window.SplitText.create(heading, { type: "words" });
            gsap.from(splitH.words, {
                y: 26,
                opacity: 0,
                stagger: 0.06,
                duration: 0.65,
                ease: "power3.out",
                scrollTrigger: window.ScrollTrigger
                    ? { trigger: block, start: "top 88%", once: true }
                    : undefined
            });
        } else if (heading) {
            gsap.from(heading, {
                y: 22,
                opacity: 0,
                duration: 0.6,
                scrollTrigger: window.ScrollTrigger
                    ? { trigger: block, start: "top 88%", once: true }
                    : undefined
            });
        }

        if (desc) {
            gsap.from(desc, {
                y: 16,
                opacity: 0,
                duration: 0.55,
                delay: 0.12,
                ease: "power2.out",
                scrollTrigger: window.ScrollTrigger
                    ? { trigger: block, start: "top 88%", once: true }
                    : undefined
            });
        }
    });

    // 3. Staggered Card Grids (skip #destinationsGrid since initDestinationsPage animates it on render)
    document.querySelectorAll(".cards").forEach((grid) => {
        if (grid.id === "destinationsGrid") return;
        const cards = grid.querySelectorAll(".card");
        if (!cards.length) return;

        gsap.from(cards, {
            y: 34,
            opacity: 0,
            duration: 0.65,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: window.ScrollTrigger
                ? { trigger: grid, start: "top 85%", once: true }
                : undefined
        });
    });

    // 4. Content Blocks across all pages
    const revealSelectors =
        ".form-box, .details-box, .contact-info, .offer-banner, .login-box, .draft-banner, .day-card, .itinerary-banner, .other-dest-wrap, .filter-bar";
    document.querySelectorAll(revealSelectors).forEach((el, idx) => {
        gsap.from(el, {
            y: 26,
            opacity: 0,
            duration: 0.65,
            delay: el.classList.contains("day-card") ? Math.min(idx * 0.06, 0.3) : 0,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: window.ScrollTrigger
                ? { trigger: el, start: "top 88%", once: true }
                : undefined
        });
    });
}

/* ==========================================================================
   AUTO-INITIALIZATION
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    initNavbar();
    initDestinationsPage();
    initDestinationDetailsPage();
    initTripPlannerPage();
    initBudgetPage();
    initBookingPage();
    initContactPage();

    initNavbarScroll();
    initTiltCards();
    initThreeHero();
    initThreeAmbient();
    initSmoothScroll();
    initAnimations();
    refreshLucideIcons();
});

window.addEventListener("load", () => {
    refreshLucideIcons();
    if (window.ScrollTrigger) {
        window.ScrollTrigger.refresh();
    }
});
