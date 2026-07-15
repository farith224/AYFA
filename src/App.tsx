import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Award,
  Check,
  Heart,
  Mail,
  MapPin,
  Menu,
  Minus,
  Phone,
  Plus,
  RotateCcw,
  Search,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  X,
} from "lucide-react";
import { categories, type Category, type Product } from "./data/products";
import { getCatalog } from "./data/catalog";
import { useShopStore } from "./store/useShopStore";

const formatPrice = (value: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(
    value,
  );

function ProductVisual({ position, label, imageUrl }: { position: string; label: string; imageUrl?: string }) {
  return (
    <div
      className="product-visual"
      role="img"
      aria-label={label}
      style={{ backgroundPosition: position, ...(imageUrl ? { backgroundImage: `url(${imageUrl})`, backgroundSize: "cover" } : {}) }}
    />
  );
}

function scrollToShop() {
  document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function Header({ onSearch, onWishlist }: { onSearch: () => void; onWishlist: () => void }) {
  const cartCount = useShopStore((state) => state.cart.reduce((sum, line) => sum + line.quantity, 0));
  const wishlistCount = useShopStore((state) => state.wishlist.length);
  const setCartOpen = useShopStore((state) => state.setCartOpen);
  const [menuOpen, setMenuOpen] = useState(false);
  const goTo = (target: string) => { setMenuOpen(false); document.querySelector(target)?.scrollIntoView({ behavior: "smooth" }); };

  return (
    <header className="site-header">
      <div className="ticker">
        <span>Premium kidswear essentials</span>
        <span>Made for everyday movement</span>
      </div>
      <nav className="nav-shell" aria-label="Primary">
        <div className="nav-links">
          <a href="#men">Men</a>
          <a href="#women">Women</a>
          <a href="#boys">Boys</a>
          <a href="#girls">Girls</a>
          <a href="#value">Value Pack</a>
        </div>
        <a href="#home" className="brand-mark" aria-label="AYFA home">
          AYFA
        </a>
        <div className="nav-links nav-secondary">
          <a href="#story">About</a>
          <a href="#privacy">Privacy</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="nav-actions">
          <button onClick={onSearch} aria-label="Search products">
            <Search size={18} />
          </button>
          <button onClick={onWishlist} aria-label={`${wishlistCount} wishlist items`}>
            <Heart size={18} />
          </button>
          <button onClick={() => setCartOpen(true)} aria-label={`${cartCount} cart items`}>
            <ShoppingBag size={18} />
            {cartCount > 0 && <span>{cartCount}</span>}
          </button>
          <button className="mobile-menu" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>
      {menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">
        {[['Shop', '#shop'], ['About', '#story'], ['Gallery', '#gallery'], ['Contact', '#contact'], ['Privacy', '#privacy']].map(([label, target]) => <button key={target} onClick={() => goTo(target)}>{label}</button>)}
      </nav>}
      <div className="mega-nav" aria-label="Product categories">
        {[
          ["Kids Outerwear", "T-Shirts", "Co-Ord Sets", "Shorts"],
          ["Topwear", "Oversized Tees", "Drop Shoulder", "Graphic Tees"],
          ["Essentials", "Value Packs", "Soft Shorts", "Accessories"],
        ].map(([title, ...items]) => (
          <div key={title}>
            <strong>{title}</strong>
            {items.map((item) => (
              <a href="#shop" key={item}>
                {item}
              </a>
            ))}
          </div>
        ))}
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <motion.div
        className="hero-copy"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <p className="eyebrow">New mini essentials</p>
        <h1>Premium kidswear made for everyday motion.</h1>
        <p>
          AYFA blends oversized comfort, clean embroidery, and street-luxe details for little wardrobes
          that feel calm, cool, and beautifully wearable.
        </p>
        <div className="hero-actions">
          <a href="#shop" className="primary-button">
            Shop collection <ArrowRight size={16} />
          </a>
          <a href="#story" className="ghost-button">
            Our story
          </a>
        </div>
      </motion.div>
      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.1 }}
      >
        <ProductVisual position="left top" label="AYFA grey kidswear co-ord product look" />
      </motion.div>
    </section>
  );
}

