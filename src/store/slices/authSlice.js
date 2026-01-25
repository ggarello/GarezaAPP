import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  token: null,
  localId: null,
  email: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const { token, localId, email } = action.payload;
      state.token = token;
      state.localId = localId;
      state.email = email;
    },
    logout: (state) => {
      state.token = null;
      state.localId = null;
      state.email = null;
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
