import { useNavigate } from "react-router-dom";
import { styled } from "@mui/material/styles";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <Page>
      <Code>404</Code>
      <Title>Страница не найдена</Title>
      <Desc>
        Упс! Похоже, этот сеанс уже закончился или такой страницы никогда не
        существовало.
      </Desc>
      <HomeBtn onClick={() => navigate("/")}>Вернуться на главную</HomeBtn>
    </Page>
  );
}

const Page = styled("div")({
  background: "#0d0d14",
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
  padding: "0 24px",
});

const Code = styled("h1")({
  fontFamily: "'Bebas Neue', sans-serif",
  fontSize: 140,
  color: "#e50914",
  margin: 0,
  lineHeight: 1,
  letterSpacing: 4,
});

const Title = styled("h2")({
  fontFamily: "Inter",
  color: "white",
  fontSize: 24,
  fontWeight: 700,
  margin: "16px 0 8px",
});

const Desc = styled("p")({
  fontFamily: "Inter",
  color: "rgba(255,255,255,0.4)",
  maxWidth: 400,
  fontSize: 15,
  margin: "0 0 32px",
  lineHeight: 1.5,
});

const HomeBtn = styled("button")({
  background: "#e50914",
  color: "white",
  fontFamily: "Inter",
  fontWeight: 600,
  fontSize: 14,
  border: "none",
  borderRadius: 8,
  padding: "12px 24px",
  cursor: "pointer",
  transition: "background 0.15s, transform 0.1s",
  "&:hover": { background: "#c40812" },
  "&:active": { transform: "scale(0.98)" },
});
