import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { styled } from "@mui/material/styles";
import { Chip, IconButton } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { getMovieById } from "../api/movieApi";
import { setMovie, setSession } from "../store/slices/bookingSlice";
import { toggleFavorite } from "../store/slices/favoritesSlice";
import { SESSIONS } from "../data/constants";

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const favorites = useSelector((s) => s.favorites.list);

  const [movie, setMovieState] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setLoading(true);
    getMovieById(id)
      .then(setMovieState)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading)
    return (
      <Page>
        <Center>Загрузка...</Center>
      </Page>
    );
  if (!movie)
    return (
      <Page>
        <Center>Фильм не найден</Center>
      </Page>
    );

  const isFav = favorites.some((m) => m.id === movie.id);
  const poster =
    imgError || !movie.poster
      ? `https://placehold.co/400x560/1a1a2e/e50914?text=${encodeURIComponent(movie.title)}`
      : movie.poster;

  const handleSession = (session) => {
    dispatch(setMovie(movie));
    dispatch(setSession(session));
    navigate(`/booking/${id}`);
  };

  return (
    <Page>
      <Backdrop style={{ backgroundImage: `url(${poster})` }} />
      <Inner>
        <BackBtn startIcon={<ArrowBackIcon />} onClick={() => navigate(-1)}>
          Назад
        </BackBtn>

        <Layout>
          <PosterWrap>
            <PosterImg
              src={poster}
              alt={movie.title}
              onError={() => setImgError(true)}
            />
            <IconButton
              onClick={() => dispatch(toggleFavorite(movie))}
              sx={{
                position: "absolute",
                top: 12,
                right: 12,
                bgcolor: "rgba(0,0,0,0.7)",
                "&:hover": { bgcolor: "rgba(0,0,0,0.9)" },
              }}
            >
              {isFav ? (
                <FavoriteIcon sx={{ color: "#e50914" }} />
              ) : (
                <FavoriteBorderIcon sx={{ color: "white" }} />
              )}
            </IconButton>
          </PosterWrap>

          <Info>
            <MovieTitle>{movie.title}</MovieTitle>
            {movie.year && <Year>{movie.year}</Year>}

            <Chips>
              {movie.genre?.split(",").map((g) => (
                <Chip
                  key={g}
                  label={g.trim()}
                  size="small"
                  sx={{ bgcolor: "rgba(229,9,20,0.15)", color: "#e50914" }}
                />
              ))}
              {movie.rating && (
                <Chip
                  label={`⭐ ${movie.rating} IMDb`}
                  size="small"
                  sx={{ bgcolor: "rgba(245,197,24,0.1)", color: "#f5c518" }}
                />
              )}
            </Chips>

            {movie.duration && <Duration>{movie.duration}</Duration>}
            {movie.description && <Desc>{movie.description}</Desc>}

            <SessionsLabel>Выберите сеанс</SessionsLabel>
            <Sessions>
              {SESSIONS.map((s) => (
                <SessionBtn key={s} onClick={() => handleSession(s)}>
                  {s}
                </SessionBtn>
              ))}
            </Sessions>
          </Info>
        </Layout>
      </Inner>
    </Page>
  );
}

const Page = styled("div")({
  background: "#0d0d14",
  minHeight: "100vh",
  paddingBottom: 64,
  position: "relative",
});

const Backdrop = styled("div")({
  position: "absolute",
  inset: 0,
  height: 480,
  backgroundSize: "cover",
  backgroundPosition: "center top",
  filter: "blur(40px) brightness(0.15)",
  zIndex: 0,
});

const Inner = styled("div")({
  position: "relative",
  zIndex: 1,
  maxWidth: 1100,
  margin: "0 auto",
  padding: "24px 24px 0",
});

const BackBtn = styled("button")({
  display: "flex",
  alignItems: "center",
  gap: 6,
  background: "none",
  border: "none",
  color: "rgba(255,255,255,0.6)",
  fontFamily: "Inter",
  fontSize: 14,
  cursor: "pointer",
  marginBottom: 24,
  "&:hover": { color: "white" },
});

const Layout = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "340px 1fr",
  gap: 48,
  alignItems: "start",
  [theme.breakpoints.down("md")]: { gridTemplateColumns: "1fr" },
}));

const PosterWrap = styled("div")({ position: "relative" });

const PosterImg = styled("img")({
  width: "100%",
  borderRadius: 12,
  boxShadow: "0 24px 64px rgba(0,0,0,0.8)",
});

const Info = styled("div")({
  display: "flex",
  flexDirection: "column",
  gap: 16,
});

const MovieTitle = styled("h1")({
  fontFamily: "'Bebas Neue', sans-serif",
  color: "white",
  fontSize: "clamp(32px, 4vw, 52px)",
  letterSpacing: 2,
  margin: 0,
  lineHeight: 1.1,
});

const Year = styled("p")({
  color: "rgba(255,255,255,0.35)",
  fontFamily: "Inter",
  margin: 0,
});

const Chips = styled("div")({ display: "flex", gap: 8, flexWrap: "wrap" });

const Duration = styled("p")({
  color: "rgba(255,255,255,0.45)",
  fontFamily: "Inter",
  fontSize: 14,
  margin: 0,
});

const Desc = styled("p")({
  color: "rgba(255,255,255,0.7)",
  fontFamily: "Inter",
  fontSize: 15,
  lineHeight: 1.8,
  margin: 0,
});

const SessionsLabel = styled("p")({
  color: "rgba(255,255,255,0.3)",
  fontFamily: "Inter",
  fontSize: 11,
  letterSpacing: 2,
  textTransform: "uppercase",
  margin: 0,
});

const Sessions = styled("div")({ display: "flex", gap: 12, flexWrap: "wrap" });

const SessionBtn = styled("button")({
  background: "none",
  border: "1px solid rgba(255,255,255,0.2)",
  color: "white",
  fontFamily: "Inter",
  fontWeight: 700,
  fontSize: 16,
  padding: "12px 28px",
  borderRadius: 8,
  cursor: "pointer",
  transition: "all 0.15s",
  "&:hover": {
    borderColor: "#e50914",
    color: "#e50914",
    background: "rgba(229,9,20,0.1)",
  },
});

const Center = styled("div")({
  color: "rgba(255,255,255,0.4)",
  fontFamily: "Inter",
  textAlign: "center",
  paddingTop: 100,
});
