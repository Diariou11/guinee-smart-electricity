import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import FAQ from "./pages/FAQ";

// Citoyen pages
import ConnexionCitoyen from "./pages/citoyen/ConnexionCitoyen";
import InscriptionCitoyen from "./pages/citoyen/InscriptionCitoyen";
import AccueilCitoyen from "./pages/citoyen/AccueilCitoyen";
import DashboardCitoyen from "./pages/citoyen/DashboardCitoyen";
import PaiementCitoyen from "./pages/citoyen/PaiementCitoyen";
import ConfirmationPaiement from "./pages/citoyen/ConfirmationPaiement";
import SignalementAnomalie from "./pages/citoyen/SignalementAnomalie";
import SuiviTicket from "./pages/citoyen/SuiviTicket";
import NotificationsCitoyen from "./pages/citoyen/NotificationsCitoyen";
import ParlerEVA from "./pages/citoyen/ParlerEVA";
import ProfilCitoyen from "./pages/citoyen/ProfilCitoyen";

// Technicien pages
import ConnexionTechnicien from "./pages/technicien/ConnexionTechnicien";
import ListeTickets from "./pages/technicien/ListeTickets";
import CarteInterventions from "./pages/technicien/CarteInterventions";
import DetailTicket from "./pages/technicien/DetailTicket";
import NavigationIntervention from "./pages/technicien/NavigationIntervention";
import MiseAJourStatut from "./pages/technicien/MiseAJourStatut";
import ClotureTicket from "./pages/technicien/ClotureTicket";
import HistoriqueInterventions from "./pages/technicien/HistoriqueInterventions";
import ProfilTechnicien from "./pages/technicien/ProfilTechnicien";

// Manager pages
import ConnexionManager from "./pages/manager/ConnexionManager";
import DashboardManager from "./pages/manager/DashboardManager";
import StatistiquesEVA from "./pages/manager/StatistiquesEVA";
import CarteZones from "./pages/manager/CarteZones";
import SatisfactionClient from "./pages/manager/SatisfactionClient";
import AlertesCritiques from "./pages/manager/AlertesCritiques";
import Rapports from "./pages/manager/Rapports";
import GestionTechniciens from "./pages/manager/GestionTechniciens";
import TableauComparatif from "./pages/manager/TableauComparatif";
import ExportDonnees from "./pages/manager/ExportDonnees";
import ProfilManager from "./pages/manager/ProfilManager";

// État pages
import ConnexionEtat from "./pages/etat/ConnexionEtat";
import InscriptionEtat from "./pages/etat/InscriptionEtat";
import DashboardEtat from "./pages/etat/DashboardEtat";
import StatistiquesNationales from "./pages/etat/StatistiquesNationales";
import CarteNationale from "./pages/etat/CarteNationale";
import PerformanceRegionale from "./pages/etat/PerformanceRegionale";
import SatisfactionCitoyenne from "./pages/etat/SatisfactionCitoyenne";
import RapportsEtat from "./pages/etat/RapportsEtat";
import ProfilEtat from "./pages/etat/ProfilEtat";

// Manager pages - inscription
import InscriptionManager from "./pages/manager/InscriptionManager";

// PME pages
import ConnexionPME from "./pages/pme/ConnexionPME";
import InscriptionPME from "./pages/pme/InscriptionPME";
import DashboardPME from "./pages/pme/DashboardPME";
import PaiementPME from "./pages/pme/PaiementPME";
import SignalementPME from "./pages/pme/SignalementPME";
import StatistiquesPME from "./pages/pme/StatistiquesPME";
import ProfilPME from "./pages/pme/ProfilPME";
import FacturesPME from "./pages/pme/FacturesPME";
import NotificationsPME from "./pages/pme/NotificationsPME";
import ParametresPME from "./pages/pme/ParametresPME";

// Technicien pages - inscription
import InscriptionTechnicien from "./pages/technicien/InscriptionTechnicien";

