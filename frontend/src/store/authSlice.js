import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../utils/api';

/** Log in and persist the token. */
export const login = createAsyncThunk('auth/login', async ({ email, password }, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/api/auth/login', { email, password });
    if (data.token) localStorage.setItem('token', data.token);
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Login failed');
  }
});

/** Register a new account. */
export const register = createAsyncThunk('auth/register', async (body, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/api/auth/register', body);
    if (data.token) localStorage.setItem('token', data.token);
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Registration failed');
  }
});

/** Load profile from token stored in localStorage. */
export const loadProfile = createAsyncThunk('auth/loadProfile', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/api/auth/profile');
    return data.data;
  } catch (err) {
    localStorage.removeItem('token');
    return rejectWithValue(err.response?.data?.message || 'Session expired');
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: localStorage.getItem('token') || null,
    status: 'idle', // idle | loading | authenticated | error
    error: null,
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.status = 'idle';
      state.error = null;
      localStorage.removeItem('token');
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    const pending = (state) => { state.status = 'loading'; state.error = null; };
    builder
      // login
      .addCase(login.pending, pending)
      .addCase(login.fulfilled, (state, { payload }) => {
        state.user = payload.user;
        state.token = payload.token;
        state.status = 'authenticated';
      })
      .addCase(login.rejected, (state, { payload }) => {
        state.status = 'error';
        state.error = payload;
      })
      // register
      .addCase(register.pending, pending)
      .addCase(register.fulfilled, (state, { payload }) => {
        state.user = payload.user;
        state.token = payload.token;
        state.status = 'authenticated';
      })
      .addCase(register.rejected, (state, { payload }) => {
        state.status = 'error';
        state.error = payload;
      })
      // loadProfile
      .addCase(loadProfile.pending, pending)
      .addCase(loadProfile.fulfilled, (state, { payload }) => {
        state.user = payload;
        state.status = 'authenticated';
      })
      .addCase(loadProfile.rejected, (state) => {
        state.user = null;
        state.token = null;
        state.status = 'idle';
      });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;
