import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { BarChart3, ArrowLeft, Download } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { ManagerMenu } from "@/components/ManagerMenu";
import { FloatingEVAButton } from "@/components/FloatingEVAButton";

const ExportDonnees = () => {
  const [selectedData, setSelectedData] = useState<string[]>([]);

  const dataTypes = [
    { id: "tickets", label: "Tickets et interventions" },
    { id: "satisfaction", label: "Données de satisfaction" },
    { id: "performance", label: "Performance des techniciens" },
    { id: "eva", label: "Statistiques EVA" },
    { id: "regions", label: "Données par région" },
  ];

  const handleExport = () => {
    console.log("Exporting:", selectedData);
  };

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
              <Download className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold">Export de données</h1>
          </div>
          <ManagerMenu />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <Card className="p-6 shadow-card">
          <h3 className="font-bold text-lg mb-6">Sélectionnez les données à exporter</h3>
          
          <div className="space-y-4 mb-6">
            {dataTypes.map((type) => (
              <div key={type.id} className="flex items-center space-x-3 p-4 border rounded-lg">
                <Checkbox
                  id={type.id}
                  checked={selectedData.includes(type.id)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setSelectedData([...selectedData, type.id]);
                    } else {
                      setSelectedData(selectedData.filter((id) => id !== type.id));
                    }
                  }}
                />
                <Label htmlFor={type.id} className="cursor-pointer flex-1">
                  {type.label}
                </Label>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-primary/5 to-success/5 p-4 rounded-lg mb-6 border border-primary/20">
            <p className="text-sm">
              <strong>🤖 Préparé par EVA</strong>
              <br />
              <span className="text-muted-foreground">
                Format : Excel (.xlsx) | Période : 30 derniers jours
              </span>
              <br />
              <span className="text-muted-foreground">
                Inclut analyse IA et recommandations personnalisées
              </span>
            </p>
          </div>

          <Button 
            size="lg" 
            className="w-full"
            disabled={selectedData.length === 0}
            onClick={handleExport}
          >
            <Download className="w-4 h-4 mr-2" />
            Exporter en Excel
          </Button>
        </Card>
      </main>
      <FloatingEVAButton />
    </div>
  );
};

export default ExportDonnees;
