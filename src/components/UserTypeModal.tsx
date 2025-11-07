import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Users, Building2, Wrench, BarChart3, Landmark } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface UserTypeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "login" | "signup";
}

export const UserTypeModal = ({ open, onOpenChange, mode }: UserTypeModalProps) => {
  const navigate = useNavigate();
  
  const userTypes = [
    {
      icon: Users,
      title: "Citoyen",
      description: "Particulier résidentiel",
      path: "/citoyen",
      color: "primary"
    },
    {
      icon: Building2,
      title: "PME",
      description: "Petite et moyenne entreprise",
      path: "/pme",
      color: "secondary"
    },
    {
      icon: Wrench,
      title: "Technicien EDG",
      description: "Équipe technique terrain",
      path: "/technicien",
      color: "success"
    },
    {
      icon: BarChart3,
      title: "Manager EDG",
      description: "Gestion et supervision",
      path: "/manager",
      color: "primary"
    },
    {
      icon: Landmark,
      title: "État",
      description: "Institutions gouvernementales",
      path: "/etat",
      color: "secondary"
    }
  ];

  const handleSelect = (path: string) => {
    const action = mode === "login" ? "connexion" : "inscription";
    navigate(`${path}/${action}`);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center mb-4">
            {mode === "login" ? "Connexion" : "Inscription"} - Sélectionnez votre profil
          </DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
          {userTypes.map((type) => {
            const Icon = type.icon;
            return (
              <Button
                key={type.title}
                variant="outline"
                className="h-auto p-6 flex flex-col items-center gap-4 hover:bg-primary/5 hover:border-primary transition-all"
                onClick={() => handleSelect(type.path)}
              >
                <div className={`p-4 rounded-full bg-${type.color}/10`}>
                  <Icon className={`w-8 h-8 text-${type.color}`} />
                </div>
                <div className="text-center">
                  <h3 className="font-bold text-lg mb-1">{type.title}</h3>
                  <p className="text-sm text-muted-foreground">{type.description}</p>
                </div>
              </Button>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
};
