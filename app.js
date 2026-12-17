/* ==========================================================================
   BookHUB — Interactive Application Logic
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_KEY = "bookhub_state_v2";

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
      readerName: "Sana Kapoor",
      passId: "BH-1092",
      days: 14,
      issuedAt: offsetDate(-4),
      dueDate: offsetDate(10)
    },
    {
      id: "ln-2",
      bookId: "bk-8",
      bookTitle: "Designing Data-Intensive Applications",
      readerName: "Rishabh Verma",
      passId: "BH-1430",
      days: 14,
      issuedAt: offsetDate(-9),
      dueDate: offsetDate(5)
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
        posts: Array.isArray(parsed.posts) ? parsed.posts : structuredClone(INITIAL_POSTS),
        meetups: Array.isArray(parsed.meetups) ? parsed.meetups : structuredClone(INITIAL_MEETUPS),
        promoApplied: Boolean(parsed.promoApplied)
      };
    } catch {
      return {
        theme: "midnight",
        books: structuredClone(INITIAL_BOOKS),
        cart: [{ bookId: "bk-1", qty: 1 }],
        loans: structuredClone(INITIAL_LOANS),
        posts: structuredClone(INITIAL_POSTS),
        meetups: structuredClone(INITIAL_MEETUPS),
        promoApplied: false
      };
    }
  }

  const state = loadState();
  const ui = {
    genre: "All",
    search: "",
    availability: "all",
    sort: "featured"
  };

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted modes
    }
  }

  // DOM References
  const el = {
    themeToggle: document.getElementById("themeToggle"),
    mobileMenuBtn: document.getElementById("mobileMenuBtn"),
    mainNav: document.getElementById("mainNav"),
    headerBadge: document.getElementById("headerBadge"),
    statCatalogCount: document.getElementById("statCatalogCount"),
    statIssuedCount: document.getElementById("statIssuedCount"),
    searchInput: document.getElementById("searchInput"),
    availabilityFilter: document.getElementById("availabilityFilter"),
    sortSelect: document.getElementById("sortSelect"),
    genrePills: document.getElementById("genrePills"),
    booksGrid: document.getElementById("booksGrid"),
    browseEmpty: document.getElementById("browseEmpty"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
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
    orderReceipt: document.getElementById("orderReceipt"),
    sellBookForm: document.getElementById("sellBookForm"),
    sellTitle: document.getElementById("sellTitle"),
    sellAuthor: document.getElementById("sellAuthor"),
    sellGenre: document.getElementById("sellGenre"),
    sellCondition: document.getElementById("sellCondition"),
    sellPrice: document.getElementById("sellPrice"),
    sellColor: document.getElementById("sellColor"),
    sellDescription: document.getElementById("sellDescription"),
    sellAllowIssue: document.getElementById("sellAllowIssue"),
    previewCover: document.getElementById("previewCover"),
    previewGenre: document.getElementById("previewGenre"),
    previewTitle: document.getElementById("previewTitle"),
    previewAuthor: document.getElementById("previewAuthor"),
    previewCondition: document.getElementById("previewCondition"),
    previewPrice: document.getElementById("previewPrice"),
    previewDesc: document.getElementById("previewDesc"),
    issueBookForm: document.getElementById("issueBookForm"),
    issueBookSelect: document.getElementById("issueBookSelect"),
    issueReaderName: document.getElementById("issueReaderName"),
    issuePassId: document.getElementById("issuePassId"),
    issueDays: document.getElementById("issueDays"),
    issueDuePreview: document.getElementById("issueDuePreview"),
    issuedLoansList: document.getElementById("issuedLoansList"),
    activeLoansChip: document.getElementById("activeLoansChip"),
    communityForm: document.getElementById("communityForm"),
    postAuthor: document.getElementById("postAuthor"),
    postCircle: document.getElementById("postCircle"),
    postBookTitle: document.getElementById("postBookTitle"),
    postContent: document.getElementById("postContent"),
    communityPostsList: document.getElementById("communityPostsList"),
    meetupList: document.getElementById("meetupList"),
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
    const books = getFilteredBooks();
    el.statCatalogCount.textContent = String(state.books.length);

    if (!books.length) {
      el.booksGrid.innerHTML = "";
      el.browseEmpty.classList.remove("hidden");
      return;
    }

    el.browseEmpty.classList.add("hidden");
    el.booksGrid.innerHTML = books
      .map((book) => {
        const canIssue = book.allowIssue && book.copies > 0;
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
              <span>${canIssue ? `Issue: ${formatCurrency(book.issueFee)}/14d` : "Buy Only"}</span>
            </div>
            <div class="book-actions">
              <button type="button" class="btn btn-primary btn-sm" data-buy="${escapeHtml(book.id)}" ${book.copies <= 0 ? "disabled" : ""}>
                ${book.copies > 0 ? "Add to Bag" : "Sold Out"}
              </button>
              <button type="button" class="btn btn-glass btn-sm" data-issue="${escapeHtml(book.id)}" ${!canIssue ? "disabled" : ""}>
                ${canIssue ? "Issue" : "Unavailable"}
              </button>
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
    const spotlight = state.books.filter((b) => b.copies > 0).slice(0, 4);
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
    const shipping = validCart.length && el.deliveryMode.value === "express" ? 49 : 0;
    const total = Math.max(0, subtotal - discount + shipping);

    el.cartSubtotal.textContent = formatCurrency(subtotal);
    el.cartDiscount.textContent = `-${formatCurrency(discount)}`;
    el.cartShipping.textContent = formatCurrency(shipping);
    el.cartTotal.textContent = formatCurrency(total);

    updateHeaderBadge();
    renderDrawer();
  }

  function renderIssueSection() {
    const issuable = state.books.filter((b) => b.allowIssue && b.copies > 0);
    el.issueBookSelect.innerHTML = issuable.length
      ? issuable
          .map(
            (b) =>
              `<option value="${escapeHtml(b.id)}">${escapeHtml(b.title)} — ${escapeHtml(b.author)} (${b.copies} available)</option>`
          )
          .join("")
      : `<option value="">No issuable copies currently available</option>`;

    updateDuePreview();

    el.statIssuedCount.textContent = String(state.loans.length);
    el.activeLoansChip.textContent = `${state.loans.length} Active`;

    if (!state.loans.length) {
      el.issuedLoansList.innerHTML = `<p class="muted-text">No books are currently issued out. Select a book to issue a reader pass.</p>`;
    } else {
      el.issuedLoansList.innerHTML = state.loans
        .map(
          (loan) => `
          <div class="loan-card">
            <div>
              <h4>${escapeHtml(loan.bookTitle)}</h4>
              <p class="loan-meta">Issued to <strong>${escapeHtml(loan.readerName)}</strong> (${escapeHtml(loan.passId)})</p>
              <p class="loan-meta">Due by <strong>${formatDate(loan.dueDate)}</strong> (${loan.days}-day pass)</p>
            </div>
            <div class="loan-actions">
              <span class="chip chip-amber">Active Loan</span>
              <button type="button" class="btn btn-glass btn-sm" data-return-loan="${escapeHtml(loan.id)}">Return Book</button>
            </div>
          </div>
        `
        )
        .join("");
    }

    updateHeaderBadge();
    renderDrawer();
  }

  function renderCommunitySection() {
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

  function renderDrawer() {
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
          .map(
            (loan) => `
            <div class="cart-row">
              <div>
                <strong>${escapeHtml(loan.bookTitle)}</strong>
                <small>${escapeHtml(loan.readerName)} &bull; Due ${formatDate(loan.dueDate)}</small>
              </div>
              <button type="button" class="btn btn-glass btn-sm" data-return-loan="${escapeHtml(loan.id)}">Return</button>
            </div>
          `
          )
          .join("")
      : `<p class="muted-text">No active issued books.</p>`;

    el.drawerCartList.innerHTML = cartHtml;
    el.drawerLoansList.innerHTML = loansHtml;
  }

  function updateHeaderBadge() {
    const cartQty = state.cart.reduce((acc, item) => acc + item.qty, 0);
    el.headerBadge.textContent = String(cartQty + state.loans.length);
  }

  function updateDuePreview() {
    const days = Number(el.issueDays.value || 14);
    el.issueDuePreview.value = formatDate(offsetDate(days));
  }

  function updateSellLivePreview() {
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

  function jumpToIssueBook(bookId) {
    const book = getBookById(bookId);
    if (!book || !book.allowIssue || book.copies <= 0) {
      showToast("This edition is not available for issuing right now.");
      return;
    }
    el.issueBookSelect.value = bookId;
    document.getElementById("issue").scrollIntoView({ behavior: "smooth" });
    el.issueReaderName.focus();
    showToast(`Selected "${book.title}" in the Issue Book desk.`);
  }

  function openBookModal(bookId) {
    const book = getBookById(bookId);
    if (!book) return;
    const canIssue = book.allowIssue && book.copies > 0;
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
          <span class="chip chip-amber">${escapeHtml(book.condition)} &bull; &#9733; ${book.rating.toFixed(1)}${book.publishedYear ? ` &bull; ${book.publishedYear}` : ""}</span>
          <h2 id="modalBookTitle" style="margin-top:0.55rem;">${escapeHtml(book.title)}</h2>
          <p class="muted-text" style="margin-bottom:0.75rem;">by ${escapeHtml(book.author)} &bull; Listed by ${escapeHtml(book.seller)}</p>
          <p style="color:var(--text-secondary); margin-bottom:1.1rem;">${escapeHtml(book.description)}</p>
          <div class="showcase-prices" style="margin-bottom:1.1rem;">
            <div>
              <small>Buy Price</small>
              <strong>${formatCurrency(book.price)}</strong>
            </div>
            <div>
              <small>14-Day Issue</small>
              <strong>${canIssue ? formatCurrency(book.issueFee) : "Buy Only"}</strong>
            </div>
            <div>
              <small>Copies</small>
              <strong>${book.copies}</strong>
            </div>
          </div>
          <div class="showcase-actions">
            <button type="button" class="btn btn-primary btn-sm" id="modalBuyBtn" ${book.copies <= 0 ? "disabled" : ""}>Add to Purchase Bag</button>
            <button type="button" class="btn btn-glass btn-sm" id="modalIssueBtn" ${!canIssue ? "disabled" : ""}>Issue Copy</button>
          </div>
        </div>
      </div>
    `;
    el.bookModal.classList.remove("hidden");

    document.getElementById("modalBuyBtn").addEventListener("click", () => {
      addToCart(book.id);
      el.bookModal.classList.add("hidden");
    });
    document.getElementById("modalIssueBtn").addEventListener("click", () => {
      el.bookModal.classList.add("hidden");
      jumpToIssueBook(book.id);
    });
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
    renderBrowseBooks();
    renderBuySection();
    renderIssueSection();
    renderCommunitySection();
  }

  // Event Listeners
  el.themeToggle.addEventListener("click", () => {
    const next = state.theme === "midnight" ? "parchment" : "midnight";
    applyTheme(next);
    showToast(`Switched to ${next === "midnight" ? "Midnight Library" : "Warm Parchment"} theme.`);
  });

  el.mobileMenuBtn.addEventListener("click", () => {
    const isOpen = el.mainNav.classList.toggle("open");
    el.mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  el.mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      el.mainNav.classList.remove("open");
      el.mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });

  el.searchInput.addEventListener("input", (e) => {
    ui.search = e.target.value;
    renderBrowseBooks();
  });

  el.availabilityFilter.addEventListener("change", (e) => {
    ui.availability = e.target.value;
    renderBrowseBooks();
  });

  el.sortSelect.addEventListener("change", (e) => {
    ui.sort = e.target.value;
    renderBrowseBooks();
  });

  el.genrePills.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-genre]");
    if (!btn) return;
    ui.genre = btn.dataset.genre;
    el.genrePills.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    renderBrowseBooks();
  });

  el.resetFiltersBtn.addEventListener("click", () => {
    ui.genre = "All";
    ui.search = "";
    ui.availability = "all";
    ui.sort = "featured";
    el.searchInput.value = "";
    el.availabilityFilter.value = "all";
    el.sortSelect.value = "featured";
    el.genrePills.querySelectorAll(".pill").forEach((p, idx) => {
      p.classList.toggle("active", idx === 0);
    });
    renderBrowseBooks();
  });

  // Delegated click handlers for books, cart, loans, community
  document.addEventListener("click", (e) => {
    const buyBtn = e.target.closest("[data-buy], [data-quick-buy]");
    if (buyBtn) {
      addToCart(buyBtn.dataset.buy || buyBtn.dataset.quickBuy);
      return;
    }

    const issueBtn = e.target.closest("[data-issue], [data-quick-issue]");
    if (issueBtn) {
      jumpToIssueBook(issueBtn.dataset.issue || issueBtn.dataset.quickIssue);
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
    }
  });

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

  el.deliveryMode.addEventListener("change", renderCart);

  el.checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!state.cart.length) {
      showToast("Add at least one book to your purchase bag first.");
      return;
    }
    const buyer = el.buyerName.value.trim();
    if (!buyer) return;

    const purchasedTitles = [];
    for (const item of state.cart) {
      const book = getBookById(item.bookId);
      if (book) {
        book.copies = Math.max(0, book.copies - item.qty);
        purchasedTitles.push(`${item.qty}x ${book.title}`);
      }
    }
    const finalTotal = el.cartTotal.textContent;
    const modeLabel = el.deliveryMode.value === "hub" ? "BookHUB Pickup Lounge" : "Doorstep Courier";
    const orderId = `BH-${Math.floor(10000 + Math.random() * 90000)}`;

    state.cart = [];
    state.promoApplied = false;
    el.promoInput.value = "";
    el.checkoutForm.reset();
    saveState();
    renderAll();

    el.orderReceipt.classList.remove("hidden");
    el.orderReceipt.innerHTML = `
      <strong>Order Confirmed (${orderId})</strong><br />
      Thank you, ${escapeHtml(buyer)}! Items: ${escapeHtml(purchasedTitles.join(", "))}.<br />
      Total paid: <strong>${finalTotal}</strong> &bull; ${modeLabel}.
    `;
    showToast(`Order ${orderId} confirmed!`);
  });

  // Sell Book Live Preview + Submission
  [
    el.sellTitle,
    el.sellAuthor,
    el.sellGenre,
    el.sellCondition,
    el.sellPrice,
    el.sellColor,
    el.sellDescription
  ].forEach((input) => input.addEventListener("input", updateSellLivePreview));

  el.sellBookForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const newBook = {
      id: `bk-${Date.now()}`,
      title: el.sellTitle.value.trim(),
      author: el.sellAuthor.value.trim(),
      genre: el.sellGenre.value,
      condition: el.sellCondition.value,
      price: Math.max(50, Number(el.sellPrice.value)),
      issueFee: 49,
      publishedYear: new Date().getFullYear(),
      rating: 5.0,
      color: el.sellColor.value,
      copies: 1,
      allowIssue: el.sellAllowIssue.checked,
      seller: "You (Community Seller)",
      description: el.sellDescription.value.trim()
    };

    state.books.unshift(newBook);
    saveState();
    el.sellBookForm.reset();
    el.sellPrice.value = "299";
    el.sellAllowIssue.checked = true;
    updateSellLivePreview();
    renderAll();
    showToast(`"${newBook.title}" is now live in BookHUB!`);
    document.getElementById("browse").scrollIntoView({ behavior: "smooth" });
  });

  // Issue Book Form
  el.issueDays.addEventListener("change", updateDuePreview);

  el.issueBookForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const bookId = el.issueBookSelect.value;
    const book = getBookById(bookId);
    if (!book || book.copies <= 0) {
      showToast("Please select an available book to issue.");
      return;
    }

    const days = Number(el.issueDays.value || 14);
    const readerName = el.issueReaderName.value.trim();
    const passId = el.issuePassId.value.trim().toUpperCase();
    if (!readerName || !passId) return;

    book.copies -= 1;
    state.loans.unshift({
      id: `ln-${Date.now()}`,
      bookId: book.id,
      bookTitle: book.title,
      readerName,
      passId,
      days,
      issuedAt: offsetDate(0),
      dueDate: offsetDate(days)
    });

    saveState();
    el.issueReaderName.value = "";
    renderAll();
    showToast(`Issued "${book.title}" to ${readerName} until ${formatDate(offsetDate(days))}.`);
  });

  // Community Form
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
    renderCommunitySection();
    showToast("Your book note was posted to the community!");
  });

  // Modal & Drawer Controls
  el.closeModalBtn.addEventListener("click", () => el.bookModal.classList.add("hidden"));
  el.bookModal.addEventListener("click", (e) => {
    if (e.target === el.bookModal) el.bookModal.classList.add("hidden");
  });

  el.openLedgerBtn.addEventListener("click", () => {
    el.ledgerDrawer.classList.remove("hidden");
    el.ledgerDrawer.setAttribute("aria-hidden", "false");
  });

  function closeDrawer() {
    el.ledgerDrawer.classList.add("hidden");
    el.ledgerDrawer.setAttribute("aria-hidden", "true");
  }

  el.closeDrawerBtn.addEventListener("click", closeDrawer);
  el.drawerGoCheckout.addEventListener("click", closeDrawer);
  el.drawerGoIssue.addEventListener("click", closeDrawer);
  el.ledgerDrawer.addEventListener("click", (e) => {
    if (e.target === el.ledgerDrawer) closeDrawer();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      el.bookModal.classList.add("hidden");
      closeDrawer();
    }
  });

  // Initialize App
  applyTheme(state.theme);
  updateSellLivePreview();
  renderAll();
})();
