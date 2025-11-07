import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

interface ProfileCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  link: string;
  color: "primary" | "secondary" | "success";
}

export const ProfileCard = ({ icon: Icon, title, description, link, color }: ProfileCardProps) => {
  const colorClasses = {
    primary: "from-primary/10 to-primary/5 hover:shadow-card group-hover:text-primary",
    secondary: "from-secondary/10 to-secondary/5 hover:shadow-hover group-hover:text-secondary",
    success: "from-success/10 to-success/5 hover:shadow-hover group-hover:text-success",
  };

  return (
    <Link to={link} className="group">
      <Card className={`p-6 transition-all duration-300 hover:scale-105 bg-gradient-to-br ${colorClasses[color]} border-0 shadow-card cursor-pointer`}>
        <div className="flex flex-col items-center text-center space-y-4">
          <div className={`p-4 rounded-full bg-${color} text-${color}-foreground transition-transform duration-300 group-hover:scale-110`}>
            <Icon className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            <p className="text-muted-foreground text-sm">{description}</p>
          </div>
        </div>
      </Card>
    </Link>
  );
};
