"use client";

import { useEffect, useState } from "react";
import { getCategories, createCategory, updateCategory, deleteCategory } from "@/actions/category";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription,
} from "@/components/ui/dialog";
import { FolderTree, Search, Trash2, Edit, Loader2, Plus } from "lucide-react";

type CategoryForm = { name: string; slug: string; description: string };
const emptyForm: CategoryForm = { name: "", slug: "", description: "" };

function slugify(t: string) {
  return t.toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").trim();
}

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<CategoryForm>(emptyForm);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    try { setCategories(await getCategories()); }
    catch { /* ignore */ }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => { setEditingId(null); setForm(emptyForm); setIsOpen(true); };
  const openEdit = (c: any) => {
    setEditingId(c.id);
    setForm({ name: c.name, slug: c.slug, description: c.description || "" });
    setIsOpen(true);
  };

  const handleChange = (field: keyof CategoryForm, value: string) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (field === "name" && !editingId) next.slug = slugify(value);
      return next;
    });
  };

  const handleSave = async () => {
    if (!form.name || !form.slug) { toast.error("Name and slug are required."); return; }
    setSaving(true);
    try {
      const payload = { name: form.name, slug: form.slug, description: form.description || undefined };
      if (editingId) { await updateCategory(editingId, payload); toast.success("Category updated."); }
      else { await createCategory(payload as any); toast.success("Category created."); }
      setIsOpen(false); setForm(emptyForm); setEditingId(null); setLoading(true); await load();
    } catch (err: any) { toast.error(err?.message || "Failed to save."); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this category? Products in this category may become uncategorized.")) return;
    try { await deleteCategory(id); toast.success("Category deleted."); setCategories((p) => p.filter((c) => c.id !== id)); }
    catch { toast.error("Failed to delete. Category may have associated products."); }
  };

  const filtered = categories.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()));

  if (loading) return <div className="h-[60vh] flex items-center justify-center"><Loader2 className="size-10 text-emerald-500 animate-spin" /></div>;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Categories</h1>
          <p className="text-neutral-400 mt-1">{categories.length} categories</p>
        </div>
        <Button className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2 shrink-0" onClick={openCreate}>
          <Plus className="size-4" /> Add Category
        </Button>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-2.5 size-4 text-neutral-500" />
        <Input placeholder="Search categories..." className="pl-9 bg-neutral-900 border-neutral-800 focus-visible:ring-emerald-500" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      {filtered.length === 0 ? (
        <Card className="bg-neutral-900/50 border-neutral-800">
          <CardContent className="py-12 text-center">
            <FolderTree className="size-12 text-neutral-600 mx-auto mb-4" />
            <p className="text-neutral-400">No categories found.</p>
            <Button variant="outline" className="mt-4 border-neutral-700" onClick={openCreate}><Plus className="mr-2 size-4" /> Create category</Button>
          </CardContent>
        </Card>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-neutral-800">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-neutral-400 uppercase bg-neutral-900/70 border-b border-neutral-800">
              <tr>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Slug</th>
                <th className="px-4 py-3 font-medium">Description</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800">
              {filtered.map((cat) => (
                <tr key={cat.id} className="hover:bg-neutral-800/30 transition-colors">
                  <td className="px-4 py-4 font-medium text-white">{cat.name}</td>
                  <td className="px-4 py-4 font-mono text-xs text-neutral-500">{cat.slug}</td>
                  <td className="px-4 py-4 text-neutral-400 text-xs max-w-xs truncate">{cat.description || "—"}</td>
                  <td className="px-4 py-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button variant="ghost" size="icon" className="text-blue-400 hover:text-blue-300 hover:bg-blue-950/30" onClick={() => openEdit(cat)}><Edit className="size-4" /></Button>
                      <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-400 hover:bg-red-950/30" onClick={() => handleDelete(cat.id)}><Trash2 className="size-4" /></Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[480px] bg-neutral-950 border-neutral-800 text-white">
          <DialogHeader>
            <DialogTitle>{editingId ? "Edit Category" : "Create Category"}</DialogTitle>
            <DialogDescription className="text-neutral-400">{editingId ? "Update category details." : "Add a new product category."}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label className="text-neutral-300">Name *</Label>
              <Input placeholder="e.g. Microcontrollers" value={form.name} onChange={(e) => handleChange("name", e.target.value)} className="bg-neutral-900 border-neutral-800 focus-visible:ring-emerald-500" />
            </div>
            <div className="space-y-2">
              <Label className="text-neutral-300">Slug *</Label>
              <Input placeholder="auto-from-name" value={form.slug} onChange={(e) => handleChange("slug", e.target.value)} className="bg-neutral-900 border-neutral-800 focus-visible:ring-emerald-500 font-mono text-sm" />
            </div>
            <div className="space-y-2">
              <Label className="text-neutral-300">Description</Label>
              <textarea rows={2} placeholder="Brief description..." value={form.description} onChange={(e) => handleChange("description", e.target.value)} className="flex w-full rounded-md border border-neutral-800 bg-neutral-900 px-3 py-2 text-sm text-white placeholder:text-neutral-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-emerald-500 resize-none" />
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button variant="outline" className="border-neutral-700" onClick={() => setIsOpen(false)} disabled={saving}>Cancel</Button>
            <Button className="bg-emerald-600 hover:bg-emerald-700 text-white" onClick={handleSave} disabled={saving}>
              {saving ? <Loader2 className="mr-2 size-4 animate-spin" /> : editingId ? "Save Changes" : "Create Category"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
