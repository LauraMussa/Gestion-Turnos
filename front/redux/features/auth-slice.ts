import { loginService, registerService } from "@/services/auth.services";
import { LoginType, RegisterType } from "@/types/auth.types";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

//POST
export const registerAsync = createAsyncThunk(
  "auth/registerAsync",
  async (values: RegisterType, { rejectWithValue }) => {
    try {
      const response = await registerService(values);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const loginAsync = createAsyncThunk(
  "auth/loginAsync",
  async (values: LoginType, { rejectWithValue }) => {
    try {
      const response = await loginService(values);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

type AuthState = {
  isAuth: boolean;
  email: string;
  uid: string;
  isAdmin: boolean;
  token: string | null;
  loading: boolean;
  error: string | null;
};

const initialState: AuthState = {
  isAuth: false,
  email: "",
  uid: "",
  isAdmin: false,
  token: null,
  loading: false,
  error: null,
};

export const authSlice = createSlice({
  name: "auth",
  initialState: initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // REGISTER
    builder
      .addCase(registerAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuth = true;
        state.email = action.payload.user.email;
        state.uid = action.payload.user.id;
        state.isAdmin = action.payload.user.role === "ADMIN";
        state.token = action.payload.access_token;
      })
      .addCase(registerAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
    // LOGIN
    builder
      .addCase(loginAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuth = true;
        state.email = action.payload.user.email;
        state.uid = action.payload.user.id;
        state.isAdmin = action.payload.user.role === "ADMIN";
        state.token = action.payload.access_token;
      })
      .addCase(loginAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearError } = authSlice.actions;
export default authSlice.reducer;
