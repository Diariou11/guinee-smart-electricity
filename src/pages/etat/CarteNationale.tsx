import { Card } from "@/components/ui/card";
import { EtatMenu } from "@/components/EtatMenu";
import { Link } from "react-router-dom";
import guineaLogo from "@/assets/guinea-smart-logo.png";
import Map from "@/components/Map";

const CarteNationale = () => {
  const regions = [
    { id: 1, name: "Conakry", lat: 9.6412, lng: -13.5784, incidents: 15 },
    { id: 2, name: "Kankan", lat: 10.3853, lng: -9.3064, incidents: 8 },
    { id: 3, name: "Labé", lat: 11.3178, lng: -12.2898, incidents: 12 },
    { id: 4, name: "Nzérékoré", lat: 7.7559, lng: -8.8179, incidents: 6 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/5 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <Link to="/">
            <img src={guineaLogo} alt="Guinea Smart Electricity" className="h-16" />
          </Link>
          <EtatMenu />
        </div>

        <h1 className="text-3xl font-bold mb-8">Carte Nationale</h1>

        <Card className="p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Vue d'ensemble du réseau national</h2>
          <div className="h-[500px] rounded-lg overflow-hidden">
            <Map 
              center={[-13.5784, 9.6412]} 
              zoom={7}
              markers={regions.map(region => ({
                coordinates: [region.lng, region.lat],
                title: region.name,
                description: `${region.incidents} incidents actifs`
              }))}
            />
          </div>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {regions.map((region) => (
            <Card key={region.id} className="p-4">
              <h3 className="font-semibold mb-2">{region.name}</h3>
              <p className="text-sm text-muted-foreground">
                {region.incidents} incidents actifs
              </p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CarteNationale;
