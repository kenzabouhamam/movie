import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { loginUser, registerUser, getMe } from '../services/api';

// Async thunks
export const login = createAsyncThunk('auth/login', async (data, { rejectWithValue }) => {
  try {
    const res = await loginUser(data);
    localStorage.setItem('token', res.data.token);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.error || 'Erreur de connexion');
  }
});

export const register = createAsyncThunk('auth/register', async (data, { rejectWithValue }) => {
  try {
    const res = await registerUser(data);
    localStorage.setItem('token', res.data.token);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.error || 'Erreur d\'inscription');
  }
});

export const fetchMe = createAsyncThunk('auth/fetchMe', async (_, { rejectWithValue }) => {
  try {
    const res = await getMe();
    return res.data;
  } catch {
    localStorage.removeItem('token');
    return rejectWithValue('Session expirée');
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user:     null,
    loading:  false,
    checked:  false,
    error:    null,
  },
  reducers: {
    logout(state) {
      localStorage.removeItem('token');
      state.user    = null;
      state.checked = true;
    },
    clearError(state) {
      state.error = null;
    },
    updateWishlist(state, action) {
      if (state.user) state.user.wishlist = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(login.pending,    s => { s.loading = true;  s.error = null; })
      .addCase(login.fulfilled,  (s, a) => { s.loading = false; s.user = a.payload.user; s.checked = true; })
      .addCase(login.rejected,   (s, a) => { s.loading = false; s.error = a.payload; })
      .addCase(register.pending,   s => { s.loading = true;  s.error = null; })
      .addCase(register.fulfilled, (s, a) => { s.loading = false; s.user = a.payload.user; s.checked = true; })
      .addCase(register.rejected,  (s, a) => { s.loading = false; s.error = a.payload; })
      .addCase(fetchMe.pending,    s => { s.loading = true; })
      .addCase(fetchMe.fulfilled,  (s, a) => { s.loading = false; s.user = a.payload.user; s.checked = true; })
      .addCase(fetchMe.rejected,   s => { s.loading = false; s.user = null; s.checked = true; });
  },
});

export const { logout, clearError, updateWishlist } = authSlice.actions;
export default authSlice.reducer;
