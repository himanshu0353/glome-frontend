import { configureStore } from "@reduxjs/toolkit";
import adminUserReducer from "../features/users/adminUserSlice";

export const store = configureStore({
  reducer: {
    adminUser: adminUserReducer,
  },
});
