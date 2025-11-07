import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu, Home, Zap, Bell, CreditCard, AlertCircle, MessageSquare, Activity, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export const CitoyenMenu = () => {
  const location = useLocation();
  
  const menuItems = [
    { icon: Home, label: "Accueil", path: "/citoyen/accueil" },
    { icon: Zap, label: "Mon Dashboard", path: "/citoyen/dashboard" },
    { icon: Bell, label: "Notifications", path: "/citoyen/notifications" },
    { icon: CreditCard, label: "Paiement", path: "/citoyen/paiement" },
    { icon: AlertCircle, label: "Signaler un problème", path: "/citoyen/signalement" },
    { icon: Activity, label: "Suivi de ticket", path: "/citoyen/suivi-ticket" },
    { icon: MessageSquare, label: "Parler à EVA", path: "/citoyen/parler-eva" },
    { icon: User, label: "Mon profil", path: "/citoyen/profil" },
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
          <h2 className="text-lg font-bold mb-4 px-2">Menu Citoyen</h2>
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
