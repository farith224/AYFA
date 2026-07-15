import { useMemo, useRef, useState } from "react";
import { ArrowLeft, ImagePlus, PackagePlus, Trash2, Upload } from "lucide-react";
import { categories, type Category, type Product } from "./data/products";
import { getAdminProducts, isSafeProductImage, saveAdminProducts } from "./data/catalog";

type ProductForm = {
  name: string; category: Category; price: string; color: string;
  sizes: string; stock: string; description: string; badge: string; imageUrl: string;
};

const initialForm: ProductForm = {
  name: "", category: "Sets", price: "", color: "", sizes: "2-3Y, 3-4Y",
  stock: "0", description: "", badge: "", imageUrl: "",
};

const currency = (value: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);

export default function AdminPanel() {
  const [form, setForm] = useState<ProductForm>(initialForm);
  const [items, setItems] = useState<Product[]>(getAdminProducts);
  const [notice, setNotice] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);
  const canSave = Boolean(form.name.trim() && Number(form.price) > 0 && form.color.trim() && form.imageUrl);
  const inventory = useMemo(() => items.reduce((sum, product) => sum + product.stock, 0), [items]);

  const update = <K extends keyof ProductForm>(key: K, value: ProductForm[K]) => setForm((current) => ({ ...current, [key]: value }));

  const choosePhoto = (file?: File) => {
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) return setNotice("Please choose a PNG, JPG, or WEBP image.");
    if (file.size > 2 * 1024 * 1024) return setNotice("Please use an image smaller than 2 MB.");
    const reader = new FileReader();
    reader.onload = () => {
      const imageUrl = String(reader.result);
      if (!isSafeProductImage(imageUrl)) return setNotice("That image could not be safely processed.");
      update("imageUrl", imageUrl); setNotice("");
    };
    reader.readAsDataURL(file);
  };

  const publish = (event: React.FormEvent) => {
    event.preventDefault();
    if (!canSave) return setNotice("Add the required product details and a photo before publishing.");
    const product: Product = {
      id: `${form.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}-${Date.now()}`,
      name: form.name.trim(), category: form.category, price: Number(form.price),
      color: form.color.trim(),
      sizes: form.sizes.split(",").map((size) => size.trim()).filter(Boolean), stock: Number(form.stock) || 0,
      description: form.description.trim(), badge: form.badge.trim() || undefined, imagePosition: "center", imageUrl: form.imageUrl,
      rating: 0, reviews: 0,
    };
    const next = [product, ...items];
    saveAdminProducts(next); setItems(next); setForm(initialForm); setNotice("Product published. It is now visible in the storefront.");
  };

  const remove = (id: string) => {
    const next = items.filter((item) => item.id !== id);
    saveAdminProducts(next); setItems(next);
  };

  return <main className="admin-page">
    <header className="admin-header">
      <a href="/" className="admin-back"><ArrowLeft size={17} /> View storefront</a>
      <span>AYFA</span>
      <p>Catalog admin</p>
    </header>
    <section className="admin-intro">
      <p className="eyebrow">Product management</p>
      <h1>Publish your next piece.</h1>
      <p>Upload a product photo, add details, and publish it to the AYFA storefront.</p>
      <div className="admin-stats"><span><strong>{items.length}</strong> Published products</span><span><strong>{inventory}</strong> Units in stock</span></div>
    </section>
    <section className="admin-content">
      <form className="product-form" onSubmit={publish}>
        <div className="form-heading"><PackagePlus size={20} /><div><h2>Add product</h2><p>Fields marked * are required.</p></div></div>
        <label className="photo-upload" onDragOver={(event) => event.preventDefault()} onDrop={(event) => { event.preventDefault(); choosePhoto(event.dataTransfer.files[0]); }}>
          {form.imageUrl ? <img src={form.imageUrl} alt="Product upload preview" /> : <><ImagePlus size={28} /><strong>Upload product photo *</strong><span>PNG, JPG or WEBP — max 2 MB</span></>}
          <input ref={fileInput} type="file" accept="image/png,image/jpeg,image/webp" onChange={(event) => choosePhoto(event.target.files?.[0])} />
          {form.imageUrl && <button type="button" onClick={(event) => { event.preventDefault(); update("imageUrl", ""); }}>Replace photo</button>}
        </label>
        <div className="form-grid">
          <label>Product name *<input value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="e.g. Soft Cotton Co-Ord" /></label>
          <label>Category *<select value={form.category} onChange={(e) => update("category", e.target.value as Category)}>{categories.map((category) => <option key={category}>{category}</option>)}</select></label>
          <label>Price (₹) *<input type="number" min="1" value={form.price} onChange={(e) => update("price", e.target.value)} /></label>
          <label>Colour *<input value={form.color} onChange={(e) => update("color", e.target.value)} placeholder="e.g. Sage green" /></label>
          <label>Stock quantity<input type="number" min="0" value={form.stock} onChange={(e) => update("stock", e.target.value)} /></label>
          <label className="wide">Sizes (comma separated)<input value={form.sizes} onChange={(e) => update("sizes", e.target.value)} placeholder="1-2Y, 2-3Y, 3-4Y" /></label>
          <label className="wide">Description<textarea value={form.description} onChange={(e) => update("description", e.target.value)} rows={3} placeholder="A short product description" /></label>
          <label>Badge<input value={form.badge} onChange={(e) => update("badge", e.target.value)} placeholder="e.g. New arrival" /></label>
        </div>
        {notice && <p className="admin-notice">{notice}</p>}
        <button className="admin-submit" type="submit"><Upload size={17} /> Publish product</button>
      </form>
      <aside className="catalog-list"><div className="form-heading"><div><h2>Your uploads</h2><p>Only items added from this admin panel appear here.</p></div></div>
        {items.length === 0 ? <p className="empty-admin">Your uploaded products will appear here.</p> : items.map((product) => <article key={product.id}><img src={product.imageUrl} alt="" /><div><strong>{product.name}</strong><span>{product.category} · {currency(product.price)}</span><small>{product.stock} in stock</small></div><button onClick={() => remove(product.id)} aria-label={`Delete ${product.name}`}><Trash2 size={17} /></button></article>)}
      </aside>
    </section>
  </main>;
}
