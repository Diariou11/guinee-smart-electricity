import { Card } from "@/components/ui/card";
import { EtatMenu } from "@/components/EtatMenu";
import { Link } from "react-router-dom";
import guineaLogo from "@/assets/guinea-smart-logo.png";
import { Smile, Meh, Frown } from "lucide-react";

const SatisfactionCitoyenne = () => {
  const satisfaction = {
    global: 78,
    satisfaits: 65,
    neutres: 25,
    insatisfaits: 10,
  };

  const commentaires = [
    { region: "Conakry", note: 4, texte: "Service amélioré ces derniers mois" },
    { region: "Kankan", note: 3, texte: "Des coupures encore trop fréquentes" },
    { region: "Labé", note: 5, texte: "Excellent service, félicitations" },
    { region: "Nzérékoré", note: 3, texte: "Le service client doit s'améliorer" },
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

        <h1 className="text-3xl font-bold mb-8">Satisfaction Citoyenne</h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 col-span-1 md:col-span-2">
            <h3 className="text-lg font-semibold mb-4">Score global</h3>
            <p className="text-5xl font-bold text-primary mb-2">{satisfaction.global}%</p>
            <p className="text-sm text-muted-foreground">de satisfaction générale</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <Smile className="w-6 h-6 text-success" />
              <h3 className="text-lg font-semibold">Satisfaits</h3>
            </div>
            <p className="text-3xl font-bold">{satisfaction.satisfaits}%</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <Frown className="w-6 h-6 text-destructive" />
              <h3 className="text-lg font-semibold">Insatisfaits</h3>
            </div>
            <p className="text-3xl font-bold">{satisfaction.insatisfaits}%</p>
          </Card>
        </div>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Commentaires récents</h3>
          <div className="space-y-4">
            {commentaires.map((commentaire, index) => (
              <div key={index} className="border-b pb-4 last:border-b-0">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold">{commentaire.region}</span>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={i < commentaire.note ? "text-primary" : "text-muted"}>★</span>
                    ))}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{commentaire.texte}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default SatisfactionCitoyenne;
