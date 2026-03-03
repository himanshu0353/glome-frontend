import React, { useState, useEffect } from "react";
import { Plus, Search, MoreVertical, ToggleLeft, ToggleRight, Trash2, ListFilter } from "lucide-react";
import CategoryService from "../services/CategoryService";

const CategoriesListing = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [activeMenuId, setActiveMenuId] = useState(null);
    const [showFilters, setShowFilters] = useState(false);
    const [showAddModal, setShowAddModal] = useState(false);
    const [newCategoryName, setNewCategoryName] = useState("");
    const [addLoading, setAddLoading] = useState(false);

    useEffect(() => {
        const handleClickOutside = () => setActiveMenuId(null);
        document.addEventListener("click", handleClickOutside);
        return () => document.removeEventListener("click", handleClickOutside);
    }, []);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            setLoading(true);
            const data = await CategoryService.getAllCategories();
            setCategories(data);
        } catch (error) {
            console.error("Failed to fetch categories:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleToggleStatus = async (id) => {
        try {
            await CategoryService.toggleCategoryStatus(id);
            fetchCategories();
        } catch (error) {
            console.error("Failed to toggle status:", error);
        }
    };

    const handleAddCategory = async () => {
        if (!newCategoryName.trim()) return;
        try {
            setAddLoading(true);
            await CategoryService.createCategory({ name: newCategoryName.trim() });
            setShowAddModal(false);
            setNewCategoryName("");
            fetchCategories();
        } catch (error) {
            console.error("Failed to create category:", error);
            alert("Failed to add category. Please try again.");
        } finally {
            setAddLoading(false);
        }
    };

    const filteredCategories = categories.filter(category =>
        category.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="flex-1 p-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-[#c5a030] tracking-tight">Category Management</h1>
                </div>
                <button
                    onClick={() => setShowAddModal(true)}
                    className="flex items-center gap-2 px-5 py-2.5 bg-[#c5a030] text-black rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-[#aa892e] transition-all duration-300 shadow-xl shadow-[#c5a030]/10">
                    <Plus size={16} /> Add Category
                </button>
            </div>

            {/* Filters & Search Bar */}
            <div className="bg-[#0a0a0a] rounded-3xl border border-[#c5a030]/10 p-6 mb-8 shadow-2xl">
                <div className="flex flex-col md:flex-row items-center gap-4">
                    <div className="relative flex-1 group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#c5a030]/40 group-focus-within:text-[#c5a030] transition-colors" size={18} />
                        <input
                            type="text"
                            placeholder="Search categories..."
                            className="w-full bg-[#121212] border border-white/5 rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:border-[#c5a030]/50 transition-all placeholder:text-gray-600"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className={`flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-bold transition-all ${showFilters ? "bg-[#c5a030] text-black" : "bg-[#121212] text-[#c5a030] border border-white/5 hover:bg-white/5"
                            }`}
                    >
                        <ListFilter size={18} /> Filters
                    </button>
                </div>

                {showFilters && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/5">
                        <select className="bg-[#121212] border border-white/5 rounded-xl px-4 py-3 text-sm text-gray-300 focus:outline-none focus:border-[#c5a030]/50">
                            <option value="">All Statuses</option>
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                    </div>
                )}
            </div>

            <div className="bg-[#0a0a0a] border border-[#c5a030]/10 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-sm">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-[#121212]/50 border-b border-[#c5a030]/10">
                            <th className="px-6 py-5 text-[10px] font-bold text-[#c5a030] uppercase tracking-[0.2em]">Category Name</th>
                            <th className="px-6 py-5 text-[10px] font-bold text-[#c5a030] uppercase tracking-[0.2em]">Created Date</th>
                            <th className="px-6 py-5 text-[10px] font-bold text-[#c5a030] uppercase tracking-[0.2em]">Status</th>
                            <th className="px-6 py-5 text-[10px] font-bold text-[#c5a030] uppercase tracking-[0.2em] text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#c5a030]/5">
                        {loading ? (
                            <tr>
                                <td colSpan="4" className="px-6 py-20 text-center">
                                    <div className="flex flex-col items-center gap-4">
                                        <div className="w-10 h-10 border-4 border-[#c5a030]/20 border-t-[#c5a030] rounded-full animate-spin"></div>
                                        <span className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">Loading Categories...</span>
                                    </div>
                                </td>
                            </tr>
                        ) : filteredCategories.length === 0 ? (
                            <tr>
                                <td colSpan="4" className="px-6 py-20 text-center">
                                    <span className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">No categories found</span>
                                </td>
                            </tr>
                        ) : (
                            filteredCategories.map((category, index) => {
                                const isTopRow = index < 2;
                                const dropdownClasses = `absolute right-0 ${isTopRow ? "top-full mt-2" : "bottom-full mb-2"
                                    } w-48 bg-[#0a0a0a] border border-[#c5a030]/20 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.5)] py-2 z-50 backdrop-blur-xl animate-in fade-in ${isTopRow ? "slide-in-from-top-2" : "slide-in-from-bottom-2"
                                    } duration-200`;

                                return (
                                    <tr key={category.id} className="hover:bg-white/[0.02] transition-colors group">
                                        <td className="px-6 py-5">
                                            <div className="font-bold text-white group-hover:text-[#c5a030] transition-colors">{category.name}</div>
                                            <div className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">Platform Category</div>
                                        </td>
                                        <td className="px-6 py-5 text-gray-400 text-sm">
                                            {category.createdAt ? new Date(category.createdAt).toLocaleDateString() : "N/A"}
                                        </td>
                                        <td className="px-6 py-5">
                                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border uppercase tracking-wider ${category.isActive
                                                ? "bg-green-500/10 text-green-500 border-green-500/20"
                                                : "bg-red-500/10 text-red-500 border-red-500/20"
                                                }`}>
                                                {category.isActive ? "Active" : "Inactive"}
                                            </span>
                                        </td>
                                        <td className="px-6 py-5 text-right">
                                            <div className="relative inline-block text-left" onClick={(e) => e.stopPropagation()}>
                                                <button
                                                    onClick={() => setActiveMenuId(activeMenuId === category.id ? null : category.id)}
                                                    className={`p-2.5 rounded-xl transition-all duration-300 ${activeMenuId === category.id ? "bg-[#c5a030] text-black shadow-lg" : "text-gray-500 hover:text-[#c5a030] hover:bg-white/5"}`}
                                                >
                                                    <MoreVertical size={20} />
                                                </button>

                                                {activeMenuId === category.id && (
                                                    <div className={dropdownClasses}>
                                                        <button
                                                            onClick={() => {
                                                                handleToggleStatus(category.id);
                                                                setActiveMenuId(null);
                                                            }}
                                                            className={`w-full text-left px-4 py-3 text-xs font-bold uppercase tracking-wider flex items-center gap-3 transition-colors ${category.isActive
                                                                ? "text-red-400 hover:bg-red-500/10 hover:text-red-500"
                                                                : "text-green-400 hover:bg-green-500/10 hover:text-green-500"
                                                                }`}
                                                        >
                                                            {category.isActive ? (
                                                                <><ToggleRight size={16} /> Non-active</>
                                                            ) : (
                                                                <><ToggleLeft size={16} /> Active</>
                                                            )}
                                                        </button>
                                                        <div className="border-t border-[#c5a030]/5 my-1"></div>
                                                        <button className="w-full text-left px-4 py-3 text-xs font-bold uppercase tracking-wider text-gray-500 hover:bg-red-500/10 hover:text-red-500 flex items-center gap-3 transition-colors">
                                                            <Trash2 size={16} /> Delete
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>

            {/* Add Category Modal */}
            {showAddModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
                    <div className="bg-[#0a0a0a] border border-[#c5a030]/20 rounded-3xl p-8 w-full max-w-md shadow-2xl">
                        <h2 className="text-sm font-black uppercase text-[#c5a030] tracking-[0.2em] mb-6">Add New Category</h2>
                        <input
                            type="text"
                            placeholder="Category name..."
                            value={newCategoryName}
                            onChange={(e) => setNewCategoryName(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleAddCategory()}
                            autoFocus
                            className="w-full bg-[#121212] border border-white/5 rounded-2xl py-3.5 px-4 text-sm focus:outline-none focus:border-[#c5a030]/50 transition-all placeholder:text-gray-600 mb-6"
                        />
                        <div className="flex gap-3">
                            <button
                                onClick={() => { setShowAddModal(false); setNewCategoryName(""); }}
                                className="flex-1 py-3 bg-white/5 border border-white/10 text-gray-400 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-all"
                            >Cancel</button>
                            <button
                                onClick={handleAddCategory}
                                disabled={addLoading || !newCategoryName.trim()}
                                className="flex-1 py-3 bg-[#c5a030] text-black rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-[#aa892e] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >{addLoading ? "Adding..." : "Add Category"}</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CategoriesListing;
