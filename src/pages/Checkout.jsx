import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { styled } from "@mui/material/styles";
import { TextField, Fade } from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";
import { createBooking } from "../api/movieApi";
import { clearBooking } from "../store/slices/bookingSlice";
import { TICKET_PRICE } from "../data/constants";

const inputSx = {
  "& .MuiOutlinedInput-root": {
    color: "white",
    fontFamily: "Inter",
    bgcolor: "rgba(255,255,255,0.04)",
    borderRadius: 2,
    "& fieldset": { borderColor: "rgba(255,255,255,0.12)" },
    "&:hover fieldset": { borderColor: "rgba(229,9,20,0.5)" },
    "&.Mui-focused fieldset": { borderColor: "#e50914" },
  },
  "& .MuiInputLabel-root": {
    color: "rgba(255,255,255,0.4)",
    fontFamily: "Inter",
  },
  "& .MuiInputLabel-root.Mui-focused": { color: "#e50914" },
  "& .MuiFormHelperText-root": { fontFamily: "Inter" },
};

export default function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { movie, session, selectedSeats } = useSelector((s) => s.booking);
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const total = selectedSeats.length * TICKET_PRICE;

  const onSubmit = async (data) => {
    setSubmitting(true);

    const payload = {
      movieId: movie.id,
      movieTitle: movie.title,
      session,
      seats: selectedSeats.map((s) => ({ row: s.row, col: s.col })),
      total,
      customer: data,
      date: new Date().toLocaleString("ru-RU"),
    };

    await createBooking(payload);
    dispatch(clearBooking());
    setSuccess(true);
    setTimeout(() => navigate("/my-bookings"), 2500);
  };

  if (success) {
    return (
      <Page>
        <Fade in timeout={600}>
          <SuccessBox>
            <CheckCircleOutlineIcon
              sx={{ fontSize: 90, color: "#4caf50", marginBottom: 16 }}
            />
            <SuccessTitle>Booking Successful</SuccessTitle>
            <SuccessHint>
              Перенаправляем на страницу ваших билетов...
            </SuccessHint>
          </SuccessBox>
        </Fade>
      </Page>
    );
  }

  return (
    <Page>
      <Inner>
        <PageTitle>Оформление заказа</PageTitle>
        <PageSub>Введите данные для получения билетов</PageSub>

        <Layout>
          <FormCard onSubmit={handleSubmit(onSubmit)}>
            <FormTitle>Данные покупателя</FormTitle>
            <Fields>
              <TextField
                label="Имя"
                fullWidth
                sx={inputSx}
                error={!!errors.firstName}
                helperText={errors.firstName?.message}
                {...register("firstName", {
                  required: "Введите имя",
                  minLength: { value: 2, message: "Минимум 2 символа" },
                })}
              />
              <TextField
                label="Фамилия"
                fullWidth
                sx={inputSx}
                error={!!errors.lastName}
                helperText={errors.lastName?.message}
                {...register("lastName", {
                  required: "Введите фамилию",
                  minLength: { value: 2, message: "Минимум 2 символа" },
                })}
              />
              <TextField
                label="Email"
                type="email"
                fullWidth
                sx={inputSx}
                error={!!errors.email}
                helperText={errors.email?.message}
                {...register("email", {
                  required: "Введите email",
                  pattern: {
                    value: /^\S+@\S+\.\S+$/,
                    message: "Некорректный email",
                  },
                })}
              />
              <TextField
                label="Телефон"
                type="tel"
                fullWidth
                sx={inputSx}
                error={!!errors.phone}
                helperText={errors.phone?.message}
                {...register("phone", {
                  required: "Введите телефон",
                  pattern: {
                    value: /^[+\d][\d\s\-()]{6,}$/,
                    message: "Некорректный номер",
                  },
                })}
              />
              <SubmitBtn type="submit" disabled={submitting}>
                {submitting ? "Отправка..." : "Подтвердить заказ"}
              </SubmitBtn>
            </Fields>
          </FormCard>

          <Summary>
            <SummaryTitle>Сводка</SummaryTitle>
            {movie && <MovieName>{movie.title}</MovieName>}
            {session && <SessionText>Сеанс {session}</SessionText>}
            <SDivider />
            {selectedSeats.map((s) => (
              <SeatLine key={`summary-row-${s.row}-col-${s.col}`}>
                <span>
                  Ряд {s.row + 1}, место {s.col + 1}
                </span>
                <span>{TICKET_PRICE} сом</span>
              </SeatLine>
            ))}
            <SDivider />
            <TotalLine>
              <span>Итого</span>
              <TotalPrice>{total} сом</TotalPrice>
            </TotalLine>
          </Summary>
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
  maxWidth: 900,
  margin: "0 auto",
  padding: "40px 24px 0",
});

