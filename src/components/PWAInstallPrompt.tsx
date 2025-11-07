import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Download, X, Smartphone } from 'lucide-react';
import { usePWA } from '@/hooks/usePWA';

export const PWAInstallPrompt = () => {
  const { isInstallable, isInstalled, promptInstall } = usePWA();
  const [dismissed, setDismissed] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    // Afficher le prompt après 10 secondes si installable et pas déjà installé
    const timer = setTimeout(() => {
      if (isInstallable && !isInstalled && !dismissed) {
        setShowPrompt(true);
      }
    }, 10000);

    return () => clearTimeout(timer);
  }, [isInstallable, isInstalled, dismissed]);

  if (!showPrompt || isInstalled || !isInstallable) {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-md z-50 animate-slide-in-right">
      <Card className="p-4 shadow-xl border-2 border-primary/20 bg-gradient-to-br from-card to-primary/5">
        <button
          onClick={() => {
            setDismissed(true);
            setShowPrompt(false);
          }}
          className="absolute top-2 right-2 p-1 hover:bg-muted rounded-full transition-colors"
          aria-label="Fermer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
            <Smartphone className="w-6 h-6 text-primary-foreground" />
          </div>
          
          <div className="flex-1">
            <h3 className="font-bold text-lg mb-1">Installer GSE</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Installez Guinea Smart Electricity pour un accès rapide depuis votre écran d'accueil
            </p>
            
            <div className="flex gap-2">
              <Button
                onClick={promptInstall}
                size="sm"
                className="flex-1"
              >
                <Download className="w-4 h-4 mr-2" />
                Installer
              </Button>
              <Button
                onClick={() => {
                  setDismissed(true);
                  setShowPrompt(false);
                }}
                variant="outline"
                size="sm"
              >
                Plus tard
              </Button>
            </div>

            <div className="mt-3 flex gap-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                ✓ Accès rapide
              </span>
              <span className="flex items-center gap-1">
                ✓ Mode hors ligne
              </span>
              <span className="flex items-center gap-1">
                ✓ Notifications
              </span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};
