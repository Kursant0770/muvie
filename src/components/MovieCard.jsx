import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { styled } from "@mui/material/styles";
import { Typography, Chip, IconButton } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { toggleFavorite } from "../store/slices/favoritesSlice";

export default function MovieCard({ movie }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const favorites = useSelector((s) => s.favorites.list);
  const currentId = movie.id || movie._id || movie.imdbID;
  const isFav = favorites.some(
    (m) => (m.id || m._id || m.imdbID) === currentId,
  );
  const [imgError, setImgError] = useState(false);

  const poster =
    imgError || !movie.poster
      ? `https://placehold.co/300x420/1a1a2e/e50914?text=${encodeURIComponent(movie.title)}`
      : movie.poster;

  return (
    <Card>
      <PosterWrap>
        <Poster
          src={poster}
          alt={movie.title}
          onError={() => setImgError(true)}
        />
        <FavBtn size="small" onClick={() => dispatch(toggleFavorite(movie))}>
          {isFav ? (
            <FavoriteIcon sx={{ color: "#e50914", fontSize: 18 }} />
          ) : (
            <FavoriteBorderIcon sx={{ color: "white", fontSize: 18 }} />
          )}
        </FavBtn>
        {movie.rating && <RatingBadge>⭐ {movie.rating}</RatingBadge>}
      </PosterWrap>

      <Body>
        <Title title={movie.title}>{movie.title}</Title>
        <Row>
          <Chip
            label={movie.genre?.split(",")[0]}
            size="small"
            sx={{
              bgcolor: "rgba(229,9,20,0.15)",
              color: "#e50914",
              fontSize: 11,
            }}
          />
          {movie.year && (
            <Chip
              label={movie.year}
              size="small"
              sx={{
                bgcolor: "rgba(255,255,255,0.07)",
                color: "rgba(255,255,255,0.5)",
                fontSize: 11,
              }}
            />
          )}
        </Row>
        {movie.duration && <Meta>{movie.duration}</Meta>}
        <DetailBtn
          onClick={() =>
            navigate(`/movie/${movie.id || movie._id || movie.imdbID}`)
          }
        >
          Подробнее
        </DetailBtn>
      </Body>
    </Card>
  );
}

const Card = styled("div")({
  background: "#13131f",
  borderRadius: 12,
  overflow: "hidden",
  display: "flex",
  flexDirection: "column",
  height: "100%",
  transition: "transform 0.2s, box-shadow 0.2s",
  "&:hover": {
    transform: "translateY(-5px)",
    boxShadow: "0 16px 40px rgba(229,9,20,0.2)",
  },
});

const PosterWrap = styled("div")({ position: "relative" });

const Poster = styled("img")({
  width: "100%",
  height: 300,
  objectFit: "cover",
  display: "block",
});

const FavBtn = styled(IconButton)({
  position: "absolute",
  top: 8,
  right: 8,
  background: "rgba(0,0,0,0.65)",
  "&:hover": { background: "rgba(0,0,0,0.9)" },
});

const RatingBadge = styled("div")({
  position: "absolute",
  bottom: 8,
  left: 8,
  background: "rgba(0,0,0,0.7)",
  color: "#f5c518",
  fontFamily: "Inter",
  fontSize: 12,
  fontWeight: 700,
  padding: "2px 8px",
  borderRadius: 4,
});

const Body = styled("div")({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  gap: 8,
  padding: 16,
});

const Title = styled("div")({
  color: "white",
  fontFamily: "Inter",
  fontWeight: 700,
  fontSize: 15,
  lineHeight: 1.3,
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
});

const Row = styled("div")({ display: "flex", gap: 6, flexWrap: "wrap" });

const Meta = styled("div")({
  color: "rgba(255,255,255,0.35)",
  fontFamily: "Inter",
  fontSize: 12,
});

const DetailBtn = styled("button")({
  marginTop: "auto",
  background: "#e50914",
  color: "white",
  fontFamily: "Inter",
  fontWeight: 600,
  fontSize: 13,
  border: "none",
  borderRadius: 8,
  padding: "10px 0",
  cursor: "pointer",
  transition: "background 0.15s",
  "&:hover": { background: "#c40812" },
});
