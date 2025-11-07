import { useEffect, useState } from 'react';
import { toast } from 'sonner';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export const usePWA = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstallable, setIsInstallable] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    // Vérifier si l'app est déjà installée
    const checkInstalled = () => {
      const isStandalone = window.matchMedia('(display-mode: standalone)').matches ||
                          (window.navigator as any).standalone ||
                          document.referrer.includes('android-app://');
      setIsInstalled(isStandalone);
    };
    checkInstalled();

    // Gérer l'événement beforeinstallprompt
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      const promptEvent = e as BeforeInstallPromptEvent;
      setDeferredPrompt(promptEvent);
      setIsInstallable(true);
      
      // Toast pour informer l'utilisateur
      if (!isInstalled) {
        setTimeout(() => {
          toast.info('Installer GSE sur votre appareil', {
            description: 'Accès rapide sans ouvrir le navigateur',
            duration: 8000,
            action: {
              label: 'Installer',
              onClick: () => promptInstall()
            }
          });
        }, 5000);
      }
    };

    // Gérer l'installation réussie
    const handleAppInstalled = () => {
      setIsInstalled(true);
      setIsInstallable(false);
      setDeferredPrompt(null);
      toast.success('Application installée!', {
        description: 'Guinea Smart Electricity est maintenant sur votre écran d\'accueil'
      });
    };

    // Gérer le statut en ligne/hors ligne
    const handleOnline = () => {
      setIsOnline(true);
      toast.success('Connexion rétablie', {
        description: 'Synchronisation en cours...'
      });
    };

    const handleOffline = () => {
      setIsOnline(false);
      toast.warning('Vous êtes hors ligne', {
        description: 'Certaines fonctionnalités peuvent être limitées'
      });
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [isInstalled]);

  const promptInstall = async () => {
    if (!deferredPrompt) {
      toast.error('Installation non disponible', {
        description: 'Utilisez le menu de votre navigateur pour installer l\'application'
      });
      return;
    }

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      toast.success('Installation en cours...');
    } else {
      toast.info('Installation annulée');
    }
    
    setDeferredPrompt(null);
    setIsInstallable(false);
  };

  const shareViaWhatsApp = (text: string, url?: string) => {
    const message = encodeURIComponent(`${text}${url ? ` - ${url}` : ''}`);
    window.open(`https://wa.me/?text=${message}`, '_blank');
  };

  const shareViaSMS = (text: string, phone?: string) => {
    const message = encodeURIComponent(text);
    window.open(`sms:${phone || ''}?body=${message}`, '_blank');
  };

  const shareNative = async (data: { title: string; text: string; url?: string }) => {
    if (navigator.share) {
      try {
        await navigator.share(data);
        toast.success('Partagé avec succès!');
      } catch (error) {
        if ((error as Error).name !== 'AbortError') {
          toast.error('Erreur de partage');
        }
      }
    } else {
      // Fallback: copier dans le presse-papiers
      const textToCopy = `${data.title}\n${data.text}${data.url ? `\n${data.url}` : ''}`;
      navigator.clipboard.writeText(textToCopy);
      toast.success('Lien copié!', {
        description: 'Collez-le où vous voulez le partager'
      });
    }
  };

  return {
    isInstallable,
    isInstalled,
    isOnline,
    promptInstall,
    shareViaWhatsApp,
    shareViaSMS,
    shareNative
  };
};
