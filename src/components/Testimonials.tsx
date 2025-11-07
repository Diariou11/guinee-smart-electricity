import { Star } from "lucide-react";
import { Card } from "./ui/card";

const testimonials = [
  {
    name: "Mariama Diallo",
    role: "Commerçante - Matam",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=150&h=150&fit=crop",
    rating: 5,
    text: "Avant, j'attendais des heures au guichet EDG. Avec EVA, je paie mes factures en 2 minutes depuis ma boutique. Le service client a vraiment changé !"
  },
  {
    name: "Ibrahima Sow",
    role: "Gérant PME - Kaloum",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    rating: 5,
    text: "EVA a détecté une anomalie sur notre compteur qui nous coûtait 150 000 GNF par mois. L'IA EDG m'a fait économiser une fortune !"
  },
  {
    name: "Aïssatou Bah",
    role: "Enseignante - Ratoma",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    rating: 5,
    text: "Je reçois mes alertes par SMS avant même d'ouvrir l'application. Plus de surprise sur les factures. EDG est devenu vraiment transparent !"
  },
  {
    name: "Mamadou Kouyaté",
    role: "Restaurateur - Dixinn",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop",
    rating: 5,
    text: "L'IA prédit ma consommation avec une précision incroyable. Je planifie maintenant mon budget restaurant sans stress. Merci Guinea Smart !"
  },
  {
    name: "Fatoumata Camara",
    role: "Infirmière - Kipé",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop",
    rating: 5,
    text: "Payer avec Orange Money en quelques clics, parler à EVA la nuit quand j'ai une question... EDG a enfin compris ses clients !"
  },
  {
    name: "Moussa Sacko",
    role: "Entrepreneur - Landréah",
    image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=150&h=150&fit=crop",
    rating: 5,
    text: "J'ai signalé une panne via l'app, le technicien EDG est arrivé en 2h avec tout l'historique. Un service client digne du 21ème siècle !"
  }
];

export const Testimonials = () => {
  return (
    <div className="space-y-12">
      <div className="text-center animate-fade-in">
        <h3 className="text-4xl font-bold mb-4">Ils ont transformé leur expérience EDG</h3>
        <p className="text-xl text-muted-foreground">
          Découvrez comment l'IA améliore le quotidien des clients EDG en Guinée
        </p>
      </div>

      {/* Premier bloc de 3 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.slice(0, 3).map((testimonial, idx) => (
          <Card key={idx} className="p-6 hover-scale transition-all shadow-card animate-fade-in">
            <div className="mb-4">
              <h4 className="font-bold text-lg">{testimonial.name}</h4>
              <p className="text-sm text-muted-foreground">{testimonial.role}</p>
            </div>
            <div className="flex gap-1 mb-4">
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#FFD700] text-[#FFD700]" />
              ))}
            </div>
            <p className="text-muted-foreground leading-relaxed italic">
              "{testimonial.text}"
            </p>
          </Card>
        ))}
      </div>

      {/* Deuxième bloc de 3 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.slice(3, 6).map((testimonial, idx) => (
          <Card key={idx} className="p-6 hover-scale transition-all shadow-card animate-fade-in">
            <div className="mb-4">
              <h4 className="font-bold text-lg">{testimonial.name}</h4>
              <p className="text-sm text-muted-foreground">{testimonial.role}</p>
            </div>
            <div className="flex gap-1 mb-4">
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#FFD700] text-[#FFD700]" />
              ))}
            </div>
            <p className="text-muted-foreground leading-relaxed italic">
              "{testimonial.text}"
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
};
