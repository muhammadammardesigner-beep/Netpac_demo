
/* ==========================================
   NETPAC — COMPLETE INTERACTION ENGINE
========================================== */

"use strict";

const $ = selector => document.querySelector(selector);
const $$ = selector => document.querySelectorAll(selector);

const root = document.documentElement;

const WEBSITE = "https://www.netpac.com.pk/";
const ASSETS = WEBSITE + "assets/";
const MAP_URL = ASSETS + "map/pakistan-map-v2.png";

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

/* ==========================================
   LOADING SCREEN
========================================== */

function hideLoader() {
    $("#loader").classList.add("loaded");
}

window.addEventListener("load",hideLoader);
setTimeout(hideLoader,1600);

/* ==========================================
   SVG ICON LIBRARY
========================================== */

const iconPaths = {

    network: `
        <rect x="9" y="2" width="6" height="6" rx="1"/>
        <rect x="2" y="16" width="6" height="6" rx="1"/>
        <rect x="16" y="16" width="6" height="6" rx="1"/>
        <path d="M12 8v4M5 16v-4h14v4"/>
    `,

    shield: `
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/>
        <path d="m9 12 2 2 4-4"/>
    `,

    phone: `
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3 5.2 2 2 0 0 1 5 3h3l2 5-3 2a16 16 0 0 0 7 7l2-3Z"/>
    `,

    server: `
        <rect x="3" y="3" width="18" height="7" rx="2"/>
        <rect x="3" y="14" width="18" height="7" rx="2"/>
        <path d="M7 6.5h.01M7 17.5h.01M11 6.5h6M11 17.5h6"/>
    `,

    wifi: `
        <path d="M2 8a16 16 0 0 1 20 0"/>
        <path d="M5 12a11 11 0 0 1 14 0"/>
        <path d="M8 16a6 6 0 0 1 8 0"/>
        <circle cx="12" cy="20" r="1"/>
    `,

    cable: `
        <path d="M4 2v5M8 2v5M2 7h8v4a4 4 0 0 1-8 0ZM6 15v2a5 5 0 0 0 10 0v-2"/>
        <rect x="13" y="9" width="6" height="6" rx="1"/>
        <path d="M15 6v3M17 6v3"/>
    `,

    camera: `
        <rect x="2" y="6" width="14" height="12" rx="2"/>
        <path d="m16 10 6-4v12l-6-4"/>
    `,

    zap: `
        <path d="m13 2-9 12h7l-1 8 10-12h-8Z"/>
    `,

    building: `
        <rect x="4" y="2" width="16" height="20" rx="1"/>
        <path d="M8 6h2M14 6h2M8 10h2M14 10h2M8 14h2M14 14h2M10 22v-4h4v4"/>
    `,

    education: `
        <path d="m2 9 10-5 10 5-10 5Z"/>
        <path d="M6 11v6c3 3 9 3 12 0v-6M22 9v8"/>
    `,

    health: `
        <rect x="3" y="3" width="18" height="18" rx="4"/>
        <path d="M12 7v10M7 12h10"/>
    `,

    globe: `
        <circle cx="12" cy="12" r="10"/>
        <ellipse cx="12" cy="12" rx="4" ry="10"/>
        <path d="M2 12h20"/>
    `,

    layers: `
        <path d="m12 2 10 6-10 6L2 8Z"/>
        <path d="m2 12 10 6 10-6M2 16l10 6 10-6"/>
    `,

    pin: `
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/>
        <circle cx="12" cy="10" r="2.5"/>
    `,

    cloud: `
        <path d="M6 18a4 4 0 1 1 .7-7.9 6 6 0 0 1 11.6-1.2A4.5 4.5 0 1 1 18 18Z"/>
    `,

    box: `
        <path d="m12 2 10 5v10l-10 5-10-5V7Z"/>
        <path d="m2 7 10 5 10-5M12 12v10"/>
    `

};

function icon(name) {

    return `
        <svg viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true">

            ${iconPaths[name] || iconPaths.box}

        </svg>
    `;

}

/* ==========================================
   THEME SWITCHING
========================================== */

const themeToggle = $("#themeToggle");

function updateThemeButton() {

    const dark = root.dataset.theme !== "light";

    themeToggle.textContent = dark ? "☀" : "☾";

    themeToggle.setAttribute(
        "aria-label",
        dark ? "Switch to light theme" : "Switch to dark theme"
    );

}

updateThemeButton();

themeToggle.addEventListener("click",() => {

    root.dataset.theme =
        root.dataset.theme === "light" ? "dark" : "light";

    try {

        localStorage.setItem(
            "netpac-theme",
            root.dataset.theme
        );

    } catch(error) {}

    updateThemeButton();

    drawHero(performance.now());

});

/* ==========================================
   MOBILE NAVIGATION
========================================== */

const navigation = $("#navigation");
const menuToggle = $("#menuToggle");

function closeMenu() {

    navigation.classList.remove("open");
    document.body.classList.remove("menu-open");

    menuToggle.textContent = "☰";

    menuToggle.setAttribute("aria-expanded","false");

}

menuToggle.addEventListener("click",() => {

    const opened = navigation.classList.toggle("open");

    document.body.classList.toggle("menu-open",opened);

    menuToggle.textContent = opened ? "✕" : "☰";

    menuToggle.setAttribute(
        "aria-expanded",
        String(opened)
    );

});

