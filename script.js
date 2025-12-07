// ==========================
// DATA PRODUK
// ==========================
const products = [
  {
    id: "P01",
    name: "Petzl SITTA Lightweight Harness",
    brand: "Petzl",
    category: "Harness",
    price: 3250000,
    promoPrice: 2899000,
    isPromo: true,
    isBestSeller: true,
    image: "images/products/petzl-sitta-harness.jpg",
  },
  {
    id: "P02",
    name: "Black Diamond Momentum Harness",
    brand: "Black Diamond",
    category: "Harness",
    price: 1850000,
    promoPrice: null,
    isPromo: false,
    isBestSeller: true,
    image: "images/products/bd-momentum-harness.jpg",
  },
  {
    id: "P03",
    name: "Simond Rock Climbing Helmet",
    brand: "Simond",
    category: "Helmet",
    price: 499000,
    promoPrice: 399000,
    isPromo: true,
    isBestSeller: false,
    image: "images/products/simond-helmet.jpg",
  },
  {
    id: "P04",
    name: "Petzl Sirocco Ultralight Helmet",
    brand: "Petzl",
    category: "Helmet",
    price: 2150000,
    promoPrice: 1899000,
    isPromo: true,
    isBestSeller: true,
    image: "images/products/petzl-sirocco.jpg",
  },
  {
    id: "P05",
    name: "La Sportiva Solution Climbing Shoes",
    brand: "La Sportiva",
    category: "Shoes",
    price: 3100000,
    promoPrice: 2750000,
    isPromo: true,
    isBestSeller: true,
    image: "images/products/la-sportiva-solution.jpg",
  },
  {
    id: "P06",
    name: "Scarpa Origin Climbing Shoes",
    brand: "Scarpa",
    category: "Shoes",
    price: 2150000,
    promoPrice: null,
    isPromo: false,
    isBestSeller: false,
    image: "images/products/scarpa-origin.jpg",
  },
  {
    id: "P07",
    name: "Simond Climbing Rope 9.8 mm x 60 m",
    brand: "Simond",
    category: "Rope",
    price: 2250000,
    promoPrice: 1999000,
    isPromo: true,
    isBestSeller: false,
    image: "images/products/simond-rope-9.8.jpg",
  },
  {
    id: "P08",
    name: "Mammut Crag Classic Rope 9.5 mm x 60 m",
    brand: "Mammut",
    category: "Rope",
    price: 2850000,
    promoPrice: null,
    isPromo: false,
    isBestSeller: true,
    image: "images/products/mammut-crag-rope.jpg",
  },
  {
    id: "P09",
    name: "Black Diamond ATC Guide Belay Device",
    brand: "Black Diamond",
    category: "Belay Device",
    price: 780000,
    promoPrice: 699000,
    isPromo: true,
    isBestSeller: false,
    image: "images/products/bd-atc-guide.jpg",
  },
  {
    id: "P10",
    name: "Petzl Grigri Assist Belay Device",
    brand: "Petzl",
    category: "Belay Device",
    price: 2450000,
    promoPrice: 2199000,
    isPromo: true,
    isBestSeller: true,
    image: "images/products/petzl-grigri.jpg",
  },
  {
    id: "P11",
    name: "Simond Screw-Lock Carabiner 3 pcs Set",
    brand: "Simond",
    category: "Carabiner",
    price: 550000,
    promoPrice: 499000,
    isPromo: true,
    isBestSeller: false,
    image: "images/products/simond-carabiner-set.jpg",
  },
  {
    id: "P12",
    name: "Black Diamond Quickdraw Positron 6 pcs",
    brand: "Black Diamond",
    category: "Quickdraw",
    price: 1950000,
    promoPrice: null,
    isPromo: false,
    isBestSeller: true,
    image: "images/products/bd-quickdraw-set.jpg",
  },
  {
    id: "P13",
    name: "Simond Chalk Bag + Chalk Refill Set",
    brand: "Simond",
    category: "Chalk & Accessories",
    price: 320000,
    promoPrice: 279000,
    isPromo: true,
    isBestSeller: false,
    image: "images/products/simond-chalk-set.jpg",
  },
  {
    id: "P14",
    name: "Rock Empire Crashpad Boulder Pad (Medium)",
    brand: "Rock Empire",
    category: "Crashpad",
    price: 3950000,
    promoPrice: 3499000,
    isPromo: true,
    isBestSeller: false,
    image: "images/products/rock-empire-crashpad.jpg",
  },
  {
    id: "P15",
    name: "Quechua Climbing & Hiking Backpack 30L",
    brand: "Quechua",
    category: "Backpack",
    price: 799000,
    promoPrice: null,
    isPromo: false,
    isBestSeller: false,
    image: "images/products/quechua-backpack-30l.jpg",
  },
];

