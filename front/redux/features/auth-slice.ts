import { loginService, registerService } from "@/services/auth.services";
import { LoginType, RegisterType } from "@/types/auth.types";
import { User } from "@/types/user.types";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import Cookies from "js-cookie";

export const registerAsync = createAsyncThunk(
  "auth/registerAsync",
  async (values: RegisterType, { rejectWithValue }) => {
    try {
      const response = await registerService(values);
      return response; // { access_token, user }
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const loginAsync = createAsyncThunk(
  "auth/loginAsync",
  async (values: LoginType, { rejectWithValue }) => {
    try {
      const response = await loginService(values);
      return response; // { access_token, user }
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
  isAuth: boolean;
}

// Estado inicial con persistencia
const getInitialState = (): AuthState => {
  if (typeof window === "undefined") {
    return {
      user: null,
      token: null,
      loading: false,
      error: null,
      isAuth: false,
    };
  }
  const savedUser = window.sessionStorage.getItem("auth-user");
  const savedToken = Cookies.get("auth-token");

  if (savedUser && savedToken) {
    try {
      return {
        user: JSON.parse(savedUser),
        token: savedToken,
        loading: false,
        error: null,
        isAuth: true,
      };
    } catch {
      // Si falla el parse, inicializa vacío
    }
  }

  return {
    user: null,
    token: null,
    loading: false,
    error: null,
    isAuth: false,
  };
};

const initialState: AuthState = getInitialState();

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuth = false;
      state.error = null;
      sessionStorage.removeItem("auth-user");
      Cookies.remove("auth-token");
    },
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      state.isAuth = true;
      sessionStorage.setItem("auth-user", JSON.stringify(action.payload));
    },
  },
  extraReducers: (builder) => {
    // REGISTER
    builder
      .addCase(registerAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        registerAsync.fulfilled,
        (state, action: PayloadAction<{ access_token: string; user: User }>) => {
          state.loading = false;
          state.isAuth = true;
          state.user = action.payload.user;
          state.token = action.payload.access_token;

          // Persistir
          sessionStorage.setItem("auth-user", JSON.stringify(action.payload.user));
          Cookies.set("auth-token", action.payload.access_token, {
            expires: 7,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
          });
        }
      )
      .addCase(registerAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.isAuth = false;
      })
      // LOGIN
      .addCase(loginAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginAsync.fulfilled, (state, action: PayloadAction<{ access_token: string; user: User }>) => {
        state.loading = false;
        state.isAuth = true;
        state.user = action.payload.user;
        state.token = action.payload.access_token;

        // Persistir
        sessionStorage.setItem("auth-user", JSON.stringify(action.payload.user));
        Cookies.set("auth-token", action.payload.access_token, {
          expires: 7,
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
        });
      })
      .addCase(loginAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.isAuth = false;
      });
  },
});

export const { clearError, logout, setUser } = authSlice.actions;
export default authSlice.reducer;
