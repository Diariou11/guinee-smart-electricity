import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Sparkles, MessageSquare, TrendingDown, AlertCircle, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { ChatEVA } from "@/components/ChatEVA";

const ParlerEVA = () => {
  const exemples = [
    {
      icon: MessageSquare,
      question: "Comment réduire ma facture ?",
      categorie: "Économie",
    },
    {
      icon: TrendingDown,
      question: "Pourquoi ma consommation a augmenté ?",
      categorie: "Analyse",
    },
    {
      icon: AlertCircle,
      question: "Comment signaler une panne ?",
      categorie: "Support",
    },
    {
      icon: Zap,
      question: "Quand aura lieu le prochain délestage ?",
      categorie: "Infos",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Link to="/citoyen/accueil">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-energy rounded-lg flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold">Parler à EVA</h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-6">
            <Card className="p-6 shadow-card">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                À propos d'EVA
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                EVA est votre assistant intelligent Guinea Smart Electricity. Elle peut vous aider avec :
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-success">✓</span>
                  <span>Comprendre votre consommation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-success">✓</span>
                  <span>Conseils pour économiser</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-success">✓</span>
                  <span>Informations sur les pannes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-success">✓</span>
                  <span>Questions sur les factures</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6 shadow-card">
              <h3 className="font-bold text-lg mb-4">Questions fréquentes</h3>
              <div className="space-y-3">
                {exemples.map((exemple, index) => (
                  <div
                    key={index}
                    className="p-3 bg-muted rounded-lg hover:bg-muted/70 transition-colors cursor-pointer"
                  >
                    <div className="flex items-start gap-3">
                      <exemple.icon className="w-5 h-5 text-primary mt-0.5" />
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">{exemple.categorie}</p>
                        <p className="text-sm font-medium">{exemple.question}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="lg:col-span-2">
            <div className="h-[calc(100vh-12rem)]">
              <ChatEVA />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ParlerEVA;
