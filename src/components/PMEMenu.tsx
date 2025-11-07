import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu, CreditCard, AlertCircle, TrendingUp, User, FileText, Bell, Settings } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export const PMEMenu = () => {
  const location = useLocation();
  
  const menuItems = [
    { icon: CreditCard, label: "Payer ma facture", path: "/pme/paiement" },
    { icon: AlertCircle, label: "Signaler un problème", path: "/pme/signalement" },
    { icon: TrendingUp, label: "Mes statistiques", path: "/pme/statistiques" },
    { icon: FileText, label: "Mes factures", path: "/pme/factures" },
    { icon: Bell, label: "Notifications", path: "/pme/notifications" },
    { icon: Settings, label: "Paramètres", path: "/pme/parametres" },
    { icon: User, label: "Mon profil", path: "/pme/profil" },
  ];

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="ml-auto">
          <Menu className="w-6 h-6" />
        </Button>
      </SheetTrigger>
      <SheetContent>
        <div className="flex flex-col gap-2 mt-8">
          <h2 className="text-lg font-bold mb-4 px-2">Menu PME</h2>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path}>
                <Button
                  variant={isActive ? "default" : "ghost"}
                  className="w-full justify-start gap-3"
                >
                  <Icon className="w-5 h-5" />
                  {item.label}
                </Button>
              </Link>
            );
          })}
        </div>
      </SheetContent>
    </Sheet>
  );
};
