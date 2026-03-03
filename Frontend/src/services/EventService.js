import apiClient from "./apiClient";

const EventService = {
    getAllEvents: async (filters = {}) => {
        try {
            const response = await apiClient.get("/admin/plans", { params: filters });
            return response.data;
        } catch (error) {
            console.error("Error fetching events:", error);
            throw error;
        }
    },

    getEventById: async (id) => {
        try {
            const response = await apiClient.get(`/admin/plans/${id}`);
            return response.data;
        } catch (error) {
            console.error(`Error fetching event ${id}:`, error);
            throw error;
        }
    },

    updateEventStatus: async (id, status, rejectedReason = "") => {
        try {
            const response = await apiClient.patch(`/admin/plans/${id}/status`, {
                status,
                rejectedReason,
            });
            return response.data;
        } catch (error) {
            console.error(`Error updating event ${id} status:`, error);
            throw error;
        }
    },

    deleteEvent: async (id) => {
        try {
            const response = await apiClient.delete(`/admin/plans/${id}`);
            return response.data;
        } catch (error) {
            console.error(`Error deleting event ${id}:`, error);
            throw error;
        }
    },

    // Mocked for now as reports might be in a different table/model
    getFlaggedEvents: async (filters = {}) => {
        try {
            // For now, let's assume flagged events are just plans with a certain criteria
            // or we can mock it if there's no backend support yet.
            const response = await apiClient.get("/admin/plans", { params: { ...filters, isFlagged: true } });
            return response.data;
        } catch (error) {
            console.error("Error fetching flagged events:", error);
            throw error;
        }
    }
};

export default EventService;
