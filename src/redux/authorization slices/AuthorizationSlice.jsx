import { createSlice } from '@reduxjs/toolkit';

const initialState = {
//    user: null,
//    isAuthenticated: false, // alternative name for isLoggedIn      
//    loading: false,
//    error: null,
   isLoggedIn: false
  };
  

const authorizationSlice = createSlice({
  name: 'authorization',
  initialState,
  reducers: {
    login: (state) => {
        state.isLoggedIn = true;
    },
    // logout: (state) => {
    //     state.isLoggedIn = false;
    // },
    // loginStart: (state) => {
    //     state.loading = true;
    //     state.error = null;
    //   },
    //   loginSuccess: (state, action) => {
    //     state.user = action.payload;
    //     state.isAuthenticated = true;
    //     state.isLoggedIn = true; // ✅ make this true on success
    //     state.loading = false;
    //   },
    //   loginFailure: (state, action) => {
    //     state.loading = false;
    //     state.error = action.payload;
    //   },
    //   logout: (state) => {
    //     state.user = null;
    //     state.isAuthenticated = false;
    //     state.isLoggedIn = false; // ✅ also reset it on logout
    //   },
    //   signupSuccess: (state, action) => {
    //     state.user = action.payload;
    //     state.isAuthenticated = true;
    //     state.isLoggedIn = true;
    //     state.loading = false;
    //   }
  },
});

export const {login,logout} = authorizationSlice.actions;
export default authorizationSlice.reducer;