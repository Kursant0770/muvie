import { styled } from "@mui/material/styles";
import { Typography } from "@mui/material";
import MovieCard from "./MovieCard";

export default function MovieList({ movies, loading }) {
  if (loading)
    return (
      <Center>
        <Hint>Загрузка фильмов...</Hint>
      </Center>
    );
  if (!movies?.length)
    return (
      <Center>
        <Hint>Фильмы не найдены</Hint>
      </Center>
    );

  return (
    <Grid>
      {movies.map((movie, index) => (
        <MovieCard
          key={movie.id || movie.imdbID || `movie-${index}`}
          movie={movie}
        />
      ))}
    </Grid>
  );
}

const Grid = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",
  gap: 24,
  [theme.breakpoints.down("lg")]: { gridTemplateColumns: "repeat(3, 1fr)" },
  [theme.breakpoints.down("md")]: { gridTemplateColumns: "repeat(2, 1fr)" },
  [theme.breakpoints.down("sm")]: { gridTemplateColumns: "1fr" },
}));

const Center = styled("div")({ textAlign: "center", paddingTop: 80 });

const Hint = styled(Typography)({
  color: "rgba(255,255,255,0.4)",
  fontFamily: "Inter",
});
