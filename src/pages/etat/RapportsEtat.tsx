import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { EtatMenu } from "@/components/EtatMenu";
import { Link } from "react-router-dom";
import guineaLogo from "@/assets/guinea-smart-logo.png";
import { FileText, Download } from "lucide-react";

const RapportsEtat = () => {
  const rapports = [
    { 
      titre: "Rapport mensuel - Octobre 2024", 
      date: "31/10/2024", 
      type: "Mensuel",
      taille: "2.4 MB"
    },
    { 
      titre: "Rapport trimestriel Q3 2024", 
      date: "30/09/2024", 
      type: "Trimestriel",
      taille: "8.1 MB"
    },
    { 
      titre: "Rapport mensuel - Septembre 2024", 
      date: "30/09/2024", 
      type: "Mensuel",
      taille: "2.2 MB"
    },
    { 
      titre: "Rapport annuel 2023", 
      date: "31/12/2023", 
      type: "Annuel",
      taille: "15.3 MB"
    },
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

        <h1 className="text-3xl font-bold mb-8">Rapports</h1>

        <div className="grid grid-cols-1 gap-4">
          {rapports.map((rapport, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{rapport.titre}</h3>
                    <div className="flex gap-4 text-sm text-muted-foreground mt-1">
                      <span>{rapport.type}</span>
                      <span>•</span>
                      <span>{rapport.date}</span>
                      <span>•</span>
                      <span>{rapport.taille}</span>
                    </div>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Télécharger
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RapportsEtat;
