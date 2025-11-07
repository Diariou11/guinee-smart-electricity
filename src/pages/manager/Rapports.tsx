import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FileText, ArrowLeft, Download, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import { ManagerMenu } from "@/components/ManagerMenu";
import { FloatingEVAButton } from "@/components/FloatingEVAButton";

const Rapports = () => {
  const reports = [
    {
      title: "Rapport mensuel - Janvier 2025",
      description: "Performance globale et KPIs",
      date: "Généré le 29 Jan 2025",
      size: "2.4 MB",
    },
    {
      title: "Analyse satisfaction client Q4 2024",
      description: "Résultats sondages et NPS",
      date: "Généré le 15 Jan 2025",
      size: "1.8 MB",
    },
    {
      title: "Rapport technique - Décembre 2024",
      description: "Interventions et résolutions",
      date: "Généré le 5 Jan 2025",
      size: "3.1 MB",
    },
  ];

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
              <FileText className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold">Rapports automatiques</h1>
          </div>
          <ManagerMenu />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <Card className="p-6 mb-6 shadow-card bg-gradient-to-br from-primary/5 to-secondary/5">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-success rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-success-foreground" />
            </div>
            <div>
              <h3 className="font-bold text-lg mb-2">🤖 Génération automatique par IA</h3>
              <p className="text-muted-foreground text-sm">
                EVA génère automatiquement vos rapports chaque mois avec analyse intelligente et recommandations personnalisées
              </p>
            </div>
          </div>
        </Card>

        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-lg">Rapports disponibles</h3>
          <Button>
            <Download className="w-4 h-4 mr-2" />
            Tout télécharger
          </Button>
        </div>

        <div className="space-y-4">
          {reports.map((report, index) => (
            <Card key={index} className="p-6 shadow-card hover:shadow-hover transition-all">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold mb-1">{report.title}</h4>
                  <p className="text-sm text-muted-foreground mb-2">{report.description}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>{report.date}</span>
                    <span>•</span>
                    <span>{report.size}</span>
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
      </main>
      <FloatingEVAButton />
    </div>
  );
};

export default Rapports;
