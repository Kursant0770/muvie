import { createSlice } from "@reduxjs/toolkit";

const KEY = "cinebook_favorites";
const saved = JSON.parse(localStorage.getItem(KEY) || "[]");

const favoritesSlice = createSlice({
  name: "favorites",
  initialState: { list: saved },
  reducers: {
    toggleFavorite: (state, action) => {
      const movie = action.payload;
      const idx = state.list.findIndex((m) => m.id === movie.id);
      if (idx >= 0) state.list.splice(idx, 1);
      else state.list.push(movie);
      localStorage.setItem(KEY, JSON.stringify(state.list));
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
