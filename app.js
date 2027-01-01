/* ==========================================================================
   BookHUB — Multi-Page Application Logic
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_KEY = "bookhub_state_v3";
  const ADMIN_UNLOCK_KEY = "bookhub_admin_unlocked_v1";
  const DEFAULT_ADMIN_PASS = "BookHUB@2026";
  const LIBRARY_ADDRESS = "BookHUB Library";
  const ADMIN_NAME_NORMALIZED = "bookhub satvik";
  const ALLOWED_NEXT_PAGES = [
    "home",
    "about",
    "browse",
    "buy",
    "sell",
    "rent",
    "business",
    "community",
    "admin"
  ];
  const PAGE_LABELS = {
    home: "Home",
    about: "What is BookHUB",
    browse: "Browse Catalog",
    buy: "Buy & Checkout",
    sell: "Sell a Book",
    rent: "Rent / Issue a Copy",
    business: "Business Plan",
    community: "Community Lounge",
    admin: "Admin Panel"
  };
  const VIEW_TITLES = {
    home: "BookHUB — Buy, Sell, Rent & Reader Community",
    about: "What is BookHUB? — Model Presentation",
    browse: "Browse Books — BookHUB",
    buy: "Buy Books & Checkout — BookHUB",
    sell: "Sell a Book — BookHUB",
    rent: "Rent & Issue Books — BookHUB",
    business: "Business & Reader Plans — BookHUB",
    community: "Community Lounge — BookHUB",
    login: "Login & Sign Up — BookHUB",
    admin: "Admin Panel — BookHUB"
  };
  const VALID_VIEWS = [...ALLOWED_NEXT_PAGES, "login"];

  const INITIAL_BOOKS = [
    {
      id: "bk-1",
      title: "The Shadow of the Wind",
      author: "Carlos Ruiz Zafón",
      genre: "Fiction",
      condition: "Like New",
      publishedYear: 2001,
      price: 349,
      issueFee: 49,
      rating: 4.9,
      color: "amber",
      copies: 3,
      allowIssue: true,
      seller: "BookHUB Curated",
      description:
        "A boy in post-war Barcelona discovers a hidden Cemetery of Forgotten Books and is pulled into an unforgettable literary mystery."
    },
    {
      id: "bk-2",
      title: "The God of Small Things",
      author: "Arundhati Roy",
      genre: "Fiction",
      condition: "Like New",
      publishedYear: 1997,
      price: 299,
      issueFee: 40,
      rating: 4.8,
      color: "emerald",
      copies: 3,
      allowIssue: true,
      seller: "Ananya's Shelf",
      description:
        "Booker Prize-winning novel set in Ayemenem, Kerala, weaving family memory, caste, and forbidden love across generations."
    },
    {
      id: "bk-3",
      title: "Wings of Fire: An Autobiography",
      author: "A.P.J. Abdul Kalam & Arun Tiwari",
      genre: "Self-Growth",
      condition: "Like New",
      publishedYear: 1999,
      price: 220,
      issueFee: 30,
      rating: 4.9,
      color: "amber",
      copies: 4,
      allowIssue: true,
      seller: "BookHUB Curated",
      description:
        "Dr. A.P.J. Abdul Kalam's inspiring journey from Rameswaram to leading India's space and missile programmes."
    },
    {
      id: "bk-4",
      title: "The White Tiger",
      author: "Aravind Adiga",
      genre: "Fiction",
      condition: "Good",
      publishedYear: 2008,
      price: 260,
      issueFee: 35,
      rating: 4.6,
      color: "crimson",
      copies: 2,
      allowIssue: true,
      seller: "Vikram Reads",
      description:
        "Sharp, darkly comic portrait of ambition and class divide in modern India, told through Balram Halwai's letters."
    },
    {
      id: "bk-5",
      title: "Project Hail Mary",
      author: "Andy Weir",
      genre: "Sci-Fi & Fantasy",
      condition: "Like New",
      publishedYear: 2021,
      price: 449,
      issueFee: 55,
      rating: 4.9,
      color: "indigo",
      copies: 2,
      allowIssue: true,
      seller: "Nadia's Shelf",
      description:
        "Lone astronaut Ryland Grace awakens light-years from Earth with an impossible scientific puzzle to save humanity."
    },
    {
      id: "bk-6",
      title: "Dune",
      author: "Frank Herbert",
      genre: "Sci-Fi & Fantasy",
      condition: "Vintage Fair",
      publishedYear: 1965,
      price: 399,
      issueFee: 49,
      rating: 4.9,
      color: "amber",
      copies: 2,
      allowIssue: true,
      seller: "Kiran Reads",
      description:
        "Desert politics, ecology, and destiny collide on Arrakis in one of science fiction's grandest epics."
    },
    {
      id: "bk-7",
      title: "The Design of Everyday Things",
      author: "Don Norman",
      genre: "Tech & Design",
      condition: "Good",
      publishedYear: 1988,
      price: 549,
      issueFee: 60,
      rating: 4.8,
      color: "emerald",
      copies: 2,
      allowIssue: true,
      seller: "Studio Commons",
      description:
        "A timeless classic on human-centered design, affordances, signifiers, and why thoughtful interfaces feel effortless."
    },
    {
      id: "bk-8",
      title: "Designing Data-Intensive Applications",
      author: "Martin Kleppmann",
      genre: "Tech & Design",
      condition: "Good",
      publishedYear: 2017,
      price: 1199,
      issueFee: 99,
      rating: 5.0,
      color: "crimson",
      copies: 1,
      allowIssue: true,
      seller: "Dev Book Club",
      description:
        "Deep, lucid engineering tour of replication, consensus, stream processing, and reliable distributed systems."
    },
    {
      id: "bk-9",
      title: "Meditations",
      author: "Marcus Aurelius",
      genre: "Philosophy",
      condition: "Like New",
      publishedYear: 180,
      price: 199,
      issueFee: 30,
      rating: 4.8,
      color: "slate",
      copies: 4,
      allowIssue: true,
      seller: "BookHUB Curated",
      description:
        "Personal Stoic reflections of the Roman Emperor on resilience, clarity, duty, and staying grounded amidst daily noise."
    },
    {
      id: "bk-10",
      title: "The Argumentative Indian",
      author: "Amartya Sen",
      genre: "History",
      condition: "Good",
      publishedYear: 2005,
      price: 380,
      issueFee: 45,
      rating: 4.7,
      color: "indigo",
      copies: 2,
      allowIssue: true,
      seller: "Rohan's Library",
      description:
        "Essays exploring India's long traditions of public debate, heterodoxy, science, culture, and democratic reasoning."
    },
    {
      id: "bk-11",
      title: "India After Gandhi",
      author: "Ramachandra Guha",
      genre: "History",
      condition: "Like New",
      publishedYear: 2007,
      price: 599,
      issueFee: 65,
      rating: 4.9,
      color: "crimson",
      copies: 2,
      allowIssue: true,
      seller: "BookHUB Curated",
      description:
        "Comprehensive, vivid narrative history of the world's largest democracy from Independence into the 21st century."
    },
    {
      id: "bk-12",
      title: "Atomic Habits",
      author: "James Clear",
      genre: "Self-Growth",
      condition: "Like New",
      publishedYear: 2018,
      price: 399,
      issueFee: 49,
      rating: 4.8,
      color: "emerald",
      copies: 3,
      allowIssue: true,
      seller: "BookHUB Curated",
      description:
        "Practical frameworks for building tiny compounding routines that reshape identity and long-term outcomes."
    },
    {
      id: "bk-13",
      title: "Sapiens: A Brief History of Humankind",
      author: "Yuval Noah Harari",
      genre: "History",
      condition: "Good",
      publishedYear: 2011,
      price: 420,
      issueFee: 49,
      rating: 4.7,
      color: "amber",
      copies: 2,
      allowIssue: true,
      seller: "Rohan's Library",
      description:
        "How shared myths, agriculture, and scientific revolutions turned one species into the shaper of planetary history."
    },
    {
      id: "bk-14",
      title: "Ikigai: The Japanese Secret to a Long and Happy Life",
      author: "Héctor García & Francesc Miralles",
      genre: "Philosophy",
      condition: "Like New",
      publishedYear: 2016,
      price: 249,
      issueFee: 35,
      rating: 4.7,
      color: "indigo",
      copies: 3,
      allowIssue: true,
      seller: "Clara M.",
      description:
        "Lessons from Okinawa's centenarians on finding purpose, flow, community, and joyful longevity."
    },
    {
      id: "bk-15",
      title: "Clean Code",
      author: "Robert C. Martin",
      genre: "Tech & Design",
      condition: "Good",
      publishedYear: 2008,
      price: 899,
      issueFee: 85,
      rating: 4.8,
      color: "slate",
      copies: 2,
      allowIssue: false,
      seller: "Arjun S.",
      description:
        "Handbook of agile software craftsmanship covering naming, functions, refactoring, and readable architecture."
    },
    {
      id: "bk-16",
      title: "The Hitchhiker's Guide to the Galaxy",
      author: "Douglas Adams",
      genre: "Sci-Fi & Fantasy",
      condition: "Like New",
      publishedYear: 1979,
      price: 279,
      issueFee: 40,
      rating: 4.9,
      color: "emerald",
      copies: 3,
      allowIssue: true,
      seller: "Siddharth V.",
      description:
        "Seconds before Earth is demolished for a hyperspace bypass, Arthur Dent is whisked across the cosmos with a towel."
    }
  ];

  const INITIAL_LOANS = [
    {
      id: "ln-1",
      bookId: "bk-5",
      bookTitle: "Project Hail Mary",
      bookTier: "premium",
      billingMode: "plan",
      readerName: "Sana Kapoor",
      passId: "BH-1092",
      days: 14,
      fee: 55,
      mode: "hub",
      issuedAt: offsetDate(-4),
      dueDate: offsetDate(10),
      collectionAddress: {
        address: "BookHUB Library",
        city: "",
        pincode: "",
        phone: "+91 98450 22109",
        slot: "Evening (4 PM - 7 PM)",
        landmark: "Issue Counter A"
      }
    },
    {
      id: "ln-2",
      bookId: "bk-8",
      bookTitle: "Designing Data-Intensive Applications",
      bookTier: "deluxe",
      billingMode: "plan",
      readerName: "Rishabh Verma",
      passId: "BH-1430",
      days: 14,
      fee: 99,
      mode: "hub",
      issuedAt: offsetDate(-9),
      dueDate: offsetDate(5),
      collectionAddress: {
        address: "BookHUB Library",
        city: "",
        pincode: "",
        phone: "+91 98201 77412",
        slot: "Afternoon (12 PM - 4 PM)",
        landmark: "Issue Counter B"
      }
    }
  ];

  const INITIAL_BUSINESS_REQUESTS = [
    {
      id: "bz-1",
      orgName: "Greenwood Valley School",
      contactName: "Priya Deshmukh",
      planTier: "Campus & Institution",
      serviceType: "Rotating Rental Shelf",
      quantity: 60,
      email: "library@greenwoodschool.edu.in",
      status: "Scheduled",
      notes: "Mix of middle-grade fiction and science books.",
      createdAt: offsetDate(-1),
      collectionAddress: {
        address: "Campus Block C, Main Library Entrance",
        city: "Pune",
        pincode: "411001",
        phone: "+91 98230 11223",
        slot: "Morning (9 AM - 12 PM)",
        landmark: "Gate 2 Reception"
      }
    }
  ];

  const INITIAL_PICKUPS = [
    {
      id: "pk-1",
      bookId: "bk-2",
      bookTitle: "The God of Small Things",
      author: "Arundhati Roy",
      sellerName: "Ananya's Shelf",
      copies: 3,
      price: 299,
      status: "Scheduled",
      createdAt: offsetDate(-1),
      collectionAddress: {
        address: "7B Park Street, Maple Residency",
        city: "Kolkata",
        pincode: "700016",
        phone: "+91 98300 44128",
        slot: "Morning (9 AM - 12 PM)",
        landmark: "Near South Gate"
      }
    },
    {
      id: "pk-2",
      bookId: "bk-10",
      bookTitle: "The Argumentative Indian",
      author: "Amartya Sen",
      sellerName: "Rohan's Library",
      copies: 2,
      price: 380,
      status: "Scheduled",
      createdAt: offsetDate(0),
      collectionAddress: {
        address: "114 Koramangala 4th Block, 2nd Floor",
        city: "Bengaluru",
        pincode: "560034",
        phone: "+91 99001 55823",
        slot: "Afternoon (12 PM - 4 PM)",
        landmark: "Opposite Sony World Signal"
      }
    }
  ];

  const INITIAL_POSTS = [
    {
      id: "pt-1",
      author: "Elena R.",
      circle: "Midnight Sci-Fi Club",
      bookTitle: "Project Hail Mary",
      content:
        "Just finished chapter 18 on a borrowed BookHUB copy — Rocky might be my favorite fictional engineer ever. Who else is joining Friday's club call?",
      likes: 19,
      liked: false,
      time: "2h ago"
    },
    {
      id: "pt-2",
      author: "Kabir Sen",
      circle: "Craft & Design Readers",
      bookTitle: "The Design of Everyday Things",
      content:
        "Re-reading Norman after five years in product work hits completely differently. Every door handle in my apartment now feels personal.",
      likes: 12,
      liked: false,
      time: "Yesterday"
    },
    {
      id: "pt-3",
      author: "Meera Nair",
      circle: "Weekend Fiction Swap",
      bookTitle: "The Shadow of the Wind",
      content:
        "Bought a Like New edition from BookHUB last week and already passed three recommendations to my neighbors. Gorgeous prose from page one.",
      likes: 27,
      liked: false,
      time: "3d ago"
    }
  ];

  const INITIAL_MEETUPS = [
    {
      id: "mt-1",
      title: "Sunday Blind-Date Book Swap",
      when: "Sun, 5:00 PM • Courtyard Lounge",
      rsvpCount: 24,
      rsvped: false
    },
    {
      id: "mt-2",
      title: "Sci-Fi Worldbuilding & Tea",
      when: "Wed, 7:30 PM • Reading Room B",
      rsvpCount: 18,
      rsvped: false
    },
    {
      id: "mt-3",
      title: "Designers & Engineers Shelf Night",
      when: "Next Sat, 4:00 PM • Virtual + Hub",
      rsvpCount: 31,
      rsvped: false
    }
  ];

  function offsetDate(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString().slice(0, 10);
  }

  function formatDate(iso) {
    const d = new Date(`${iso}T00:00:00`);
    return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
  }

  function formatCurrency(amount) {
    const num = Number(amount) || 0;
    const isWhole = Math.abs(num - Math.round(num)) < 0.005;
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: isWhole ? 0 : 2,
      maximumFractionDigits: isWhole ? 0 : 2
    }).format(num);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isAdminUser(user) {
    return Boolean(user && typeof user.name === "string" && user.name.trim().toLowerCase() === ADMIN_NAME_NORMALIZED);
  }

  function isAdminUnlocked() {
    try {
      return sessionStorage.getItem(ADMIN_UNLOCK_KEY) === "1";
    } catch {
      return false;
    }
  }

  function setAdminUnlocked(unlocked) {
    try {
      if (unlocked) {
        sessionStorage.setItem(ADMIN_UNLOCK_KEY, "1");
      } else {
        sessionStorage.removeItem(ADMIN_UNLOCK_KEY);
      }
    } catch {
      // Ignore sessionStorage errors
    }
  }

  function isAdminAuthorized() {
    return isAdminUser(state.currentUser) && isAdminUnlocked();
  }

  function getMembership(user) {
    if (!user || !user.email) return null;
    const emailKey = user.email.trim().toLowerCase();
    if (state.memberships && state.memberships[emailKey]) {
      return state.memberships[emailKey];
    }
    const activeReq = state.businessRequests.find(
      (req) => req.email && req.email.trim().toLowerCase() === emailKey && req.status !== "Cancelled"
    );
    if (activeReq) {
      return {
        planTier: activeReq.planTier,
        orgName: activeReq.orgName,
        activatedAt: activeReq.createdAt
      };
    }
    return null;
  }

  function hasBusinessMembership(user) {
    return Boolean(getMembership(user));
  }

  function getSafeNextUrl(rawNext) {
    if (!rawNext || typeof rawNext !== "string") return "";
    const trimmed = rawNext.trim();
    const base = trimmed.split("?")[0];
    if (!ALLOWED_NEXT_PAGES.includes(base)) return "";
    return trimmed;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) throw new Error("empty");
      const parsed = JSON.parse(raw);
      return {
        theme: parsed.theme || "midnight",
        books: Array.isArray(parsed.books) && parsed.books.length ? parsed.books : structuredClone(INITIAL_BOOKS),
        cart: Array.isArray(parsed.cart) ? parsed.cart : [{ bookId: "bk-1", qty: 1 }],
        loans: Array.isArray(parsed.loans) ? parsed.loans : structuredClone(INITIAL_LOANS),
        pickups: Array.isArray(parsed.pickups) ? parsed.pickups : structuredClone(INITIAL_PICKUPS),
        orders: Array.isArray(parsed.orders) ? parsed.orders : [],
        businessRequests: Array.isArray(parsed.businessRequests)
          ? parsed.businessRequests
          : structuredClone(INITIAL_BUSINESS_REQUESTS),
        memberships: parsed.memberships && typeof parsed.memberships === "object" ? parsed.memberships : {},
        posts: Array.isArray(parsed.posts) ? parsed.posts : structuredClone(INITIAL_POSTS),
        meetups: Array.isArray(parsed.meetups) ? parsed.meetups : structuredClone(INITIAL_MEETUPS),
        promoApplied: Boolean(parsed.promoApplied),
        users: Array.isArray(parsed.users) ? parsed.users : [],
        currentUser: parsed.currentUser && typeof parsed.currentUser === "object" ? parsed.currentUser : null,
        adminPassword:
          typeof parsed.adminPassword === "string" && parsed.adminPassword ? parsed.adminPassword : DEFAULT_ADMIN_PASS
      };
    } catch {
      return {
        theme: "midnight",
        books: structuredClone(INITIAL_BOOKS),
        cart: [{ bookId: "bk-1", qty: 1 }],
        loans: structuredClone(INITIAL_LOANS),
        pickups: structuredClone(INITIAL_PICKUPS),
        orders: [],
        businessRequests: structuredClone(INITIAL_BUSINESS_REQUESTS),
        memberships: {},
        posts: structuredClone(INITIAL_POSTS),
        meetups: structuredClone(INITIAL_MEETUPS),
        promoApplied: false,
        users: [],
        currentUser: null,
        adminPassword: DEFAULT_ADMIN_PASS
      };
    }
  }

  let state = loadState();
  let currentPage = "home";
  let urlParams = new URLSearchParams();
  let pendingLoginNext = "";
  let stopDeckAutoplay = () => {};

  function parseHashRoute() {
    const raw = (window.location.hash || "").replace(/^#/, "");
    if (!raw || raw === "top") {
      return { view: "home", params: new URLSearchParams() };
    }
    const qIdx = raw.indexOf("?");
    const viewPart = (qIdx === -1 ? raw : raw.slice(0, qIdx)).toLowerCase();
    const queryPart = qIdx === -1 ? "" : raw.slice(qIdx + 1);
    const view = VALID_VIEWS.includes(viewPart) ? viewPart : "home";
    return { view, params: new URLSearchParams(queryPart) };
  }

  function navigateTo(view, queryStr = "") {
    const safeView = VALID_VIEWS.includes(view) ? view : "home";
    const nextHash = queryStr ? `#${safeView}?${queryStr}` : `#${safeView}`;
    if (window.location.hash === nextHash) {
      applyRoute();
    } else {
      window.location.hash = nextHash;
    }
  }

  function applyRoute() {
    const { view, params } = parseHashRoute();
    const prevPage = currentPage;
    currentPage = view;
    urlParams = params;
    document.body.dataset.page = view;
    document.title = VIEW_TITLES[view] || "BookHUB";

    if (prevPage === "about" && view !== "about") {
      stopDeckAutoplay();
    }

    document.querySelectorAll(".spa-view").forEach((section) => {
      section.classList.toggle("active", section.dataset.view === view);
    });

    if (el.mainNav) {
      el.mainNav.classList.remove("open");
      if (el.mobileMenuBtn) el.mobileMenuBtn.setAttribute("aria-expanded", "false");
    }

    if (view === "login") {
      pendingLoginNext = getSafeNextUrl(params.get("next"));
      const nextBase = pendingLoginNext ? pendingLoginNext.split("?")[0] : "";
      if (el.authRedirectNotice) {
        if (nextBase && PAGE_LABELS[nextBase]) {
          el.authRedirectNotice.innerHTML = `Please log in or sign up to continue to <strong>${escapeHtml(PAGE_LABELS[nextBase])}</strong>.`;
        } else {
          el.authRedirectNotice.textContent =
            "Log in or create a free account to browse the catalog, sell books from your doorstep, and schedule rentals.";
        }
      }
    }

    renderAll();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  const ui = {
    genre: "All",
    search: "",
    availability: "all",
    sort: "featured",
    adminTab: "catalog",
    adminSearch: "",
    confirmDeleteBookId: null,
    confirmResetData: false
  };

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted modes
    }
  }

  // DOM References (every page contains a subset of these)
  const el = {
    themeToggle: document.getElementById("themeToggle"),
    mobileMenuBtn: document.getElementById("mobileMenuBtn"),
    mainNav: document.getElementById("mainNav"),
    headerLoginLink: document.getElementById("headerLoginLink"),
    headerUserChip: document.getElementById("headerUserChip"),
    headerUserAvatar: document.getElementById("headerUserAvatar"),
    headerUserName: document.getElementById("headerUserName"),
    headerLogoutBtn: document.getElementById("headerLogoutBtn"),
    headerBadge: document.getElementById("headerBadge"),
    statCatalogCount: document.getElementById("statCatalogCount"),
    statIssuedCount: document.getElementById("statIssuedCount"),
    // Login page
    authRedirectNotice: document.getElementById("authRedirectNotice"),
    authTabLogin: document.getElementById("authTabLogin"),
    authTabSignup: document.getElementById("authTabSignup"),
    loginForm: document.getElementById("loginForm"),
    loginEmail: document.getElementById("loginEmail"),
    loginPassword: document.getElementById("loginPassword"),
    loginError: document.getElementById("loginError"),
    signupForm: document.getElementById("signupForm"),
    signupName: document.getElementById("signupName"),
    signupEmail: document.getElementById("signupEmail"),
    signupPassword: document.getElementById("signupPassword"),
    signupError: document.getElementById("signupError"),
    // Browse page
    browseCountLabel: document.getElementById("browseCountLabel"),
    searchInput: document.getElementById("searchInput"),
    availabilityFilter: document.getElementById("availabilityFilter"),
    sortSelect: document.getElementById("sortSelect"),
    genrePills: document.getElementById("genrePills"),
    booksGrid: document.getElementById("booksGrid"),
    browseEmpty: document.getElementById("browseEmpty"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    // Buy page
    buySpotlightList: document.getElementById("buySpotlightList"),
    cartItemsContainer: document.getElementById("cartItemsContainer"),
    cartItemCountLabel: document.getElementById("cartItemCountLabel"),
    promoInput: document.getElementById("promoInput"),
    applyPromoBtn: document.getElementById("applyPromoBtn"),
    cartSubtotal: document.getElementById("cartSubtotal"),
    cartDiscount: document.getElementById("cartDiscount"),
    cartShipping: document.getElementById("cartShipping"),
    cartTotal: document.getElementById("cartTotal"),
    deliveryMode: document.getElementById("deliveryMode"),
    checkoutForm: document.getElementById("checkoutForm"),
    buyerName: document.getElementById("buyerName"),
    buyAddressHint: document.getElementById("buyAddressHint"),
    buyDoorstepFields: document.getElementById("buyDoorstepFields"),
    buyHubBox: document.getElementById("buyHubBox"),
    buyAddress: document.getElementById("buyAddress"),
    buyCity: document.getElementById("buyCity"),
    buyPincode: document.getElementById("buyPincode"),
    buyPhone: document.getElementById("buyPhone"),
    buySlot: document.getElementById("buySlot"),
    buyLandmark: document.getElementById("buyLandmark"),
    orderReceipt: document.getElementById("orderReceipt"),
    // Sell page
    sellBookForm: document.getElementById("sellBookForm"),
    sellTitle: document.getElementById("sellTitle"),
    sellAuthor: document.getElementById("sellAuthor"),
    sellGenre: document.getElementById("sellGenre"),
    sellCondition: document.getElementById("sellCondition"),
    sellPrice: document.getElementById("sellPrice"),
    sellCopies: document.getElementById("sellCopies"),
    sellColor: document.getElementById("sellColor"),
    sellSellerName: document.getElementById("sellSellerName"),
    sellDescription: document.getElementById("sellDescription"),
    sellAddress: document.getElementById("sellAddress"),
    sellCity: document.getElementById("sellCity"),
    sellPincode: document.getElementById("sellPincode"),
    sellPhone: document.getElementById("sellPhone"),
    sellPickupSlot: document.getElementById("sellPickupSlot"),
    sellLandmark: document.getElementById("sellLandmark"),
    sellAllowIssue: document.getElementById("sellAllowIssue"),
    sellReceipt: document.getElementById("sellReceipt"),
    previewCover: document.getElementById("previewCover"),
    previewGenre: document.getElementById("previewGenre"),
    previewTitle: document.getElementById("previewTitle"),
    previewAuthor: document.getElementById("previewAuthor"),
    previewCondition: document.getElementById("previewCondition"),
    previewPrice: document.getElementById("previewPrice"),
    previewDesc: document.getElementById("previewDesc"),
    // Rent page
    issueBookForm: document.getElementById("issueBookForm"),
    issueBookSelect: document.getElementById("issueBookSelect"),
    issueReaderName: document.getElementById("issueReaderName"),
    issuePassId: document.getElementById("issuePassId"),
    issueDays: document.getElementById("issueDays"),
    issueDuePreview: document.getElementById("issueDuePreview"),
    issueMode: document.getElementById("issueMode"),
    issueFeePreview: document.getElementById("issueFeePreview"),
    issueAddress: document.getElementById("issueAddress"),
    issuePhone: document.getElementById("issuePhone"),
    issueSlot: document.getElementById("issueSlot"),
    issueLandmark: document.getElementById("issueLandmark"),
    issuedLoansList: document.getElementById("issuedLoansList"),
    activeLoansChip: document.getElementById("activeLoansChip"),
    // Community page
    communityForm: document.getElementById("communityForm"),
    postAuthor: document.getElementById("postAuthor"),
    postCircle: document.getElementById("postCircle"),
    postBookTitle: document.getElementById("postBookTitle"),
    postContent: document.getElementById("postContent"),
    communityPostsList: document.getElementById("communityPostsList"),
    meetupList: document.getElementById("meetupList"),
    // Business Plan page
    businessPlanForm: document.getElementById("businessPlanForm"),
    bizOrgName: document.getElementById("bizOrgName"),
    bizContactName: document.getElementById("bizContactName"),
    bizPlanTier: document.getElementById("bizPlanTier"),
    bizServiceType: document.getElementById("bizServiceType"),
    bizQty: document.getElementById("bizQty"),
    bizEmail: document.getElementById("bizEmail"),
    bizAddress: document.getElementById("bizAddress"),
    bizCity: document.getElementById("bizCity"),
    bizPincode: document.getElementById("bizPincode"),
    bizPhone: document.getElementById("bizPhone"),
    bizSlot: document.getElementById("bizSlot"),
    bizLandmark: document.getElementById("bizLandmark"),
    bizNotes: document.getElementById("bizNotes"),
    bizReceipt: document.getElementById("bizReceipt"),
    bizActiveBanner: document.getElementById("bizActiveBanner"),
    bizActivePlanName: document.getElementById("bizActivePlanName"),
    rentTierBanner: document.getElementById("rentTierBanner"),
    rentTierBannerTitle: document.getElementById("rentTierBannerTitle"),
    rentTierBannerText: document.getElementById("rentTierBannerText"),
    rentUpgradeBtn: document.getElementById("rentUpgradeBtn"),
    // Admin page
    adminAccessDenied: document.getElementById("adminAccessDenied"),
    adminDeniedText: document.getElementById("adminDeniedText"),
    adminPasswordGate: document.getElementById("adminPasswordGate"),
    adminUnlockForm: document.getElementById("adminUnlockForm"),
    adminPasswordInput: document.getElementById("adminPasswordInput"),
    toggleAdminPassBtn: document.getElementById("toggleAdminPassBtn"),
    adminPasswordError: document.getElementById("adminPasswordError"),
    adminWorkspace: document.getElementById("adminWorkspace"),
    adminLockBtn: document.getElementById("adminLockBtn"),
    adminLockNowBtn: document.getElementById("adminLockNowBtn"),
    adminResetDataBtn: document.getElementById("adminResetDataBtn"),
    adminKpiTitles: document.getElementById("adminKpiTitles"),
    adminKpiCopies: document.getElementById("adminKpiCopies"),
    adminKpiLoans: document.getElementById("adminKpiLoans"),
    adminKpiOrders: document.getElementById("adminKpiOrders"),
    adminKpiPickups: document.getElementById("adminKpiPickups"),
    adminKpiBusiness: document.getElementById("adminKpiBusiness"),
    adminTabCatalog: document.getElementById("adminTabCatalog"),
    adminTabCollections: document.getElementById("adminTabCollections"),
    adminTabSecurity: document.getElementById("adminTabSecurity"),
    adminChangePassForm: document.getElementById("adminChangePassForm"),
    adminCurrentPass: document.getElementById("adminCurrentPass"),
    adminNewPass: document.getElementById("adminNewPass"),
    adminConfirmPass: document.getElementById("adminConfirmPass"),
    adminPassChangeError: document.getElementById("adminPassChangeError"),
    adminPassChangeSuccess: document.getElementById("adminPassChangeSuccess"),
    adminBookForm: document.getElementById("adminBookForm"),
    adminFormTitle: document.getElementById("adminFormTitle"),
    adminFormModeChip: document.getElementById("adminFormModeChip"),
    adminEditBookId: document.getElementById("adminEditBookId"),
    adminTitle: document.getElementById("adminTitle"),
    adminAuthor: document.getElementById("adminAuthor"),
    adminGenre: document.getElementById("adminGenre"),
    adminCondition: document.getElementById("adminCondition"),
    adminTier: document.getElementById("adminTier"),
    adminPrice: document.getElementById("adminPrice"),
    adminIssueFee: document.getElementById("adminIssueFee"),
    adminCopies: document.getElementById("adminCopies"),
    adminYear: document.getElementById("adminYear"),
    adminColor: document.getElementById("adminColor"),
    adminSeller: document.getElementById("adminSeller"),
    adminDescription: document.getElementById("adminDescription"),
    adminAllowIssue: document.getElementById("adminAllowIssue"),
    adminSubmitBtn: document.getElementById("adminSubmitBtn"),
    adminCancelEditBtn: document.getElementById("adminCancelEditBtn"),
    adminSearchInput: document.getElementById("adminSearchInput"),
    adminTableCountLabel: document.getElementById("adminTableCountLabel"),
    adminCatalogBody: document.getElementById("adminCatalogBody"),
    adminPickupsBadge: document.getElementById("adminPickupsBadge"),
    adminOrdersBadge: document.getElementById("adminOrdersBadge"),
    adminBusinessBadge: document.getElementById("adminBusinessBadge"),
    adminLoansBadge: document.getElementById("adminLoansBadge"),
    adminPickupsList: document.getElementById("adminPickupsList"),
    adminOrdersList: document.getElementById("adminOrdersList"),
    adminBusinessList: document.getElementById("adminBusinessList"),
    adminLoansList: document.getElementById("adminLoansList"),
    // Shared modal / drawer / toasts
    bookModal: document.getElementById("bookModal"),
    modalBody: document.getElementById("modalBody"),
    closeModalBtn: document.getElementById("closeModalBtn"),
    openLedgerBtn: document.getElementById("openLedgerBtn"),
    ledgerDrawer: document.getElementById("ledgerDrawer"),
    closeDrawerBtn: document.getElementById("closeDrawerBtn"),
    drawerCartList: document.getElementById("drawerCartList"),
    drawerLoansList: document.getElementById("drawerLoansList"),
    drawerGoCheckout: document.getElementById("drawerGoCheckout"),
    drawerGoIssue: document.getElementById("drawerGoIssue"),
    toastStack: document.getElementById("toastStack")
  };

  function showToast(message) {
    if (!el.toastStack) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    el.toastStack.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3200);
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    saveState();
  }

  function getBookById(id) {
    return state.books.find((b) => b.id === id);
  }

  function getBookTier(book) {
    const raw = String(book?.tier || "").toLowerCase();
    if (raw === "regular" || raw === "premium" || raw === "deluxe") return raw;
    const price = Number(book?.price || 0);
    if (price >= 700) return "deluxe";
    if (price >= 420) return "premium";
    return "regular";
  }

  function formatTierLabel(tier) {
    if (tier === "deluxe") return "Deluxe";
    if (tier === "premium") return "Premium";
    return "Regular";
  }

  function getDailyRate(book) {
    return Math.max(5, Math.round(Number(book?.issueFee || 49) / 10));
  }

  function getActivePerDayLoansCount(user) {
    const emailKey = user && user.email ? user.email.trim().toLowerCase() : "";
    return state.loans.filter((loan) => {
      if (loan.billingMode !== "per-day") return false;
      if (emailKey && loan.readerEmail) {
        return loan.readerEmail.trim().toLowerCase() === emailKey;
      }
      return true;
    }).length;
  }

  function calculateRentalFee(book, days, usePerDay = false) {
    if (usePerDay) {
      return getDailyRate(book) * Number(days || 14);
    }
    const baseFee = Number(book?.issueFee ?? 49);
    if (days <= 7) return Math.max(25, Math.round(baseFee * 0.65));
    if (days >= 30) return Math.round(baseFee * 1.8);
    return baseFee;
  }

  function formatAddressHtml(addr) {
    if (!addr || (!addr.address && !addr.city && !addr.phone)) {
      return `<div class="loan-address">No collection address recorded.</div>`;
    }
    const line1 = [addr.address, addr.city, addr.pincode].filter(Boolean).map(escapeHtml).join(", ");
    const details = [
      addr.phone ? `Tel: ${escapeHtml(addr.phone)}` : "",
      addr.slot ? `Slot: ${escapeHtml(addr.slot)}` : "",
      addr.landmark ? `Landmark: ${escapeHtml(addr.landmark)}` : ""
    ].filter(Boolean).join(" &bull; ");
    return `
      <div class="loan-address">
        <strong>Address:</strong> ${line1 || "BookHUB Lounge Pickup"}
        ${details ? `<br /><span>${details}</span>` : ""}
      </div>
    `;
  }

  function updateAuthUI() {
    const user = state.currentUser;
    const adminAllowed = isAdminUser(user);
    const isMember = hasBusinessMembership(user);
    const membership = getMembership(user);

    // Highlight active nav item
    if (el.mainNav) {
      el.mainNav.querySelectorAll("[data-nav]").forEach((link) => {
        link.classList.toggle("active", link.dataset.nav === currentPage);
      });
    }

    // Show/hide Admin Panel link strictly for "BookHUB Satvik"
    document.querySelectorAll("[data-admin-only]").forEach((node) => {
      node.classList.toggle("hidden", !adminAllowed);
    });

    // Show/hide Rent / Issue links & buttons strictly for Business Plan members
    document.querySelectorAll("[data-member-only]").forEach((node) => {
      node.classList.toggle("hidden", !isMember);
    });

    // Business page active membership banner
    if (el.bizActiveBanner && el.bizActivePlanName) {
      el.bizActiveBanner.classList.toggle("hidden", !isMember);
      if (membership) {
        el.bizActivePlanName.textContent = membership.planTier || "Business Plan";
      }
    }

    // Rent / Issue tier status banner (2 regular books per-day without plan, or all tiers with plan)
    if (el.rentTierBanner && el.rentTierBannerTitle && el.rentTierBannerText) {
      if (isMember) {
        el.rentTierBanner.classList.remove("membership-banner-amber");
        el.rentTierBannerTitle.innerHTML = `&#10003; Active Plan: ${escapeHtml(membership?.planTier || "Business Plan")}`;
        el.rentTierBannerText.innerHTML = `You can issue <strong>Regular, Premium &amp; Deluxe</strong> books at <strong>BookHUB Library</strong> using plan rates.`;
        if (el.rentUpgradeBtn) el.rentUpgradeBtn.classList.add("hidden");
      } else {
        const activeReg = getActivePerDayLoansCount(user);
        el.rentTierBanner.classList.add("membership-banner-amber");
        el.rentTierBannerTitle.textContent = "No Active Plan — Pay-Per-Day Issuing";
        el.rentTierBannerText.innerHTML = `Issue up to <strong>2 Regular books</strong> at a time (billed per day). Active: <strong>${activeReg} / 2</strong>. <strong>Premium &amp; Deluxe</strong> books require a plan (from <strong>&#8377;399/mo</strong>).`;
        if (el.rentUpgradeBtn) el.rentUpgradeBtn.classList.remove("hidden");
      }
    }

    // Header Login vs User Chip
    if (el.headerLoginLink && el.headerUserChip) {
      if (user) {
        el.headerLoginLink.classList.add("hidden");
        el.headerUserChip.classList.remove("hidden");
        el.headerUserName.textContent = user.name;
        el.headerUserAvatar.textContent = user.name.trim().charAt(0).toUpperCase() || "R";
      } else {
        el.headerLoginLink.classList.remove("hidden");
        el.headerUserChip.classList.add("hidden");
      }
    }

    // Home page hero CTA buttons: route to login/signup when logged out
    document.querySelectorAll("[data-auth-target]").forEach((anchor) => {
      const target = anchor.dataset.authTarget;
      anchor.setAttribute("href", user ? `#${target}` : `#login?next=${encodeURIComponent(target)}`);
    });

    // Prefill user name into empty forms for convenience
    if (user && user.name) {
      if (el.buyerName && !el.buyerName.value) el.buyerName.value = user.name;
      if (el.sellSellerName && !el.sellSellerName.value) el.sellSellerName.value = user.name;
      if (el.issueReaderName && !el.issueReaderName.value) el.issueReaderName.value = user.name;
      if (el.bizContactName && !el.bizContactName.value) el.bizContactName.value = user.name;
      if (el.postAuthor && !el.postAuthor.value) el.postAuthor.value = user.name;
    }

    // Gate Admin page: (1) BookHUB Satvik account, (2) Admin password lock
    if (currentPage === "admin" && el.adminAccessDenied && el.adminWorkspace && el.adminPasswordGate) {
      if (!adminAllowed) {
        el.adminWorkspace.classList.add("hidden");
        el.adminPasswordGate.classList.add("hidden");
        el.adminAccessDenied.classList.remove("hidden");
        if (el.adminDeniedText) {
          el.adminDeniedText.innerHTML = user
            ? `You are signed in as <strong>${escapeHtml(user.name)}</strong>. The Admin Panel is only visible and accessible to <strong>BookHUB Satvik</strong>.`
            : `This page is only visible and accessible to <strong>BookHUB Satvik</strong>. Please log in or sign up with that name to continue.`;
        }
      } else if (!isAdminUnlocked()) {
        el.adminAccessDenied.classList.add("hidden");
        el.adminWorkspace.classList.add("hidden");
        el.adminPasswordGate.classList.remove("hidden");
      } else {
        el.adminAccessDenied.classList.add("hidden");
        el.adminPasswordGate.classList.add("hidden");
        el.adminWorkspace.classList.remove("hidden");
      }
    }
  }

  function updateHeaderStats() {
    if (el.statCatalogCount) el.statCatalogCount.textContent = String(state.books.length);
    if (el.statIssuedCount) el.statIssuedCount.textContent = String(state.loans.length);
  }

  function updateHeaderBadge() {
    if (!el.headerBadge) return;
    const cartQty = state.cart.reduce((acc, item) => acc + item.qty, 0);
    el.headerBadge.textContent = String(cartQty + state.loans.length);
  }

  function getFilteredBooks() {
    const query = ui.search.trim().toLowerCase();
    const list = state.books.filter((book) => {
      const genreMatch = ui.genre === "All" || book.genre === ui.genre;
      const availMatch =
        ui.availability === "all" ||
        (ui.availability === "buy" && book.copies > 0) ||
        (ui.availability === "issue" && book.allowIssue && book.copies > 0);
      const queryMatch =
        !query ||
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.genre.toLowerCase().includes(query) ||
        book.description.toLowerCase().includes(query);
      return genreMatch && availMatch && queryMatch;
    });

    if (ui.sort === "price-asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (ui.sort === "price-desc") {
      list.sort((a, b) => b.price - a.price);
    } else if (ui.sort === "rating") {
      list.sort((a, b) => b.rating - a.rating);
    }
    return list;
  }

  function renderBrowseBooks() {
    if (!el.booksGrid) return;
    const books = getFilteredBooks();
    if (el.browseCountLabel) {
      el.browseCountLabel.textContent = `${books.length} ${books.length === 1 ? "title" : "titles"} shown`;
    }

    if (!books.length) {
      el.booksGrid.innerHTML = "";
      if (el.browseEmpty) el.browseEmpty.classList.remove("hidden");
      return;
    }

    if (el.browseEmpty) el.browseEmpty.classList.add("hidden");
    const isMember = hasBusinessMembership(state.currentUser);
    const activePerDay = getActivePerDayLoansCount(state.currentUser);
    el.booksGrid.innerHTML = books
      .map((book) => {
        const tier = getBookTier(book);
        const tierLabel = formatTierLabel(tier);
        const dailyRate = getDailyRate(book);
        const baseIssuable = book.allowIssue && book.copies > 0;
        const planLocked = !isMember && tier !== "regular";
        const limitReached = !isMember && tier === "regular" && activePerDay >= 2;
        const canIssueNow = baseIssuable && !planLocked && !limitReached;
        const rentLabel = !baseIssuable
          ? "Buy Only"
          : isMember
            ? `Rent: ${formatCurrency(book.issueFee)}/14d`
            : planLocked
              ? `${tierLabel} • Plan Only`
              : `Issue: ${formatCurrency(dailyRate)}/day`;
        return `
          <article class="book-card glass-panel">
            <div class="book-card-top">
              <div class="book-cover cover-${escapeHtml(book.color)}">
                <span class="cover-spine"></span>
                <div class="cover-content">
                  <small>${escapeHtml(book.genre)}</small>
                  <strong>${escapeHtml(book.title)}</strong>
                  <span>${escapeHtml(book.author)}</span>
                </div>
              </div>
              <div class="book-meta">
                <div>
                  <h3>${escapeHtml(book.title)}</h3>
                  <p class="book-author">${escapeHtml(book.author)}</p>
                  <div class="book-badges">
                    <span class="tag tag-tier-${tier}">${tierLabel}</span>
                    <span class="tag">${escapeHtml(book.condition)}</span>
                    <span class="tag">&#9733; ${book.rating.toFixed(1)}</span>
                    <span class="tag">${book.copies > 0 ? `${book.copies} left` : "Checked out"}</span>
                  </div>
                </div>
                <p class="book-desc">${escapeHtml(book.description)}</p>
              </div>
            </div>
            <div class="book-pricing">
              <span>Buy: <strong>${formatCurrency(book.price)}</strong></span>
              <span>${rentLabel}</span>
            </div>
            <div class="book-actions">
              <button type="button" class="btn btn-primary btn-sm" data-buy="${escapeHtml(book.id)}" ${book.copies <= 0 ? "disabled" : ""}>
                ${book.copies > 0 ? "Add to Bag" : "Sold Out"}
              </button>
              ${
                planLocked && baseIssuable
                  ? `<a href="#business" class="btn btn-glass btn-sm">Plan Only</a>`
                  : `<button type="button" class="btn btn-glass btn-sm" data-issue="${escapeHtml(book.id)}" ${!canIssueNow ? "disabled" : ""}>
                      ${!baseIssuable ? "Unavailable" : limitReached ? "Limit 2/2" : "Issue"}
                    </button>`
              }
              <button type="button" class="btn btn-outline btn-sm" data-details="${escapeHtml(book.id)}" aria-label="Details for ${escapeHtml(book.title)}">
                Info
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderBuySection() {
    if (!el.buySpotlightList) return;
    const spotlight = state.books.filter((b) => b.copies > 0).slice(0, 6);
    el.buySpotlightList.innerHTML = spotlight
      .map(
        (book) => `
        <div class="spotlight-item glass-panel">
          <div class="spotlight-left">
            <div class="spotlight-swatch cover-${escapeHtml(book.color)}"></div>
            <div>
              <h4>${escapeHtml(book.title)}</h4>
              <p>${escapeHtml(book.author)} &bull; ${escapeHtml(book.condition)} &bull; Sold by ${escapeHtml(book.seller)}</p>
            </div>
          </div>
          <div class="spotlight-right">
            <span class="price-pill">${formatCurrency(book.price)}</span>
            <button type="button" class="btn btn-primary btn-sm" data-buy="${escapeHtml(book.id)}">Buy Copy</button>
          </div>
        </div>
      `
      )
      .join("");

    renderCart();
  }

  function renderCart() {
    const validCart = state.cart.filter((item) => getBookById(item.bookId));
    state.cart = validCart;

    if (el.cartItemsContainer && el.cartItemCountLabel) {
      const totalItems = validCart.reduce((acc, item) => acc + item.qty, 0);
      el.cartItemCountLabel.textContent = `${totalItems} ${totalItems === 1 ? "item" : "items"}`;

      if (!validCart.length) {
        el.cartItemsContainer.innerHTML = `<p class="muted-text">Your purchase bag is empty. Add any book from Browse or Spotlight.</p>`;
      } else {
        el.cartItemsContainer.innerHTML = validCart
          .map((item) => {
            const book = getBookById(item.bookId);
            return `
              <div class="cart-row">
                <div>
                  <strong>${escapeHtml(book.title)}</strong>
                  <small>${formatCurrency(book.price)} each</small>
                </div>
                <div class="qty-controls">
                  <button type="button" class="qty-btn" data-qty-dec="${escapeHtml(book.id)}" aria-label="Decrease quantity">-</button>
                  <span>${item.qty}</span>
                  <button type="button" class="qty-btn" data-qty-inc="${escapeHtml(book.id)}" aria-label="Increase quantity">+</button>
                </div>
              </div>
            `;
          })
          .join("");
      }

      const subtotal = validCart.reduce((sum, item) => {
        const book = getBookById(item.bookId);
        return sum + book.price * item.qty;
      }, 0);

      const discount = state.promoApplied ? Math.round(subtotal * 0.1) : 0;
      const shipping = validCart.length && el.deliveryMode && el.deliveryMode.value === "express" ? 49 : 0;
      const total = Math.max(0, subtotal - discount + shipping);

      if (el.cartSubtotal) el.cartSubtotal.textContent = formatCurrency(subtotal);
      if (el.cartDiscount) el.cartDiscount.textContent = `-${formatCurrency(discount)}`;
      if (el.cartShipping) el.cartShipping.textContent = formatCurrency(shipping);
      if (el.cartTotal) el.cartTotal.textContent = formatCurrency(total);
    }

    updateHeaderBadge();
    renderDrawer();
  }

  function updateBuyAddressUI() {
    if (!el.deliveryMode) return;
    const isDoorstep = el.deliveryMode.value === "express";
    if (el.buyDoorstepFields) el.buyDoorstepFields.classList.toggle("hidden", !isDoorstep);
    if (el.buyHubBox) el.buyHubBox.classList.toggle("hidden", isDoorstep);
    if (el.buyAddress) el.buyAddress.required = isDoorstep;
    if (el.buyCity) el.buyCity.required = isDoorstep;
    if (el.buyPincode) el.buyPincode.required = isDoorstep;
    if (el.buyAddressHint) {
      el.buyAddressHint.textContent = isDoorstep
        ? "Enter the address where your purchased books should be delivered."
        : "Collect your order directly from BookHUB Library.";
    }
  }

  function updateDuePreview() {
    if (!el.issueDays || !el.issueDuePreview || !el.issueBookSelect) return;
    const days = Number(el.issueDays.value || 14);
    el.issueDuePreview.value = formatDate(offsetDate(days));
    const selectedBook = getBookById(el.issueBookSelect.value);
    const isMember = hasBusinessMembership(state.currentUser);
    if (el.issueFeePreview) {
      if (!selectedBook) {
        el.issueFeePreview.value = "Select an eligible book";
      } else if (!isMember && getBookTier(selectedBook) !== "regular") {
        el.issueFeePreview.value = "Plan required";
      } else if (!isMember) {
        const rate = getDailyRate(selectedBook);
        el.issueFeePreview.value = `${formatCurrency(rate)}/day × ${days}d = ${formatCurrency(rate * days)}`;
      } else {
        el.issueFeePreview.value = `${formatCurrency(calculateRentalFee(selectedBook, days, false))} (${days}d plan rate)`;
      }
    }
    if (el.issueAddress) el.issueAddress.value = LIBRARY_ADDRESS;
  }

  function renderIssueSection() {
    if (!el.issueBookSelect || !el.issuedLoansList) return;
    const isMember = hasBusinessMembership(state.currentUser);
    const activePerDay = getActivePerDayLoansCount(state.currentUser);
    const previousSelection = el.issueBookSelect.value;
    const requestedBook = urlParams.get("book");
    const issuable = state.books.filter((b) => b.allowIssue && b.copies > 0);
    el.issueBookSelect.innerHTML = issuable.length
      ? issuable
          .map((b) => {
            const tier = getBookTier(b);
            const tierLabel = formatTierLabel(tier);
            const blocked = !isMember && tier !== "regular";
            const rateText = isMember
              ? `${formatCurrency(b.issueFee)}/14d`
              : blocked
                ? "Plan Required"
                : `${formatCurrency(getDailyRate(b))}/day`;
            return `<option value="${escapeHtml(b.id)}" ${blocked ? "disabled" : ""}>[${tierLabel}] ${escapeHtml(b.title)} — ${escapeHtml(b.author)} (${b.copies} left • ${rateText})</option>`;
          })
          .join("")
      : `<option value="">No rentable copies currently available</option>`;

    const canSelectBook = (b) => b && (isMember || getBookTier(b) === "regular");
    if (previousSelection && canSelectBook(getBookById(previousSelection)) && issuable.some((b) => b.id === previousSelection)) {
      el.issueBookSelect.value = previousSelection;
    } else if (requestedBook && canSelectBook(getBookById(requestedBook)) && issuable.some((b) => b.id === requestedBook)) {
      el.issueBookSelect.value = requestedBook;
    } else {
      const firstAllowed = issuable.find((b) => canSelectBook(b));
      if (firstAllowed) el.issueBookSelect.value = firstAllowed.id;
    }

    updateDuePreview();

    if (el.activeLoansChip) {
      el.activeLoansChip.textContent = isMember
        ? `${state.loans.length} Active`
        : `${activePerDay} / 2 Regular Used`;
    }

    if (!state.loans.length) {
      el.issuedLoansList.innerHTML = `<p class="muted-text">No books are currently issued out. Select a book to issue from BookHUB Library.</p>`;
    } else {
      el.issuedLoansList.innerHTML = state.loans
        .map((loan) => {
          const feeLabel = typeof loan.fee === "number" ? ` &bull; Fee: ${formatCurrency(loan.fee)}` : "";
          const tier = loan.bookTier || getBookTier(getBookById(loan.bookId));
          const billBadge = loan.billingMode === "per-day" ? "Per-Day" : "Plan";
          return `
            <div class="loan-card">
              <div>
                <h4>${escapeHtml(loan.bookTitle)} <span class="tag tag-tier-${tier}">${formatTierLabel(tier)}</span></h4>
                <p class="loan-meta">Issued to <strong>${escapeHtml(loan.readerName)}</strong> (${escapeHtml(loan.passId)}) &bull; ${billBadge}</p>
                <p class="loan-meta">Due <strong>${formatDate(loan.dueDate)}</strong> (${loan.days}-day pass${feeLabel})</p>
                ${formatAddressHtml({ ...(loan.collectionAddress || {}), address: LIBRARY_ADDRESS, city: "", pincode: "" })}
              </div>
              <div class="loan-actions">
                <span class="chip chip-emerald">${LIBRARY_ADDRESS}</span>
                <button type="button" class="btn btn-glass btn-sm" data-return-loan="${escapeHtml(loan.id)}">Return Book</button>
              </div>
            </div>
          `;
        })
        .join("");
    }
  }

  function renderCommunitySection() {
    if (!el.communityPostsList || !el.meetupList) return;
    el.communityPostsList.innerHTML = state.posts
      .map((post) => {
        const initials = post.author
          .split(" ")
          .map((p) => p[0])
          .join("")
          .slice(0, 2)
          .toUpperCase();
        return `
          <article class="post-card glass-panel">
            <div class="post-header">
              <div class="post-author">
                <span class="avatar-dot">${escapeHtml(initials)}</span>
                <div>
                  <strong>${escapeHtml(post.author)}</strong>
                  <div class="muted-text">${escapeHtml(post.circle)} &bull; ${escapeHtml(post.time)}</div>
                </div>
              </div>
              <span class="chip chip-emerald">${escapeHtml(post.bookTitle)}</span>
            </div>
            <p class="post-body">${escapeHtml(post.content)}</p>
            <div class="post-footer">
              <span>Verified BookHUB Reader</span>
              <button type="button" class="like-btn ${post.liked ? "liked" : ""}" data-like-post="${escapeHtml(post.id)}">
                &#9829; ${post.likes} Helpful
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    el.meetupList.innerHTML = state.meetups
      .map(
        (m) => `
        <li class="meetup-item">
          <div>
            <strong>${escapeHtml(m.title)}</strong>
            <span>${escapeHtml(m.when)} &bull; ${m.rsvpCount} going</span>
          </div>
          <button type="button" class="btn ${m.rsvped ? "btn-primary" : "btn-glass"} btn-sm" data-rsvp="${escapeHtml(m.id)}">
            ${m.rsvped ? "Going" : "RSVP"}
          </button>
        </li>
      `
      )
      .join("");
  }

  function renderAdminSection() {
    if (!el.adminWorkspace || !isAdminAuthorized()) return;
    const totalCopies = state.books.reduce((sum, b) => sum + (Number(b.copies) || 0), 0);
    const scheduledPickups = state.pickups.filter((p) => p.status === "Scheduled").length;

    el.adminKpiTitles.textContent = String(state.books.length);
    el.adminKpiCopies.textContent = String(totalCopies);
    el.adminKpiLoans.textContent = String(state.loans.length);
    if (el.adminKpiOrders) el.adminKpiOrders.textContent = String(state.orders.length);
    el.adminKpiPickups.textContent = String(scheduledPickups);
    if (el.adminKpiBusiness) el.adminKpiBusiness.textContent = String(state.businessRequests.length);

    el.adminTabCatalog.classList.toggle("hidden", ui.adminTab !== "catalog");
    el.adminTabCollections.classList.toggle("hidden", ui.adminTab !== "collections");
    if (el.adminTabSecurity) el.adminTabSecurity.classList.toggle("hidden", ui.adminTab !== "security");
    document.querySelectorAll("[data-admin-tab]").forEach((btn) => {
      const active = btn.dataset.adminTab === ui.adminTab;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const query = ui.adminSearch.trim().toLowerCase();
    const filtered = state.books.filter(
      (b) =>
        !query ||
        b.title.toLowerCase().includes(query) ||
        b.author.toLowerCase().includes(query) ||
        b.genre.toLowerCase().includes(query) ||
        (b.seller || "").toLowerCase().includes(query)
    );

    el.adminTableCountLabel.textContent = `Showing ${filtered.length} of ${state.books.length} books`;

    if (!filtered.length) {
      el.adminCatalogBody.innerHTML = `<tr><td colspan="5" class="muted-text">No books match "${escapeHtml(ui.adminSearch)}".</td></tr>`;
    } else {
      el.adminCatalogBody.innerHTML = filtered
        .map((book) => {
          const isConfirming = ui.confirmDeleteBookId === book.id;
          return `
            <tr>
              <td>
                <div class="admin-book-cell">
                  <span class="admin-row-swatch cover-${escapeHtml(book.color)}"></span>
                  <div>
                    <strong>${escapeHtml(book.title)} <span class="tag tag-tier-${getBookTier(book)}">${formatTierLabel(getBookTier(book))}</span></strong>
                    <small>${escapeHtml(book.author)} &bull; ${escapeHtml(book.genre)} &bull; ${escapeHtml(book.seller || "BookHUB")}</small>
                  </div>
                </div>
              </td>
              <td>
                <div><strong>${formatCurrency(book.price)}</strong></div>
                <small class="muted-text">Rent: ${formatCurrency(book.issueFee)}/14d</small>
              </td>
              <td>
                <div class="stock-control">
                  <button type="button" class="qty-btn" data-admin-stock-dec="${escapeHtml(book.id)}" aria-label="Decrease stock">-</button>
                  <span>${book.copies}</span>
                  <button type="button" class="qty-btn" data-admin-stock-inc="${escapeHtml(book.id)}" aria-label="Increase stock">+</button>
                </div>
              </td>
              <td>
                <button type="button" class="toggle-rent-btn ${book.allowIssue ? "on" : "off"}" data-admin-toggle-rent="${escapeHtml(book.id)}">
                  ${book.allowIssue ? "Enabled" : "Buy Only"}
                </button>
              </td>
              <td>
                <div class="admin-row-actions">
                  ${
                    isConfirming
                      ? `
                        <button type="button" class="btn btn-danger btn-sm" data-admin-delete-confirm="${escapeHtml(book.id)}">Confirm?</button>
                        <button type="button" class="btn btn-glass btn-sm" data-admin-delete-cancel>Cancel</button>
                      `
                      : `
                        <button type="button" class="btn btn-glass btn-sm" data-admin-edit="${escapeHtml(book.id)}">Edit</button>
                        <button type="button" class="btn btn-danger btn-sm" data-admin-delete="${escapeHtml(book.id)}">Remove</button>
                      `
                  }
                </div>
              </td>
            </tr>
          `;
        })
        .join("");
    }

    el.adminPickupsBadge.textContent = `${scheduledPickups} Scheduled`;
    if (!state.pickups.length) {
      el.adminPickupsList.innerHTML = `<p class="muted-text">No seller pickup requests yet. New listings submitted in Sell Book appear here.</p>`;
    } else {
      el.adminPickupsList.innerHTML = state.pickups
        .map((pickup) => {
          const statusClass =
            pickup.status === "Collected"
              ? "chip-emerald"
              : pickup.status === "Cancelled"
                ? "chip-crimson"
                : "chip-amber";
          return `
            <div class="admin-record-card">
              <div class="admin-record-top">
                <div>
                  <h4>${escapeHtml(pickup.bookTitle)}</h4>
                  <p class="loan-meta">by ${escapeHtml(pickup.author)} &bull; Seller: <strong>${escapeHtml(pickup.sellerName)}</strong></p>
                  <p class="loan-meta">${pickup.copies} ${pickup.copies === 1 ? "copy" : "copies"} &bull; Listed at ${formatCurrency(pickup.price)} &bull; ${formatDate(pickup.createdAt)}</p>
                </div>
                <span class="chip ${statusClass}">${escapeHtml(pickup.status)}</span>
              </div>
              ${formatAddressHtml(pickup.collectionAddress)}
              <div class="admin-record-footer">
                <select class="status-select" data-pickup-status="${escapeHtml(pickup.id)}" aria-label="Update pickup status">
                  <option value="Scheduled" ${pickup.status === "Scheduled" ? "selected" : ""}>Scheduled</option>
                  <option value="Collected" ${pickup.status === "Collected" ? "selected" : ""}>Collected</option>
                  <option value="Cancelled" ${pickup.status === "Cancelled" ? "selected" : ""}>Cancelled</option>
                </select>
                <button type="button" class="btn btn-danger btn-sm" data-remove-pickup="${escapeHtml(pickup.id)}">Remove Entry</button>
              </div>
            </div>
          `;
        })
        .join("");
    }

    if (el.adminOrdersBadge && el.adminOrdersList) {
      el.adminOrdersBadge.textContent = `${state.orders.length} ${state.orders.length === 1 ? "Order" : "Orders"}`;
      if (!state.orders.length) {
        el.adminOrdersList.innerHTML = `<p class="muted-text">No buy orders yet. Purchases placed on the Buy page appear here with their delivery or BookHUB Library collection address.</p>`;
      } else {
        el.adminOrdersList.innerHTML = state.orders
          .map((order) => {
            const statusClass =
              order.status === "Delivered"
                ? "chip-emerald"
                : order.status === "Cancelled"
                  ? "chip-crimson"
                  : "chip-amber";
            return `
              <div class="admin-record-card">
                <div class="admin-record-top">
                  <div>
                    <h4>${escapeHtml(order.orderId)} &bull; ${escapeHtml(order.buyer)}</h4>
                    <p class="loan-meta">${escapeHtml(order.items.join(", "))}</p>
                    <p class="loan-meta">Total: <strong>${escapeHtml(order.total)}</strong> &bull; ${escapeHtml(order.modeLabel)} &bull; ${formatDate(order.createdAt)}</p>
                  </div>
                  <span class="chip ${statusClass}">${escapeHtml(order.status)}</span>
                </div>
                ${formatAddressHtml(order.collectionAddress)}
                <div class="admin-record-footer">
                  <select class="status-select" data-order-status="${escapeHtml(order.orderId)}" aria-label="Update order status">
                    <option value="Processing" ${order.status === "Processing" ? "selected" : ""}>Processing</option>
                    <option value="Dispatched" ${order.status === "Dispatched" ? "selected" : ""}>Dispatched</option>
                    <option value="Delivered" ${order.status === "Delivered" ? "selected" : ""}>Delivered</option>
                    <option value="Cancelled" ${order.status === "Cancelled" ? "selected" : ""}>Cancelled</option>
                  </select>
                  <button type="button" class="btn btn-danger btn-sm" data-remove-order="${escapeHtml(order.orderId)}">Remove Entry</button>
                </div>
              </div>
            `;
          })
          .join("");
      }
    }

    if (el.adminBusinessBadge && el.adminBusinessList) {
      el.adminBusinessBadge.textContent = `${state.businessRequests.length} ${state.businessRequests.length === 1 ? "Request" : "Requests"}`;
      if (!state.businessRequests.length) {
        el.adminBusinessList.innerHTML = `<p class="muted-text">No business plan collection requests yet. Submissions from the Business Plan page appear here.</p>`;
      } else {
        el.adminBusinessList.innerHTML = state.businessRequests
          .map((req) => {
            const statusClass =
              req.status === "Completed"
                ? "chip-emerald"
                : req.status === "Cancelled"
                  ? "chip-crimson"
                  : "chip-amber";
            return `
              <div class="admin-record-card">
                <div class="admin-record-top">
                  <div>
                    <h4>${escapeHtml(req.orgName)}</h4>
                    <p class="loan-meta">${escapeHtml(req.planTier)} &bull; ${escapeHtml(req.serviceType)} (${req.quantity} books)</p>
                    <p class="loan-meta">Contact: <strong>${escapeHtml(req.contactName)}</strong> &bull; ${escapeHtml(req.email)} &bull; ${formatDate(req.createdAt)}</p>
                  </div>
                  <span class="chip ${statusClass}">${escapeHtml(req.status)}</span>
                </div>
                ${formatAddressHtml(req.collectionAddress)}
                ${req.notes ? `<p class="loan-meta">Notes: ${escapeHtml(req.notes)}</p>` : ""}
                <div class="admin-record-footer">
                  <select class="status-select" data-biz-status="${escapeHtml(req.id)}" aria-label="Update business request status">
                    <option value="Pending" ${req.status === "Pending" ? "selected" : ""}>Pending</option>
                    <option value="Scheduled" ${req.status === "Scheduled" ? "selected" : ""}>Scheduled</option>
                    <option value="Completed" ${req.status === "Completed" ? "selected" : ""}>Completed</option>
                    <option value="Cancelled" ${req.status === "Cancelled" ? "selected" : ""}>Cancelled</option>
                  </select>
                  <button type="button" class="btn btn-danger btn-sm" data-remove-biz="${escapeHtml(req.id)}">Remove Entry</button>
                </div>
              </div>
            `;
          })
          .join("");
      }
    }

    el.adminLoansBadge.textContent = `${state.loans.length} Active`;
    if (!state.loans.length) {
      el.adminLoansList.innerHTML = `<p class="muted-text">No active issued books right now.</p>`;
    } else {
      el.adminLoansList.innerHTML = state.loans
        .map(
          (loan) => `
          <div class="admin-record-card">
            <div class="admin-record-top">
              <div>
                <h4>${escapeHtml(loan.bookTitle)}</h4>
                <p class="loan-meta">Reader: <strong>${escapeHtml(loan.readerName)}</strong> (${escapeHtml(loan.passId)})</p>
                <p class="loan-meta">Due <strong>${formatDate(loan.dueDate)}</strong> &bull; ${loan.days} days &bull; Issued at <strong>${LIBRARY_ADDRESS}</strong></p>
              </div>
              <span class="chip chip-emerald">${typeof loan.fee === "number" ? formatCurrency(loan.fee) : "Active"}</span>
            </div>
            ${formatAddressHtml({ ...(loan.collectionAddress || {}), address: LIBRARY_ADDRESS, city: "", pincode: "" })}
            <div class="admin-record-footer">
              <span class="muted-text">Issued ${formatDate(loan.issuedAt)}</span>
              <button type="button" class="btn btn-glass btn-sm" data-return-loan="${escapeHtml(loan.id)}">Mark Returned</button>
            </div>
          </div>
        `
        )
        .join("");
    }
  }

  function resetAdminForm() {
    if (!el.adminBookForm) return;
    el.adminBookForm.reset();
    el.adminEditBookId.value = "";
    if (el.adminTier) el.adminTier.value = "regular";
    el.adminPrice.value = "399";
    el.adminIssueFee.value = "49";
    el.adminCopies.value = "3";
    el.adminYear.value = String(new Date().getFullYear());
    el.adminSeller.value = "BookHUB Curated";
    el.adminAllowIssue.checked = true;
    el.adminFormTitle.textContent = "Add New Book";
    el.adminFormModeChip.textContent = "Create Mode";
    el.adminFormModeChip.className = "chip chip-emerald";
    el.adminSubmitBtn.textContent = "Add Book to Catalog";
    el.adminCancelEditBtn.classList.add("hidden");
  }

  function loadBookIntoAdminForm(bookId) {
    const book = getBookById(bookId);
    if (!book || !el.adminBookForm) return;
    el.adminEditBookId.value = book.id;
    el.adminTitle.value = book.title;
    el.adminAuthor.value = book.author;
    el.adminGenre.value = book.genre;
    if (el.adminTier) el.adminTier.value = getBookTier(book);
    el.adminCondition.value = book.condition;
    el.adminPrice.value = String(book.price);
    el.adminIssueFee.value = String(book.issueFee);
    el.adminCopies.value = String(book.copies);
    el.adminYear.value = String(book.publishedYear || new Date().getFullYear());
    el.adminColor.value = book.color || "amber";
    el.adminSeller.value = book.seller || "BookHUB Curated";
    el.adminDescription.value = book.description || "";
    el.adminAllowIssue.checked = Boolean(book.allowIssue);
    el.adminFormTitle.textContent = `Edit: ${book.title}`;
    el.adminFormModeChip.textContent = "Edit Mode";
    el.adminFormModeChip.className = "chip chip-amber";
    el.adminSubmitBtn.textContent = "Save Book Changes";
    el.adminCancelEditBtn.classList.remove("hidden");
    el.adminBookForm.scrollIntoView({ behavior: "smooth", block: "nearest" });
    el.adminTitle.focus();
  }

  function renderDrawer() {
    if (!el.drawerCartList || !el.drawerLoansList) return;
    const cartHtml = state.cart.length
      ? state.cart
          .map((item) => {
            const book = getBookById(item.bookId);
            if (!book) return "";
            return `<div class="cart-row"><div><strong>${escapeHtml(book.title)}</strong><small>Qty ${item.qty} &bull; ${formatCurrency(book.price * item.qty)}</small></div></div>`;
          })
          .join("")
      : `<p class="muted-text">No books in purchase bag.</p>`;

    const loansHtml = state.loans.length
      ? state.loans
          .map((loan) => {
            const addrBrief = loan.collectionAddress?.city
              ? ` &bull; ${escapeHtml(loan.collectionAddress.city)}${loan.collectionAddress.pincode ? ` ${escapeHtml(loan.collectionAddress.pincode)}` : ""}`
              : "";
            return `
            <div class="cart-row">
              <div>
                <strong>${escapeHtml(loan.bookTitle)}</strong>
                <small>${escapeHtml(loan.readerName)} &bull; Due ${formatDate(loan.dueDate)}${addrBrief}</small>
              </div>
              <button type="button" class="btn btn-glass btn-sm" data-return-loan="${escapeHtml(loan.id)}">Return</button>
            </div>
          `;
          })
          .join("")
      : `<p class="muted-text">No active rentals.</p>`;

    el.drawerCartList.innerHTML = cartHtml;
    el.drawerLoansList.innerHTML = loansHtml;
  }

  function updateSellLivePreview() {
    if (!el.previewCover || !el.sellTitle) return;
    const title = el.sellTitle.value.trim() || "Your Book Title";
    const author = el.sellAuthor.value.trim() || "Author Name";
    const genre = el.sellGenre.value || "Fiction";
    const condition = el.sellCondition.value || "Like New";
    const price = Number(el.sellPrice.value || 299);
    const color = el.sellColor.value || "emerald";
    const desc =
      el.sellDescription.value.trim() ||
      "Add a short note about edition, highlights, or why you loved reading it.";

    el.previewCover.className = `mini-cover cover-${color}`;
    el.previewGenre.textContent = genre.toUpperCase();
    el.previewTitle.textContent = title;
    el.previewAuthor.textContent = author;
    el.previewCondition.textContent = condition;
    el.previewPrice.textContent = formatCurrency(price);
    el.previewDesc.textContent = desc;
  }

  function addToCart(bookId) {
    const book = getBookById(bookId);
    if (!book || book.copies <= 0) {
      showToast("Sorry, this book is currently out of stock.");
      return;
    }
    const existing = state.cart.find((c) => c.bookId === bookId);
    if (existing) {
      if (existing.qty >= book.copies) {
        showToast(`Only ${book.copies} copies available for ${book.title}.`);
        return;
      }
      existing.qty += 1;
    } else {
      state.cart.push({ bookId, qty: 1 });
    }
    saveState();
    renderCart();
    showToast(`Added "${book.title}" to your purchase bag.`);
  }

  function navigateToRentBook(bookId) {
    const book = getBookById(bookId);
    if (!book || !book.allowIssue || book.copies <= 0) {
      showToast("This edition is not available for issuing right now.");
      return;
    }
    const isMember = hasBusinessMembership(state.currentUser);
    const tier = getBookTier(book);
    if (!isMember && tier !== "regular") {
      showToast(`${formatTierLabel(tier)} books require an active plan (from ₹399/mo) to issue.`);
      navigateTo("business");
      return;
    }
    if (!isMember && getActivePerDayLoansCount(state.currentUser) >= 2) {
      showToast("Without a plan, you can only issue up to 2 Regular books at a time.");
      return;
    }
    navigateTo("rent", `book=${encodeURIComponent(bookId)}`);
  }

  function openBookModal(bookId) {
    const book = getBookById(bookId);
    if (!book || !el.bookModal || !el.modalBody) return;
    const isMember = hasBusinessMembership(state.currentUser);
    const tier = getBookTier(book);
    const tierLabel = formatTierLabel(tier);
    const canIssue = book.allowIssue && book.copies > 0;
    const planLocked = !isMember && tier !== "regular";
    const limitReached = !isMember && tier === "regular" && getActivePerDayLoansCount(state.currentUser) >= 2;
    el.modalBody.innerHTML = `
      <div class="modal-grid">
        <div class="book-cover cover-${escapeHtml(book.color)}">
          <span class="cover-spine"></span>
          <div class="cover-content">
            <small>${escapeHtml(book.genre)}</small>
            <strong>${escapeHtml(book.title)}</strong>
            <span>${escapeHtml(book.author)}</span>
          </div>
        </div>
        <div>
          <span class="chip chip-amber">${tierLabel} &bull; ${escapeHtml(book.condition)} &bull; &#9733; ${book.rating.toFixed(1)}${book.publishedYear ? ` &bull; ${book.publishedYear}` : ""}</span>
          <h2 id="modalBookTitle" style="margin-top:0.55rem;">${escapeHtml(book.title)}</h2>
          <p class="muted-text" style="margin-bottom:0.75rem;">by ${escapeHtml(book.author)} &bull; Listed by ${escapeHtml(book.seller)}</p>
          <p style="color:var(--text-secondary); margin-bottom:1.1rem;">${escapeHtml(book.description)}</p>
          <div class="showcase-prices" style="margin-bottom:1.1rem;">
            <div>
              <small>Buy Price</small>
              <strong>${formatCurrency(book.price)}</strong>
            </div>
            <div>
              <small>${isMember ? "14-Day Rental" : "Pay-Per-Day"}</small>
              <strong>${!canIssue ? "Buy Only" : isMember ? formatCurrency(book.issueFee) : planLocked ? "Plan Required" : `${formatCurrency(getDailyRate(book))}/day`}</strong>
            </div>
            <div>
              <small>Copies</small>
              <strong>${book.copies}</strong>
            </div>
          </div>
          <div class="showcase-actions">
            <button type="button" class="btn btn-primary btn-sm" id="modalBuyBtn" ${book.copies <= 0 ? "disabled" : ""}>Add to Purchase Bag</button>
            ${
              planLocked && canIssue
                ? `<a href="#business" class="btn btn-glass btn-sm">Join Plan to Issue</a>`
                : `<button type="button" class="btn btn-glass btn-sm" id="modalIssueBtn" ${!canIssue || limitReached ? "disabled" : ""}>${!canIssue ? "Buy Only" : limitReached ? "Limit Reached (2/2)" : "Issue Copy"}</button>`
            }
          </div>
        </div>
      </div>
    `;
    el.bookModal.classList.remove("hidden");

    document.getElementById("modalBuyBtn").addEventListener("click", () => {
      addToCart(book.id);
      el.bookModal.classList.add("hidden");
    });
    const modalIssueBtn = document.getElementById("modalIssueBtn");
    if (modalIssueBtn) {
      modalIssueBtn.addEventListener("click", () => {
        el.bookModal.classList.add("hidden");
        navigateToRentBook(book.id);
      });
    }
  }

  function returnLoan(loanId) {
    const idx = state.loans.findIndex((l) => l.id === loanId);
    if (idx === -1) return;
    const [loan] = state.loans.splice(idx, 1);
    const book = getBookById(loan.bookId);
    if (book) {
      book.copies += 1;
    }
    saveState();
    renderAll();
    showToast(`Returned "${loan.bookTitle}" to BookHUB shelf.`);
  }

  function renderAll() {
    updateAuthUI();
    updateHeaderStats();
    updateHeaderBadge();
    renderDrawer();
    renderBrowseBooks();
    renderBuySection();
    renderIssueSection();
    renderCommunitySection();
    renderAdminSection();
  }

  // Global Header / Navigation Controls
  if (el.themeToggle) {
    el.themeToggle.addEventListener("click", () => {
      const next = state.theme === "midnight" ? "parchment" : "midnight";
      applyTheme(next);
      showToast(`Switched to ${next === "midnight" ? "Midnight Library" : "Warm Parchment"} theme.`);
    });
  }

  if (el.mobileMenuBtn && el.mainNav) {
    el.mobileMenuBtn.addEventListener("click", () => {
      const isOpen = el.mainNav.classList.toggle("open");
      el.mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  if (el.headerLogoutBtn) {
    el.headerLogoutBtn.addEventListener("click", () => {
      state.currentUser = null;
      setAdminUnlocked(false);
      saveState();
      updateAuthUI();
      showToast("You have been logged out.");
    });
  }

  // Admin Password Unlock & Lock Handlers
  if (el.toggleAdminPassBtn && el.adminPasswordInput) {
    el.toggleAdminPassBtn.addEventListener("click", () => {
      const showing = el.adminPasswordInput.type === "text";
      el.adminPasswordInput.type = showing ? "password" : "text";
      el.toggleAdminPassBtn.textContent = showing ? "Show" : "Hide";
    });
  }

  if (el.adminUnlockForm && el.adminPasswordInput) {
    el.adminUnlockForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!isAdminUser(state.currentUser)) {
        updateAuthUI();
        return;
      }
      const entered = el.adminPasswordInput.value;
      if (entered !== state.adminPassword) {
        el.adminPasswordError.textContent = "Incorrect admin password. Please try again.";
        el.adminPasswordError.classList.remove("hidden");
        el.adminPasswordInput.select();
        return;
      }
      el.adminPasswordError.classList.add("hidden");
      el.adminPasswordInput.value = "";
      setAdminUnlocked(true);
      updateAuthUI();
      renderAdminSection();
      showToast("Admin Panel unlocked.");
    });
  }

  function lockAdminPanel() {
    setAdminUnlocked(false);
    if (el.adminPasswordInput) {
      el.adminPasswordInput.value = "";
      el.adminPasswordInput.type = "password";
    }
    if (el.toggleAdminPassBtn) el.toggleAdminPassBtn.textContent = "Show";
    if (el.adminPasswordError) el.adminPasswordError.classList.add("hidden");
    updateAuthUI();
    showToast("Admin Panel locked.");
  }

  if (el.adminLockBtn) el.adminLockBtn.addEventListener("click", lockAdminPanel);
  if (el.adminLockNowBtn) el.adminLockNowBtn.addEventListener("click", lockAdminPanel);

  if (el.adminChangePassForm) {
    el.adminChangePassForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!isAdminAuthorized()) return;
      el.adminPassChangeError.classList.add("hidden");
      el.adminPassChangeSuccess.classList.add("hidden");

      const current = el.adminCurrentPass.value;
      const nextPass = el.adminNewPass.value;
      const confirmPass = el.adminConfirmPass.value;

      if (current !== state.adminPassword) {
        el.adminPassChangeError.textContent = "Current password is incorrect.";
        el.adminPassChangeError.classList.remove("hidden");
        return;
      }
      if (nextPass.length < 6) {
        el.adminPassChangeError.textContent = "New password must be at least 6 characters long.";
        el.adminPassChangeError.classList.remove("hidden");
        return;
      }
      if (nextPass !== confirmPass) {
        el.adminPassChangeError.textContent = "New password and confirmation do not match.";
        el.adminPassChangeError.classList.remove("hidden");
        return;
      }

      state.adminPassword = nextPass;
      saveState();
      el.adminChangePassForm.reset();
      el.adminPassChangeSuccess.textContent = "Admin password updated successfully.";
      el.adminPassChangeSuccess.classList.remove("hidden");
      showToast("Admin password updated.");
    });
  }

  // Login / Sign Up View Logic
  if (el.loginForm && el.signupForm) {
    function setAuthTab(mode) {
      const isLogin = mode === "login";
      el.authTabLogin.classList.toggle("active", isLogin);
      el.authTabLogin.setAttribute("aria-selected", String(isLogin));
      el.authTabSignup.classList.toggle("active", !isLogin);
      el.authTabSignup.setAttribute("aria-selected", String(!isLogin));
      el.loginForm.classList.toggle("hidden", !isLogin);
      el.signupForm.classList.toggle("hidden", isLogin);
      el.loginError.classList.add("hidden");
      el.signupError.classList.add("hidden");
    }

    document.querySelectorAll("[data-auth-tab]").forEach((btn) => {
      btn.addEventListener("click", () => setAuthTab(btn.dataset.authTab));
    });

    function completeAuthRedirect(user) {
      const rawDest = pendingLoginNext || (isAdminUser(user) ? "admin" : "browse");
      pendingLoginNext = "";
      const qIdx = rawDest.indexOf("?");
      const destView = qIdx === -1 ? rawDest : rawDest.slice(0, qIdx);
      const destQuery = qIdx === -1 ? "" : rawDest.slice(qIdx + 1);
      el.loginForm.reset();
      el.signupForm.reset();
      showToast(`Welcome, ${user.name}!`);
      navigateTo(destView, destQuery);
    }

    el.loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = el.loginEmail.value.trim().toLowerCase();
      const password = el.loginPassword.value;
      const match = state.users.find((u) => u.email.toLowerCase() === email && u.password === password);
      if (!match) {
        el.loginError.textContent = "No matching account found. Check your email/password or switch to Sign Up.";
        el.loginError.classList.remove("hidden");
        return;
      }
      state.currentUser = { name: match.name, email: match.email };
      saveState();
      completeAuthRedirect(state.currentUser);
    });

    el.signupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = el.signupName.value.trim();
      const email = el.signupEmail.value.trim().toLowerCase();
      const password = el.signupPassword.value;
      if (!name || !email || password.length < 4) {
        el.signupError.textContent = "Please enter your full name, a valid email, and a password (min 4 characters).";
        el.signupError.classList.remove("hidden");
        return;
      }
      const existing = state.users.find((u) => u.email.toLowerCase() === email);
      if (existing) {
        el.signupError.textContent = "An account with this email already exists. Please use the Login tab.";
        el.signupError.classList.remove("hidden");
        return;
      }
      state.users.push({ name, email, password });
      state.currentUser = { name, email };
      saveState();
      completeAuthRedirect(state.currentUser);
    });
  }

  // Browse Page Filters
  if (el.searchInput) {
    el.searchInput.addEventListener("input", (e) => {
      ui.search = e.target.value;
      renderBrowseBooks();
    });
  }

  if (el.availabilityFilter) {
    el.availabilityFilter.addEventListener("change", (e) => {
      ui.availability = e.target.value;
      renderBrowseBooks();
    });
  }

  if (el.sortSelect) {
    el.sortSelect.addEventListener("change", (e) => {
      ui.sort = e.target.value;
      renderBrowseBooks();
    });
  }

  if (el.genrePills) {
    el.genrePills.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-genre]");
      if (!btn) return;
      ui.genre = btn.dataset.genre;
      el.genrePills.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      renderBrowseBooks();
    });
  }

  if (el.resetFiltersBtn) {
    el.resetFiltersBtn.addEventListener("click", () => {
      ui.genre = "All";
      ui.search = "";
      ui.availability = "all";
      ui.sort = "featured";
      if (el.searchInput) el.searchInput.value = "";
      if (el.availabilityFilter) el.availabilityFilter.value = "all";
      if (el.sortSelect) el.sortSelect.value = "featured";
      if (el.genrePills) {
        el.genrePills.querySelectorAll(".pill").forEach((p, idx) => {
          p.classList.toggle("active", idx === 0);
        });
      }
      renderBrowseBooks();
    });
  }

  // Delegated Click Handlers
  document.addEventListener("click", (e) => {
    const homeBuyBtn = e.target.closest("[data-home-buy]");
    if (homeBuyBtn) {
      if (!state.currentUser) {
        navigateTo("login", "next=buy");
        return;
      }
      addToCart(homeBuyBtn.dataset.homeBuy);
      navigateTo("buy");
      return;
    }

    const homeRentBtn = e.target.closest("[data-home-rent]");
    if (homeRentBtn) {
      const id = homeRentBtn.dataset.homeRent;
      if (!state.currentUser) {
        navigateTo("login", `next=${encodeURIComponent(`rent?book=${id}`)}`);
        return;
      }
      navigateToRentBook(id);
      return;
    }

    const buyBtn = e.target.closest("[data-buy]");
    if (buyBtn) {
      addToCart(buyBtn.dataset.buy);
      return;
    }

    const issueBtn = e.target.closest("[data-issue]");
    if (issueBtn) {
      navigateToRentBook(issueBtn.dataset.issue);
      return;
    }

    const detailBtn = e.target.closest("[data-details]");
    if (detailBtn) {
      openBookModal(detailBtn.dataset.details);
      return;
    }

    const decBtn = e.target.closest("[data-qty-dec]");
    if (decBtn) {
      const id = decBtn.dataset.qtyDec;
      const item = state.cart.find((c) => c.bookId === id);
      if (item) {
        item.qty -= 1;
        if (item.qty <= 0) state.cart = state.cart.filter((c) => c.bookId !== id);
        saveState();
        renderCart();
      }
      return;
    }

    const incBtn = e.target.closest("[data-qty-inc]");
    if (incBtn) {
      addToCart(incBtn.dataset.qtyInc);
      return;
    }

    const returnBtn = e.target.closest("[data-return-loan]");
    if (returnBtn) {
      returnLoan(returnBtn.dataset.returnLoan);
      return;
    }

    const likeBtn = e.target.closest("[data-like-post]");
    if (likeBtn) {
      const post = state.posts.find((p) => p.id === likeBtn.dataset.likePost);
      if (post) {
        post.liked = !post.liked;
        post.likes += post.liked ? 1 : -1;
        saveState();
        renderCommunitySection();
      }
      return;
    }

    const rsvpBtn = e.target.closest("[data-rsvp]");
    if (rsvpBtn) {
      const meetup = state.meetups.find((m) => m.id === rsvpBtn.dataset.rsvp);
      if (meetup) {
        meetup.rsvped = !meetup.rsvped;
        meetup.rsvpCount += meetup.rsvped ? 1 : -1;
        saveState();
        renderCommunitySection();
        showToast(meetup.rsvped ? `RSVP confirmed for "${meetup.title}"!` : `RSVP cancelled for "${meetup.title}".`);
      }
      return;
    }

    // Business Plan card quick selection
    const selectPlanBtn = e.target.closest("[data-select-plan]");
    if (selectPlanBtn && el.bizPlanTier && el.businessPlanForm) {
      const chosen = selectPlanBtn.dataset.selectPlan;
      el.bizPlanTier.value = chosen;
      if (el.bizQty) {
        if (chosen === "Duo Reader Pass") el.bizQty.value = "2";
        else if (chosen === "Team Reading Shelf") el.bizQty.value = "15";
        else if (chosen === "Campus & Institution") el.bizQty.value = "60";
        else if (chosen === "Enterprise & Wholesale") el.bizQty.value = "200";
      }
      el.businessPlanForm.scrollIntoView({ behavior: "smooth", block: "start" });
      if (el.bizOrgName) el.bizOrgName.focus();
      showToast(`Selected "${chosen}". Enter your collection address below.`);
      return;
    }

    // Admin actions (double-checked against isAdminAuthorized)
    if (!isAdminAuthorized()) return;

    const adminTabBtn = e.target.closest("[data-admin-tab]");
    if (adminTabBtn) {
      ui.adminTab = adminTabBtn.dataset.adminTab;
      renderAdminSection();
      return;
    }

    const stockDecBtn = e.target.closest("[data-admin-stock-dec]");
    if (stockDecBtn) {
      const book = getBookById(stockDecBtn.dataset.adminStockDec);
      if (book && book.copies > 0) {
        book.copies -= 1;
        saveState();
        renderAll();
      }
      return;
    }

    const stockIncBtn = e.target.closest("[data-admin-stock-inc]");
    if (stockIncBtn) {
      const book = getBookById(stockIncBtn.dataset.adminStockInc);
      if (book) {
        book.copies += 1;
        saveState();
        renderAll();
      }
      return;
    }

    const toggleRentBtn = e.target.closest("[data-admin-toggle-rent]");
    if (toggleRentBtn) {
      const book = getBookById(toggleRentBtn.dataset.adminToggleRent);
      if (book) {
        book.allowIssue = !book.allowIssue;
        saveState();
        renderAll();
        showToast(`"${book.title}" is now ${book.allowIssue ? "available for rental" : "buy only"}.`);
      }
      return;
    }

    const editBtn = e.target.closest("[data-admin-edit]");
    if (editBtn) {
      loadBookIntoAdminForm(editBtn.dataset.adminEdit);
      return;
    }

    const delBtn = e.target.closest("[data-admin-delete]");
    if (delBtn) {
      ui.confirmDeleteBookId = delBtn.dataset.adminDelete;
      renderAdminSection();
      return;
    }

    if (e.target.closest("[data-admin-delete-cancel]")) {
      ui.confirmDeleteBookId = null;
      renderAdminSection();
      return;
    }

    const delConfirmBtn = e.target.closest("[data-admin-delete-confirm]");
    if (delConfirmBtn) {
      const id = delConfirmBtn.dataset.adminDeleteConfirm;
      const target = getBookById(id);
      if (target) {
        state.books = state.books.filter((b) => b.id !== id);
        state.cart = state.cart.filter((c) => c.bookId !== id);
        if (el.adminEditBookId && el.adminEditBookId.value === id) resetAdminForm();
        ui.confirmDeleteBookId = null;
        saveState();
        renderAll();
        showToast(`Removed "${target.title}" from the BookHUB catalog.`);
      }
      return;
    }

    const rmPickupBtn = e.target.closest("[data-remove-pickup]");
    if (rmPickupBtn) {
      const id = rmPickupBtn.dataset.removePickup;
      state.pickups = state.pickups.filter((p) => p.id !== id);
      saveState();
      renderAdminSection();
      showToast("Seller pickup entry removed.");
      return;
    }

    const rmOrderBtn = e.target.closest("[data-remove-order]");
    if (rmOrderBtn) {
      const id = rmOrderBtn.dataset.removeOrder;
      state.orders = state.orders.filter((o) => o.orderId !== id);
      saveState();
      renderAdminSection();
      showToast("Buy order entry removed.");
      return;
    }

    const rmBizBtn = e.target.closest("[data-remove-biz]");
    if (rmBizBtn) {
      const id = rmBizBtn.dataset.removeBiz;
      const target = state.businessRequests.find((b) => b.id === id);
      state.businessRequests = state.businessRequests.filter((b) => b.id !== id);
      if (target && target.email && state.memberships) {
        const emailKey = target.email.trim().toLowerCase();
        const stillHasActive = state.businessRequests.some(
          (b) => b.email && b.email.trim().toLowerCase() === emailKey && b.status !== "Cancelled"
        );
        if (!stillHasActive) delete state.memberships[emailKey];
      }
      saveState();
      updateAuthUI();
      renderAdminSection();
      showToast("Business plan request removed.");
    }
  });

  // Delegated status dropdown updates (Seller, Buy Orders, Business Plans)
  document.addEventListener("change", (e) => {
    if (!isAdminAuthorized()) return;
    const statusSel = e.target.closest("[data-pickup-status]");
    if (statusSel) {
      const pickup = state.pickups.find((p) => p.id === statusSel.dataset.pickupStatus);
      if (pickup) {
        pickup.status = statusSel.value;
        saveState();
        renderAdminSection();
        showToast(`Pickup status for "${pickup.bookTitle}" updated to ${pickup.status}.`);
      }
      return;
    }

    const orderSel = e.target.closest("[data-order-status]");
    if (orderSel) {
      const order = state.orders.find((o) => o.orderId === orderSel.dataset.orderStatus);
      if (order) {
        order.status = orderSel.value;
        saveState();
        renderAdminSection();
        showToast(`Order ${order.orderId} updated to ${order.status}.`);
      }
      return;
    }

    const bizSel = e.target.closest("[data-biz-status]");
    if (bizSel) {
      const req = state.businessRequests.find((b) => b.id === bizSel.dataset.bizStatus);
      if (req) {
        req.status = bizSel.value;
        if (req.email) {
          state.memberships = state.memberships || {};
          const emailKey = req.email.trim().toLowerCase();
          if (req.status === "Cancelled") {
            delete state.memberships[emailKey];
          } else {
            state.memberships[emailKey] = {
              planTier: req.planTier,
              orgName: req.orgName,
              activatedAt: req.createdAt
            };
          }
        }
        saveState();
        updateAuthUI();
        renderAdminSection();
        showToast(`Business request for "${req.orgName}" updated to ${req.status}.`);
      }
    }
  });

  // Buy Page Controls
  if (el.applyPromoBtn && el.promoInput) {
    el.applyPromoBtn.addEventListener("click", () => {
      const code = el.promoInput.value.trim().toUpperCase();
      if (code === "READ10") {
        state.promoApplied = true;
        saveState();
        renderCart();
        showToast("Promo code READ10 applied (10% off)!");
      } else {
        state.promoApplied = false;
        saveState();
        renderCart();
        showToast("Try promo code READ10 for 10% off.");
      }
    });
  }

  if (el.deliveryMode) {
    el.deliveryMode.addEventListener("change", () => {
      updateBuyAddressUI();
      renderCart();
    });
  }

  if (el.checkoutForm) {
    el.checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!state.cart.length) {
        showToast("Add at least one book to your purchase bag first.");
        return;
      }
      const buyer = el.buyerName.value.trim();
      if (!buyer) return;

      const isDoorstep = el.deliveryMode.value === "express";
      const rawAddr = el.buyAddress ? el.buyAddress.value.trim() : "";
      const rawCity = el.buyCity ? el.buyCity.value.trim() : "";
      const rawPin = el.buyPincode ? el.buyPincode.value.trim().toUpperCase() : "";
      if (isDoorstep && (!rawAddr || !rawCity || !rawPin)) {
        showToast("Please enter your full delivery / collection address.");
        return;
      }

      const collectionAddress = isDoorstep
        ? {
            address: rawAddr,
            city: rawCity,
            pincode: rawPin,
            phone: el.buyPhone ? el.buyPhone.value.trim() : "",
            slot: el.buySlot ? el.buySlot.value : "Afternoon (12 PM - 4 PM)",
            landmark: el.buyLandmark ? el.buyLandmark.value.trim() : ""
          }
        : {
            address: LIBRARY_ADDRESS,
            city: "",
            pincode: "",
            phone: el.buyPhone ? el.buyPhone.value.trim() : "",
            slot: el.buySlot ? el.buySlot.value : "Afternoon (12 PM - 4 PM)",
            landmark: "Pickup Counter"
          };

      const purchasedTitles = [];
      for (const item of state.cart) {
        const book = getBookById(item.bookId);
        if (book) {
          book.copies = Math.max(0, book.copies - item.qty);
          purchasedTitles.push(`${item.qty}x ${book.title}`);
        }
      }
      const finalTotal = el.cartTotal.textContent;
      const modeLabel = isDoorstep ? "Doorstep Courier" : `${LIBRARY_ADDRESS} Pickup`;
      const orderId = `BH-${Math.floor(10000 + Math.random() * 90000)}`;

      state.orders.unshift({
        orderId,
        buyer,
        items: purchasedTitles,
        total: finalTotal,
        modeLabel,
        status: "Processing",
        createdAt: offsetDate(0),
        collectionAddress
      });

      state.cart = [];
      state.promoApplied = false;
      if (el.promoInput) el.promoInput.value = "";
      el.checkoutForm.reset();
      if (state.currentUser && el.buyerName) el.buyerName.value = state.currentUser.name;
      updateBuyAddressUI();
      saveState();
      renderAll();

      const addrSummary = isDoorstep
        ? `${escapeHtml(collectionAddress.address)}, ${escapeHtml(collectionAddress.city)} - ${escapeHtml(collectionAddress.pincode)}`
        : `${LIBRARY_ADDRESS}`;
      el.orderReceipt.classList.remove("hidden");
      el.orderReceipt.innerHTML = `
        <strong>Order Confirmed (${orderId})</strong><br />
        Thank you, ${escapeHtml(buyer)}! Items: ${escapeHtml(purchasedTitles.join(", "))}.<br />
        Total paid: <strong>${finalTotal}</strong> &bull; ${modeLabel}.<br />
        Address: ${addrSummary}${collectionAddress.phone ? ` &bull; ${escapeHtml(collectionAddress.phone)}` : ""}
      `;
      showToast(`Order ${orderId} confirmed!`);
    });
  }

  // Sell Page Live Preview + Submission
  [
    el.sellTitle,
    el.sellAuthor,
    el.sellGenre,
    el.sellCondition,
    el.sellPrice,
    el.sellColor,
    el.sellDescription
  ]
    .filter(Boolean)
    .forEach((input) => input.addEventListener("input", updateSellLivePreview));

  if (el.sellBookForm) {
    el.sellBookForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const copies = Math.max(1, Number(el.sellCopies.value || 1));
      const sellerName = el.sellSellerName.value.trim() || "Community Seller";
      const collectionAddress = {
        address: el.sellAddress.value.trim(),
        city: el.sellCity.value.trim(),
        pincode: el.sellPincode.value.trim().toUpperCase(),
        phone: el.sellPhone.value.trim(),
        slot: el.sellPickupSlot.value,
        landmark: el.sellLandmark.value.trim()
      };

      const bookId = `bk-${Date.now()}`;
      const newBook = {
        id: bookId,
        title: el.sellTitle.value.trim(),
        author: el.sellAuthor.value.trim(),
        genre: el.sellGenre.value,
        condition: el.sellCondition.value,
        price: Math.max(50, Number(el.sellPrice.value)),
        issueFee: 49,
        publishedYear: new Date().getFullYear(),
        rating: 5.0,
        color: el.sellColor.value,
        copies,
        allowIssue: el.sellAllowIssue.checked,
        seller: sellerName,
        description: el.sellDescription.value.trim(),
        collectionAddress
      };

      state.books.unshift(newBook);
      state.pickups.unshift({
        id: `pk-${Date.now()}`,
        bookId,
        bookTitle: newBook.title,
        author: newBook.author,
        sellerName,
        copies,
        price: newBook.price,
        status: "Scheduled",
        createdAt: offsetDate(0),
        collectionAddress
      });

      saveState();
      el.sellBookForm.reset();
      el.sellPrice.value = "299";
      el.sellCopies.value = "1";
      el.sellAllowIssue.checked = true;
      if (state.currentUser && el.sellSellerName) el.sellSellerName.value = state.currentUser.name;
      updateSellLivePreview();
      renderAll();

      el.sellReceipt.classList.remove("hidden");
      el.sellReceipt.innerHTML = `
        <strong>Listing Published &amp; Collection Scheduled!</strong><br />
        "${escapeHtml(newBook.title)}" (${copies} ${copies === 1 ? "copy" : "copies"}) is now live in the catalog at <strong>${formatCurrency(newBook.price)}</strong>.<br />
        Pickup from: ${escapeHtml(collectionAddress.address)}, ${escapeHtml(collectionAddress.city)} - ${escapeHtml(collectionAddress.pincode)}<br />
        Phone: ${escapeHtml(collectionAddress.phone)} &bull; Slot: ${escapeHtml(collectionAddress.slot)}<br />
        <a href="#browse" class="link-muted" style="display:inline-block;margin-top:0.4rem;">View in Browse Catalog &rarr;</a>
      `;
      showToast(`"${newBook.title}" published & pickup scheduled!`);
    });
  }

  // Rent / Issue Page Controls (always issued from BookHUB Library)
  if (el.issueDays) el.issueDays.addEventListener("change", updateDuePreview);
  if (el.issueBookSelect) el.issueBookSelect.addEventListener("change", updateDuePreview);

  if (el.issueBookForm) {
    el.issueBookForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const bookId = el.issueBookSelect.value;
      const book = getBookById(bookId);
      if (!book || book.copies <= 0) {
        showToast("Please select an available book to issue.");
        return;
      }

      const isMember = hasBusinessMembership(state.currentUser);
      const bookTier = getBookTier(book);
      if (!isMember && bookTier !== "regular") {
        showToast(`${formatTierLabel(bookTier)} books require an active plan to issue.`);
        return;
      }
      if (!isMember && getActivePerDayLoansCount(state.currentUser) >= 2) {
        showToast("Without a plan, you can only issue up to 2 Regular books at a time.");
        return;
      }

      const days = Number(el.issueDays.value || 14);
      const readerName = el.issueReaderName.value.trim();
      const passId = el.issuePassId.value.trim().toUpperCase();
      if (!readerName || !passId) return;

      const billingMode = isMember ? "plan" : "per-day";
      const fee = calculateRentalFee(book, days, !isMember);
      const collectionAddress = {
        address: LIBRARY_ADDRESS,
        city: "",
        pincode: "",
        phone: el.issuePhone.value.trim(),
        slot: el.issueSlot.value,
        landmark: el.issueLandmark.value.trim()
      };

      book.copies -= 1;
      state.loans.unshift({
        id: `ln-${Date.now()}`,
        bookId: book.id,
        bookTitle: book.title,
        bookTier,
        billingMode,
        readerName,
        readerEmail: state.currentUser && state.currentUser.email ? state.currentUser.email : "",
        passId,
        days,
        fee,
        mode: "hub",
        issuedAt: offsetDate(0),
        dueDate: offsetDate(days),
        collectionAddress
      });

      saveState();
      el.issueReaderName.value = state.currentUser ? state.currentUser.name : "";
      el.issuePhone.value = "";
      el.issueLandmark.value = "";
      if (el.issueAddress) el.issueAddress.value = LIBRARY_ADDRESS;
      renderAll();
      const billNote = billingMode === "per-day" ? `${formatCurrency(getDailyRate(book))}/day` : "plan rate";
      showToast(`Issued "${book.title}" from ${LIBRARY_ADDRESS} to ${readerName} (${formatCurrency(fee)} • ${billNote}).`);
    });
  }

  // Business Plan Page Submission
  if (el.businessPlanForm) {
    el.businessPlanForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const collectionAddress = {
        address: el.bizAddress.value.trim(),
        city: el.bizCity.value.trim(),
        pincode: el.bizPincode.value.trim().toUpperCase(),
        phone: el.bizPhone.value.trim(),
        slot: el.bizSlot.value,
        landmark: el.bizLandmark.value.trim()
      };

      const req = {
        id: `bz-${Date.now()}`,
        orgName: el.bizOrgName.value.trim(),
        contactName: el.bizContactName.value.trim(),
        planTier: el.bizPlanTier.value,
        serviceType: el.bizServiceType.value,
        quantity: Math.max(1, Number(el.bizQty.value || 10)),
        email: el.bizEmail.value.trim(),
        notes: el.bizNotes ? el.bizNotes.value.trim() : "",
        status: "Pending",
        createdAt: offsetDate(0),
        collectionAddress
      };

      state.businessRequests.unshift(req);
      state.memberships = state.memberships || {};
      const membershipData = {
        planTier: req.planTier,
        orgName: req.orgName,
        activatedAt: req.createdAt
      };
      if (req.email) state.memberships[req.email.trim().toLowerCase()] = membershipData;
      if (state.currentUser && state.currentUser.email) {
        state.memberships[state.currentUser.email.trim().toLowerCase()] = membershipData;
      }

      saveState();
      el.businessPlanForm.reset();
      el.bizQty.value = "2";
      if (state.currentUser && el.bizContactName) el.bizContactName.value = state.currentUser.name;
      renderAll();

      const unlockedHtml = state.currentUser
        ? `<br /><strong style="color:var(--accent-emerald);">Rent / Issue access is now unlocked!</strong> <a href="#rent" class="link-muted">Open Rent / Issue &rarr;</a>`
        : `<br />Log in or sign up with <strong>${escapeHtml(req.email)}</strong> to unlock <strong>Rent / Issue</strong>.`;
      el.bizReceipt.classList.remove("hidden");
      el.bizReceipt.innerHTML = `
        <strong>Business Plan Activated &amp; Collection Scheduled!</strong><br />
        Organization: <strong>${escapeHtml(req.orgName)}</strong> &bull; ${escapeHtml(req.planTier)} (${req.quantity} books).<br />
        Service: ${escapeHtml(req.serviceType)}<br />
        Collection Address: ${escapeHtml(collectionAddress.address)}, ${escapeHtml(collectionAddress.city)} - ${escapeHtml(collectionAddress.pincode)}<br />
        Phone: ${escapeHtml(collectionAddress.phone)} &bull; Slot: ${escapeHtml(collectionAddress.slot)}${unlockedHtml}
      `;
      showToast(
        state.currentUser
          ? `Membership activated! Rent / Issue is now visible for ${req.planTier}.`
          : `Business request submitted for "${req.orgName}"!`
      );
    });
  }

  // Community Page Controls
  if (el.communityForm) {
    el.communityForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const newPost = {
        id: `pt-${Date.now()}`,
        author: el.postAuthor.value.trim(),
        circle: el.postCircle.value,
        bookTitle: el.postBookTitle.value.trim(),
        content: el.postContent.value.trim(),
        likes: 1,
        liked: true,
        time: "Just now"
      };
      state.posts.unshift(newPost);
      saveState();
      el.communityForm.reset();
      if (state.currentUser && el.postAuthor) el.postAuthor.value = state.currentUser.name;
      renderCommunitySection();
      showToast("Your book note was posted to the community!");
    });
  }

  // Admin Page Controls
  if (el.adminSearchInput) {
    el.adminSearchInput.addEventListener("input", (e) => {
      ui.adminSearch = e.target.value;
      renderAdminSection();
    });
  }

  if (el.adminCancelEditBtn) {
    el.adminCancelEditBtn.addEventListener("click", resetAdminForm);
  }

  if (el.adminBookForm) {
    el.adminBookForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!isAdminAuthorized()) {
        showToast("Unlock the Admin Panel as BookHUB Satvik to modify the catalog.");
        return;
      }
      const editId = el.adminEditBookId.value;
      const payload = {
        title: el.adminTitle.value.trim(),
        author: el.adminAuthor.value.trim(),
        genre: el.adminGenre.value,
        tier: el.adminTier ? el.adminTier.value : "regular",
        condition: el.adminCondition.value,
        price: Math.max(1, Number(el.adminPrice.value || 1)),
        issueFee: Math.max(0, Number(el.adminIssueFee.value || 0)),
        copies: Math.max(0, Number(el.adminCopies.value || 0)),
        publishedYear: Number(el.adminYear.value || new Date().getFullYear()),
        color: el.adminColor.value,
        seller: el.adminSeller.value.trim() || "BookHUB Curated",
        description: el.adminDescription.value.trim(),
        allowIssue: el.adminAllowIssue.checked
      };

      if (editId) {
        const existing = getBookById(editId);
        if (existing) {
          Object.assign(existing, payload);
          saveState();
          resetAdminForm();
          renderAll();
          showToast(`Updated "${payload.title}" in the catalog.`);
        }
        return;
      }

      state.books.unshift({
        id: `bk-${Date.now()}`,
        rating: 4.8,
        ...payload
      });
      saveState();
      resetAdminForm();
      renderAll();
      showToast(`Added "${payload.title}" to the live BookHUB catalog!`);
    });
  }

  if (el.adminResetDataBtn) {
    el.adminResetDataBtn.addEventListener("click", () => {
      if (!isAdminAuthorized()) return;
      if (!ui.confirmResetData) {
        ui.confirmResetData = true;
        el.adminResetDataBtn.textContent = "Click Again to Reset";
        el.adminResetDataBtn.classList.add("btn-danger");
        setTimeout(() => {
          if (ui.confirmResetData) {
            ui.confirmResetData = false;
            el.adminResetDataBtn.textContent = "Reset Demo Data";
            el.adminResetDataBtn.classList.remove("btn-danger");
          }
        }, 4500);
        return;
      }

      ui.confirmResetData = false;
      el.adminResetDataBtn.textContent = "Reset Demo Data";
      el.adminResetDataBtn.classList.remove("btn-danger");
      state = {
        theme: state.theme,
        books: structuredClone(INITIAL_BOOKS),
        cart: [{ bookId: "bk-1", qty: 1 }],
        loans: structuredClone(INITIAL_LOANS),
        pickups: structuredClone(INITIAL_PICKUPS),
        orders: [],
        businessRequests: structuredClone(INITIAL_BUSINESS_REQUESTS),
        memberships: {},
        posts: structuredClone(INITIAL_POSTS),
        meetups: structuredClone(INITIAL_MEETUPS),
        promoApplied: false,
        users: state.users,
        currentUser: state.currentUser,
        adminPassword: state.adminPassword
      };
      resetAdminForm();
      saveState();
      renderAll();
      showToast("Demo catalog and collection records restored.");
    });
  }

  // Modal & Drawer Controls
  if (el.closeModalBtn && el.bookModal) {
    el.closeModalBtn.addEventListener("click", () => el.bookModal.classList.add("hidden"));
    el.bookModal.addEventListener("click", (e) => {
      if (e.target === el.bookModal) el.bookModal.classList.add("hidden");
    });
  }

  function closeDrawer() {
    if (!el.ledgerDrawer) return;
    el.ledgerDrawer.classList.add("hidden");
    el.ledgerDrawer.setAttribute("aria-hidden", "true");
  }

  if (el.openLedgerBtn && el.ledgerDrawer) {
    el.openLedgerBtn.addEventListener("click", () => {
      el.ledgerDrawer.classList.remove("hidden");
      el.ledgerDrawer.setAttribute("aria-hidden", "false");
    });
  }

  if (el.closeDrawerBtn) el.closeDrawerBtn.addEventListener("click", closeDrawer);
  if (el.drawerGoCheckout) el.drawerGoCheckout.addEventListener("click", closeDrawer);
  if (el.drawerGoIssue) el.drawerGoIssue.addEventListener("click", closeDrawer);
  if (el.ledgerDrawer) {
    el.ledgerDrawer.addEventListener("click", (e) => {
      if (e.target === el.ledgerDrawer) closeDrawer();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (el.bookModal) el.bookModal.classList.add("hidden");
      closeDrawer();
    }
  });

  // Presentation Slide Deck (What is BookHUB view)
  {
    const deckShell = document.getElementById("deckShell");
    const deckStage = document.getElementById("deckStage");
    const slides = Array.from(document.querySelectorAll(".deck-slide"));
    const progressFill = document.getElementById("deckProgressFill");
    const dotsWrap = document.getElementById("deckDots");
    const counter = document.getElementById("deckCounter");
    const prevBtn = document.getElementById("deckPrevBtn");
    const nextBtn = document.getElementById("deckNextBtn");
    const overviewBtn = document.getElementById("deckOverviewBtn");
    const overviewGrid = document.getElementById("deckOverviewGrid");
    const notesBtn = document.getElementById("deckNotesBtn");
    const notesPanel = document.getElementById("deckNotesPanel");
    const notesTitle = document.getElementById("deckNotesTitle");
    const notesBody = document.getElementById("deckNotesBody");
    const autoplayBtn = document.getElementById("deckAutoplayBtn");
    const fullscreenBtn = document.getElementById("deckFullscreenBtn");
    const printBtn = document.getElementById("deckPrintBtn");

    let activeIndex = 0;
    let autoplayTimer = null;

    if (slides.length && dotsWrap && overviewGrid) {
      dotsWrap.innerHTML = slides
        .map(
          (slide, idx) =>
            `<button type="button" class="deck-dot ${idx === 0 ? "active" : ""}" data-slide-goto="${idx}" aria-label="Go to slide ${idx + 1}: ${escapeHtml(slide.dataset.slideTitle || "")}"></button>`
        )
        .join("");

      overviewGrid.innerHTML = slides
        .map(
          (slide, idx) => `
          <button type="button" class="overview-tile ${idx === 0 ? "active" : ""}" data-slide-goto="${idx}">
            <span>Slide ${String(idx + 1).padStart(2, "0")}</span>
            <strong>${escapeHtml(slide.dataset.slideTitle || `Slide ${idx + 1}`)}</strong>
          </button>
        `
        )
        .join("");

      function renderSlide(idx) {
        activeIndex = (idx + slides.length) % slides.length;
        slides.forEach((slide, i) => slide.classList.toggle("active", i === activeIndex));
        document.querySelectorAll("[data-slide-goto]").forEach((btn) => {
          btn.classList.toggle("active", Number(btn.dataset.slideGoto) === activeIndex);
        });
        if (counter) counter.textContent = `Slide ${activeIndex + 1} of ${slides.length}`;
        if (progressFill) progressFill.style.width = `${((activeIndex + 1) / slides.length) * 100}%`;

        const activeSlide = slides[activeIndex];
        const noteEl = activeSlide.querySelector(".slide-notes-source");
        if (notesTitle) notesTitle.textContent = `Slide ${activeIndex + 1} — ${activeSlide.dataset.slideTitle || ""}`;
        if (notesBody) notesBody.textContent = noteEl ? noteEl.textContent.trim() : "No speaker notes for this slide.";
      }

      function stopAutoplay() {
        if (autoplayTimer) {
          clearInterval(autoplayTimer);
          autoplayTimer = null;
        }
        if (autoplayBtn) autoplayBtn.textContent = "Auto-Play";
      }
      stopDeckAutoplay = stopAutoplay;

      if (prevBtn) prevBtn.addEventListener("click", () => { stopAutoplay(); renderSlide(activeIndex - 1); });
      if (nextBtn) nextBtn.addEventListener("click", () => { stopAutoplay(); renderSlide(activeIndex + 1); });

      document.addEventListener("click", (e) => {
        const gotoBtn = e.target.closest("[data-slide-goto]");
        if (gotoBtn) {
          stopAutoplay();
          renderSlide(Number(gotoBtn.dataset.slideGoto));
          if (gotoBtn.classList.contains("overview-tile") && overviewGrid) {
            overviewGrid.classList.add("hidden");
          }
        }
      });

      if (overviewBtn && overviewGrid) {
        overviewBtn.addEventListener("click", () => {
          overviewGrid.classList.toggle("hidden");
        });
      }

      if (notesBtn && notesPanel) {
        notesBtn.addEventListener("click", () => {
          notesPanel.classList.toggle("hidden");
        });
      }

      if (autoplayBtn) {
        autoplayBtn.addEventListener("click", () => {
          if (autoplayTimer) {
            stopAutoplay();
            return;
          }
          autoplayBtn.textContent = "Pause";
          autoplayTimer = setInterval(() => renderSlide(activeIndex + 1), 6000);
        });
      }

      if (fullscreenBtn && deckShell) {
        fullscreenBtn.addEventListener("click", () => {
          if (!document.fullscreenElement) {
            deckShell.requestFullscreen?.().catch(() => {});
          } else {
            document.exitFullscreen?.().catch(() => {});
          }
        });
        document.addEventListener("fullscreenchange", () => {
          fullscreenBtn.textContent = document.fullscreenElement ? "Exit Fullscreen" : "Fullscreen";
        });
      }

      if (printBtn) {
        printBtn.addEventListener("click", () => window.print());
      }

      document.addEventListener("keydown", (e) => {
        if (currentPage !== "about") return;
        const tag = (e.target && e.target.tagName) || "";
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
        if (e.key === "ArrowRight" || e.key === " ") {
          if (e.key === " ") e.preventDefault();
          stopAutoplay();
          renderSlide(activeIndex + 1);
        } else if (e.key === "ArrowLeft") {
          stopAutoplay();
          renderSlide(activeIndex - 1);
        } else if (e.key === "Home") {
          stopAutoplay();
          renderSlide(0);
        } else if (e.key === "End") {
          stopAutoplay();
          renderSlide(slides.length - 1);
        }
      });

      if (deckStage) {
        let touchStartX = 0;
        deckStage.addEventListener("touchstart", (e) => {
          touchStartX = e.changedTouches[0].clientX;
        }, { passive: true });
        deckStage.addEventListener("touchend", (e) => {
          const deltaX = e.changedTouches[0].clientX - touchStartX;
          if (Math.abs(deltaX) > 45) {
            stopAutoplay();
            renderSlide(deltaX < 0 ? activeIndex + 1 : activeIndex - 1);
          }
        }, { passive: true });
      }

      renderSlide(0);
    }
  }

  // Initialize Single-Page App & Hash Router
  window.addEventListener("hashchange", applyRoute);
  applyTheme(state.theme);
  updateBuyAddressUI();
  updateSellLivePreview();
  applyRoute();
})();