navigation.querySelectorAll("a").forEach(link => {

    link.addEventListener("click",closeMenu);

});

document.addEventListener("keydown",event => {

    if(event.key === "Escape") closeMenu();

});

window.addEventListener("resize",() => {

    if(window.innerWidth > 900) closeMenu();

});

/* ==========================================
   SOLUTION DATA
   ORIGINAL NETPAC WEBSITE IMAGE URLS
========================================== */

const solutions = [

    {
        title:"Enterprise Networking",
        image:"icons/tl-networking.png",
        icon:"network",
        description:
            "Scalable connectivity for campuses, businesses and enterprise environments.",
        features:[
            "Campus networking",
            "Enterprise switching and routing",
            "Wireless infrastructure",
            "SD-WAN"
        ],
        brands:["TP-Link","Omada","MikroTik","BAYNET"]
    },

    {
        title:"Security & Surveillance",
        image:"icons/tl-security.png",
        icon:"shield",
        description:
            "Integrated physical security, intelligent surveillance and access control.",
        features:[
            "CCTV surveillance",
            "Access control",
            "Biometric attendance",
            "Security infrastructure"
        ],
        brands:["Hikvision","ZKTeco"]
    },

    {
        title:"Unified Communications",
        image:"icons/tl-comms.png",
        icon:"phone",
        description:
            "Professional voice, video and collaboration systems for connected workplaces.",
        features:[
            "IP telephony",
            "Unified communications",
            "Video conferencing",
            "Contact center solutions"
        ],
        brands:["Grandstream","Yeastar"]
    },

    {
        title:"Enterprise Infrastructure",
        image:"icons/tl-infra.png",
        icon:"cable",
        description:
            "Dependable physical infrastructure for modern enterprise technology.",
        features:[
            "Structured cabling",
            "Fiber optics",
            "Racks and cabinets",
            "Power protection"
        ],
        brands:["BAYNET","Schneider Electric"]
    },

    {
        title:"Data Center Infrastructure",
        image:"icons/tl-datacenter.png",
        icon:"server",
        description:
            "Reliable compute, storage and supporting infrastructure for critical systems.",
        features:[
            "Server and storage",
            "Power and cooling",
            "Physical security",
            "High availability"
        ],
        brands:["TP-Link","BAYNET","Schneider Electric"]
    },

    {
        title:"Cloud & Connectivity",
        image:"icons/tl-cloud.png",
        icon:"cloud",
        description:
            "Hybrid connectivity and infrastructure support for evolving organizations.",
        features:[
            "Hybrid connectivity",
            "Wireless links",
            "Managed infrastructure",
            "Remote support"
        ],
        brands:["TP-Link","Mimosa","MikroTik"]
    }

];

/* ==========================================
   SOLUTION CARDS
========================================== */

$("#solutionGrid").innerHTML = solutions.map((item,index) => `

    <article class="solution-card spotlight-card reveal">

        <div class="solution-image">

            <img
                src="${ASSETS + item.image}"
                alt="${item.title}"
                loading="lazy">

        </div>

        <div class="solution-content">

            <small>
                SOLUTION / ${String(index + 1).padStart(2,"0")}
            </small>

            <h3>${item.title}</h3>

            <p>${item.description}</p>

            <button
                class="card-link"
                data-solution="${index}">

                Explore Solution
                <span>↗</span>

            </button>

        </div>

    </article>

`).join("");

/* ==========================================
   SOLUTION DETAILS MODAL
========================================== */

const solutionDialog = $("#solutionDialog");

$("#solutionGrid").addEventListener("click",event => {

    const button = event.target.closest("[data-solution]");

    if(!button) return;

    const item = solutions[Number(button.dataset.solution)];

    $("#solutionDetails").innerHTML = `

        <img src="${ASSETS + item.image}"
            alt="${item.title}">

        <h3>${item.title}</h3>

        <p class="lead">${item.description}</p>

        <ul>
            ${item.features.map(feature =>
                `<li>${feature}</li>`
            ).join("")}
        </ul>

        <div class="feature-tags">
            ${item.brands.map(brand =>
                `<span>${brand}</span>`
            ).join("")}
        </div>

        <button id="solutionEnquiry" class="button primary">
            Request a Consultation
            <span class="arrow-circle">↗</span>
        </button>

    `;

    if(typeof solutionDialog.showModal === "function") {

        solutionDialog.showModal();

    } else {

        location.hash = "contact";

    }

    $("#solutionEnquiry").addEventListener("click",() => {

        solutionDialog.close();

        const select = $("#contactForm select");

        const matching = [...select.options].find(option =>
            option.text === item.title
        );

        if(matching) select.value = matching.value;

        $("#contactForm textarea").value =
            "I would like to enquire about " + item.title + ".";

        $("#contact").scrollIntoView({
            behavior: reducedMotion.matches ? "auto" : "smooth"
        });

    });

});

$("#closeSolution").addEventListener("click",() => {

    solutionDialog.close();

});

solutionDialog.addEventListener("click",event => {

    if(event.target === solutionDialog) solutionDialog.close();

});

/* ==========================================
   TECHNOLOGY PARTNERS
========================================== */

