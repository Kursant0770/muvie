import { useSelector } from "react-redux";
import { styled } from "@mui/material/styles";
import MovieList from "../components/MovieList";

export default function Favorites() {
  const favorites = useSelector((s) => s.favorites.list);

  return (
    <Page>
      <Title>Избранные фильмы</Title>
      {favorites.length === 0 ? (
        <EmptyText>Вы ещё не добавили ни одного фильма в избранное</EmptyText>
      ) : (
        <MovieList movies={favorites} loading={false} />
      )}
    </Page>
  );
}

const Page = styled("div")({
  background: "#0d0d14",
  minHeight: "100vh",
  padding: "40px 24px",
  maxWidth: 1200,
  margin: "0 auto",
});

const Title = styled("h2")({
  fontFamily: "'Bebas Neue', sans-serif",
  color: "white",
  letterSpacing: 3,
  fontSize: 40,
  margin: "0 0 32px 0",
});

const EmptyText = styled("p")({
  color: "rgba(255,255,255,0.4)",
  fontFamily: "Inter",
  textAlign: "center",
  paddingTop: 40,
});
