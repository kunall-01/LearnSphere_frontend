import { configureStore } from "@reduxjs/toolkit";
import adminReducer from "@/Features/admin/adminSlice";
import courseReducer from "@/Features/admin/courseSlice";
import instructorReducer from "@/Features/instructor/instructorSlice";

export const store = configureStore({
  reducer: {
    admin: adminReducer,
    courses: courseReducer,
    instructor: instructorReducer,
  },
});
