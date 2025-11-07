import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu, Home, BarChart3, MapPin, TrendingUp, Users, FileText, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export const EtatMenu = () => {
  const location = useLocation();
  
  const menuItems = [
    { icon: Home, label: "Tableau de bord", path: "/etat/dashboard" },
    { icon: BarChart3, label: "Statistiques nationales", path: "/etat/statistiques" },
    { icon: MapPin, label: "Carte nationale", path: "/etat/carte-nationale" },
    { icon: TrendingUp, label: "Performance régionale", path: "/etat/performance-regionale" },
    { icon: Users, label: "Satisfaction citoyenne", path: "/etat/satisfaction-citoyenne" },
    { icon: FileText, label: "Rapports", path: "/etat/rapports" },
    { icon: User, label: "Mon profil", path: "/etat/profil" },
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
          <h2 className="text-lg font-bold mb-4 px-2">Menu État</h2>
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