let cart = [];

// ==========================
// UTILITAS
// ==========================
function formatRupiah(number) {
  return "Rp " + number.toLocaleString("id-ID");
}

function getQueryParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

function findProductById(id) {
  return products.find((p) => p.id === id);
}

// ==========================
// CART (localStorage)
// ==========================
const CART_KEY = "peakgrip_cart";

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    cart = raw ? JSON.parse(raw) : [];
  } catch {
    cart = [];
  }
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function updateCartCount() {
  const badge = document.getElementById("cart-count");
  if (badge) {
    badge.textContent = getCartCount();
  }
}

function addToCart(productId, qty = 1) {
  const product = findProductById(productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: productId, qty });
  }

  saveCart();
  updateCartCount();
}

function setCartQty(productId, qty) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty = qty;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== productId);
  }
  saveCart();
}

function removeFromCart(productId) {
  cart = cart.filter((i) => i.id !== productId);
  saveCart();
}

function clearCart() {
  cart = [];
  saveCart();
}

function getCartWithProductDetails() {
  return cart
    .map((item) => {
      const product = findProductById(item.id);
      if (!product) return null;
      const unitPrice = product.promoPrice || product.price;
      const subtotal = unitPrice * item.qty;
      return { ...product, qty: item.qty, unitPrice, subtotal };
    })
    .filter(Boolean);
}

// ==========================
// KOMPONEN: CARD PRODUK
// ==========================
function createProductCard(
  product,
  { showPromoBadge = true, showBestSellerBadge = true } = {}
) {
  const card = document.createElement("article");
  card.className = "product-card";

  const imageWrapper = document.createElement("div");
  imageWrapper.className = "product-image-wrapper";

  const img = document.createElement("img");
  img.src = product.image;
  img.alt = product.name;
  imageWrapper.appendChild(img);

  const badges = document.createElement("div");
  badges.className = "product-badges";

  if (product.isPromo && showPromoBadge) {
    const promoBadge = document.createElement("span");
    promoBadge.className = "badge badge-promo";
    promoBadge.textContent = "Promo";
    badges.appendChild(promoBadge);
  }

  if (product.isBestSeller && showBestSellerBadge) {
    const bestBadge = document.createElement("span");
    bestBadge.className = "badge badge-bestseller";
    bestBadge.textContent = "Best Seller";
    badges.appendChild(bestBadge);
  }

  if (badges.children.length > 0) {
    imageWrapper.appendChild(badges);
  }

  const body = document.createElement("div");
  body.className = "product-body";

  const brand = document.createElement("span");
  brand.className = "product-brand";
  brand.textContent = product.brand;

  const name = document.createElement("h3");
  name.className = "product-name";
  name.textContent = product.name;

  const category = document.createElement("p");
  category.className = "product-category";
  category.textContent = product.category;

  const priceWrapper = document.createElement("div");
  priceWrapper.className = "product-price";

  const priceCurrent = document.createElement("span");
  priceCurrent.className = "product-price-current";
  priceCurrent.textContent = formatRupiah(
    product.promoPrice || product.price
  );
  priceWrapper.appendChild(priceCurrent);

  if (product.promoPrice) {
    const priceOld = document.createElement("span");
    priceOld.className = "product-price-old";
    priceOld.textContent = formatRupiah(product.price);
    priceWrapper.appendChild(priceOld);
  }

  const footer = document.createElement("div");
  footer.className = "product-footer";

  const btnDetail = document.createElement("a");
  btnDetail.href = "product-detail.html?id=" + product.id;
  btnDetail.className = "btn btn-ghost";
  btnDetail.textContent = "Detail";

  const btnCart = document.createElement("button");
  btnCart.type = "button";
  btnCart.className = "btn btn-primary";
  btnCart.textContent = "Add to Cart";

  btnCart.addEventListener("click", () => {
    addToCart(product.id, 1);
    alert(`"${product.name}" ditambahkan ke keranjang (simulasi).`);
  });

  footer.appendChild(btnDetail);
  footer.appendChild(btnCart);

  body.appendChild(brand);
  body.appendChild(name);
  body.appendChild(category);
  body.appendChild(priceWrapper);
  body.appendChild(footer);

  card.appendChild(imageWrapper);
  card.appendChild(body);

  return card;
}