const brands = [

    {name:"TP-Link",category:"Networking"},
    {name:"MikroTik",category:"Networking"},
    {name:"Hikvision",category:"Security"},
    {name:"Mimosa",category:"Networking"},
    {name:"Schneider Electric",category:"Infrastructure"},
    {name:"BAYNET",category:"Infrastructure"},
    {name:"HSGQ",category:"Fiber"},
    {name:"ZKTeco",category:"Security"},
    {name:"TUMTEC SENDUN",category:"Fiber"},
    {name:"MARSRIVA",category:"Energy"},
    {name:"Grandstream",category:"Communications"},
    {name:"Yeastar",category:"Communications"},
    {name:"Fortinet",category:"Security"},
    {name:"Huawei",category:"Networking"}

];

/* ==========================================
   MARQUEE
========================================== */

const marqueeWords = [

    "NETWORKING",
    "SECURITY",
    "COMMUNICATION",
    "INFRASTRUCTURE",
    "CONNECTIVITY",
    "INNOVATION"

];

const marqueeContent = marqueeWords.map(word => `

    <span>${word}</span>
    <i>✳</i>

`).join("");

$("#marquee").innerHTML = `

    <div class="marquee-group">
        ${marqueeContent}
    </div>

    <div class="marquee-group" aria-hidden="true">
        ${marqueeContent}
    </div>

`;

/* ==========================================
   FILTER BUTTON GENERATOR
========================================== */

function createFilters(element,items,onChange) {

    element.innerHTML = items.map((item,index) => `

        <button
            class="filter-button ${index === 0 ? "active" : ""}"
            data-filter="${item}"
            aria-pressed="${index === 0}">

            ${item}

        </button>

    `).join("");

    element.addEventListener("click",event => {

        const button = event.target.closest("[data-filter]");

        if(!button) return;

        element.querySelectorAll("button").forEach(item => {

            const active = item === button;

            item.classList.toggle("active",active);

            item.setAttribute("aria-pressed",String(active));

        });

        onChange(button.dataset.filter);

    });

}

/* ==========================================
   BRAND FILTERS — LOCAL PNG LOGOS
========================================== */

const brandSection = document.querySelector("#brands");

const brandButtons = brandSection.querySelectorAll(
    "#brandFilters button"
);

const brandCards = brandSection.querySelectorAll(
    "#brandGrid .brand-card"
);

brandButtons.forEach(button => {

    button.setAttribute(
        "aria-pressed",
        String(button.classList.contains("active"))
    );

    button.addEventListener("click", function () {

        const category = this.dataset.category;

        brandButtons.forEach(filter => {

            filter.classList.remove("active");

            filter.setAttribute("aria-pressed", "false");

        });

        this.classList.add("active");

        this.setAttribute("aria-pressed", "true");

        let index = 0;

        brandCards.forEach(card => {

            const visible =
                category === "All" ||
                card.dataset.category === category;

            card.hidden = !visible;

            card.classList.remove("brand-animate");

            if (visible) {

                card.style.animationDelay =
                    `${index * 50}ms`;

                void card.offsetWidth;

                card.classList.add("brand-animate");

                index++;

            }

        });

    });

});

brandCards.forEach(card => {

    card.addEventListener("animationend", event => {

        if (event.animationName === "brandFadeIn") {

            card.classList.remove("brand-animate");

            card.style.animationDelay = "";

        }

    });

});

/* ==========================================
   PRODUCT CATEGORY DATA
========================================== */

const products = [

    {name:"Network Routers",category:"Networking",icon:"network"},
    {name:"Network Switches",category:"Networking",icon:"server"},
    {name:"Wireless Access Points",category:"Networking",icon:"wifi"},
    {name:"Wireless Links",category:"Networking",icon:"wifi"},

    {name:"CCTV Cameras",category:"Security",icon:"camera"},
    {name:"Access Control Systems",category:"Security",icon:"shield"},
    {name:"Biometric Attendance",category:"Security",icon:"shield"},

    {name:"IP Phones",category:"Communications",icon:"phone"},
    {name:"Video Conferencing",category:"Communications",icon:"camera"},
    {name:"IP PBX Systems",category:"Communications",icon:"phone"},

    {name:"Fiber Optic Cables",category:"Fiber",icon:"cable"},
    {name:"GPON & EPON OLT",category:"Fiber",icon:"network"},
    {name:"Fiber Splicing Machines",category:"Fiber",icon:"cable"},
    {name:"OTDR & Testing Equipment",category:"Fiber",icon:"layers"},

    {name:"CAT6 & CAT6A Cables",category:"Infrastructure",icon:"cable"},
    {name:"Network Cabinets & Racks",category:"Infrastructure",icon:"server"},
    {name:"Patch Panels",category:"Infrastructure",icon:"layers"},
    {name:"Keystone Jacks",category:"Infrastructure",icon:"box"},

    {name:"Solar Inverters",category:"Energy",icon:"zap"},
    {name:"Energy Storage Batteries",category:"Energy",icon:"zap"},
    {name:"Portable Power Stations",category:"Energy",icon:"zap"},
    {name:"UPS & Power Protection",category:"Energy",icon:"zap"}

];

let productCategory = "All";

