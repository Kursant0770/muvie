import { styled } from "@mui/material/styles";
import { Typography } from "@mui/material";
import Seat from "./Seat";
import { ROWS } from "../data/constants";

export default function SeatGrid({ seats, selectedSeats, onToggle }) {
  // ИСПРАВЛЕНО: Проверяем по координатам, так как id больше нет
  const isSelected = (seat) =>
    selectedSeats.some((s) => s.row === seat.row && s.col === seat.col);

  const rows = Array.from({ length: ROWS }, (_, i) =>
    seats.filter((s) => s.row === i),
  );

  return (
    <Wrap>
      <ScreenWrap>
        <Screen>
          <ScreenText>ЭКРАН</ScreenText>
        </Screen>
        <ScreenLine />
      </ScreenWrap>

      {rows.map((rowSeats, rowIdx) => (
        <Row key={rowIdx}>
          <RowNum>{rowIdx + 1}</RowNum>
          {rowSeats.map((seat) => (
            <Seat
              key={`seat-r${seat.row}-c${seat.col}`}
              seat={seat}
              isSelected={isSelected(seat)}
              isOccupied={seat.isOccupied}
              onToggle={onToggle}
            />
          ))}
          <RowNum>{rowIdx + 1}</RowNum>
        </Row>
      ))}

      <Legend>
        {[
          {
            bg: "rgba(255,255,255,0.08)",
            border: "rgba(255,255,255,0.15)",
            label: "Свободно",
          },
          { bg: "#e50914", border: "#e50914", label: "Выбрано" },
          { bg: "#2a2a3a", border: "#333", label: "Занято" },
        ].map((item) => (
          <LegendItem key={item.label}>
            <LegendDot
              style={{ background: item.bg, borderColor: item.border }}
            />
            <Typography
              sx={{
                color: "rgba(255,255,255,0.4)",
                fontSize: 12,
                fontFamily: "Inter",
              }}
            >
              {item.label}
            </Typography>
          </LegendItem>
        ))}
      </Legend>
    </Wrap>
  );
}

const Wrap = styled("div")({ overflowX: "auto" });

const ScreenWrap = styled("div")({ textAlign: "center", marginBottom: 24 });

const Screen = styled("div")({
  display: "inline-block",
  padding: "4px 80px",
  background:
    "linear-gradient(180deg, rgba(229,9,20,0.5) 0%, transparent 100%)",
  borderRadius: "6px 6px 0 0",
  border: "1px solid rgba(229,9,20,0.4)",
  borderBottom: "none",
});

const ScreenText = styled("span")({
  color: "rgba(255,255,255,0.5)",
  fontFamily: "Inter",
  fontSize: 11,
  letterSpacing: 4,
});

const ScreenLine = styled("hr")({
  border: "none",
  borderTop: "1px solid rgba(229,9,20,0.25)",
  margin: 0,
});

const Row = styled("div")({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: 5,
  marginBottom: 5,
});

const RowNum = styled("span")({
  color: "rgba(255,255,255,0.2)",
  fontFamily: "Inter",
  fontSize: 10,
  width: 18,
  textAlign: "center",
  flexShrink: 0,
});

const Legend = styled("div")({
  display: "flex",
  gap: 24,
  justifyContent: "center",
  marginTop: 20,
});

const LegendItem = styled("div")({
  display: "flex",
  alignItems: "center",
  gap: 6,
});

const LegendDot = styled("div")({
  width: 14,
  height: 14,
  borderRadius: 3,
  border: "1px solid",
});