function TrustBar() {
  const items = [
    { icon: Truck, title: "Fast delivery", text: "Quick and safe delivery" },
    { icon: RotateCcw, title: "Easy returns", text: "Simple exchange support" },
    { icon: ShieldCheck, title: "Secure payment", text: "Protected checkout" },
    { icon: Award, title: "Quality assured", text: "Checked before dispatch" },
  ];

  return (
    <section className="trust-bar" aria-label="Store guarantees">
      {items.map(({ icon: Icon, title, text }) => (
        <div key={title}>
          <Icon size={22} />
          <span>
            <strong>{title}</strong>
            {text}
          </span>
        </div>
      ))}
    </section>
  );
}

function ShopByCategory() {
  const blocks = [
    { id: "men", title: "Men", text: "Relaxed essentials for everyday pairing", position: "right top" },
    { id: "women", title: "Women", text: "Soft neutral layers and lounge sets", position: "left bottom" },
    { id: "boys", title: "Boys", text: "Drop-shoulder tees and co-ord sets", position: "left top" },
    { id: "girls", title: "Girls", text: "Blush sets, shorts, and playful basics", position: "left bottom" },
  ];

  return (
    <section className="shop-by-category" aria-labelledby="category-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Shop by category</p>
          <h2 id="category-title">Built around the way families browse.</h2>
        </div>
        <a href="#shop" className="text-link">
          View all products <ArrowRight size={15} />
        </a>
      </div>
      <div className="category-cards">
        {blocks.map((block) => (
          <a href="#shop" id={block.id} className="category-card" key={block.title}>
            <ProductVisual position={block.position} label={`${block.title} category`} />
            <span>{block.title}</span>
            <p>{block.text}</p>
          </a>
        ))}
      </div>
    </section>
  );
}

function ShopSection({ catalog, query, onQueryChange, wishlistOnly, onWishlistOnlyChange }: { catalog: Product[]; query: string; onQueryChange: (query: string) => void; wishlistOnly: boolean; onWishlistOnlyChange: (show: boolean) => void }) {
  const [category, setCategory] = useState<Category | "All">("All");
  const [sort, setSort] = useState("featured");
  const [quickView, setQuickView] = useState<Product | null>(null);
  const wishlist = useShopStore((state) => state.wishlist);

  const filtered = useMemo(() => {
    const result = catalog.filter((product) => {
      const matchesCategory = category === "All" || product.category === category;
      const matchesQuery = `${product.name} ${product.color} ${product.category}`
        .toLowerCase()
        .includes(query.toLowerCase());
      return matchesCategory && matchesQuery && (!wishlistOnly || wishlist.includes(product.id));
    });

    return [...result].sort((a, b) => {
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;
      return Number(Boolean(b.badge)) - Number(Boolean(a.badge));
    });
  }, [catalog, category, query, sort, wishlist, wishlistOnly]);

  return (
    <section className="shop-section" id="shop">
      <div className="section-heading">
        <p className="eyebrow">Shop AYFA</p>
        <h2>Small fits. Strong style.</h2>
      </div>
      <div className="shop-controls">
        <label className="search-field">
          <Search size={17} />
          <input value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder="Search products" />
        </label>
        <div className="chips" aria-label="Category filter">
          {(["All", ...categories] as const).map((item) => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => { setCategory(item); onWishlistOnlyChange(false); }}
            >
              {item}
            </button>
          ))}
        </div>
        <button className={`wishlist-filter ${wishlistOnly ? "active" : ""}`} onClick={() => onWishlistOnlyChange(!wishlistOnly)}><Heart size={15} /> Wishlist</button>
        <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort products">
          <option value="featured">Featured</option>
          <option value="rating">Top rated</option>
          <option value="price-low">Price: low to high</option>
          <option value="price-high">Price: high to low</option>
        </select>
      </div>
      <div className="product-grid">
        {filtered.map((product, index) => (
          <ProductCard product={product} key={product.id} onQuickView={setQuickView} index={index} />
        ))}
      </div>
      {filtered.length === 0 && <p className="shop-empty">No products match this view yet.</p>}
      <QuickView product={quickView} onClose={() => setQuickView(null)} />
    </section>
  );
}

