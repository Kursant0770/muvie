import { styled } from "@mui/material/styles";
import { Link } from "react-router-dom";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import AppRoutes from "./routes/AppRoutes";
import { useEffect } from "react";

export default function App() {
  useEffect(() => {
    let userId = localStorage.getItem("cinema_user_id");
    if (!userId) {
      userId = "user-" + Math.floor(Math.random() * 1000000000);
      localStorage.setItem("cinema_user_id", userId);
    }
  }, []);

  return (
    <Root>
      <Nav>
        <Logo to="/">CINEBOOK</Logo>
        <NavLinks>
          <NavLink to="/">Фильмы</NavLink>
          <NavLink to="/favorites">Избранное</NavLink>
          <NavLink to="/my-bookings">
            <ConfirmationNumberIcon sx={{ fontSize: 20 }} />
          </NavLink>
        </NavLinks>
      </Nav>
      <Main>
        <AppRoutes />
      </Main>
      <Footer>© 2026 CINEBOOK</Footer>
    </Root>
  );
}

const Root = styled("div")({
  display: "flex",
  flexDirection: "column",
  minHeight: "100vh",
  background: "#0d0d14",
});

const Nav = styled("header")({
  position: "sticky",
  top: 0,
  zIndex: 100,
  background: "#0a0a0f",
  borderBottom: "1px solid rgba(255,255,255,0.07)",
  display: "flex",
  alignItems: "center",
  padding: "0 24px",
  height: 60,
});

const Logo = styled(Link)({
  fontFamily: "'Bebas Neue', sans-serif",
  color: "#e50914",
  textDecoration: "none",
  fontSize: 24,
  letterSpacing: 3,
});

const NavLinks = styled("div")({
  marginLeft: "auto",
  display: "flex",
  alignItems: "center",
  gap: 16,
});

const NavLink = styled(Link)({
  color: "rgba(255,255,255,0.7)",
  textDecoration: "none",
  fontFamily: "Inter",
  fontSize: 14,
  display: "flex",
  alignItems: "center",
  "&:hover": { color: "white" },
});

const Main = styled("main")({ flex: 1 });

const Footer = styled("footer")({
  textAlign: "center",
  padding: "16px 0",
  background: "#0a0a0f",
  borderTop: "1px solid rgba(255,255,255,0.05)",
  color: "rgba(255,255,255,0.2)",
  fontFamily: "Inter",
  fontSize: 13,
});
