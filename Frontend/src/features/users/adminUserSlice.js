import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import adminService from "./adminService";

// Async Thunks
export const fetchUsers = createAsyncThunk(
  "adminUser/fetchUsers",
  async ({ page, limit }, thunkAPI) => {
    try {
      return await adminService.getUsers(page, limit);
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  },
);

export const fetchUserDetails = createAsyncThunk(
  "adminUser/fetchUserDetails",
  async (id, thunkAPI) => {
    try {
      return await adminService.getUserDetails(id);
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  },
);

// Status Management Thunks
export const banUser = createAsyncThunk(
  "adminUser/banUser",
  async (id, thunkAPI) => {
    try {
      return await adminService.banUser(id);
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  },
);

export const suspendUser = createAsyncThunk(
  "adminUser/suspendUser",
  async (id, thunkAPI) => {
    try {
      return await adminService.suspendUser(id);
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  },
);

export const activateUser = createAsyncThunk(
  "adminUser/activateUser",
  async (id, thunkAPI) => {
    try {
      return await adminService.activateUser(id);
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  },
);

export const updateApplicationStatus = createAsyncThunk(
  "adminUser/updateApplicationStatus",
  async ({ id, status }, thunkAPI) => {
    try {
      return await adminService.updateUserApplicationStatus(id, status);
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  },
);

const initialState = {
  userList: [],
  pagination: {
    total: 0,
    page: 1,
    totalPages: 0,
  },
  selectedUser: null,
  loading: false,
  error: null,
};

export const adminUserSlice = createSlice({
  name: "adminUser",
  initialState,
  reducers: {
    resetState: (state) => {
      state.selectedUser = null;
      state.error = null;
      state.loading = false;
    },
    clearSelectedUser: (state) => {
      state.selectedUser = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Users Cases
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.userList = action.payload.users;
        state.pagination = {
          total: action.payload.total,
          page: action.payload.page,
          totalPages: action.payload.totalPages,
        };
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch User Details Cases
      .addCase(fetchUserDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedUser = action.payload;
      })
      .addCase(fetchUserDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Ban User
      .addCase(banUser.fulfilled, (state, action) => {
        if (state.selectedUser) state.selectedUser.userStatus = "BANNED";
        // Also update in list
        const index = state.userList.findIndex(u => u.id === action.meta.arg);
        if (index !== -1) state.userList[index].userStatus = "BANNED";
      })
      // Suspend User
      .addCase(suspendUser.fulfilled, (state, action) => {
        if (state.selectedUser) state.selectedUser.userStatus = "SUSPENDED";
        const index = state.userList.findIndex(u => u.id === action.meta.arg);
        if (index !== -1) state.userList[index].userStatus = "SUSPENDED";
      })
      // Activate User
      .addCase(activateUser.fulfilled, (state, action) => {
        if (state.selectedUser) state.selectedUser.userStatus = "ACTIVE";
        const index = state.userList.findIndex(u => u.id === action.meta.arg);
        if (index !== -1) state.userList[index].userStatus = "ACTIVE";
      })
      // Update Application Status
      .addCase(updateApplicationStatus.fulfilled, (state, action) => {
        const { id, status } = action.meta.arg;
        if (state.selectedUser && state.selectedUser.id === id) {
          state.selectedUser.applicationStatus = status;
        }
        const index = state.userList.findIndex(u => u.id === id);
        if (index !== -1) {
          state.userList[index].applicationStatus = status;
        }
      });
  },
});

export const { resetState, clearSelectedUser } = adminUserSlice.actions;
export default adminUserSlice.reducer;
