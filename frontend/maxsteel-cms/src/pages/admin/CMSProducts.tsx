import { useEffect, useState } from "react";
import { Plus, Edit2, Trash2, Search, Sparkles, X } from "lucide-react";
import toast from "react-hot-toast";
import { productsAPI, aiAPI, type Product } from "../../api/client";
import {
  PageHeader, Button, Table, StatusBadge, Input, Textarea, Select,
  Modal, LoadingSpinner,
} from "../../components/ui/index";
import { formatDate } from "../../lib/utils";

const CATEGORIES = ["Healthcare", "Institutional", "Hospitality", "Commercial", "Laboratory", "Workshop"];
const EMPTY: Partial<Product> = {
  name: "", category: "Healthcare", image: "", description: "",
  specs: [], moq: 10, leadTimeWeeks: 4, inStock: true, featured: false,
};

export default function CMSProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [editing, setEditing] = useState<Partial<Product>>(EMPTY);
  const [isEdit, setIsEdit] = useState(false);
  const [specsInput, setSpecsInput] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    const params: Record<string, string> = {};
    if (filterCat !== "All") params.category = filterCat;
    if (search) params.search = search;
    const r = await productsAPI.list(params);
    setProducts(r.data);
    setLoading(false);
  }

  useEffect(() => { load(); }, [search, filterCat]);

  function openCreate() {
    setEditing(EMPTY);
    setSpecsInput("");
    setIsEdit(false);
    setModalOpen(true);
  }

  function openEdit(p: Product) {
    setEditing({ ...p });
    setSpecsInput(p.specs.join("\n"));
    setIsEdit(true);
    setModalOpen(true);
  }

  async function handleSave() {
    if (!editing.name || !editing.category || !editing.description) {
      toast.error("Name, category and description are required");
      return;
    }
    setSaving(true);
    const payload = {
      ...editing,
      specs: specsInput.split("\n").map(s => s.trim()).filter(Boolean),
    };
    try {
      if (isEdit && editing.id) {
        await productsAPI.update(editing.id, payload);
        toast.success("Product updated");
      } else {
        await productsAPI.create(payload);
        toast.success("Product created");
      }
      setModalOpen(false);
      load();
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Failed to save");
    }
    setSaving(false);
  }

  async function handleDelete() {
    if (!deleteId) return;
    try {
      await productsAPI.delete(deleteId);
      toast.success("Product deleted");
      setDeleteId(null);
      load();
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Failed to delete");
    }
  }

  async function handleAIDescription() {
    if (!editing.name || !editing.category) {
      toast.error("Enter product name and category first");
      return;
    }
    setAiLoading(true);
    try {
      const r = await aiAPI.generateDescription({
        name: editing.name,
        category: editing.category,
        specs: specsInput.split("\n").filter(Boolean),
      });
      setEditing(prev => ({ ...prev, description: r.description }));
      toast.success("AI description generated");
    } catch {
      toast.error("AI unavailable");
    }
    setAiLoading(false);
  }

  return (
    <div>
      <PageHeader title="Products" subtitle={`${products.length} products total`}>
        <Button onClick={openCreate}><Plus size={14} /> Add Product</Button>
      </PageHeader>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full pl-9 pr-4 py-2.5 border border-gray-200 text-sm outline-none focus:border-[#00e3fd]"
          />
        </div>
        <select
          value={filterCat}
          onChange={e => setFilterCat(e.target.value)}
          className="border border-gray-200 text-sm px-3 py-2.5 outline-none focus:border-[#00e3fd]"
        >
          <option value="All">All Categories</option>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
      </div>

      {loading ? <LoadingSpinner /> : (
        <Table
          headers={["Product", "Category", "Stock", "MOQ", "Lead Time", "Featured", "Updated", "Actions"]}
          empty={products.length === 0}
        >
          {products.map(p => (
            <tr key={p.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-5 py-4">
                <div className="flex items-center gap-3">
                  {p.image && <img src={p.image} alt={p.name} className="w-10 h-10 object-cover grayscale" />}
                  <p className="font-bold text-sm text-gray-900">{p.name}</p>
                </div>
              </td>
              <td className="px-5 py-4">
                <span className="text-[10px] font-mono uppercase tracking-widest bg-gray-100 px-2 py-1">{p.category}</span>
              </td>
              <td className="px-5 py-4"><StatusBadge status={p.inStock ? "active" : "inactive"} /></td>
              <td className="px-5 py-4 font-mono text-sm">{p.moq}</td>
              <td className="px-5 py-4 font-mono text-sm">{p.leadTimeWeeks}w</td>
              <td className="px-5 py-4">
                {p.featured ? <span className="text-[#006875] font-bold text-xs">✦ Yes</span> : <span className="text-gray-400 text-xs">No</span>}
              </td>
              <td className="px-5 py-4 text-xs text-gray-400 font-mono">{formatDate(p.updatedAt)}</td>
              <td className="px-5 py-4">
                <div className="flex gap-2">
                  <button onClick={() => openEdit(p)} className="p-1.5 hover:text-[#006875] text-gray-400 transition-colors"><Edit2 size={15} /></button>
                  <button onClick={() => setDeleteId(p.id)} className="p-1.5 hover:text-red-500 text-gray-400 transition-colors"><Trash2 size={15} /></button>
                </div>
              </td>
            </tr>
          ))}
        </Table>
      )}

      {/* Create/Edit Modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={isEdit ? "Edit Product" : "Add New Product"}>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Product Name" value={editing.name || ""} onChange={e => setEditing(p => ({ ...p, name: e.target.value }))} placeholder="MaxSteel Hospital Bed" />
            <Select label="Category" value={editing.category || ""} onChange={e => setEditing(p => ({ ...p, category: e.target.value }))}>
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </Select>
          </div>

          <Input label="Image URL" value={editing.image || ""} onChange={e => setEditing(p => ({ ...p, image: e.target.value }))} placeholder="https://..." />

          <div className="relative">
            <Textarea
              label="Description"
              value={editing.description || ""}
              onChange={e => setEditing(p => ({ ...p, description: e.target.value }))}
              rows={3}
              placeholder="Product description..."
            />
            <button
              onClick={handleAIDescription}
              disabled={aiLoading}
              className="absolute top-0 right-0 flex items-center gap-1 text-[10px] font-mono text-[#006875] hover:text-[#00e3fd] transition-colors py-0.5"
            >
              <Sparkles size={12} />
              {aiLoading ? "Generating..." : "AI Generate"}
            </button>
          </div>

          <Textarea
            label="Specs (one per line)"
            value={specsInput}
            onChange={e => setSpecsInput(e.target.value)}
            rows={4}
            placeholder={"Load Capacity: 250kg\nMaterial: Cold Rolled Steel"}
          />

          <div className="grid grid-cols-2 gap-4">
            <Input label="MOQ (units)" type="number" value={editing.moq || ""} onChange={e => setEditing(p => ({ ...p, moq: Number(e.target.value) }))} />
            <Input label="Lead Time (weeks)" type="number" value={editing.leadTimeWeeks || ""} onChange={e => setEditing(p => ({ ...p, leadTimeWeeks: Number(e.target.value) }))} />
          </div>

          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" checked={editing.inStock ?? true} onChange={e => setEditing(p => ({ ...p, inStock: e.target.checked }))} className="accent-[#000101]" />
              In Stock
            </label>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" checked={editing.featured ?? false} onChange={e => setEditing(p => ({ ...p, featured: e.target.checked }))} className="accent-[#000101]" />
              Featured
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} disabled={saving}>{saving ? "Saving..." : isEdit ? "Update Product" : "Create Product"}</Button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirm */}
      <Modal open={!!deleteId} onClose={() => setDeleteId(null)} title="Delete Product">
        <p className="text-sm text-gray-600 mb-6">Are you sure you want to delete this product? This action cannot be undone.</p>
        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setDeleteId(null)}>Cancel</Button>
          <Button variant="danger" onClick={handleDelete}>Delete</Button>
        </div>
      </Modal>
    </div>
  );
}
