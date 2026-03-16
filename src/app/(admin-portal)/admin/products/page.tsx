"use client";

import { useEffect, useState } from "react";
import { getProducts, createProduct, updateProduct, deleteProduct } from "@/actions/product";
import { getCategories } from "@/actions/category";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Package, Search, Trash2, Edit, Loader2, Plus, X } from "lucide-react";

type ProductForm = {
  name: string;
  slug: string;
  description: string;
  price: string;
  stock: string;
  categoryId: string;
  images: string;
};

const emptyForm: ProductForm = {
  name: "",
  slug: "",
  description: "",
  price: "",
  stock: "",
  categoryId: "",
  images: "",
};

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Modal state
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProductForm>(emptyForm);
  const [saving, setSaving] = useState(false);

  const loadData = async () => {
    try {
      const [prods, cats] = await Promise.all([getProducts(), getCategories()]);
      setProducts(prods);
      setCategories(cats);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Open Create modal
  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setIsOpen(true);
  };

  // Open Edit modal
  const openEdit = (product: any) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      slug: product.slug,
      description: product.description,
      price: String(product.price),
      stock: String(product.stock),
      categoryId: product.categoryId,
      images: (product.images || []).join(", "),
    });
    setIsOpen(true);
  };

  // Handle form field change
  const handleChange = (field: keyof ProductForm, value: string) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      // Auto-generate slug from name
      if (field === "name" && !editingId) {
        next.slug = slugify(value);
      }
      return next;
    });
  };

  // Save (create or update)
  const handleSave = async () => {
    if (!form.name || !form.slug || !form.description || !form.price || !form.stock || !form.categoryId) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        name: form.name,
        slug: form.slug,
        description: form.description,
        price: parseFloat(form.price),
        stock: parseInt(form.stock, 10),
        categoryId: form.categoryId,
        images: form.images
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      };

      if (editingId) {
        await updateProduct(editingId, payload);
        toast.success("Product updated successfully.");
      } else {
        await createProduct(payload);
        toast.success("Product created successfully.");
      }

      setIsOpen(false);
      setForm(emptyForm);
      setEditingId(null);
      setLoading(true);
      await loadData();
    } catch (err: any) {
      toast.error(err?.message || "Failed to save product.");
    } finally {
      setSaving(false);
    }
  };

  // Delete
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to permanently delete this product?")) return;
    try {
      await deleteProduct(id);
      toast.success("Product deleted successfully.");
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      toast.error("Failed to delete product.");
    }
  };

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.slug?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="h-[60vh] flex items-center justify-center">
        <Loader2 className="size-10 text-emerald-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Product Catalog</h1>
          <p className="text-neutral-400 mt-1">{products.length} products in the inventory.</p>
        </div>
        <Button
          className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2 shrink-0"
          onClick={openCreate}
        >
          <Plus className="size-4" />
          Add Product
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-2.5 size-4 text-neutral-500" />
        <Input
          placeholder="Search products by name or slug..."
          className="pl-9 bg-neutral-900 border-neutral-800 focus-visible:ring-emerald-500"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Product Table */}
      {filteredProducts.length === 0 ? (
        <Card className="bg-neutral-900/50 border-neutral-800">
          <CardContent className="py-12 text-center">
            <Package className="size-12 text-neutral-600 mx-auto mb-4" />
            <p className="text-neutral-400">No products found.</p>
            <Button
              variant="outline"
              className="mt-4 border-neutral-700 hover:border-emerald-500"
              onClick={openCreate}
            >
              <Plus className="mr-2 size-4" /> Create your first product
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-neutral-800">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-neutral-400 uppercase bg-neutral-900/70 border-b border-neutral-800">
              <tr>
                <th className="px-4 py-3 font-medium">Product</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">Price</th>
                <th className="px-4 py-3 font-medium">Stock</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-neutral-800/30 transition-colors">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-md bg-neutral-800 overflow-hidden shrink-0 border border-neutral-700">
                        {product.images?.[0] ? (
                          <img src={product.images[0]} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Package className="size-4 text-neutral-600" />
                          </div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-white truncate">{product.name}</p>
                        <p className="text-xs text-neutral-500 font-mono">{product.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className="px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                      {product.category?.name || "Uncategorized"}
                    </span>
                  </td>
                  <td className="px-4 py-4 font-medium text-emerald-400">
                    ${product.price.toFixed(2)}
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`text-sm font-medium ${
                        product.stock > 10
                          ? "text-emerald-400"
                          : product.stock > 0
                          ? "text-amber-400"
                          : "text-red-400"
                      }`}
                    >
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-blue-400 hover:text-blue-300 hover:bg-blue-950/30"
                        onClick={() => openEdit(product)}
                      >
                        <Edit className="size-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-red-500 hover:text-red-400 hover:bg-red-950/30"
                        onClick={() => handleDelete(product.id)}
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Create / Edit Product Dialog */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[560px] bg-neutral-950 border-neutral-800 text-white max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl">
              {editingId ? "Edit Product" : "Create New Product"}
            </DialogTitle>
            <DialogDescription className="text-neutral-400">
              {editingId
                ? "Update the product details below."
                : "Fill in the details to add a new product to the catalog."}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            {/* Name */}
            <div className="space-y-2">
              <Label className="text-neutral-300">Product Name *</Label>
              <Input
                placeholder="e.g. Arduino Nano V3"
                value={form.name}
                onChange={(e) => handleChange("name", e.target.value)}
                className="bg-neutral-900 border-neutral-800 focus-visible:ring-emerald-500"
              />
            </div>

            {/* Slug */}
            <div className="space-y-2">
              <Label className="text-neutral-300">Slug *</Label>
              <Input
                placeholder="auto-generated-from-name"
                value={form.slug}
                onChange={(e) => handleChange("slug", e.target.value)}
                className="bg-neutral-900 border-neutral-800 focus-visible:ring-emerald-500 font-mono text-sm"
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label className="text-neutral-300">Description *</Label>
              <textarea
                rows={3}
                placeholder="Describe the product specifications and features..."
                value={form.description}
                onChange={(e) => handleChange("description", e.target.value)}
                className="flex w-full rounded-md border border-neutral-800 bg-neutral-900 px-3 py-2 text-sm text-white placeholder:text-neutral-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-emerald-500 resize-none"
              />
            </div>

            {/* Price & Stock (side by side) */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-neutral-300">Price ($) *</Label>
                <Input
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                  value={form.price}
                  onChange={(e) => handleChange("price", e.target.value)}
                  className="bg-neutral-900 border-neutral-800 focus-visible:ring-emerald-500"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-neutral-300">Stock *</Label>
                <Input
                  type="number"
                  min="0"
                  placeholder="0"
                  value={form.stock}
                  onChange={(e) => handleChange("stock", e.target.value)}
                  className="bg-neutral-900 border-neutral-800 focus-visible:ring-emerald-500"
                />
              </div>
            </div>

            {/* Category */}
            <div className="space-y-2">
              <Label className="text-neutral-300">Category *</Label>
              <Select value={form.categoryId} onValueChange={(v: string | null) => handleChange("categoryId", v || "")}>
                <SelectTrigger className="bg-neutral-900 border-neutral-800 focus:ring-emerald-500 text-white">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent className="bg-neutral-900 border-neutral-800">
                  {categories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id} className="text-white focus:bg-neutral-800 focus:text-white">
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Images */}
            <div className="space-y-2">
              <Label className="text-neutral-300">Image URLs</Label>
              <Input
                placeholder="https://example.com/image.jpg (comma-separated)"
                value={form.images}
                onChange={(e) => handleChange("images", e.target.value)}
                className="bg-neutral-900 border-neutral-800 focus-visible:ring-emerald-500 text-xs"
              />
              <p className="text-[10px] text-neutral-600">Separate multiple URLs with commas.</p>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              className="border-neutral-700"
              onClick={() => setIsOpen(false)}
              disabled={saving}
            >
              Cancel
            </Button>
            <Button
              className="bg-emerald-600 hover:bg-emerald-700 text-white"
              onClick={handleSave}
              disabled={saving}
            >
              {saving ? (
                <Loader2 className="mr-2 size-4 animate-spin" />
              ) : editingId ? (
                "Save Changes"
              ) : (
                "Create Product"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