function renderProducts() {

    const query = $("#productSearch").value.toLowerCase().trim();

    const items = products.filter(product => {

        const categoryMatches =
            productCategory === "All" ||
            product.category === productCategory;

        const searchMatches =
            (product.name + " " + product.category)
                .toLowerCase()
                .includes(query);

        return categoryMatches && searchMatches;

    });

    $("#productGrid").innerHTML = items.map((item,index) => `

        <button
            class="product-card spotlight-card"
            data-product="${item.name}"
            style="animation-delay:${index * 25}ms"
            type="button"
            aria-label="Enquire about ${item.name}">

            <div class="product-icon">
                ${icon(item.icon)}
            </div>

            <div>
                <strong>${item.name}</strong>
                <small>${item.category}</small>
            </div>

            <span>↗</span>

        </button>

    `).join("") || `

        <p class="muted" role="status">
            No matching products. Try another search.
        </p>

    `;

}

createFilters(

    $("#productFilters"),

    ["All",...new Set(products.map(product => product.category))],

    category => {

        productCategory = category;

        renderProducts();

    }

);

$("#productSearch").addEventListener("input",renderProducts);

$("#productGrid").addEventListener("click",event => {

    const card = event.target.closest("[data-product]");

    if(!card) return;

    $("#contactForm select").value = "Product Quotation";

    $("#contactForm textarea").value =
        "I would like to request a quotation for " +
        card.dataset.product + ".";

    $("#contact").scrollIntoView({
        behavior: reducedMotion.matches ? "auto" : "smooth"
    });

});

renderProducts();

/* ==========================================
   INDUSTRIES
========================================== */

const industries = [

    {
        title:"Enterprise",
        icon:"building",
        description:
            "Connected infrastructure for modern corporate environments."
    },

    {
        title:"Government",
        icon:"shield",
        description:
            "Technology infrastructure supporting public-sector operations."
    },

    {
        title:"Education",
        icon:"education",
        description:
            "Reliable networks for connected learning environments."
    },

    {
        title:"Healthcare",
        icon:"health",
        description:
            "Connectivity and security supporting healthcare facilities."
    },

    {
        title:"Internet Service Providers",
        icon:"globe",
        description:
            "Fiber, wireless and network technologies for service providers."
    },

    {
        title:"Commercial & Retail",
        icon:"building",
        description:
            "Networking, surveillance and power for commercial spaces."
    }

];

$("#industryGrid").innerHTML = industries.map(item => `

    <article class="industry-card spotlight-card reveal">

        <div class="product-icon">
            ${icon(item.icon)}
        </div>

        <h3>${item.title}</h3>

        <p>${item.description}</p>

    </article>

`).join("");

/* ==========================================
   PAKISTAN MAP DATA

   Coordinates correspond to the official
   911 × 1004 reference map.

   Connections are illustrative, not actual
   fiber network routes.
========================================== */

const MAP_WIDTH = 911;
const MAP_HEIGHT = 1004;

const cities = [

    {
        name:"Lahore",
        province:"Punjab",
        x:608,
        y:343,
        type:"Head Office",
        address:"Office #4, Block E-1, Hali Road, Gulberg 3, Lahore.",
        head:true
    },

    {
        name:"Karachi",
        province:"Sindh",
        x:282,
        y:703,
        type:"Regional Office",
        address:"Warehouse #32, Techno City Mall, 6th Floor, Hasrat Mohani Road."
    },

    {
        name:"Islamabad",
        province:"ICT",
        x:553,
        y:252,
        type:"Regional Office",
        address:"Blue Area, Islamabad."
    },

    {
        name:"Rawalpindi",
        province:"Punjab",
        x:565,
        y:266,
        type:"Mapped Location",
        address:"Rawalpindi, Punjab."
    },

    {
        name:"Gujranwala",
        province:"Punjab",
        x:578,
        y:300,
        type:"Regional Office",
        address:"Al-Waris Plaza, Shop #3, Munir Chowk, Civil Hospital Road."
    },

    {
        name:"Sialkot",
        province:"Punjab",
        x:601,
        y:268,
        type:"Mapped Location",
        address:"Sialkot, Punjab."
    },

    {
        name:"Faisalabad",
        province:"Punjab",
        x:536,
        y:357,
        type:"Regional Office",
        address:"Susan Road, Faisalabad."
    },

    {
        name:"Multan",
        province:"Punjab",
        x:470,
        y:443,
        type:"Mapped Location",
        address:"Multan, Punjab."
    },

    {
        name:"Peshawar",
        province:"Khyber Pakhtunkhwa",
        x:466,
        y:222,
        type:"Mapped Location",
        address:"Peshawar, Khyber Pakhtunkhwa."
    },

    {
        name:"Quetta",
        province:"Balochistan",
        x:273,
        y:426,
        type:"Mapped Location",
        address:"Quetta, Balochistan."
    }

];

/* ==========================================
   PROVINCE LABELS
========================================== */

const provinces = [

    {
        name:"Punjab",
        label:"PUNJAB",
        x:510,
        y:410
    },

    {
        name:"Sindh",
        label:"SINDH",
        x:357,
        y:630
    },

    {
        name:"Balochistan",
        label:"BALOCHISTAN",
        x:202,
        y:540
    },

    {
        name:"Khyber Pakhtunkhwa",
        label:"KPK",
        x:505,
        y:180
    },

    {
        name:"ICT",
        label:"ICT",
        x:560,
        y:229
    }

];

