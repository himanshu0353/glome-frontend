import apiClient from "../../services/apiClient";

// A. Fetch User Directory (List)
const getUsers = async (page = 1, limit = 10) => {
  const response = await apiClient.get(
    `/admin/users/all?page=${page}&limit=${limit}`,
  );
  return response.data;
};

// B. Fetch User Details (Single)
const getUserDetails = async (id) => {
  const response = await apiClient.get(`/admin/users/${id}`);
  return response.data;
};

// C. User Status Management
const banUser = async (id) => {
  const response = await apiClient.post(`/admin/users/${id}/ban`);
  return response.data;
};

const suspendUser = async (id) => {
  const response = await apiClient.post(`/admin/users/${id}/suspend`);
  return response.data;
};

const activateUser = async (id) => {
  const response = await apiClient.post(`/admin/users/${id}/active`);
  return response.data;
};

const updateUserApplicationStatus = async (id, status) => {
  const response = await apiClient.patch(`/admin/users/${id}/application-status`, { status });
  return response.data;
};

const adminService = {
  getUsers,
  getUserDetails,
  banUser,
  suspendUser,
  activateUser,
  updateUserApplicationStatus,
};

export default adminService;
