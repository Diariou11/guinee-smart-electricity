import { Button } from "@/components/ui/button";
import { TicketCard } from "@/components/TicketCard";
import { Wrench, Map, User, Home } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { TechnicienMenu } from "@/components/TechnicienMenu";
import { FloatingEVAButton } from "@/components/FloatingEVAButton";
import guineaLogo from "@/assets/guinea-smart-logo.png";

const ListeTickets = () => {
  const navigate = useNavigate();

  const tickets = [
    {
      id: "TKT-2025-00123",
      type: "Coupure d'électricité",
      address: "Quartier Nzeng-Ayong, Conakry",
      priority: "high" as const,
      status: "pending" as const,
      time: "Il y a 15 min",
      description: "Panne générale affectant 45 foyers. Zone industrielle nécessitant intervention urgente."
    },
    {
      id: "TKT-2025-00122",
      type: "Compteur défectueux",
      address: "Cité de la Démocratie, Conakry",
      priority: "medium" as const,
      status: "pending" as const,
      time: "Il y a 1h",
      description: "Compteur ne s'allume plus. Client signale des facturations anormales depuis 2 mois."
    },
    {
      id: "TKT-2025-00121",
      type: "Câble endommagé",
      address: "Quartier Sorbonne, Conakry",
      priority: "high" as const,
      status: "in_progress" as const,
      time: "Il y a 2h",
      description: "Câble aérien sectionné suite à chute d'arbre. Risque électrique important."
    },
    {
      id: "TKT-2025-00120",
      type: "Surcharge réseau",
      address: "Matam Centre, Conakry",
      priority: "high" as const,
      status: "pending" as const,
      time: "Il y a 3h",
      description: "Transformateur en surchauffe. 120 clients affectés. Intervention préventive requise."
    },
    {
      id: "TKT-2025-00119",
      type: "Fraude électrique",
      address: "Ratoma, Conakry",
      priority: "medium" as const,
      status: "pending" as const,
      time: "Il y a 4h",
      description: "Branchement illégal détecté par EVA. Vérification et régularisation nécessaires."
    },
    {
      id: "TKT-2025-00118",
      type: "Installation nouveau compteur",
      address: "Kaloum, Conakry",
      priority: "low" as const,
      status: "pending" as const,
      time: "Il y a 5h",
      description: "Nouveau client PME. Installation compteur triphasé 15 kVA programmée."
    },
    {
      id: "TKT-2025-00117",
      type: "Maintenance préventive",
      address: "Dixinn, Conakry",
      priority: "low" as const,
      status: "pending" as const,
      time: "Il y a 6h",
      description: "Contrôle annuel des installations électriques d'un immeuble de 8 appartements."
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-success/5">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/">
            <img src={guineaLogo} alt="Guinea Smart Electricity" className="h-16 md:h-20" />
          </Link>
          <div className="flex items-center gap-3">
            <div>
              <h1 className="text-xl font-bold">Mes tickets</h1>
              <p className="text-xs text-muted-foreground">Agent GSE-TECH-001</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/">
              <Button variant="outline" size="sm">
                <Home className="w-4 h-4 mr-2" />
                Accueil
              </Button>
            </Link>
            <Link to="/technicien/profil">
              <Button variant="ghost" size="icon">
                <User className="w-5 h-5" />
              </Button>
            </Link>
            <TechnicienMenu />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Tickets assignés ({tickets.length})</h2>
          <Link to="/technicien/carte">
            <Button variant="success">
              <Map className="w-4 h-4 mr-2" />
              Vue carte
            </Button>
          </Link>
        </div>

        <div className="space-y-4">
          {tickets.map((ticket) => (
            <div key={ticket.id}>
              <TicketCard
                {...ticket}
                onClick={() => navigate(`/technicien/detail/${ticket.id}`)}
              />
              <p className="text-sm text-muted-foreground mt-2 ml-4">{ticket.description}</p>
            </div>
          ))}
        </div>
      </main>
      <FloatingEVAButton />
    </div>
  );
};

export default ListeTickets;
