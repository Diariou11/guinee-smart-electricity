import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatCard } from "@/components/StatCard";
import { BarChart3, ArrowLeft, Smile, Star, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { ManagerMenu } from "@/components/ManagerMenu";
import { FloatingEVAButton } from "@/components/FloatingEVAButton";

const SatisfactionClient = () => {
  const reviews = [
    { author: "Fatou D.", rating: 5, comment: "Service rapide et efficace !", date: "Il y a 2h" },
    { author: "Jean M.", rating: 4, comment: "Bonne expérience globale", date: "Hier" },
    { author: "Marie K.", rating: 5, comment: "EVA est très utile", date: "Il y a 2 jours" },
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
              <Smile className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold">Satisfaction client</h1>
          </div>
          <ManagerMenu />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard
            icon={Star}
            title="Note moyenne"
            value="4.2/5"
            subtitle="Sur 847 avis"
            trend="up"
            color="secondary"
          />
          <StatCard
            icon={Smile}
            title="Clients satisfaits"
            value="89%"
            subtitle="+4% ce mois"
            trend="up"
            color="success"
          />
          <StatCard
            icon={TrendingUp}
            title="NPS Score"
            value="72"
            subtitle="Recommandation"
            color="primary"
          />
        </div>

        <Card className="p-6 shadow-card mb-6 bg-gradient-to-br from-success/5 to-primary/5 border-success/20">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-gradient-success rounded-lg flex items-center justify-center flex-shrink-0">
              <Star className="w-5 h-5 text-success-foreground" />
            </div>
            <div>
              <h3 className="font-bold text-lg mb-2">🤖 Analyse IA de la satisfaction</h3>
              <p className="text-sm text-muted-foreground">
                EVA analyse automatiquement les retours clients pour identifier les tendances et suggérer des améliorations. Les scores s'améliorent de 15% depuis l'introduction d'EVA.
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6 shadow-card mb-6">
          <h3 className="font-bold text-lg mb-4">Répartition des notes</h3>
          <div className="space-y-3">
            {[5, 4, 3, 2, 1].map((stars) => (
              <div key={stars} className="flex items-center gap-3">
                <span className="text-sm w-16">{stars} étoiles</span>
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-primary" 
                    style={{ width: `${stars === 5 ? 60 : stars === 4 ? 25 : stars === 3 ? 10 : stars === 2 ? 3 : 2}%` }}
                  ></div>
                </div>
                <span className="text-sm text-muted-foreground w-12 text-right">
                  {stars === 5 ? "60%" : stars === 4 ? "25%" : stars === 3 ? "10%" : stars === 2 ? "3%" : "2%"}
                </span>
              </div>
            ))}
          </div>
        </Card>

        <h3 className="font-bold text-lg mb-4">Avis récents</h3>
        <div className="space-y-4">
          {reviews.map((review, index) => (
            <Card key={index} className="p-6 shadow-card">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-semibold">{review.author}</p>
                  <div className="flex gap-1 mt-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">{review.date}</p>
              </div>
              <p className="text-muted-foreground">{review.comment}</p>
            </Card>
          ))}
        </div>
      </main>
      <FloatingEVAButton />
    </div>
  );
};

export default SatisfactionClient;
