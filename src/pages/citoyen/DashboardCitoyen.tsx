import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Zap, ArrowLeft, Download, TrendingDown } from "lucide-react";
import { Link } from "react-router-dom";
import { FloatingEVAButton } from "@/components/FloatingEVAButton";
import { PredictionChart } from "@/components/PredictionChart";
import { ConsumptionHeatmap } from "@/components/ConsumptionHeatmap";
import { CitoyenMenu } from "@/components/CitoyenMenu";
import guineaLogo from "@/assets/guinea-smart-logo.png";

const DashboardCitoyen = () => {
  const factures = [
    { id: "FAC-2025-01", montant: "450 000 GNF", date: "Janvier 2025", statut: "pending" },
    { id: "FAC-2024-12", montant: "380 000 GNF", date: "Décembre 2024", statut: "paid" },
    { id: "FAC-2024-11", montant: "420 000 GNF", date: "Novembre 2024", statut: "paid" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Link to="/">
            <img src={guineaLogo} alt="Guinea Smart Electricity" className="h-16 w-auto" />
          </Link>
          <Link to="/citoyen/accueil">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold">Mon Dashboard</h1>
          </div>
          <CitoyenMenu />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <Tabs defaultValue="factures" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="factures">Factures</TabsTrigger>
            <TabsTrigger value="historique">Historique</TabsTrigger>
            <TabsTrigger value="economies">Économies</TabsTrigger>
            <TabsTrigger value="analyse">Analyse IA</TabsTrigger>
          </TabsList>

          <TabsContent value="factures" className="space-y-4">
            {factures.map((facture) => (
              <Card key={facture.id} className="p-6 shadow-card hover:shadow-hover transition-all">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground">{facture.id}</p>
                    <h3 className="text-2xl font-bold">{facture.montant}</h3>
                    <p className="text-sm text-muted-foreground">{facture.date}</p>
                  </div>
                  <Badge className={facture.statut === "paid" ? "bg-success" : "bg-secondary"}>
                    {facture.statut === "paid" ? "Payée" : "En attente"}
                  </Badge>
                </div>
                {facture.statut === "pending" && (
                  <Link to="/citoyen/paiement">
                    <Button className="w-full">Payer maintenant</Button>
                  </Link>
                )}
                {facture.statut === "paid" && (
                  <Button variant="outline" className="w-full">
                    <Download className="w-4 h-4 mr-2" />
                    Télécharger
                  </Button>
                )}
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="historique" className="space-y-4">
            <Card className="p-6 shadow-card">
              <h3 className="font-bold text-lg mb-4">Consommation mensuelle</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center pb-3 border-b">
                  <span className="text-muted-foreground">Janvier 2025</span>
                  <span className="font-bold">245 kWh</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b">
                  <span className="text-muted-foreground">Décembre 2024</span>
                  <span className="font-bold">213 kWh</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b">
                  <span className="text-muted-foreground">Novembre 2024</span>
                  <span className="font-bold">228 kWh</span>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="economies" className="space-y-4">
            <Card className="p-6 shadow-card bg-gradient-to-br from-success/10 to-success/5 border-success/20">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-success rounded-lg flex items-center justify-center">
                  <TrendingDown className="w-6 h-6 text-success-foreground" />
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-2">Objectif d'économie</h3>
                  <p className="text-3xl font-bold mb-2">-15%</p>
                  <p className="text-sm text-muted-foreground">
                    En suivant les conseils d'EVA, vous pourriez économiser environ 
                    <strong className="text-foreground"> 70 000 GNF/mois</strong>
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 shadow-card">
              <h3 className="font-bold mb-4">Conseils personnalisés EVA</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-success">✓</span>
                  <span className="text-sm">Éteignez le climatiseur 1h avant de dormir</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-success">✓</span>
                  <span className="text-sm">Débranchez les chargeurs non utilisés</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-success">✓</span>
                  <span className="text-sm">Utilisez des ampoules LED</span>
                </li>
              </ul>
            </Card>
          </TabsContent>

          <TabsContent value="analyse" className="space-y-4">
            <PredictionChart />
            <ConsumptionHeatmap />
          </TabsContent>
        </Tabs>
      </main>
      <FloatingEVAButton />
    </div>
  );
};

export default DashboardCitoyen;