// ==========================
// HOMEPAGE
// ==========================
function renderHomepageSections() {
  const promoContainer = document.getElementById("promo-products");
  const bestSellerContainer = document.getElementById("best-seller-products");

  if (promoContainer) {
    const promoProducts = products.filter((p) => p.isPromo);
    promoProducts.forEach((p) => {
      const card = createProductCard(p, {
        showPromoBadge: true,
        showBestSellerBadge: false,
      });
      promoContainer.appendChild(card);
    });
  }

  if (bestSellerContainer) {
    const bestSellerProducts = products.filter((p) => p.isBestSeller);
    bestSellerProducts.forEach((p) => {
      const card = createProductCard(p, {
        showPromoBadge: true,
        showBestSellerBadge: true,
      });
      bestSellerContainer.appendChild(card);
    });
  }
}

// ==========================
// SHOP PAGE
// ==========================
function renderShopPage() {
  const container = document.getElementById("shop-products");
  if (!container) return;

  const emptyMessage = document.getElementById("shop-empty-message");
  const searchInput = document.getElementById("search-input");
  const categoryFilter = document.getElementById("category-filter");
  const sortFilter = document.getElementById("sort-filter");

  const categories = Array.from(new Set(products.map((p) => p.category))).sort();
  categories.forEach((cat) => {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    categoryFilter.appendChild(opt);
  });

  let currentFiltered = [...products];

  function applyFilters() {
    const searchValue = searchInput.value.trim().toLowerCase();
    const categoryValue = categoryFilter.value;
    const sortValue = sortFilter.value;

    let result = [...products];

    if (categoryValue) {
      result = result.filter((p) => p.category === categoryValue);
    }

    if (searchValue) {
      result = result.filter((p) => {
        const text = (p.name + " " + p.brand).toLowerCase();
        return text.includes(searchValue);
      });
    }

    if (sortValue === "price-asc") {
      result.sort((a, b) => {
        const priceA = a.promoPrice || a.price;
        const priceB = b.promoPrice || b.price;
        return priceA - priceB;
      });
    } else if (sortValue === "price-desc") {
      result.sort((a, b) => {
        const priceA = a.promoPrice || a.price;
        const priceB = b.promoPrice || b.price;
        return priceB - priceA;
      });
    } else if (sortValue === "name-asc") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    currentFiltered = result;
    renderList();
  }

  function renderList() {
    container.innerHTML = "";

    if (currentFiltered.length === 0) {
      if (emptyMessage) emptyMessage.hidden = false;
      return;
    } else if (emptyMessage) {
      emptyMessage.hidden = true;
    }

    currentFiltered.forEach((p) => {
      const card = createProductCard(p, {
        showPromoBadge: true,
        showBestSellerBadge: true,
      });
      container.appendChild(card);
    });
  }

  searchInput.addEventListener("input", applyFilters);
  categoryFilter.addEventListener("change", applyFilters);
  sortFilter.addEventListener("change", applyFilters);

  applyFilters();
}

