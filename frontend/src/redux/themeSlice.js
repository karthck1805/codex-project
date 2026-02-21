import { createSlice } from '@reduxjs/toolkit';

const initialState = JSON.parse(localStorage.getItem('theme')) || { season: 'summer', festival: null };

const applyTheme = ({ season, festival }) => {
  document.body.className = '';
  document.body.classList.add(`theme-${season}`);
  if (festival) document.body.classList.add(`festival-${festival}`);
  localStorage.setItem('theme', JSON.stringify({ season, festival }));
};

applyTheme(initialState);

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setTheme: (state, { payload }) => {
      state.season = payload.season;
      state.festival = payload.festival || null;
      applyTheme(state);
    },
  },
});

export const { setTheme } = themeSlice.actions;
export default themeSlice.reducer;
