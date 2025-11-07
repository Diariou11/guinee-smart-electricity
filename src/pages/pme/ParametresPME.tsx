import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Settings, Building2, Bell, Shield, Moon } from "lucide-react";
import { Link } from "react-router-dom";
import guineaLogo from "@/assets/guinea-smart-logo.png";
import { PMEMenu } from "@/components/PMEMenu";
import { useState } from "react";
import { toast } from "sonner";

const ParametresPME = () => {
  const [settings, setSettings] = useState({
    notifications: true,
    emailAlerts: true,
    smsAlerts: false,
    darkMode: false,
    autoPayment: false,
  });

  const handleSave = () => {
    toast.success("Paramètres enregistrés avec succès");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <Link to="/">
            <img src={guineaLogo} alt="Guinea Smart Electricity" className="h-16" />
          </Link>
          <PMEMenu />
        </div>

        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center">
            <Settings className="w-8 h-8 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Paramètres</h1>
            <p className="text-muted-foreground">Entreprise SARL - PRO-1234567890</p>
          </div>
        </div>

        <div className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <Bell className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-semibold">Notifications</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="notifications" className="text-base">Activer les notifications</Label>
                  <p className="text-sm text-muted-foreground">Recevez des alertes sur l'application</p>
                </div>
                <Switch
                  id="notifications"
                  checked={settings.notifications}
                  onCheckedChange={(checked) => setSettings({ ...settings, notifications: checked })}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="emailAlerts" className="text-base">Alertes email</Label>
                  <p className="text-sm text-muted-foreground">Recevez des notifications par email</p>
                </div>
                <Switch
                  id="emailAlerts"
                  checked={settings.emailAlerts}
                  onCheckedChange={(checked) => setSettings({ ...settings, emailAlerts: checked })}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="smsAlerts" className="text-base">Alertes SMS</Label>
                  <p className="text-sm text-muted-foreground">Recevez des notifications par SMS</p>
                </div>
                <Switch
                  id="smsAlerts"
                  checked={settings.smsAlerts}
                  onCheckedChange={(checked) => setSettings({ ...settings, smsAlerts: checked })}
                />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-semibold">Sécurité & Paiement</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="autoPayment" className="text-base">Paiement automatique</Label>
                  <p className="text-sm text-muted-foreground">Payez automatiquement vos factures à échéance</p>
                </div>
                <Switch
                  id="autoPayment"
                  checked={settings.autoPayment}
                  onCheckedChange={(checked) => setSettings({ ...settings, autoPayment: checked })}
                />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <Moon className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-semibold">Apparence</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="darkMode" className="text-base">Mode sombre</Label>
                  <p className="text-sm text-muted-foreground">Activez le thème sombre</p>
                </div>
                <Switch
                  id="darkMode"
                  checked={settings.darkMode}
                  onCheckedChange={(checked) => setSettings({ ...settings, darkMode: checked })}
                />
              </div>
            </div>
          </Card>

          <div className="flex gap-4">
            <Button onClick={handleSave} size="lg">
              Enregistrer les modifications
            </Button>
            <Link to="/pme/dashboard">
              <Button variant="outline" size="lg">
                Annuler
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParametresPME;
