import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart3, ArrowLeft, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { ManagerMenu } from "@/components/ManagerMenu";
import { FloatingEVAButton } from "@/components/FloatingEVAButton";
import Map from "@/components/Map";

const CarteZones = () => {
  const zones = [
    { 
      name: "Conakry Centre", 
      tickets: 45, 
      status: "normal",
      coordinates: [-13.6785, 9.6412] as [number, number] // Conakry, Guinée
    },
    { 
      name: "Matam", 
      tickets: 23, 
      status: "alert",
      coordinates: [-13.6500, 9.5500] as [number, number]
    },
    { 
      name: "Ratoma", 
      tickets: 18, 
      status: "normal",
      coordinates: [-13.6900, 9.5700] as [number, number]
    },
    { 
      name: "Kindia", 
      tickets: 34, 
      status: "warning",
      coordinates: [-12.8644, 10.0569] as [number, number]
    },
  ];

  const mapMarkers = zones.map(zone => ({
    coordinates: zone.coordinates,
    title: zone.name,
    description: `${zone.tickets} tickets actifs`,
    color: zone.status === "normal" ? "#10b981" : 
           zone.status === "warning" ? "#f59e0b" : "#ef4444"
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Link to="/manager/dashboard">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
              <MapPin className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold">Vue par zone</h1>
          </div>
          <ManagerMenu />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <Card className="p-0 mb-6 shadow-card h-96 overflow-hidden">
          <Map 
            center={[-13.6785, 9.6412]}
            zoom={8}
            markers={mapMarkers}
          />
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {zones.map((zone) => (
            <Card key={zone.name} className="p-6 shadow-card hover:shadow-hover transition-all">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-bold text-lg">{zone.name}</h3>
                  <p className="text-sm text-muted-foreground">{zone.tickets} tickets actifs</p>
                </div>
                <Badge className={
                  zone.status === "normal" ? "bg-success" :
                  zone.status === "warning" ? "bg-secondary" :
                  "bg-destructive"
                }>
                  {zone.status === "normal" ? "Normal" :
                   zone.status === "warning" ? "Attention" : "Alerte"}
                </Badge>
              </div>
              <Button variant="outline" className="w-full">
                Voir les détails
              </Button>
            </Card>
          ))}
        </div>
      </main>
      <FloatingEVAButton />
    </div>
  );
};

export default CarteZones;
