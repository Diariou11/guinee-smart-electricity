import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock } from "lucide-react";

interface TicketCardProps {
  id: string;
  type: string;
  address: string;
  priority: "high" | "medium" | "low";
  status: "pending" | "in_progress" | "resolved";
  time: string;
  onClick?: () => void;
}

export const TicketCard = ({ id, type, address, priority, status, time, onClick }: TicketCardProps) => {
  const priorityColors = {
    high: "bg-destructive text-destructive-foreground",
    medium: "bg-secondary text-secondary-foreground",
    low: "bg-success text-success-foreground",
  };

  const statusLabels = {
    pending: "En attente",
    in_progress: "En cours",
    resolved: "Résolu",
  };

  return (
    <Card 
      className="p-4 shadow-card hover:shadow-hover transition-all duration-300 cursor-pointer" 
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="font-semibold text-sm text-muted-foreground">#{id}</p>
          <h4 className="font-bold text-lg mt-1">{type}</h4>
        </div>
        <Badge className={priorityColors[priority]}>
          {priority === "high" ? "Urgent" : priority === "medium" ? "Moyen" : "Faible"}
        </Badge>
      </div>
      
      <div className="space-y-2 text-sm">
        <div className="flex items-center gap-2 text-muted-foreground">
          <MapPin className="w-4 h-4" />
          <span>{address}</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Clock className="w-4 h-4" />
          <span>{time}</span>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t">
        <Badge variant="outline">{statusLabels[status]}</Badge>
      </div>
    </Card>
  );
};
