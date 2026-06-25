import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { styled } from "@mui/material/styles";
import { Typography } from "@mui/material";
import { getMovieById } from "../api/movieApi";
import {
  toggleSeat,
  clearSeats,
  setMovie,
  setSession,
} from "../store/slices/bookingSlice";
import { TICKET_PRICE } from "../data/constants";
import SeatGrid from "../components/SeatGrid";

export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { movie, session, selectedSeats } = useSelector((s) => s.booking);

  const [seats, setSeats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!movie || movie.id !== id) {
      getMovieById(id).then((data) => {
        dispatch(setMovie(data));
        if (!session) dispatch(setSession("18:00"));
      });
    }
  }, [id]);

  useEffect(() => {
    if (!session || !movie) return;
    setLoading(true);
    dispatch(clearSeats());

    fetch(
      `https://1a68f1bcbc74d3d5.mokky.dev/bookings?movieTitle=${encodeURIComponent(movie.title)}`,
    )
      .then((res) => res.json())
      .then((bookings) => {
        const activeBookings = bookings.filter((b) => b.session === session);

        const occupiedCoords = activeBookings.flatMap((b) => b.seats || []);

        const generatedSeats = [];
        for (let r = 0; r < 6; r++) {
          for (let c = 0; c < 10; c++) {
            const isOccupied = occupiedCoords.some(
              (occupied) => occupied.row === r && occupied.col === c,
            );

            generatedSeats.push({
              row: r,
              col: c,
              isOccupied: isOccupied,
            });
          }
        }
        setSeats(generatedSeats);
      })
      .catch((err) => console.error("Ошибка загрузки бронирований:", err))
      .finally(() => setLoading(false));
  }, [session, movie]);

  const total = selectedSeats.length * TICKET_PRICE;

  return (
    <Page>
      <Inner>
        <MovieName>{movie?.title || "Выбор мест"}</MovieName>
        <Sub>
          Сеанс: <strong style={{ color: "white" }}>{session}</strong>{" "}
          &nbsp;•&nbsp; Зал 1
        </Sub>

        <Layout>
          <Box>
            {loading ? (
              <Hint>Загрузка мест...</Hint>
            ) : (
              <SeatGrid
                seats={seats}
                selectedSeats={selectedSeats}
                onToggle={(s) => dispatch(toggleSeat(s))}
              />
            )}
          </Box>

          <Panel>
            <PanelTitle>Ваш заказ</PanelTitle>

            {selectedSeats.length === 0 ? (
              <Hint>Нажмите на свободное место</Hint>
            ) : (
              selectedSeats.map((s) => (
                // Используем координаты вместо s.id для уникального ключа в списке
                <SeatRow key={`selected-row-${s.row}-col-${s.col}`}>
                  <Typography
                    sx={{
                      color: "rgba(255,255,255,0.7)",
                      fontFamily: "Inter",
                      fontSize: 13,
                    }}
                  >
                    Ряд {s.row + 1}, место {s.col + 1}
                  </Typography>
                  <Typography
                    sx={{
                      color: "#e50914",
                      fontFamily: "Inter",
                      fontSize: 13,
                      fontWeight: 600,
                    }}
                  >
                    {TICKET_PRICE} сом
                  </Typography>
                </SeatRow>
              ))
            )}

            <PanelDivider />

            <TotalRow>
              <Typography
                sx={{ color: "rgba(255,255,255,0.5)", fontFamily: "Inter" }}
              >
                Билетов: {selectedSeats.length}
              </Typography>
              <Typography
                sx={{ color: "white", fontFamily: "Inter", fontWeight: 700 }}
              >
                {total} сом
              </Typography>
            </TotalRow>

            <CheckoutBtn
              disabled={selectedSeats.length === 0}
              onClick={() => navigate("/checkout")}
            >
              Оформить заказ
            </CheckoutBtn>

            {selectedSeats.length > 0 && (
              <ClearBtn onClick={() => dispatch(clearSeats())}>
                Очистить выбор
              </ClearBtn>
            )}
          </Panel>
        </Layout>
      </Inner>
    </Page>
  );
}

const Page = styled("div")({
  background: "#0d0d14",
  minHeight: "100vh",
  paddingBottom: 64,
});

const Inner = styled("div")({
  maxWidth: 1100,
  margin: "0 auto",
  padding: "32px 24px 0",
});

const MovieName = styled("h2")({
  fontFamily: "'Bebas Neue', sans-serif",
  color: "white",
  letterSpacing: 2,
  fontSize: 36,
  margin: 0,
});

const Sub = styled("p")({
  color: "rgba(255,255,255,0.4)",
  fontFamily: "Inter",
  marginBottom: 32,
});

const Layout = styled("div")(({ theme }) => ({
  display: "flex",
  gap: 32,
  alignItems: "flex-start",
  [theme.breakpoints.down("lg")]: { flexDirection: "column" },
}));

const Box = styled("div")({ flex: 1 });

const Panel = styled("div")({
  background: "#13131f",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: 12,
  padding: 24,
  width: 280,
  flexShrink: 0,
  position: "sticky",
  top: 80,
});

const PanelTitle = styled("h3")({
  color: "white",
  fontFamily: "Inter",
  fontWeight: 700,
  margin: "0 0 16px",
});

const Hint = styled("p")({
  color: "rgba(255,255,255,0.3)",
  fontFamily: "Inter",
  fontSize: 13,
});

const SeatRow = styled("div")({
  display: "flex",
  justifyContent: "space-between",
  background: "rgba(229,9,20,0.08)",
  borderRadius: 6,
  padding: "6px 12px",
  marginBottom: 4,
});

const PanelDivider = styled("hr")({
  border: "none",
  borderTop: "1px solid rgba(255,255,255,0.08)",
  margin: "16px 0",
});

const TotalRow = styled("div")({
  display: "flex",
  justifyContent: "space-between",
  marginBottom: 20,
});

const CheckoutBtn = styled("button")(({ disabled }) => ({
  width: "100%",
  background: disabled ? "rgba(255,255,255,0.08)" : "#e50914",
  color: disabled ? "rgba(255,255,255,0.25)" : "white",
  border: "none",
  borderRadius: 8,
  padding: "14px 0",
  fontFamily: "Inter",
  fontWeight: 700,
  fontSize: 15,
  cursor: disabled ? "not-allowed" : "pointer",
  transition: "background 0.15s",
  "&:hover": !disabled ? { background: "#c40812" } : {},
}));

const ClearBtn = styled("button")({
  width: "100%",
  background: "none",
  border: "none",
  color: "rgba(255,255,255,0.3)",
  fontFamily: "Inter",
  fontSize: 12,
  cursor: "pointer",
  marginTop: 8,
  "&:hover": { color: "rgba(255,255,255,0.6)" },
});