/* ==========================================
   MAP CONFIGURATION
========================================== */

const MAP_INTERVAL = 3500;

let activeCity = 0;
let activeProvince = "All";

let mapPlaying = !reducedMotion.matches;
let mapVisible = true;

let mapTimer = null;
let progressFrame = null;
let progressStart = 0;

const networkStage = $("#networkStage");
const networkRoutes = $("#networkRoutes");
const cityMarkers = $("#cityMarkers");
const provinceLabels = $("#provinceLabels");
const officeList = $("#officeList");

function percentX(x) {

    return x / MAP_WIDTH * 100;

}

function percentY(y) {

    return y / MAP_HEIGHT * 100;

}

function visibleCities() {

    return cities.map((city,index) => ({

        ...city,
        index

    })).filter(city =>

        activeProvince === "All" ||
        city.province === activeProvince

    );

}

/* ==========================================
   MAP IMAGE LOCAL FALLBACK
========================================== */

$("#pakistanMap").addEventListener("error",function fallback() {

    this.removeEventListener("error",fallback);

    this.src = "assets/map/pakistan-map-v2.png";

});

$("#mapDialog img").addEventListener("error",function fallback() {

    this.removeEventListener("error",fallback);

    this.src = "assets/map/pakistan-map-v2.png";

});

/* ==========================================
   PROVINCE FILTERING
========================================== */

createFilters(

    $("#provinceFilters"),

    [
        "All",
        "Punjab",
        "Sindh",
        "Balochistan",
        "Khyber Pakhtunkhwa",
        "ICT"
    ],

    province => {

        activeProvince = province;

        const items = visibleCities();

        if(items.length) activeCity = items[0].index;

        renderMap();

        restartMapAnimation();

    }

);

/* ==========================================
   RENDER PROVINCE LABELS
========================================== */

function renderProvinceLabels() {

    provinceLabels.innerHTML = provinces.map(province => {

        const active =
            activeProvince === province.name;

        const dim =
            activeProvince !== "All" && !active;

        return `

            <span
                class="province-label
                    ${active ? "active" : ""}
                    ${dim ? "dim" : ""}"

                style="left:${percentX(province.x)}%;
                       top:${percentY(province.y)}%">

                ${province.label}

            </span>

        `;

    }).join("");

}

/* ==========================================
   RENDER CITY MARKERS
========================================== */

function renderCityMarkers() {

    cityMarkers.innerHTML = cities.map((city,index) => {

        const active = index === activeCity;

        const dim =
            activeProvince !== "All" &&
            city.province !== activeProvince;

        return `

            <button
                class="city-marker
                    ${city.head ? "head-office" : ""}
                    ${active ? "active" : ""}
                    ${dim ? "dim" : ""}"

                style="left:${percentX(city.x)}%;
                       top:${percentY(city.y)}%"

                data-city="${index}"

                aria-label="${city.name}, ${city.province}"

                aria-pressed="${active}"

                ${dim ? "disabled" : ""}>

                <span class="city-tooltip">
                    ${city.name}
                </span>

            </button>

        `;

    }).join("");

}

cityMarkers.addEventListener("click",event => {

    const marker = event.target.closest("[data-city]");

    if(!marker) return;

    selectCity(Number(marker.dataset.city),true);

});

/* ==========================================
   ANIMATED CURVED CONNECTIONS
========================================== */

function createRoute(start,end) {

    const distance = Math.hypot(

        end.x - start.x,

        end.y - start.y

    );

    const curve = Math.min(100,distance * .25);

    const middleX = (start.x + end.x) / 2;

    const middleY = (start.y + end.y) / 2 - curve;

    return `
        M ${start.x} ${start.y}
        Q ${middleX} ${middleY}
          ${end.x} ${end.y}
    `;

}

function renderRoutes() {

    const headOffice = cities[0];

    networkRoutes.innerHTML = visibleCities().map(city => {

        if(city.index === 0) return "";

        const route = createRoute(headOffice,city);

        return `

            <path class="route-base"
                d="${route}">
            </path>

            <path
                class="route-flow
                    ${city.index === activeCity ? "active" : ""}"
                d="${route}">
            </path>

        `;

    }).join("");

}

/* ==========================================
   LOCATION DIRECTORY
========================================== */

function renderOfficeList() {

    const items = visibleCities();

    $("#officeCount").textContent =
        `${items.length} LOCATION${items.length === 1 ? "" : "S"}`;

    officeList.innerHTML = items.map(city => `

        <button
            class="office-item
                ${city.index === activeCity ? "active" : ""}"

            data-office="${city.index}"

            aria-pressed="${city.index === activeCity}">

            <span class="office-number">
                ${String(city.index + 1).padStart(2,"0")}
            </span>

            <span class="office-pin">
                ${icon("pin")}
            </span>

            <span class="office-info">

                <strong>${city.name}</strong>

                <small>
                    ${city.province} · ${city.type}
                </small>

            </span>

            <span class="office-arrow">↗</span>

        </button>

    `).join("");

}

officeList.addEventListener("click",event => {

    const item = event.target.closest("[data-office]");

    if(!item) return;

    selectCity(Number(item.dataset.office),true);

});