// ==========================
// PRODUCT DETAIL PAGE
// ==========================
function renderProductDetailPage() {
  const detailContainer = document.getElementById("product-detail");
  if (!detailContainer) return;

  const notFoundMsg = document.getElementById("product-not-found");
  const relatedContainer = document.getElementById("related-products");

  const id = getQueryParam("id");
  if (!id) {
    if (notFoundMsg) notFoundMsg.hidden = false;
    return;
  }

  const product = findProductById(id);
  if (!product) {
    if (notFoundMsg) notFoundMsg.hidden = false;
    return;
  }

  const descByCategory = {
    Harness:
      "Harness all-round yang nyaman dengan distribusi beban yang baik. Cocok untuk pemula hingga climber berpengalaman, baik di indoor climbing gym maupun tebing alam.",
    Helmet:
      "Helmet ringan dengan ventilasi baik untuk melindungi kepala dari benturan dan jatuhan batu. Desain ergonomis, tetap nyaman dipakai berjam-jam.",
    Shoes:
      "Sepatu panjat tebing dengan grip kuat dan bentuk yang mendukung presisi pijakan pada foothold kecil, ideal untuk sport climbing dan bouldering.",
    Rope:
      "Dynamic rope dengan diameter seimbang antara daya tahan dan kelincahan. Cocok untuk pemula yang mulai sport climbing maupun lead climbing.",
    "Belay Device":
      "Belay device serbaguna yang memberikan kontrol halus saat belay maupun rappel. Desain mendukung penggunaan dengan berbagai diameter rope.",
    Carabiner:
      "Carabiner screw-lock serbaguna yang dapat digunakan untuk anchor, belay, maupun kebutuhan rigging lainnya.",
    Quickdraw:
      "Quickdraw set berkualitas dengan gate yang mudah diklip dan body yang tahan lama, ideal untuk sport route dan project harian.",
    "Chalk & Accessories":
      "Paket chalk bag dan chalk untuk menjaga tangan tetap kering, membantu meningkatkan friksi pada hold.",
    Crashpad:
      "Crashpad boulder dengan bantalan tebal untuk meredam impact saat jatuh. Cocok untuk sesi bouldering outdoor.",
    Backpack:
      "Backpack ringkas untuk membawa perlengkapan climbing dan hiking harian, dengan kompartemen terorganisir.",
  };

  const description =
    descByCategory[product.category] ||
    "Peralatan panjat tebing berkualitas yang siap menemani berbagai aktivitas climbing kamu.";

  const usageByCategory = {
    Harness: "Indoor & Outdoor Climbing",
    Helmet: "Trad / Alpine / Sport",
    Shoes: "Bouldering & Sport",
    Rope: "Lead Climbing",
    "Belay Device": "Top-rope & Lead belay",
    Carabiner: "Anchor & rigging",
    Quickdraw: "Sport route",
    "Chalk & Accessories": "All climbing styles",
    Crashpad: "Outdoor bouldering",
    Backpack: "Daypack & approach",
  };

  const usage = usageByCategory[product.category] || "General Climbing";

  const weightByCategory = {
    Harness: "330–400 g",
    Helmet: "170–230 g",
    Shoes: "400–500 g/pasangan",
    Rope: "60 m · ±3.5 kg",
    "Belay Device": "70–90 g",
    Carabiner: "±65 g/buah",
    Quickdraw: "±100 g/set",
    "Chalk & Accessories": "Ringan",
    Crashpad: "±5–6 kg",
    Backpack: "±900 g",
  };

  const weight = weightByCategory[product.category] || "—";

  const certification =
    product.category === "Harness" ||
    product.category === "Helmet" ||
    product.category === "Rope"
      ? "CE / UIAA (simulasi)"
      : "—";

  detailContainer.innerHTML = "";

  const media = document.createElement("div");
  media.className = "product-detail-media";

  const imgWrapper = document.createElement("div");
  imgWrapper.className = "product-detail-image-wrapper";

  const img = document.createElement("img");
  img.src = product.image;
  img.alt = product.name;

  const badges = document.createElement("div");
  badges.className = "product-detail-badges";

  if (product.isPromo) {
    const promoBadge = document.createElement("span");
    promoBadge.className = "badge badge-promo";
    promoBadge.textContent = "Promo";
    badges.appendChild(promoBadge);
  }

  if (product.isBestSeller) {
    const bestBadge = document.createElement("span");
    bestBadge.className = "badge badge-bestseller";
    bestBadge.textContent = "Best Seller";
    badges.appendChild(bestBadge);
  }

  if (badges.children.length > 0) {
    imgWrapper.appendChild(badges);
  }
  imgWrapper.appendChild(img);
  media.appendChild(imgWrapper);

  const info = document.createElement("div");
  info.className = "product-detail-info";

  const brand = document.createElement("div");
  brand.className = "product-detail-brand";
  brand.textContent = product.brand;

  const title = document.createElement("h1");
  title.className = "product-detail-title";
  title.textContent = product.name;

  const category = document.createElement("p");
  category.className = "product-detail-category";
  category.textContent = product.category;

  const priceBlock = document.createElement("div");
  priceBlock.className = "product-detail-price-block";

  const priceCurrent = document.createElement("span");
  priceCurrent.className = "product-detail-price-current";
  priceCurrent.textContent = formatRupiah(
    product.promoPrice || product.price
  );
  priceBlock.appendChild(priceCurrent);

  if (product.promoPrice) {
    const priceOld = document.createElement("span");
    priceOld.className = "product-detail-price-old";
    priceOld.textContent = formatRupiah(product.price);
    priceBlock.appendChild(priceOld);
  }

  const tagline = document.createElement("div");
  tagline.className = "product-detail-tagline";
  tagline.textContent =
    "Ready stock · Garansi barang original · Cocok untuk pemula maupun pro";

  const desc = document.createElement("p");
  desc.className = "product-detail-description";
  desc.textContent = description;

  const metaGrid = document.createElement("div");
  metaGrid.className = "product-detail-meta";

  const chipUsage = document.createElement("div");
  chipUsage.className = "product-detail-chip";
  chipUsage.innerHTML = `<strong>Rekomendasi penggunaan</strong>${usage}`;

  const chipWeight = document.createElement("div");
  chipWeight.className = "product-detail-chip";
  chipWeight.innerHTML = `<strong>Perkiraan berat</strong>${weight}`;

  const chipCert = document.createElement("div");
  chipCert.className = "product-detail-chip";
  chipCert.innerHTML = `<strong>Sertifikasi</strong>${certification}`;

  metaGrid.appendChild(chipUsage);
  metaGrid.appendChild(chipWeight);
  metaGrid.appendChild(chipCert);

  const actions = document.createElement("div");
  actions.className = "product-detail-actions";

  const btnAddCart = document.createElement("button");
  btnAddCart.type = "button";
  btnAddCart.className = "btn btn-primary";
  btnAddCart.textContent = "Tambah ke Keranjang";
  btnAddCart.addEventListener("click", () => {
    addToCart(product.id, 1);
    alert(`"${product.name}" ditambahkan ke keranjang (simulasi).`);
  });

  const btnContact = document.createElement("a");
  btnContact.href = "contact.html";
  btnContact.className = "btn btn-ghost";
  btnContact.textContent = "Tanya Customer Service";

  actions.appendChild(btnAddCart);
  actions.appendChild(btnContact);

  const note = document.createElement("p");
  note.className = "product-detail-note";
  note.innerHTML =
    'Butuh bantuan pilih ukuran atau tipe gear? <span>Hubungi tim kami</span> untuk konsultasi gratis.';

  info.appendChild(brand);
  info.appendChild(title);
  info.appendChild(category);
  info.appendChild(priceBlock);
  info.appendChild(tagline);
  info.appendChild(desc);
  info.appendChild(metaGrid);
  info.appendChild(actions);
  info.appendChild(note);

  detailContainer.appendChild(media);
  detailContainer.appendChild(info);

  if (relatedContainer) {
    relatedContainer.innerHTML = "";
    const related = products
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 4);

    if (related.length === 0) {
      relatedContainer.parentElement.style.display = "none";
    } else {
      related.forEach((p) => {
        const card = createProductCard(p, {
          showPromoBadge: true,
          showBestSellerBadge: true,
        });
        relatedContainer.appendChild(card);
      });
    }
  }
}