const PageTitle = styled("h2")({
  fontFamily: "'Bebas Neue', sans-serif",
  color: "white",
  letterSpacing: 3,
  fontSize: 40,
  margin: 0,
});

const PageSub = styled("p")({
  color: "rgba(255,255,255,0.4)",
  fontFamily: "Inter",
  marginBottom: 32,
});

const Layout = styled("div")(({ theme }) => ({
  display: "flex",
  gap: 32,
  [theme.breakpoints.down("md")]: { flexDirection: "column" },
}));

const FormCard = styled("form")({
  flex: 1,
  background: "#13131f",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: 12,
  padding: 32,
});

const FormTitle = styled("h3")({
  color: "white",
  fontFamily: "Inter",
  fontWeight: 700,
  margin: "0 0 24px",
});

const Fields = styled("div")({
  display: "flex",
  flexDirection: "column",
  gap: 20,
});

const SubmitBtn = styled("button")(({ disabled }) => ({
  background: disabled ? "rgba(255,255,255,0.08)" : "#e50914",
  color: disabled ? "rgba(255,255,255,0.3)" : "white",
  border: "none",
  borderRadius: 8,
  padding: "16px 0",
  fontFamily: "Inter",
  fontWeight: 700,
  fontSize: 16,
  cursor: disabled ? "not-allowed" : "pointer",
  transition: "background 0.15s",
  "&:hover": !disabled ? { background: "#c40812" } : {},
}));

const Summary = styled("div")({
  background: "#13131f",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: 12,
  padding: 24,
  width: 260,
  flexShrink: 0,
  alignSelf: "flex-start",
});

const SummaryTitle = styled("h3")({
  color: "white",
  fontFamily: "Inter",
  fontWeight: 700,
  margin: "0 0 16px",
});

const MovieName = styled("p")({
  color: "rgba(255,255,255,0.85)",
  fontFamily: "Inter",
  fontWeight: 600,
  margin: "0 0 4px",
});

const SessionText = styled("p")({
  color: "rgba(255,255,255,0.35)",
  fontFamily: "Inter",
  fontSize: 13,
  margin: 0,
});

const SDivider = styled("hr")({
  border: "none",
  borderTop: "1px solid rgba(255,255,255,0.08)",
  margin: "16px 0",
});

const SeatLine = styled("div")({
  display: "flex",
  justifyContent: "space-between",
  color: "rgba(255,255,255,0.5)",
  fontFamily: "Inter",
  fontSize: 13,
  marginBottom: 6,
});

const TotalLine = styled("div")({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  color: "rgba(255,255,255,0.6)",
  fontFamily: "Inter",
  fontWeight: 600,
});

const TotalPrice = styled("span")({
  color: "#e50914",
  fontWeight: 700,
  fontSize: 22,
});

const SuccessBox = styled("div")({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  height: "100vh",
  textAlign: "center",
});

const SuccessTitle = styled("h1")({
  fontFamily: "'Bebas Neue', sans-serif",
  color: "white",
  letterSpacing: 4,
  fontSize: 48,
  margin: 0,
});

const SuccessHint = styled("p")({
  color: "rgba(255,255,255,0.45)",
  fontFamily: "Inter",
  marginTop: 8,
});
