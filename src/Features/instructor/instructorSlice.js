import { createSlice } from "@reduxjs/toolkit";

const initialToken = localStorage.getItem("instructorInfo") || null;

const instructorSlice = createSlice({
  name: "instructor",
  initialState: {
    token: initialToken,
    isAuthenticated: !!initialToken,
  },
  reducers: {
    loginInstructor: (state, action) => {
      const { token } = action.payload;
      state.token = token;
      state.isAuthenticated = true;
      localStorage.setItem("instructorInfo", token);
    },
    logoutInstructor: (state) => {
      state.token = null;
      state.isAuthenticated = false;
      localStorage.removeItem("instructorInfo");
    },
  },
});

export const { loginInstructor, logoutInstructor } = instructorSlice.actions;
export default instructorSlice.reducer;