/* ==========================================
   ACTIVE CITY DETAILS
========================================== */

function renderCitySpotlight() {

    const city = cities[activeCity];

    $("#activeCity").textContent = city.name;

    $("#activeProvince").textContent =
        city.province === "ICT"
            ? "ISLAMABAD CAPITAL TERRITORY"
            : city.province.toUpperCase();

    $("#activeOffice").textContent = city.type;

    $("#activeAddress").textContent = city.address;

    $("#cityIndex").textContent =
        `${String(activeCity + 1).padStart(2,"0")} / ${cities.length}`;

    $("#cityMapLink").href =
        "https://www.google.com/maps/search/?api=1&query=" +
        encodeURIComponent(
            "NETPAC " + city.name + " Pakistan"
        );

    const info = $("#cityInformation");

    info.classList.remove("animate");

    void info.offsetWidth;

    info.classList.add("animate");

}

function renderMap() {

    renderProvinceLabels();

    renderCityMarkers();

    renderRoutes();

    renderOfficeList();

    renderCitySpotlight();

}

function selectCity(index,manual = false) {

    if(!cities[index]) return;

    activeCity = index;

    if(manual) {

        mapPlaying = false;

        updateMapButton();

        stopMapAnimation();

    }

    renderMap();

}

/* ==========================================
   AUTOMATIC CITY SHOWCASE
========================================== */

function nextCity() {

    const items = visibleCities();

    if(!items.length) return;

    const current = items.findIndex(city =>

        city.index === activeCity

    );

    const next = (current + 1) % items.length;

    activeCity = items[next].index;

    renderMap();

    restartMapAnimation();

}

/* ==========================================
   CITY PROGRESS BAR
========================================== */

function animateCityProgress(time) {

    if(!mapPlaying || !mapVisible || document.hidden) return;

    const progress = Math.min(

        (time - progressStart) / MAP_INTERVAL,

        1

    );

    $("#cityProgressBar").style.width =
        progress * 100 + "%";

    if(progress < 1) {

        progressFrame = requestAnimationFrame(
            animateCityProgress
        );

    }

}

function stopMapAnimation() {

    clearTimeout(mapTimer);

    cancelAnimationFrame(progressFrame);

    mapTimer = null;

    progressFrame = null;

    $("#cityProgressBar").style.width = "0%";

    networkStage.classList.add("paused");

}

function restartMapAnimation() {

    stopMapAnimation();

    if(

        !mapPlaying ||
        !mapVisible ||
        document.hidden ||
        reducedMotion.matches

    ) return;

    networkStage.classList.remove("paused");

    progressStart = performance.now();

    progressFrame = requestAnimationFrame(
        animateCityProgress
    );

    mapTimer = setTimeout(nextCity,MAP_INTERVAL);

}

/* ==========================================
   MAP PLAY / PAUSE
========================================== */

function updateMapButton() {

    $("#playMap").textContent = reducedMotion.matches
        ? "Next City →"
        : mapPlaying ? "Pause II" : "Play ▶";

    $("#playMap").setAttribute(

        "aria-pressed",

        String(mapPlaying)

    );

}

$("#playMap").addEventListener("click",() => {

    if(reducedMotion.matches) {

        nextCity();

        return;

    }

    mapPlaying = !mapPlaying;

    updateMapButton();

    restartMapAnimation();

});

updateMapButton();

renderMap();

restartMapAnimation();

/* Pause animation outside the viewport */

if("IntersectionObserver" in window) {

    const mapObserver = new IntersectionObserver(entries => {

        mapVisible = entries[0].isIntersecting;

        restartMapAnimation();

    },{threshold:.1});

    mapObserver.observe(networkStage);

}

/* ==========================================
   FULLSCREEN MAP
========================================== */

const mapDialog = $("#mapDialog");

$("#expandMap").addEventListener("click",() => {

    if(typeof mapDialog.showModal === "function") {

        mapDialog.showModal();

    } else {

        window.open(MAP_URL,"_blank","noopener");

    }

});

$("#closeMap").addEventListener("click",() => {

    mapDialog.close();

});

mapDialog.addEventListener("click",event => {

    if(event.target === mapDialog) mapDialog.close();

});

/* ==========================================
   CONTACT FORM — WHATSAPP
========================================== */

$("#contactForm").addEventListener("submit",event => {

    event.preventDefault();

    const data = new FormData(event.target);

    const message = [

        "Hello NETPAC,",

        "",

        "I would like to enquire about your technology solutions.",

        "",

        "Name: " + data.get("name"),

        "Company: " + (data.get("company") || "Not provided"),

        "Email: " + data.get("email"),

        "Phone: " + (data.get("phone") || "Not provided"),

        "Interested In: " + data.get("interest"),

        "",

        "Project Details:",

        data.get("message")

    ].join("\n");

    const url =
        "https://wa.me/923018440156?text=" +
        encodeURIComponent(message);

    window.open(url,"_blank","noopener");

});

/* ==========================================
   SCROLL PROGRESS
========================================== */

let scrollPending = false;

