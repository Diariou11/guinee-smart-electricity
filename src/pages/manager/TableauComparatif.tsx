import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { BarChart3, ArrowLeft, TrendingUp, TrendingDown } from "lucide-react";
import { Link } from "react-router-dom";
import { ManagerMenu } from "@/components/ManagerMenu";
import { FloatingEVAButton } from "@/components/FloatingEVAButton";

const TableauComparatif = () => {
  const regions = [
    { name: "Conakry", tickets: 245, resolved: 227, avgTime: "38 min", satisfaction: 92, trend: "up" },
    { name: "Kindia", tickets: 156, resolved: 142, avgTime: "45 min", satisfaction: 88, trend: "down" },
    { name: "Labé", tickets: 89, resolved: 84, avgTime: "42 min", satisfaction: 90, trend: "up" },
    { name: "Kankan", tickets: 67, resolved: 61, avgTime: "51 min", satisfaction: 85, trend: "down" },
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
              <BarChart3 className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold">Tableau comparatif</h1>
          </div>
          <ManagerMenu />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <Card className="p-6 shadow-card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg">Performance par région</h3>
            <Button variant="outline">
              Exporter les données
            </Button>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Région</TableHead>
                  <TableHead className="text-center">Tickets totaux</TableHead>
                  <TableHead className="text-center">Tickets résolus</TableHead>
                  <TableHead className="text-center">Temps moyen</TableHead>
                  <TableHead className="text-center">Satisfaction</TableHead>
                  <TableHead className="text-center">Tendance</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {regions.map((region) => (
                  <TableRow key={region.name}>
                    <TableCell className="font-semibold">{region.name}</TableCell>
                    <TableCell className="text-center">{region.tickets}</TableCell>
                    <TableCell className="text-center">{region.resolved}</TableCell>
                    <TableCell className="text-center">{region.avgTime}</TableCell>
                    <TableCell className="text-center">{region.satisfaction}%</TableCell>
                    <TableCell className="text-center">
                      {region.trend === "up" ? (
                        <TrendingUp className="w-5 h-5 text-success inline" />
                      ) : (
                        <TrendingDown className="w-5 h-5 text-destructive inline" />
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>

        <Card className="p-6 mt-6 shadow-card bg-gradient-to-br from-primary/5 to-success/5 border-primary/20">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-gradient-success rounded-lg flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-5 h-5 text-success-foreground" />
            </div>
            <div>
              <h3 className="font-bold mb-2">🤖 Insights générés par EVA</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>✓ Conakry affiche les meilleures performances grâce à une gestion optimisée</li>
                <li>✓ Kindia nécessite une attention particulière - déploiement de techniciens supplémentaires recommandé</li>
                <li>✓ Le temps moyen national est de 44 minutes - 8% mieux que le trimestre dernier</li>
                <li>✓ EVA suggère d'augmenter les équipes à Kankan durant la saison des pluies</li>
              </ul>
            </div>
          </div>
        </Card>
      </main>
      <FloatingEVAButton />
    </div>
  );
};

export default TableauComparatif;
