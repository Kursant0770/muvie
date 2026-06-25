import { createSlice } from "@reduxjs/toolkit";

const bookingSlice = createSlice({
  name: "booking",
  initialState: {
    movie: null,
    session: null,
    selectedSeats: [],
  },
  reducers: {
    setMovie: (state, action) => {
      state.movie = action.payload;
    },
    setSession: (state, action) => {
      state.session = action.payload;
      state.selectedSeats = [];
    },
    toggleSeat: (state, action) => {
      const seat = action.payload;

      const idx = state.selectedSeats.findIndex(
        (s) => s.row === seat.row && s.col === seat.col,
      );

      if (idx >= 0) {
        state.selectedSeats.splice(idx, 1);
      } else {
        state.selectedSeats.push(seat);
      }
    },
    clearSeats: (state) => {
      state.selectedSeats = [];
    },
    clearBooking: (state) => {
      state.movie = null;
      state.session = null;
      state.selectedSeats = [];
    },
  },
});

export const { setMovie, setSession, toggleSeat, clearSeats, clearBooking } =
  bookingSlice.actions;
export default bookingSlice.reducer;