function updateScroll() {

    const scrollY = window.scrollY;

    const total =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress = total > 0
        ? Math.max(0,Math.min(100,scrollY / total * 100))
        : 0;

    $("#scrollProgress").style.width =
        progress + "%";

    $("#header").classList.toggle(

        "scrolled",

        scrollY > 50

    );

    $("#backToTop").classList.toggle(

        "visible",

        scrollY > 650

    );

    scrollPending = false;

}

window.addEventListener("scroll",() => {

    if(!scrollPending) {

        scrollPending = true;

        requestAnimationFrame(updateScroll);

    }

},{passive:true});

window.addEventListener("resize",updateScroll);

updateScroll();

$("#backToTop").addEventListener("click",() => {

    window.scrollTo({

        top:0,

        behavior: reducedMotion.matches ? "auto" : "smooth"

    });

});

/* ==========================================
   ACTIVE NAVIGATION
========================================== */

if("IntersectionObserver" in window) {

    const navLinks = [...$$("nav a")];

    const navObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if(!entry.isIntersecting) return;

            navLinks.forEach(link => {

                const active =
                    link.getAttribute("href") ===
                    "#" + entry.target.id;

                link.classList.toggle("active",active);

                if(active) {

                    link.setAttribute(
                        "aria-current","location"
                    );

                } else {

                    link.removeAttribute("aria-current");

                }

            });

        });

    },{

        rootMargin:"-15% 0px -65% 0px"

    });

    navLinks.forEach(link => {

        const section = $(link.getAttribute("href"));

        if(section) navObserver.observe(section);

    });

}

/* ==========================================
   CINEMATIC SCROLL REVEALS
========================================== */

if(

    !reducedMotion.matches &&
    "IntersectionObserver" in window

) {

    root.classList.add("motion-enabled");

    const revealObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if(entry.isIntersecting) {

                entry.target.classList.add("visible");

                revealObserver.unobserve(entry.target);

            }

        });

    },{threshold:.05});

    $$(".reveal").forEach((element,index) => {

        element.style.setProperty(

            "--delay",

            `${index % 3 * 85}ms`

        );

        revealObserver.observe(element);

    });

}

/* ==========================================
   ANIMATED STATISTICS
========================================== */

function animateCounter(element) {

    const target = Number(element.dataset.count);

    const suffix = element.dataset.suffix || "";

    const start = performance.now();

    const duration = 1700;

    function update(now) {

        const progress = Math.min(

            (now - start) / duration,

            1

        );

        const ease = 1 - Math.pow(1 - progress,4);

        const current = Math.round(target * ease);

        element.textContent =
            current.toLocaleString("en-US") + suffix;

        if(progress < 1) {

            requestAnimationFrame(update);

        }

    }

    requestAnimationFrame(update);

}

if(

    !reducedMotion.matches &&
    "IntersectionObserver" in window

) {

    const counterObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if(entry.isIntersecting) {

                animateCounter(entry.target);

                counterObserver.unobserve(entry.target);

            }

        });

    },{threshold:.5});

    $$("[data-count]").forEach(element => {

        counterObserver.observe(element);

    });

}

/* ==========================================
   INTERACTIVE SPOTLIGHT EFFECT
========================================== */

document.addEventListener("pointermove",event => {

    if(

        reducedMotion.matches ||
        event.pointerType !== "mouse"

    ) return;

    const card = event.target.closest(".spotlight-card");

    if(!card) return;

    const rect = card.getBoundingClientRect();

    card.style.setProperty(

        "--mx",

        `${event.clientX - rect.left}px`

    );

    card.style.setProperty(

        "--my",

        `${event.clientY - rect.top}px`

    );

},{passive:true});

/* ==========================================
   MAGNETIC BUTTONS
   CUSTOM CURSOR
========================================== */

const finePointer = window.matchMedia(

    "(hover:hover) and (pointer:fine)"

).matches;

if(finePointer && !reducedMotion.matches) {

    const cursor = $("#cursor");

    document.addEventListener("pointermove",event => {

        if(event.pointerType !== "mouse") return;

        cursor.style.opacity = "1";

        cursor.style.transform =
            `translate3d(${event.clientX}px,${event.clientY}px,0)
             translate(-50%,-50%)`;

        cursor.classList.toggle(

            "active",

            Boolean(event.target.closest("a,button,input"))

        );

    },{passive:true});

    root.addEventListener("pointerleave",() => {

        cursor.style.opacity = "0";

    });

    window.addEventListener("blur",() => {

        cursor.style.opacity = "0";

    });

    $$(".magnetic").forEach(button => {

        button.addEventListener("pointermove",event => {

            const rect = button.getBoundingClientRect();

            const x =
                event.clientX - rect.left - rect.width / 2;

            const y =
                event.clientY - rect.top - rect.height / 2;

            button.style.transform =
                `translate(${x * .12}px,${y * .18}px)`;

        });

        button.addEventListener("pointerleave",() => {

            button.style.transform = "";

        });

    });

}

/* ==========================================
   FUTURISTIC HERO CANVAS
========================================== */

const canvas = $("#heroCanvas");

const ctx = canvas.getContext("2d");

const hero = $("#home");

let canvasWidth = 0;
let canvasHeight = 0;

let heroVisible = true;
let canvasFrame = null;

let pointerX = .5;
let pointerY = .5;

hero.addEventListener("pointermove",event => {

    const rect = hero.getBoundingClientRect();

    pointerX =
        (event.clientX - rect.left) / rect.width;

    pointerY =
        (event.clientY - rect.top) / rect.height;

});

