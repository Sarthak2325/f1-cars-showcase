import { Button } from "@/components/ui/button";
import { motion } from "motion/react";
import type { Car } from "../backend.d";

const TEAM_COLORS: Record<string, string> = {
  Ferrari: "#E8002D",
  McLaren: "#FF8000",
  Mercedes: "#00D2BE",
  "Red Bull": "#3671C6",
  Williams: "#005AFF",
  Renault: "#FFF500",
  Alpine: "#0090FF",
  "Aston Martin": "#006F62",
  Haas: "#B6BABD",
  Lotus: "#FFB800",
  Brabham: "#00843D",
  Tyrrell: "#003DA5",
  Ligier: "#003DA5",
  BRM: "#006400",
  Cooper: "#4CAF50",
  "Matra-Ford": "#003DA5",
  Benetton: "#0040B0",
  "Jordan Grand Prix": "#FFD700",
  BAR: "#FFFFFF",
  default: "#E10600",
};

function getTeamColor(team: string): string {
  for (const [key, color] of Object.entries(TEAM_COLORS)) {
    if (team.toLowerCase().includes(key.toLowerCase())) return color;
  }
  return TEAM_COLORS.default;
}

interface CarCardProps {
  car: Car;
  index: number;
  onViewHistory: (car: Car) => void;
}

export function CarCard({ car, index, onViewHistory }: CarCardProps) {
  const teamColor = getTeamColor(car.team);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      className="card-hover group relative flex flex-col rounded-lg overflow-hidden bg-card border border-border"
      data-ocid={`car.item.${index + 1}`}
    >
      {/* Team color accent bar */}
      <div
        className="h-1 w-full flex-shrink-0"
        style={{ backgroundColor: teamColor }}
      />

      <div className="flex flex-col flex-1 p-5 gap-3">
        {/* Year badge */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold tracking-widest uppercase text-muted-foreground">
            {car.era}
          </span>
          <span
            className="text-xs font-bold px-2 py-0.5 rounded-sm"
            style={{ backgroundColor: `${teamColor}22`, color: teamColor }}
          >
            {car.year.toString()}
          </span>
        </div>

        {/* Car name */}
        <h3 className="font-display font-bold text-xl leading-tight text-foreground group-hover:text-f1-red transition-colors duration-200">
          {car.name}
        </h3>

        {/* Team */}
        <div className="flex items-center gap-2">
          <div
            className="w-2 h-2 rounded-full flex-shrink-0"
            style={{ backgroundColor: teamColor }}
          />
          <span className="text-sm text-muted-foreground font-medium">
            {car.team}
          </span>
        </div>

        {/* Description preview */}
        <p className="text-sm text-muted-foreground line-clamp-3 flex-1">
          {car.description}
        </p>

        {/* Footer */}
        <div className="pt-2 border-t border-border">
          <Button
            variant="ghost"
            size="sm"
            className="w-full text-f1-red hover:bg-f1-red hover:text-white transition-colors duration-200 font-semibold tracking-wide"
            onClick={() => onViewHistory(car)}
            data-ocid={`car.open_modal_button.${index + 1}`}
          >
            View History →
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
