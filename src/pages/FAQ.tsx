import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowLeft, MessageCircle, Zap, CreditCard, Bell, Shield, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import guineaLogo from "@/assets/guinea-smart-logo.png";

const FAQ = () => {
  const faqCategories = [
    {
      icon: Sparkles,
      title: "À propos d'EVA (Assistant IA)",
      questions: [
        {
          q: "Qu'est-ce qu'EVA et comment améliore-t-elle le service client EDG ?",
          a: "EVA est notre assistant intelligent propulsé par l'IA qui révolutionne la relation EDG-Client. Elle répond instantanément à vos questions 24h/24, analyse votre consommation, vous alerte des anomalies et vous guide dans toutes vos démarches. Plus besoin d'attendre, EVA transforme votre expérience client EDG."
        },
        {
          q: "Comment parler avec EVA ?",
          a: "EVA est accessible partout : via le bouton flottant sur toutes les pages, dans l'espace 'Parler à EVA' de votre dashboard, ou même par SMS au +224 XX XXX XXXX. L'IA EDG est toujours à votre écoute pour améliorer votre service client."
        },
        {
          q: "EVA peut-elle prédire ma consommation ?",
          a: "Oui ! EVA analyse vos habitudes et prédit votre consommation future avec une précision remarquable. Elle vous aide à mieux planifier votre budget et optimiser votre utilisation énergétique. C'est l'innovation EDG au service de votre portefeuille."
        }
      ]
    },
    {
      icon: CreditCard,
      title: "Paiements et Factures",
      questions: [
        {
          q: "Quels moyens de paiement sont acceptés ?",
          a: "Guinea Smart Electricity accepte Orange Money, MTN Mobile Money et Moov Money. Tous les paiements sont instantanés et sécurisés, améliorant ainsi l'expérience de paiement client EDG."
        },
        {
          q: "Comment consulter mes factures ?",
          a: "Toutes vos factures sont disponibles dans votre espace client. EVA peut également vous les résumer et vous alerter avant l'échéance. Fini les retards de paiement grâce à l'IA EDG !"
        },
        {
          q: "Puis-je payer par tranches ?",
          a: "Oui, EDG propose des facilités de paiement pour les clients résidentiels. Contactez EVA qui vous guidera dans les démarches ou parlez directement à un conseiller EDG via la plateforme."
        }
      ]
    },
    {
      icon: Bell,
      title: "Alertes et Notifications",
      questions: [
        {
          q: "Quel type d'alertes vais-je recevoir ?",
          a: "EVA vous alerte intelligemment : anomalies de consommation, factures à venir, coupures programmées, résolution de pannes, conseils d'économie. Chaque notification améliore votre relation avec EDG."
        },
        {
          q: "Puis-je personnaliser mes notifications ?",
          a: "Absolument ! Dans vos paramètres, choisissez les types d'alertes et les canaux (app, SMS, email). L'IA EDG respecte vos préférences tout en vous protégeant des urgences."
        }
      ]
    },
    {
      icon: Zap,
      title: "Consommation et Compteurs",
      questions: [
        {
          q: "Comment suivre ma consommation en temps réel ?",
          a: "Votre dashboard affiche votre consommation en direct avec des graphiques clairs. EVA analyse les données et vous conseille pour optimiser. C'est la transparence EDG-Client à son meilleur."
        },
        {
          q: "Que faire en cas de surconsommation inhabituelle ?",
          a: "EVA détecte automatiquement les anomalies et vous alerte. Elle peut même ouvrir un ticket d'intervention pour EDG si nécessaire. L'IA veille sur votre compteur 24h/24."
        },
        {
          q: "Mon compteur affiche une erreur, que faire ?",
          a: "Signalez l'anomalie via EVA ou l'espace 'Signalement'. Un technicien EDG sera notifié instantanément et vous recevrez un suivi en temps réel de l'intervention. L'IA accélère le service client EDG."
        }
      ]
    },
    {
      icon: Shield,
      title: "Sécurité et Confidentialité",
      questions: [
        {
          q: "Mes données sont-elles sécurisées ?",
          a: "Absolument. Guinea Smart Electricity utilise un chiffrement de niveau bancaire. Vos données de consommation et paiement sont protégées selon les normes internationales. EDG garantit votre confidentialité."
        },
        {
          q: "Qui a accès à mes informations ?",
          a: "Seuls vous et le personnel EDG autorisé ont accès à vos données. EVA utilise vos informations uniquement pour améliorer votre service client, jamais pour autre chose."
        }
      ]
    },
    {
      icon: MessageCircle,
      title: "Support Client EDG",
      questions: [
        {
          q: "Comment contacter le support EDG ?",
          a: "EVA est votre premier contact disponible 24h/24. Pour les cas complexes, elle vous met en relation avec un agent EDG humain. Vous pouvez aussi appeler le +224 XX XXX XXXX ou écrire à support@edg.gn"
        },
        {
          q: "Quel est le délai de réponse ?",
          a: "EVA répond instantanément. Pour les agents humains EDG, le délai moyen est de 2h en semaine et 4h le week-end. L'IA améliore considérablement les temps de réponse EDG."
        },
        {
          q: "Puis-je suggérer des améliorations ?",
          a: "Oui ! Dites-le à EVA ou utilisez la section 'Feedback' dans votre profil. EDG écoute activement ses clients pour améliorer continuellement le service grâce à l'IA."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <Link to="/">
              <img src={guineaLogo} alt="Guinea Smart Electricity" className="h-20 md:h-24 w-auto" />
            </Link>
            <Link to="/">
              <Button variant="outline" size="lg">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Retour
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-3xl mx-auto animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Sparkles className="w-4 h-4" />
            Support Client EDG Propulsé par l'IA
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Questions Fréquentes
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Découvrez comment Guinea Smart Electricity révolutionne le service client EDG grâce à l'intelligence artificielle
          </p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="container mx-auto px-4 pb-20">
        <div className="max-w-4xl mx-auto space-y-8">
          {faqCategories.map((category, idx) => {
            const Icon = category.icon;
            return (
              <div key={idx} className="bg-card rounded-2xl p-8 shadow-card animate-fade-in">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 rounded-full bg-primary/10">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold">{category.title}</h2>
                </div>
                <Accordion type="single" collapsible className="space-y-4">
                  {category.questions.map((item, qIdx) => (
                    <AccordionItem key={qIdx} value={`item-${idx}-${qIdx}`} className="border rounded-lg px-4">
                      <AccordionTrigger className="text-left hover:no-underline">
                        <span className="font-semibold">{item.q}</span>
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground leading-relaxed">
                        {item.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="max-w-4xl mx-auto mt-16 text-center bg-gradient-primary rounded-2xl p-12 text-white">
          <h3 className="text-3xl font-bold mb-4">Vous ne trouvez pas votre réponse ?</h3>
          <p className="text-lg mb-8 opacity-90">
            EVA, notre assistant IA, est disponible 24h/24 pour améliorer votre expérience client EDG
          </p>
          <Link to="/">
            <Button size="lg" variant="secondary" className="hover-scale">
              <Sparkles className="w-5 h-5 mr-2" />
              Parler à EVA maintenant
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