// ==========================
// CART PAGE
// ==========================
function renderCartPage() {
  const layout = document.getElementById("cart-layout");
  const itemsContainer = document.getElementById("cart-items");
  const emptyMsg = document.getElementById("cart-empty-message");
  const totalSpan = document.getElementById("cart-summary-total");
  const countSpan = document.getElementById("cart-summary-count");
  const clearBtn = document.getElementById("cart-clear-btn");

  if (!layout || !itemsContainer) return;

  function refresh() {
    const detailed = getCartWithProductDetails();
    const isEmpty = detailed.length === 0;

    if (isEmpty) {
      layout.hidden = true;
      if (emptyMsg) emptyMsg.hidden = false;
      updateCartCount();
      return;
    } else {
      layout.hidden = false;
      if (emptyMsg) emptyMsg.hidden = true;
    }

    itemsContainer.innerHTML = "";
    let total = 0;
    let count = 0;

    detailed.forEach((item) => {
      total += item.subtotal;
      count += item.qty;

      const row = document.createElement("div");
      row.className = "cart-item-row";

      const main = document.createElement("div");
      main.className = "cart-item-main";

      const thumb = document.createElement("div");
      thumb.className = "cart-item-thumb";
      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.name;
      thumb.appendChild(img);

      const text = document.createElement("div");
      const name = document.createElement("p");
      name.className = "cart-item-name";
      name.textContent = item.name;

      const brand = document.createElement("span");
      brand.className = "cart-item-brand";
      brand.textContent = item.brand;

      text.appendChild(name);
      text.appendChild(brand);

      main.appendChild(thumb);
      main.appendChild(text);

      const price = document.createElement("div");
      price.className = "cart-item-price";
      price.textContent = formatRupiah(item.unitPrice);

      const qtyWrapper = document.createElement("div");
      qtyWrapper.className = "cart-item-qty";

      const btnMinus = document.createElement("button");
      btnMinus.type = "button";
      btnMinus.className = "cart-qty-btn";
      btnMinus.textContent = "−";

      const qtyValue = document.createElement("span");
      qtyValue.className = "cart-qty-value";
      qtyValue.textContent = item.qty;

      const btnPlus = document.createElement("button");
      btnPlus.type = "button";
      btnPlus.className = "cart-qty-btn";
      btnPlus.textContent = "+";

      btnMinus.addEventListener("click", () => {
        setCartQty(item.id, item.qty - 1);
        refresh();
      });

      btnPlus.addEventListener("click", () => {
        setCartQty(item.id, item.qty + 1);
        refresh();
      });

      qtyWrapper.appendChild(btnMinus);
      qtyWrapper.appendChild(qtyValue);
      qtyWrapper.appendChild(btnPlus);

      const subtotal = document.createElement("div");
      subtotal.className = "cart-item-subtotal";
      subtotal.textContent = formatRupiah(item.subtotal);

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "cart-item-remove";
      removeBtn.textContent = "Hapus";
      removeBtn.addEventListener("click", () => {
        removeFromCart(item.id);
        refresh();
      });

      row.appendChild(main);
      row.appendChild(price);
      row.appendChild(qtyWrapper);
      row.appendChild(subtotal);
      row.appendChild(removeBtn);

      itemsContainer.appendChild(row);
    });

    if (totalSpan) totalSpan.textContent = formatRupiah(total);
    if (countSpan) countSpan.textContent = count.toString();
    updateCartCount();
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      if (confirm("Hapus semua item di keranjang?")) {
        clearCart();
        refresh();
      }
    });
  }

  refresh();
}

