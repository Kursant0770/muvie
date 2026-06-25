import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { styled } from "@mui/material/styles";
import { Chip } from "@mui/material";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import { getBookings } from "../api/movieApi";

export default function MyBookings() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getBookings()
      .then(setBookings)
      .finally(() => setLoading(false));
  }, []);

  return (
    <Page>
      <Inner>
        <Header>
          <ConfirmationNumberIcon sx={{ color: "#e50914", fontSize: 34 }} />
          <PageTitle>Мои билеты</PageTitle>
        </Header>

        {loading && <Hint>Загрузка...</Hint>}

        {!loading && bookings.length === 0 && (
          <Empty>
            <Hint>У вас пока нет бронирований</Hint>
            <GoBtn onClick={() => navigate("/")}>Выбрать фильм</GoBtn>
          </Empty>
        )}

        {!loading &&
          [...bookings].reverse().map((b) => (
            <BookingCard key={b.id}>
              <CardHead>
                <MovieTitle>{b.movie?.title}</MovieTitle>
                <DateText>{b.date}</DateText>
              </CardHead>
              <CardBody>
                <ChipsRow>
                  <Chip
                    label={`Сеанс: ${b.session}`}
                    size="small"
                    sx={{
                      bgcolor: "rgba(255,255,255,0.07)",
                      color: "rgba(255,255,255,0.7)",
                      fontFamily: "Inter",
                    }}
                  />
                  <Chip
                    label={`Билетов: ${b.seats?.length}`}
                    size="small"
                    sx={{
                      bgcolor: "rgba(255,255,255,0.07)",
                      color: "rgba(255,255,255,0.7)",
                      fontFamily: "Inter",
                    }}
                  />
                </ChipsRow>

                <SeatsRow>
                  {b.seats?.map((s, i) => (
                    <Chip
                      key={i}
                      label={`Р${s.row + 1} М${s.col + 1}`}
                      size="small"
                      sx={{
                        bgcolor: "rgba(229,9,20,0.12)",
                        color: "#e50914",
                        fontFamily: "Inter",
                        fontSize: 11,
                      }}
                    />
                  ))}
                </SeatsRow>

                <CardDivider />

                <Footer>
                  <CustomerInfo>
                    <span>
                      {b.customer?.firstName} {b.customer?.lastName}
                    </span>
                    <span>{b.customer?.email}</span>
                  </CustomerInfo>
                  <Total>{b.total} сом</Total>
                </Footer>
              </CardBody>
            </BookingCard>
          ))}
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
  maxWidth: 760,
  margin: "0 auto",
  padding: "40px 24px 0",
});

const Header = styled("div")({
  display: "flex",
  alignItems: "center",
  gap: 12,
  marginBottom: 32,
});

const PageTitle = styled("h2")({
  fontFamily: "'Bebas Neue', sans-serif",
  color: "white",
  letterSpacing: 3,
  fontSize: 40,
  margin: 0,
});

const Hint = styled("p")({
  color: "rgba(255,255,255,0.35)",
  fontFamily: "Inter",
  textAlign: "center",
  paddingTop: 40,
});

const Empty = styled("div")({ textAlign: "center" });

const GoBtn = styled("button")({
  background: "#e50914",
  color: "white",
  border: "none",
  borderRadius: 8,
  padding: "12px 32px",
  fontFamily: "Inter",
  fontWeight: 600,
  fontSize: 14,
  cursor: "pointer",
  marginTop: 16,
  "&:hover": { background: "#c40812" },
});

const BookingCard = styled("div")({
  background: "#13131f",
  border: "1px solid rgba(255,255,255,0.07)",
  borderRadius: 12,
  overflow: "hidden",
  marginBottom: 20,
});

const CardHead = styled("div")({
  background: "rgba(229,9,20,0.1)",
  borderBottom: "1px solid rgba(229,9,20,0.12)",
  padding: "12px 20px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  flexWrap: "wrap",
  gap: 8,
});

const MovieTitle = styled("span")({
  color: "#e50914",
  fontFamily: "Inter",
  fontWeight: 700,
});

const DateText = styled("span")({
  color: "rgba(255,255,255,0.3)",
  fontFamily: "Inter",
  fontSize: 12,
});

const CardBody = styled("div")({ padding: "20px" });

const ChipsRow = styled("div")({
  display: "flex",
  gap: 8,
  flexWrap: "wrap",
  marginBottom: 12,
});

const SeatsRow = styled("div")({ display: "flex", gap: 8, flexWrap: "wrap" });

const CardDivider = styled("hr")({
  border: "none",
  borderTop: "1px solid rgba(255,255,255,0.06)",
  margin: "16px 0",
});

const Footer = styled("div")({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
});

const CustomerInfo = styled("div")({
  display: "flex",
  flexDirection: "column",
  gap: 2,
  color: "rgba(255,255,255,0.4)",
  fontFamily: "Inter",
  fontSize: 13,
});

const Total = styled("span")({
  color: "white",
  fontFamily: "Inter",
  fontWeight: 700,
  fontSize: 20,
});