hero.addEventListener("pointerleave",() => {

    pointerX = .5;

    pointerY = .5;

});

function resizeCanvas() {

    if(!ctx) return;

    const rect = canvas.getBoundingClientRect();

    const dpr = Math.min(window.devicePixelRatio || 1,2);

    canvasWidth = rect.width;

    canvasHeight = rect.height;

    canvas.width = Math.round(canvasWidth * dpr);

    canvas.height = Math.round(canvasHeight * dpr);

    ctx.setTransform(dpr,0,0,dpr,0,0);

    drawHero(performance.now());

}

function drawHero(time) {

    if(!ctx || !canvasWidth || !canvasHeight) return;

    ctx.clearRect(0,0,canvasWidth,canvasHeight);

    const t = reducedMotion.matches
        ? 0
        : time * .00025;

    const color = root.dataset.theme === "light"
        ? "113,55,141"
        : "197,155,226";

    const px = reducedMotion.matches ? .5 : pointerX;

    const py = reducedMotion.matches ? .5 : pointerY;

    const cx =
        canvasWidth * .77 + (px - .5) * 45;

    const cy =
        canvasHeight * .48 + (py - .5) * 45;

    const radius = Math.min(

        canvasWidth * .38,

        canvasHeight * .47

    );

    /* ANIMATED ORBITAL STRUCTURE */

    for(let i = 0; i < 38; i++) {

        ctx.save();

        ctx.translate(cx,cy);

        ctx.rotate(i * .105 + t * .35);

        ctx.beginPath();

        ctx.ellipse(

            0,

            0,

            radius * (.4 + i * .023),

            radius * (.1 + i * .009),

            0,

            0,

            Math.PI * 2

        );

        ctx.strokeStyle =
            `rgba(${color},${.035 + i * .003})`;

        ctx.lineWidth = .8;

        ctx.stroke();

        ctx.restore();

    }

    /* FLOWING FIBER OPTIC WAVES */

    for(let i = 0; i < 22; i++) {

        ctx.beginPath();

        ctx.strokeStyle =
            `rgba(${color},${.035 + i * .004})`;

        ctx.lineWidth = .8;

        for(let x = 0; x <= canvasWidth; x += 12) {

            const y =

                canvasHeight * .6 +

                Math.sin(

                    x / canvasWidth * 6 +

                    i * .15 +

                    t

                ) * canvasHeight * .18 +

                (i - 11) * 10;

            if(x === 0) {

                ctx.moveTo(x,y);

            } else {

                ctx.lineTo(x,y);

            }

        }

        ctx.stroke();

    }

    /* MOVING DATA PARTICLES */

    for(let i = 0; i < 32; i++) {

        const angle =
            i / 32 * Math.PI * 2 + t * .5;

        const r =
            radius * (.5 + i % 5 * .09);

        const x = cx + Math.cos(angle) * r;

        const y = cy + Math.sin(angle) * r * .65;

        ctx.beginPath();

        ctx.arc(

            x,

            y,

            i % 4 === 0 ? 2.8 : 1.5,

            0,

            Math.PI * 2

        );

        ctx.fillStyle =
            `rgba(${color},${.3 + i % 4 * .13})`;

        ctx.fill();

    }

}

function heroLoop(time) {

    canvasFrame = null;

    drawHero(time);

    if(

        heroVisible &&
        !document.hidden &&
        !reducedMotion.matches

    ) {

        canvasFrame = requestAnimationFrame(heroLoop);

    }

}

function startHero() {

    if(

        !ctx ||
        canvasFrame !== null ||
        !heroVisible ||
        document.hidden ||
        reducedMotion.matches

    ) return;

    canvasFrame = requestAnimationFrame(heroLoop);

}

function stopHero() {

    if(canvasFrame !== null) {

        cancelAnimationFrame(canvasFrame);

    }

    canvasFrame = null;

}

resizeCanvas();

startHero();

window.addEventListener("resize",resizeCanvas);

if("IntersectionObserver" in window) {

    const heroObserver = new IntersectionObserver(entries => {

        heroVisible = entries[0].isIntersecting;

        if(heroVisible) {

            startHero();

        } else {

            stopHero();

        }

    });

    heroObserver.observe(hero);

}

/* ==========================================
   PERFORMANCE MANAGEMENT
========================================== */

document.addEventListener("visibilitychange",() => {

    if(document.hidden) {

        stopHero();

        stopMapAnimation();

    } else {

        startHero();

        restartMapAnimation();

    }

});

function handleMotionChange() {

    stopHero();

    mapPlaying = !reducedMotion.matches;

    if(reducedMotion.matches) {

        drawHero(0);

        root.classList.remove("motion-enabled");

        $("#cursor").style.opacity = "0";

    } else {

        startHero();

    }

    updateMapButton();

    restartMapAnimation();

}

if(typeof reducedMotion.addEventListener === "function") {

    reducedMotion.addEventListener(
        "change",
        handleMotionChange
    );

}

/* ==========================================
   DYNAMIC COPYRIGHT
========================================== */

$("#year").textContent = new Date().getFullYear();

console.info(
    "NETPAC — Premium Corporate Website initialized."
);
