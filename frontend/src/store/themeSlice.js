import { createSlice } from '@reduxjs/toolkit';

const initialDark =
  localStorage.getItem('theme') === 'dark' ||
  (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);

const themeSlice = createSlice({
  name: 'theme',
  initialState: { dark: initialDark },
  reducers: {
    toggleTheme(state) {
      state.dark = !state.dark;
      document.documentElement.classList.toggle('dark', state.dark);
      localStorage.setItem('theme', state.dark ? 'dark' : 'light');
    },
    setDark(state, { payload }) {
      state.dark = payload;
      document.documentElement.classList.toggle('dark', payload);
      localStorage.setItem('theme', payload ? 'dark' : 'light');
    },
  },
});

export const { toggleTheme, setDark } = themeSlice.actions;
export default themeSlice.reducer;
