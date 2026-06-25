import { useState, useEffect } from "react";
import { styled } from "@mui/material/styles";
import { Typography, ToggleButton } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { getMovies } from "../api/movieApi";
import MovieList from "../components/MovieList";

const ALL = "Все";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState(ALL);

  useEffect(() => {
    setLoading(true);
    getMovies()
      .then(setMovies)
      .finally(() => setLoading(false));
  }, []);

  const genres = [
    ALL,
    ...new Set(
      movies.flatMap((m) => m.genre?.split(",").map((g) => g.trim()) || []),
    ),
  ];

  const filtered = movies.filter((m) => {
    const matchSearch = m.title?.toLowerCase().includes(search.toLowerCase());
    const matchGenre = genre === ALL || m.genre?.includes(genre);
    return matchSearch && matchGenre;
  });

  return (
    <Page>
      <Hero>
        <HeroTitle>Сейчас в кино</HeroTitle>
        <HeroSub>Выбирайте фильм, сеанс и места — всё онлайн</HeroSub>
        <SearchBox>
          <SearchIcon sx={{ color: "rgba(255,255,255,0.35)", fontSize: 20 }} />
          <SearchInput
            placeholder="Поиск фильмов..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </SearchBox>
      </Hero>

      <Content>
        <FilterRow>
          {genres.map((g) => (
            <ToggleButton
              key={g}
              value={g}
              selected={genre === g}
              onChange={() => setGenre(g)}
              size="small"
              sx={{
                color: "rgba(255,255,255,0.55)",
                border: "1px solid rgba(255,255,255,0.12) !important",
                fontFamily: "Inter",
                textTransform: "none",
                borderRadius: "20px !important",
                px: 2,
                "&.Mui-selected": {
                  bgcolor: "#e50914 !important",
                  color: "white",
                  borderColor: "#e50914 !important",
                },
              }}
            >
              {g}
            </ToggleButton>
          ))}
        </FilterRow>

        <Divider />
        <MovieList movies={filtered} loading={loading} />
      </Content>
    </Page>
  );
}

const Page = styled("div")({
  background: "#0d0d14",
  minHeight: "100vh",
  paddingBottom: 64,
});

const Hero = styled("div")({
  background: "linear-gradient(180deg, rgba(229,9,20,0.18) 0%, #0d0d14 100%)",
  padding: "60px 16px",
  textAlign: "center",
});

const HeroTitle = styled("h1")({
  fontFamily: "'Bebas Neue', sans-serif",
  color: "white",
  fontSize: "clamp(36px, 6vw, 64px)",
  letterSpacing: 5,
  margin: 0,
});

const HeroSub = styled("p")({
  color: "rgba(255,255,255,0.4)",
  fontFamily: "Inter",
  marginTop: 8,
});

const SearchBox = styled("div")({
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  marginTop: 20,
  padding: "10px 20px",
  background: "rgba(255,255,255,0.07)",
  borderRadius: 12,
  border: "1px solid rgba(255,255,255,0.1)",
  width: "min(400px, 90%)",
  "&:focus-within": {
    borderColor: "#e50914",
    background: "rgba(255,255,255,0.1)",
  },
});

const SearchInput = styled("input")({
  background: "none",
  border: "none",
  outline: "none",
  color: "white",
  fontFamily: "Inter",
  fontSize: 14,
  flex: 1,
  "::placeholder": { color: "rgba(255,255,255,0.3)" },
});

const Content = styled("div")({
  maxWidth: 1280,
  margin: "0 auto",
  padding: "0 24px",
});

const FilterRow = styled("div")({
  display: "flex",
  flexWrap: "wrap",
  gap: 8,
  marginBottom: 16,
});

const Divider = styled("hr")({
  border: "none",
  borderTop: "1px solid rgba(255,255,255,0.06)",
  marginBottom: 32,
});
