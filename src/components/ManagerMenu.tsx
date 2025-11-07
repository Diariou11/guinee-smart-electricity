import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu, BarChart3, MapPin, Smile, AlertCircle, FileText, Users, TrendingUp, Download, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export const ManagerMenu = () => {
  const location = useLocation();
  
  const menuItems = [
    { icon: BarChart3, label: "Dashboard", path: "/manager/dashboard" },
    { icon: BarChart3, label: "Statistiques EVA", path: "/manager/statistiques" },
    { icon: MapPin, label: "Carte des zones", path: "/manager/carte-zones" },
    { icon: Smile, label: "Satisfaction", path: "/manager/satisfaction" },
    { icon: AlertCircle, label: "Alertes", path: "/manager/alertes" },
    { icon: FileText, label: "Rapports", path: "/manager/rapports" },
    { icon: Users, label: "Gestion techniciens", path: "/manager/gestion-techniciens" },
    { icon: TrendingUp, label: "Tableau comparatif", path: "/manager/comparatif" },
    { icon: Download, label: "Export données", path: "/manager/export" },
    { icon: User, label: "Mon profil", path: "/manager/profil" },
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
          <h2 className="text-lg font-bold mb-4 px-2">Menu Manager</h2>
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