// Support page
import Support from "./pages/Support";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/faq" element={<FAQ />} />
          
          {/* Citoyen Routes */}
          <Route path="/citoyen/connexion" element={<ConnexionCitoyen />} />
          <Route path="/citoyen/inscription" element={<InscriptionCitoyen />} />
          <Route path="/citoyen/accueil" element={<AccueilCitoyen />} />
          <Route path="/citoyen/dashboard" element={<DashboardCitoyen />} />
          <Route path="/citoyen/paiement" element={<PaiementCitoyen />} />
          <Route path="/citoyen/confirmation" element={<ConfirmationPaiement />} />
          <Route path="/citoyen/signalement" element={<SignalementAnomalie />} />
          <Route path="/citoyen/suivi-ticket" element={<SuiviTicket />} />
          <Route path="/citoyen/notifications" element={<NotificationsCitoyen />} />
          <Route path="/citoyen/parler-eva" element={<ParlerEVA />} />
          <Route path="/citoyen/profil" element={<ProfilCitoyen />} />
          
          {/* Technicien Routes */}
          <Route path="/technicien/connexion" element={<ConnexionTechnicien />} />
          <Route path="/technicien/inscription" element={<InscriptionTechnicien />} />
          <Route path="/technicien/tickets" element={<ListeTickets />} />
          <Route path="/technicien/carte" element={<CarteInterventions />} />
          <Route path="/technicien/detail/:id" element={<DetailTicket />} />
          <Route path="/technicien/navigation" element={<NavigationIntervention />} />
          <Route path="/technicien/statut" element={<MiseAJourStatut />} />
          <Route path="/technicien/cloture" element={<ClotureTicket />} />
          <Route path="/technicien/historique" element={<HistoriqueInterventions />} />
          <Route path="/technicien/profil" element={<ProfilTechnicien />} />
          
          {/* Manager Routes */}
          <Route path="/manager/connexion" element={<ConnexionManager />} />
          <Route path="/manager/inscription" element={<InscriptionManager />} />
          <Route path="/manager/dashboard" element={<DashboardManager />} />
          <Route path="/manager/statistiques" element={<StatistiquesEVA />} />
          <Route path="/manager/carte-zones" element={<CarteZones />} />
          <Route path="/manager/satisfaction" element={<SatisfactionClient />} />
          <Route path="/manager/alertes" element={<AlertesCritiques />} />
          <Route path="/manager/rapports" element={<Rapports />} />
          <Route path="/manager/gestion-techniciens" element={<GestionTechniciens />} />
          <Route path="/manager/comparatif" element={<TableauComparatif />} />
          <Route path="/manager/export" element={<ExportDonnees />} />
          <Route path="/manager/profil" element={<ProfilManager />} />
          
          {/* État Routes */}
          <Route path="/etat/connexion" element={<ConnexionEtat />} />
          <Route path="/etat/inscription" element={<InscriptionEtat />} />
          <Route path="/etat/dashboard" element={<DashboardEtat />} />
          <Route path="/etat/statistiques" element={<StatistiquesNationales />} />
          <Route path="/etat/carte-nationale" element={<CarteNationale />} />
          <Route path="/etat/performance-regionale" element={<PerformanceRegionale />} />
          <Route path="/etat/satisfaction-citoyenne" element={<SatisfactionCitoyenne />} />
          <Route path="/etat/rapports" element={<RapportsEtat />} />
          <Route path="/etat/profil" element={<ProfilEtat />} />
          
          {/* PME Routes */}
          <Route path="/pme/connexion" element={<ConnexionPME />} />
          <Route path="/pme/inscription" element={<InscriptionPME />} />
          <Route path="/pme/dashboard" element={<DashboardPME />} />
          <Route path="/pme/paiement" element={<PaiementPME />} />
          <Route path="/pme/signalement" element={<SignalementPME />} />
          <Route path="/pme/statistiques" element={<StatistiquesPME />} />
          <Route path="/pme/profil" element={<ProfilPME />} />
          <Route path="/pme/factures" element={<FacturesPME />} />
          <Route path="/pme/notifications" element={<NotificationsPME />} />
          <Route path="/pme/parametres" element={<ParametresPME />} />
          
          {/* Support Route */}
          <Route path="/support" element={<Support />} />
          
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