function ProductCard({
  product,
  onQuickView,
  index,
}: {
  product: Product;
  onQuickView: (product: Product) => void;
  index: number;
}) {
  const addToCart = useShopStore((state) => state.addToCart);
  const toggleWishlist = useShopStore((state) => state.toggleWishlist);
  const wishlist = useShopStore((state) => state.wishlist);
  const liked = wishlist.includes(product.id);

  return (
    <motion.article
      className="product-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45, delay: index * 0.04 }}
    >
      <button
        className={`wish-button ${liked ? "active" : ""}`}
        onClick={() => toggleWishlist(product.id)}
        aria-label={liked ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
      >
        <Heart size={17} />
      </button>
      {product.badge && <span className="badge">{product.badge}</span>}
      <button className="image-button" onClick={() => onQuickView(product)}>
        <ProductVisual position={product.imagePosition} label={product.name} imageUrl={product.imageUrl} />
      </button>
      <div className="product-info">
        <div>
          <h3>{product.name}</h3>
          <p>{product.color}</p>
        </div>
        <div className="price-row">
          <strong>{formatPrice(product.price)}</strong>
        </div>
        <div className="rating">
          <Star size={14} fill="currentColor" />
          {product.rating} <span>({product.reviews})</span>
        </div>
        <button className="cart-button" onClick={() => addToCart(product)}>
          Add to cart
        </button>
      </div>
    </motion.article>
  );
}

function QuickView({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const [selectedSize, setSelectedSize] = useState("");
  const addToCart = useShopStore((state) => state.addToCart);

  return (
    <AnimatePresence>
      {product && (
        <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.dialog
            className="quick-view"
            open
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
          >
            <button className="close-button" onClick={onClose} aria-label="Close quick view">
              <X size={18} />
            </button>
            <ProductVisual position={product.imagePosition} label={product.name} imageUrl={product.imageUrl} />
            <div>
              <p className="eyebrow">{product.category}</p>
              <h2>{product.name}</h2>
              <p>{product.description}</p>
              <strong className="quick-price">{formatPrice(product.price)}</strong>
              <div className="size-grid">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    className={(selectedSize || product.sizes[0]) === size ? "active" : ""}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
              <button
                className="primary-button full"
                onClick={() => {
                  addToCart(product, selectedSize || product.sizes[0]);
                  onClose();
                }}
              >
                Add to cart <ShoppingBag size={16} />
              </button>
            </div>
          </motion.dialog>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function CartDrawer() {
  const { cart, cartOpen, setCartOpen, updateQuantity } = useShopStore();
  const subtotal = cart.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  const tax = Math.round(subtotal * 0.05);
  const shipping = subtotal === 0 ? 0 : 99;
  const orderText = cart.length ? `Hello AYFA, I would like to order: ${cart.map((line) => `${line.quantity}× ${line.product.name} (${line.size})`).join(", ")}. Total: ${formatPrice(subtotal + tax + shipping)}.` : "Hello AYFA, I would like help choosing a product.";

  return (
    <AnimatePresence>
      {cartOpen && (
        <motion.aside className="cart-drawer" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}>
          <div className="drawer-head">
            <h2>Your bag</h2>
            <button onClick={() => setCartOpen(false)} aria-label="Close cart">
              <X size={18} />
            </button>
          </div>
          <div className="cart-lines">
            {cart.length === 0 ? (
              <p className="empty-cart">Your AYFA bag is waiting.</p>
            ) : (
              cart.map((line) => (
                <div className="cart-line" key={`${line.product.id}-${line.size}`}>
                  <ProductVisual position={line.product.imagePosition} label={line.product.name} imageUrl={line.product.imageUrl} />
                  <div>
                    <strong>{line.product.name}</strong>
                    <span>{line.size}</span>
                    <div className="quantity">
                      <button onClick={() => updateQuantity(line.product.id, line.quantity - 1)} aria-label="Decrease">
                        <Minus size={14} />
                      </button>
                      {line.quantity}
                      <button onClick={() => updateQuantity(line.product.id, line.quantity + 1)} aria-label="Increase">
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                  <strong>{formatPrice(line.product.price * line.quantity)}</strong>
                </div>
              ))
            )}
          </div>
          <div className="summary">
            <span>Subtotal <strong>{formatPrice(subtotal)}</strong></span>
            <span>Tax <strong>{formatPrice(tax)}</strong></span>
            <span>Shipping <strong>{formatPrice(shipping)}</strong></span>
            <span className="total">Total <strong>{formatPrice(subtotal + tax + shipping)}</strong></span>
            <a className="primary-button full" href={`https://wa.me/918610809335?text=${encodeURIComponent(orderText)}`} target="_blank" rel="noreferrer">Order on WhatsApp</a>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

function EditorialSections() {
  return (
    <>
      <section className="category-strip" id="new">
        {[
          ["Mini Sets", "Ready-to-wear co-ords"],
          ["Oversized Tees", "Soft cotton silhouettes"],
          ["Shorts", "Contrast piping essentials"],
        ].map(([title, text]) => (
          <a href="#shop" key={title}>
            <span>{title}</span>
            {text}
            <ArrowRight size={16} />
          </a>
        ))}
      </section>
      <section className="collection-feature" id="value">
        <div>
          <p className="eyebrow">#Tee Time</p>
          <h2>Comfort cotton sets that hold up to repeat wear.</h2>
          <p>
            Inspired by practical catalog shopping, AYFA keeps the collection easy to scan: clear
            categories, visible pricing, simple product cards, and pieces that move from playtime to outings.
          </p>
          <a href="#shop" className="primary-button">
            Explore collection <ArrowRight size={16} />
          </a>
        </div>
        <ProductVisual position="right top" label="AYFA graphite product look" />
      </section>
      <section className="story" id="story">
        <div>
          <p className="eyebrow">About AYFA</p>
          <h2>Quiet luxury for loud little lives.</h2>
          <p>
            AYFA is built around comfort-first pieces that still photograph beautifully: premium cotton,
            neutral palettes, embroidered marks, and easy fits parents can reach for every week.
          </p>
          <a href="#shop" className="ghost-button dark">
            Explore best sellers
          </a>
        </div>
        <ProductVisual position="left bottom" label="AYFA blush product look" />
      </section>
      <section className="quality-proof">
        <div className="customer-score">
          <span>4.9</span>
          <strong>Happy customers</strong>
          <p>392 verified-style reviews across AYFA launch pieces.</p>
        </div>
        <div className="quality-grid">
          {[
            ["Diverse selection", "Co-ords, tees, shorts, and gifting essentials organized by age and need."],
            ["Quality assurance", "Fabric feel, stitching, trims, and embroidery are checked before dispatch."],
            ["Customer-centric experience", "Clear sizing, simple checkout, support links, and easy order follow-up."],
          ].map(([title, text]) => (
            <article key={title}>
              <Check size={20} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="gallery" id="gallery">
        <div className="section-heading">
          <p className="eyebrow">Gallery</p>
          <h2>Designed for movement, gifting, and every little outing.</h2>
        </div>
        <div className="gallery-grid">
          <ProductVisual position="left top" label="AYFA grey set" />
          <ProductVisual position="right top" label="AYFA graphite set" />
          <ProductVisual position="left bottom" label="AYFA pink set" />
          <ProductVisual position="right bottom" label="AYFA flatlay kit" />
        </div>
      </section>
    </>
  );
}

function PrivacyPolicy() {
  const sections = [
    [
      "Information we collect",
      "When customers browse or shop with AYFA, we may collect device details, browser data, IP address, cookies, viewed products, referral sources, and checkout details such as name, email, phone, billing address, shipping address, and payment confirmation data.",
    ],
    [
      "How we use it",
      "We use order information to process purchases, arrange delivery, send invoices or order updates, support returns, and reduce fraud risk.",
    ],
    [
      "Cookies and analytics",
      "Cookies, log files, pixels, and analytics tools may help us understand storefront performance, popular categories, and campaign results. Customers can manage cookies through their browser settings.",
    ],
    [
      "Sharing and payments",
      "AYFA only shares data with service providers needed for storefront operations, such as payment processors, shipping partners, analytics tools, fraud screening, and legal compliance. Payment success must be verified on the backend before an order is marked paid.",
    ],
    [
      "Security and retention",
      "We use access controls, secure transport, validation, and limited internal access to protect customer data. Order records are retained for business, tax, support, and legal reasons unless deletion is requested where permitted.",
    ],
    [
      "Contact and updates",
      "This policy may be updated as AYFA adds features or service providers. Privacy questions, access requests, or complaints can be sent to care@ayfa.in or +91 86108 09335.",
    ],
  ];

  return (
    <section className="privacy-policy" id="privacy">
      <div className="policy-intro">
        <p className="eyebrow">Privacy Policy</p>
        <h2>Clear handling of customer and order data.</h2>
        <p>
          This AYFA policy is written for the planned ecommerce flow and follows common Indian
          apparel-store policy topics: browsing data, order data, cookies, marketing, payment
          verification, security, retention, and contact.
        </p>
      </div>
      <div className="policy-list">
        {sections.map(([title, text], index) => (
          <article key={title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer id="contact">
      <div>
        <h2>AYFA</h2>
        <p>Premium kidswear essentials, designed in a calm palette and made for repeat wear.</p>
        <div className="contact-lines">
          <span><MapPin size={16} /> Tirupur, Tamil Nadu, India</span>
          <span><Mail size={16} /> care@ayfa.in</span>
          <a href="tel:+918610809335"><Phone size={16} /> +91 86108 09335</a>
        </div>
      </div>
      <div className="footer-links">
        <strong>Shop Now</strong>
        <a href="#men">Men</a>
        <a href="#women">Women</a>
        <a href="#boys">Boys</a>
        <a href="#girls">Girls</a>
      </div>
      <div className="footer-links">
        <strong>Quick Links</strong>
        <a href="#privacy">Privacy Policy</a>
        <a href="#shop">Return Policy</a>
        <a href="#shop">Shipping Policy</a>
        <a href="#shop">Terms and Conditions</a>
      </div>
      <form onSubmit={(event) => { event.preventDefault(); if (email) setSubscribed(true); }}>
        <label htmlFor="email">Join the style list</label>
        <div>
          <input id="email" type="email" value={email} onChange={(event) => { setEmail(event.target.value); setSubscribed(false); }} placeholder="Email address" required />
          <button type="submit" aria-label="Subscribe">
            <ArrowRight size={17} />
          </button>
        </div>
        {subscribed && <p className="subscribe-success">Thanks — you’re on the list.</p>}
      </form>
    </footer>
  );
}

export default function App() {
  const [catalog] = useState(getCatalog);
  const [shopQuery, setShopQuery] = useState("");
  const [wishlistOnly, setWishlistOnly] = useState(false);
  const focusSearch = () => { setWishlistOnly(false); scrollToShop(); window.setTimeout(() => document.querySelector<HTMLInputElement>(".search-field input")?.focus(), 450); };
  const showWishlist = () => { setWishlistOnly(true); scrollToShop(); };
  useEffect(() => {
    document.title = "AYFA | Premium Kidswear Store";
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", "AYFA Premium Kidswear");
    document.querySelector('meta[property="og:image"]')?.setAttribute("content", "/products/ayfa-kidswear-catalog.png");
  }, []);

  return (
    <>
      <Header onSearch={focusSearch} onWishlist={showWishlist} />
      <main>
        <Hero />
        <TrustBar />
        <ShopByCategory />
        <EditorialSections />
        <ShopSection catalog={catalog} query={shopQuery} onQueryChange={setShopQuery} wishlistOnly={wishlistOnly} onWishlistOnlyChange={setWishlistOnly} />
        <PrivacyPolicy />
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
