import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Cpu, Gauge, Trophy, Zap } from "lucide-react";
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
  BAR: "#888888",
  default: "#E10600",
};

function getTeamColor(team: string): string {
  for (const [key, color] of Object.entries(TEAM_COLORS)) {
    if (team.toLowerCase().includes(key.toLowerCase())) return color;
  }
  return TEAM_COLORS.default;
}

interface CarDetailModalProps {
  car: Car | null;
  open: boolean;
  onClose: () => void;
}

export function CarDetailModal({ car, open, onClose }: CarDetailModalProps) {
  if (!car) return null;
  const teamColor = getTeamColor(car.team);

  const achievements = car.achievements
    .split(",")
    .map((a) => a.trim())
    .filter(Boolean);

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => !o && onClose()}
      data-ocid="car.dialog"
    >
      <DialogContent className="max-w-2xl bg-popover border-border p-0 overflow-hidden">
        {/* Header accent */}
        <div className="h-1 w-full" style={{ backgroundColor: teamColor }} />

        <div className="p-6 space-y-6">
          <DialogHeader>
            <div className="flex items-start justify-between gap-4">
              <div>
                <DialogTitle className="font-display text-2xl font-bold leading-tight text-foreground">
                  {car.name}
                </DialogTitle>
                <div className="flex items-center gap-2 mt-2">
                  <div
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: teamColor }}
                  />
                  <span
                    className="text-sm font-semibold"
                    style={{ color: teamColor }}
                  >
                    {car.team}
                  </span>
                  <span className="text-muted-foreground">•</span>
                  <span className="text-sm text-muted-foreground">
                    {car.year.toString()}
                  </span>
                  <Badge
                    variant="outline"
                    className="ml-1 text-xs border-border text-muted-foreground"
                  >
                    {car.era}
                  </Badge>
                </div>
              </div>
            </div>
          </DialogHeader>

          <Separator className="bg-border" />

          {/* Stats grid */}
          <div className="grid grid-cols-3 gap-3">
            <div className="flex flex-col items-center gap-1.5 p-3 rounded-lg bg-muted text-center">
              <Cpu className="w-5 h-5 text-f1-red" />
              <span className="text-xs text-muted-foreground uppercase tracking-wide font-semibold">
                Engine
              </span>
              <span className="text-sm font-bold text-foreground leading-tight">
                {car.engineSpec}
              </span>
            </div>
            <div className="flex flex-col items-center gap-1.5 p-3 rounded-lg bg-muted text-center">
              <Gauge className="w-5 h-5 text-f1-red" />
              <span className="text-xs text-muted-foreground uppercase tracking-wide font-semibold">
                Top Speed
              </span>
              <span className="text-sm font-bold text-foreground">
                {car.topSpeed}
              </span>
            </div>
            <div className="flex flex-col items-center gap-1.5 p-3 rounded-lg bg-muted text-center">
              <Zap className="w-5 h-5 text-f1-red" />
              <span className="text-xs text-muted-foreground uppercase tracking-wide font-semibold">
                Power
              </span>
              <span className="text-sm font-bold text-foreground">
                {car.horsepower}
              </span>
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-2 text-sm uppercase tracking-widest text-f1-red">
              History
            </h4>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {car.description}
            </p>
          </div>

          {/* Achievements */}
          {achievements.length > 0 && (
            <div>
              <h4 className="font-display font-semibold text-foreground mb-3 text-sm uppercase tracking-widest text-f1-red flex items-center gap-1.5">
                <Trophy className="w-4 h-4" />
                Achievements
              </h4>
              <ul className="space-y-1.5">
                {achievements.map((ach) => (
                  <li
                    key={ach}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <span className="text-f1-red mt-0.5 font-bold">›</span>
                    <span>{ach}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
