import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ProfileCard } from "@/components/ProfileCard";
import { Users, Building2, Wrench, BarChart3, Landmark, CreditCard, Bell, Sparkles, HelpCircle, UserPlus, LogIn } from "lucide-react";
import { Link } from "react-router-dom";
import guineaLogo from "@/assets/guinea-smart-logo.png";
import heroImage from "@/assets/hero-electricity.jpg";
import { UserTypeModal } from "@/components/UserTypeModal";
import { ScrollingCarousel } from "@/components/ScrollingCarousel";
import { Testimonials } from "@/components/Testimonials";
import { PWAInstallPrompt } from "@/components/PWAInstallPrompt";

const Index = () => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [showCitizenModal, setShowCitizenModal] = useState(false);
  const [showProfessionalModal, setShowProfessionalModal] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50 animate-fade-in">
        <div className="container mx-auto px-4 py-2 md:py-3">
          <div className="flex items-center justify-between gap-4">
            <Link to="/" className="flex-shrink-0">
              <img 
                src={guineaLogo} 
                alt="Guinea Smart Electricity" 
                className="h-16 md:h-20 w-auto hover:scale-105 transition-transform duration-500"
              />
            </Link>
            
            <div className="flex items-center gap-2 md:gap-4">
              <Link to="/faq">
                <Button variant="ghost" size="lg" className="hover-scale">
                  <HelpCircle className="w-5 h-5 md:mr-2" />
                  <span className="hidden md:inline">FAQ</span>
                </Button>
              </Link>
              <Button 
                variant="outline" 
                size="lg" 
                onClick={() => setShowLoginModal(true)}
                className="hover-scale"
              >
                <LogIn className="w-5 h-5 md:mr-2" />
                <span className="hidden md:inline">Connexion</span>
              </Button>
              <Button 
                size="lg" 
                onClick={() => setShowSignupModal(true)}
                className="hover-scale"
              >
                <UserPlus className="w-5 h-5 md:mr-2" />
                <span className="hidden md:inline">Inscription</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section 
        className="relative container mx-auto px-4 py-24 md:py-32 text-center overflow-hidden"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.9)'
        }}
      >
        <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" />
        <div className="relative z-10 max-w-4xl mx-auto animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground drop-shadow-lg leading-tight">
            L'IA qui Révolutionne le Service Client EDG
          </h1>
          <p className="text-lg md:text-2xl mb-10 max-w-3xl mx-auto text-foreground/90 drop-shadow-md">
            Guinea Smart Electricity : Votre relation avec EDG transformée par l'intelligence artificielle
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="text-lg px-8 py-6 hover-scale shadow-lg"
              onClick={() => setShowCitizenModal(true)}
            >
              <Users className="w-5 h-5 mr-2" />
              Espace Client EDG
              <span className="ml-2 text-sm opacity-80">(Citoyen / PME)</span>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-6 hover-scale shadow-lg bg-background/80 backdrop-blur-sm"
              onClick={() => setShowProfessionalModal(true)}
            >
              <BarChart3 className="w-5 h-5 mr-2" />
              Espace Équipe EDG
              <span className="ml-2 text-sm opacity-80">(Technicien / Manager)</span>
            </Button>
          </div>
        </div>
      </section>

      {/* Innovation EDG Carousel */}
      <section className="py-12 bg-gradient-to-b from-background to-primary/5">
        <div className="text-center mb-6">
          <h3 className="text-3xl font-bold mb-2">L'Innovation EDG au Service de Votre Quotidien</h3>
          <p className="text-lg text-muted-foreground">Découvrez comment l'IA transforme votre expérience</p>
        </div>
        <ScrollingCarousel />
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-4 py-12 bg-gradient-to-b from-background to-primary/5">
        <Testimonials />
      </section>

      {/* Comment ça marche */}
      <section className="container mx-auto px-4 py-12 bg-gradient-to-b from-primary/5 to-background">
        <div className="text-center mb-8 animate-fade-in">
          <h3 className="text-3xl font-bold mb-3">Comment ça marche ?</h3>
          <p className="text-lg text-muted-foreground">Une plateforme adaptée à chaque utilisateur</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-8 hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <h4 className="font-bold text-xl mb-3">Pour les Citoyens</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Consultez et payez vos factures en 2 clics</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Signalez des pannes instantanément</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Discutez avec EVA, votre assistant IA 24h/24</span>
              </li>
            </ul>
          </Card>

          <Card className="p-8 hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mb-4">
              <Building2 className="w-8 h-8 text-secondary" />
            </div>
            <h4 className="font-bold text-xl mb-3">Pour les PME</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-secondary mt-1">•</span>
                <span>Gérez plusieurs compteurs professionnels</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-secondary mt-1">•</span>
                <span>Analysez votre consommation avec l'IA</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-secondary mt-1">•</span>
                <span>Recevez des recommandations d'économie</span>
              </li>
            </ul>
          </Card>

          <Card className="p-8 hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-success/10 rounded-2xl flex items-center justify-center mb-4">
              <Wrench className="w-8 h-8 text-success" />
            </div>
            <h4 className="font-bold text-xl mb-3">Pour les Techniciens</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-success mt-1">•</span>
                <span>Recevez des tickets géolocalisés</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-success mt-1">•</span>
                <span>Optimisez vos trajets avec l'IA</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-success mt-1">•</span>
                <span>Historique complet de vos interventions</span>
              </li>
            </ul>
          </Card>
          </div>

          <Card className="p-8 hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
              <BarChart3 className="w-8 h-8 text-primary" />
            </div>
            <h4 className="font-bold text-xl mb-3">Pour les Managers</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Tableau de bord en temps réel</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Suivez les performances des techniciens</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Analysez la satisfaction client avec l'IA</span>
              </li>
            </ul>
          </Card>

          <Card className="p-8 hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mb-4">
              <Landmark className="w-8 h-8 text-secondary" />
            </div>
            <h4 className="font-bold text-xl mb-3">Pour l'État</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-secondary mt-1">•</span>
                <span>Vue nationale des performances EDG</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-secondary mt-1">•</span>
                <span>Statistiques régionales en temps réel</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-secondary mt-1">•</span>
                <span>Rapports prédictifs alimentés par l'IA</span>
              </li>
            </ul>
          </Card>
        </div>
      </section>

       {/* Value Proposition */}
      <section className="container mx-auto px-4 py-12">
        <div className="text-center mb-10 animate-fade-in">
          <h3 className="text-3xl font-bold mb-3">Pourquoi choisir Guinea Smart Electricity ?</h3>
          <p className="text-lg text-muted-foreground">L'IA au service de votre expérience EDG</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          <div className="text-center p-6 hover-scale transition-all">
            <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-card">
              <CreditCard className="w-8 h-8 text-primary-foreground" />
            </div>
            <h4 className="font-bold text-base mb-2">Paiement Simplifié</h4>
            <p className="text-sm text-muted-foreground">Sécurisé via Mobile Money</p>
          </div>
          <div className="text-center p-6 hover-scale transition-all">
            <div className="w-16 h-16 bg-gradient-to-br from-secondary/20 to-secondary/40 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-card">
              <Bell className="w-8 h-8 text-secondary" />
            </div>
            <h4 className="font-bold text-base mb-2">Alertes Intelligentes</h4>
            <p className="text-sm text-muted-foreground">IA anticipe vos besoins</p>
          </div>
          <div className="text-center p-6 hover-scale transition-all">
            <div className="w-16 h-16 bg-gradient-success rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-hover">
              <Sparkles className="w-8 h-8 text-success-foreground" />
            </div>
            <h4 className="font-bold text-base mb-2">EVA Assistant IA</h4>
            <p className="text-sm text-muted-foreground">Support 24h/24</p>
          </div>
          <div className="text-center p-6 hover-scale transition-all">
            <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-card">
              <img src={guineaLogo} alt="EDG" className="w-10 h-10 object-contain" />
            </div>
            <h4 className="font-bold text-base mb-2">EDG Partout</h4>
            <p className="text-sm text-muted-foreground">App, SMS, WhatsApp</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t mt-20 bg-gradient-to-b from-background to-primary/5">
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* Bloc 1 - À propos */}
            <div>
              <img src={guineaLogo} alt="Guinea Smart Electricity" className="h-16 mb-4" />
              <p className="text-muted-foreground mb-4">
                L'innovation IA au service de la relation client EDG en Guinée
              </p>
              <div className="flex gap-4">
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
              </div>
            </div>
            
            {/* Bloc 2 - Liens rapides */}
            <div>
              <h4 className="font-bold text-lg mb-4">Liens rapides</h4>
              <ul className="space-y-3">
                <li><Link to="/citoyen/connexion" className="text-muted-foreground hover:text-primary transition-colors story-link">Espace Citoyen</Link></li>
                <li><Link to="/manager/connexion" className="text-muted-foreground hover:text-primary transition-colors story-link">Espace Manager</Link></li>
                <li><Link to="/technicien/connexion" className="text-muted-foreground hover:text-primary transition-colors story-link">Espace Technicien</Link></li>
                <li><Link to="/support" className="text-muted-foreground hover:text-primary transition-colors story-link">Support Client EDG</Link></li>
                <li><Link to="/faq" className="text-muted-foreground hover:text-primary transition-colors story-link">FAQ</Link></li>
              </ul>
            </div>
            
            {/* Bloc 3 - Contact */}
            <div>
              <h4 className="font-bold text-lg mb-4">Contact</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <Landmark className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <span>Conakry, Guinée</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  <span>contact@guineasm.gn</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  <span>+224 XX XXX XXXX</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t pt-8 text-center">
            <p className="text-muted-foreground">© 2025 Guinea Smart Electricity - Électricité Intelligente de Guinée</p>
            <div className="flex justify-center gap-6 mt-4">
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Politique de confidentialité</a>
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Conditions d'utilisation</a>
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Mentions légales</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <UserTypeModal 
        open={showLoginModal} 
        onOpenChange={setShowLoginModal} 
        mode="login" 
      />
      <UserTypeModal 
        open={showSignupModal} 
        onOpenChange={setShowSignupModal} 
        mode="signup" 
      />
      <UserTypeModal 
        open={showCitizenModal} 
        onOpenChange={setShowCitizenModal} 
        mode="login" 
      />
      <UserTypeModal 
        open={showProfessionalModal} 
        onOpenChange={setShowProfessionalModal} 
        mode="login" 
      />
      
      {/* PWA Install Prompt */}
      <PWAInstallPrompt />
    </div>
  );
};

export default Index;
