import Link from "next/link";
import { getCategories } from "@/modules/categories/services/category.service";
import CategoryActions from "./CategoryActions";

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Categories</h1>
          <p className="text-slate-500 mt-1">Manage your product categorization</p>
        </div>

        <Link
          href="/admin/categories/create"
          className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-orange-500/25 flex items-center gap-2 active:scale-95"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" /></svg>
          Add Category
        </Link>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-slate-500">Title</th>
              <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-slate-500">Slug</th>
              <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-slate-500 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {categories.map((category: any) => (
              <tr key={category._id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4">
                  <span className="font-bold text-slate-900">{category.title}</span>
                </td>
                <td className="px-6 py-4">
                  <code className="text-xs bg-slate-100 px-2 py-1 rounded text-slate-600">{category.slug}</code>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end">
                    <CategoryActions categoryId={category._id} categorySlug={category.slug} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {categories.length === 0 && (
          <div className="p-12 text-center">
            <p className="text-slate-400 font-medium">No categories found. Create your first one!</p>
          </div>
        )}
      </div>
    </div>
  );
}
