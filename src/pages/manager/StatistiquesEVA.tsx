import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatCard } from "@/components/StatCard";
import { BarChart3, ArrowLeft, MessageSquare, Clock, TrendingUp, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { ManagerMenu } from "@/components/ManagerMenu";
import { FloatingEVAButton } from "@/components/FloatingEVAButton";

const StatistiquesEVA = () => {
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
            <div className="w-10 h-10 bg-gradient-energy rounded-lg flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold">Statistiques EVA</h1>
          </div>
          <ManagerMenu />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard
            icon={MessageSquare}
            title="Requêtes traitées"
            value="2 847"
            subtitle="Ce mois-ci"
            trend="up"
            color="primary"
          />
          <StatCard
            icon={Clock}
            title="Temps moyen"
            value="38 min"
            subtitle="De résolution"
            color="secondary"
          />
          <StatCard
            icon={TrendingUp}
            title="Taux de satisfaction"
            value="96%"
            subtitle="+3% ce mois"
            trend="up"
            color="success"
          />
        </div>

        <Card className="p-6 shadow-card mb-6">
          <h3 className="font-bold text-lg mb-4">Performance EVA par catégorie</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium">Paiements</span>
                <span className="text-sm text-muted-foreground">94%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-success" style={{ width: "94%" }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium">Signalements</span>
                <span className="text-sm text-muted-foreground">89%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-secondary" style={{ width: "89%" }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium">Conseils économies</span>
                <span className="text-sm text-muted-foreground">97%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-success" style={{ width: "97%" }}></div>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6 shadow-card">
          <h3 className="font-bold text-lg mb-4">Insights EVA</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-primary/10 to-success/10 rounded-lg border border-primary/20">
              <Sparkles className="w-5 h-5 text-primary mt-1" />
              <div>
                <p className="font-semibold">🤖 Pic de requêtes détecté par EVA</p>
                <p className="text-sm text-muted-foreground">
                  Les paiements sont plus fréquents entre 17h-20h. EVA suggère d'augmenter la capacité serveur durant ces heures.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-success/10 to-primary/10 rounded-lg border border-success/20">
              <TrendingUp className="w-5 h-5 text-success mt-1" />
              <div>
                <p className="font-semibold">🎯 Amélioration continue pilotée par l'IA</p>
                <p className="text-sm text-muted-foreground">
                  Le taux de résolution automatique a augmenté de 12% ce trimestre grâce au machine learning d'EVA qui s'améliore à chaque interaction.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-secondary/10 to-primary/10 rounded-lg border border-secondary/20">
              <MessageSquare className="w-5 h-5 text-secondary mt-1" />
              <div>
                <p className="font-semibold">💡 Prédiction des besoins clients</p>
                <p className="text-sm text-muted-foreground">
                  EVA anticipe les questions fréquentes et prépare des réponses contextuelles avant même que les clients ne demandent.
                </p>
              </div>
            </div>
          </div>
        </Card>
      </main>
      <FloatingEVAButton />
    </div>
  );
};

export default StatistiquesEVA;
