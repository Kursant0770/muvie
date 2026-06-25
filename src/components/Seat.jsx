import { styled } from "@mui/material/styles";
import { Tooltip } from "@mui/material";

export default function Seat({ seat, isSelected, onToggle }) {
  return (
    <Tooltip
      title={
        seat.isOccupied
          ? "Занято"
          : isSelected
            ? `Ряд ${seat.row + 1}, место ${seat.col + 1} — выбрано`
            : `Ряд ${seat.row + 1}, место ${seat.col + 1}`
      }
      arrow
    >
      <SeatBox
        occupied={seat.isOccupied ? 1 : 0}
        selected={isSelected ? 1 : 0}
        onClick={() => !seat.isOccupied && onToggle(seat)}
      />
    </Tooltip>
  );
}

const SeatBox = styled("div")(({ occupied, selected }) => ({
  width: 34,
  height: 34,
  borderRadius: "6px 6px 3px 3px",
  cursor: occupied ? "not-allowed" : "pointer",
  backgroundColor: occupied
    ? "#2a2a3a"
    : selected
      ? "#e50914"
      : "rgba(255,255,255,0.08)",
  border: `1px solid ${occupied ? "#333" : selected ? "#e50914" : "rgba(255,255,255,0.15)"}`,
  transition: "all 0.15s",
  "&:hover": occupied
    ? {}
    : {
        backgroundColor: selected ? "#c40812" : "rgba(229,9,20,0.25)",
        borderColor: "#e50914",
        transform: "scale(1.1)",
      },
}));
