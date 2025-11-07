import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Wrench, ArrowLeft, MapPin, Navigation } from "lucide-react";
import { Link } from "react-router-dom";
import { TechnicienMenu } from "@/components/TechnicienMenu";
import { FloatingEVAButton } from "@/components/FloatingEVAButton";
import Map from "@/components/Map";

const CarteInterventions = () => {
  const nearbyTickets = [
    { 
      id: "TKT-2025-00123", 
      distance: "1.2 km", 
      priority: "high",
      coordinates: [9.6412, 0.3901] as [number, number] // Libreville, Gabon
    },
    { 
      id: "TKT-2025-00122", 
      distance: "2.5 km", 
      priority: "medium",
      coordinates: [9.6550, 0.4162] as [number, number]
    },
    { 
      id: "TKT-2025-00124", 
      distance: "3.1 km", 
      priority: "low",
      coordinates: [9.6200, 0.3800] as [number, number]
    },
  ];

  const mapMarkers = nearbyTickets.map(ticket => ({
    coordinates: ticket.coordinates,
    title: ticket.id,
    description: `Distance: ${ticket.distance}`,
    color: ticket.priority === "high" ? "#ef4444" : 
           ticket.priority === "medium" ? "#f59e0b" : "#10b981"
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-success/5">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Link to="/technicien/tickets">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-success rounded-lg flex items-center justify-center">
              <MapPin className="w-6 h-6 text-success-foreground" />
            </div>
            <h1 className="text-xl font-bold">Carte des interventions</h1>
          </div>
          <TechnicienMenu />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Interactive Map */}
        <Card className="p-0 mb-6 shadow-card h-96 overflow-hidden">
          <Map 
            center={[9.6412, 0.3901]}
            zoom={12}
            markers={mapMarkers}
          />
        </Card>

        <h3 className="font-bold text-lg mb-4">Interventions à proximité</h3>
        <div className="space-y-3">
          {nearbyTickets.map((ticket) => (
            <Card key={ticket.id} className="p-4 shadow-card hover:shadow-hover transition-all cursor-pointer">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-success/10 rounded-full flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-success" />
                  </div>
                  <div>
                    <p className="font-semibold">{ticket.id}</p>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <Navigation className="w-3 h-3" />
                      {ticket.distance}
                    </p>
                  </div>
                </div>
                <Badge className={
                  ticket.priority === "high" ? "bg-destructive" :
                  ticket.priority === "medium" ? "bg-secondary" :
                  "bg-success"
                }>
                  {ticket.priority === "high" ? "Urgent" : 
                   ticket.priority === "medium" ? "Moyen" : "Faible"}
                </Badge>
              </div>
            </Card>
          ))}
        </div>
      </main>
      <FloatingEVAButton />
    </div>
  );
};

export default CarteInterventions;
