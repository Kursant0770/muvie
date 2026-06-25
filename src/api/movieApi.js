const BASE = "https://1a68f1bcbc74d3d5.mokky.dev";

export const getMovies = () => fetch(`${BASE}/movies`).then((r) => r.json());

export const getMovieById = (id) =>
  fetch(`${BASE}/movies/${id}`).then((r) => r.json());

export const getSeats = () => fetch(`${BASE}/seats`).then((r) => r.json());

export const createBooking = (data) =>
  fetch(`${BASE}/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  }).then((r) => r.json());

export const getBookings = () =>
  fetch(`${BASE}/bookings`).then((r) => r.json());