// ==========================
// CHECKOUT PAGE
// ==========================
function renderCheckoutPage() {
  const layout = document.getElementById("checkout-layout");
  const emptyMsg = document.getElementById("checkout-empty-message");
  const itemsContainer = document.getElementById("checkout-items");
  const totalSpan = document.getElementById("checkout-summary-total");
  const countSpan = document.getElementById("checkout-summary-count");
  const form = document.getElementById("checkout-form");

  if (!layout || !itemsContainer || !form) return;

  const detailed = getCartWithProductDetails();
  const isEmpty = detailed.length === 0;

  if (isEmpty) {
    layout.hidden = true;
    if (emptyMsg) emptyMsg.hidden = false;
    return;
  } else {
    layout.hidden = false;
    if (emptyMsg) emptyMsg.hidden = true;
  }

  itemsContainer.innerHTML = "";
  let total = 0;
  let count = 0;

  detailed.forEach((item) => {
    total += item.subtotal;
    count += item.qty;

    const row = document.createElement("div");
    row.className = "checkout-item";

    const left = document.createElement("span");
    left.textContent = `${item.name} × ${item.qty}`;

    const right = document.createElement("span");
    right.textContent = formatRupiah(item.subtotal);

    row.appendChild(left);
    row.appendChild(right);
    itemsContainer.appendChild(row);
  });

  if (totalSpan) totalSpan.textContent = formatRupiah(total);
  if (countSpan) countSpan.textContent = count.toString();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert(
      "Simulasi: pesanan berhasil dibuat.\n\nDi versi produksi, data ini akan terkirim ke server."
    );
    clearCart();
    window.location.href = "index.html";
  });
}

// ==========================
// INIT
// ==========================
document.addEventListener("DOMContentLoaded", () => {
  loadCart();
  updateCartCount();

  // klik ikon cart ke cart.html
  document.querySelectorAll(".cart-icon").forEach((el) => {
    el.addEventListener("click", () => {
      window.location.href = "cart.html";
    });
  });

  renderHomepageSections();
  renderShopPage();
  renderProductDetailPage();
  renderCartPage();
  renderCheckoutPage();
});
