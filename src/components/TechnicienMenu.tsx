import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu, List, Map, Clock, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export const TechnicienMenu = () => {
  const location = useLocation();
  
  const menuItems = [
    { icon: List, label: "Mes tickets", path: "/technicien/tickets" },
    { icon: Map, label: "Carte interventions", path: "/technicien/carte" },
    { icon: Clock, label: "Historique", path: "/technicien/historique" },
    { icon: User, label: "Mon profil", path: "/technicien/profil" },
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
          <h2 className="text-lg font-bold mb-4 px-2">Menu Technicien</h2>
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
