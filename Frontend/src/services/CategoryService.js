import apiClient from "./apiClient";

const CategoryService = {
    getAllCategories: async () => {
        try {
            const response = await apiClient.get("/admin/categories");
            return response.data;
        } catch (error) {
            console.error("Error fetching categories:", error);
            throw error;
        }
    },

    toggleCategoryStatus: async (id) => {
        try {
            const response = await apiClient.patch(`/admin/categories/${id}/toggle`);
            return response.data;
        } catch (error) {
            console.error(`Error toggling category ${id}:`, error);
            throw error;
        }
    },

    createCategory: async (data) => {
        try {
            const response = await apiClient.post("/admin/categories", data);
            return response.data;
        } catch (error) {
            console.error("Error creating category:", error);
            throw error;
        }
    }
};

export default CategoryService;
