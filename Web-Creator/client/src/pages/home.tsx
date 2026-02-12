import { useState, createContext, useContext } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Check, Play, Zap, Users, BarChart3, ArrowRight, Menu, X, Globe } from "lucide-react";
import { motion } from "framer-motion";

type Language = "en" | "es";

const translations = {
  en: {
    nav: {
      youtube: "YouTube",
      b2b: "B2B",
      ads: "Ads",
      pricing: "Pricing",
      bookCall: "Book a call"
    },
    hero: {
      headline: "Video editing that turns attention into results",
      subheadline: "Clean, retention-focused editing for brands, creators, and growth teams.",
      cta: "Book a call",
      viewPricing: "View pricing"
    },
    youtube: {
      badge: "YouTube Automation",
      headline: "Scale your YouTube channel without the burnout",
      description: "Speeditors helps YouTube channels grow using scalable editing systems. We emphasize pacing, clarity, retention, and consistency.",
      features: [
        "Long-form and short-form YouTube editing",
        "Retention-focused pacing",
        "Scalable production templates",
        "Consistent visual style"
      ],
      closing: "Built for creators who want to scale without burnout.",
      cta: "Request a proposal"
    },
    b2b: {
      badge: "B2B Video",
      headline: "Professional video editing for companies",
      description: "Designed for brands, startups, and agencies. We emphasize reliability, clear messaging, and professional workflows.",
      features: [
        "Corporate and explainer videos",
        "Social media content",
        "Internal videos and presentations",
        "Agency-friendly workflows"
      ],
      closing: "Reliable editing that fits real business processes.",
      cta: "Schedule a call"
    },
    ads: {
      badge: "AI-Powered Ads",
      headline: "Performance-driven ad editing with AI",
      description: "Speeditors edits performance-driven ads by combining human storytelling with AI-supported workflows. We emphasize testing speed, iteration, and results.",
      features: [
        "Short-form ads (Meta, TikTok, YouTube)",
        "Multiple hook and message variations",
        "Fast turnaround for testing",
        "Performance-first structure"
      ],
      closing: "Built for teams that care about results, not just aesthetics.",
      cta: "Let's talk performance"
    },
    pricing: {
      headline: "Transparent pricing",
      subheadline: "Choose a plan that fits your production needs. All plans can be customized.",
      popular: "Most Popular",
      perMonth: "USD / month",
      requestProposal: "Request a proposal",
      note: "Pricing may vary based on volume, complexity, and specific needs. All plans can be customized.",
      plans: [
        {
          name: "Starter",
          price: "$750",
          description: "Ideal for creators or small businesses starting consistent video production.",
          features: [
            "Up to 4 videos per month",
            "Clean editing",
            "Retention-focused pacing",
            "1 revision round"
          ]
        },
        {
          name: "Growth",
          price: "$1,800",
          description: "Ideal for companies, startups, or agencies needing recurring content.",
          features: [
            "10-12 pieces per month",
            "Brand-focused storytelling",
            "Professional workflows",
            "Up to 2 revision rounds"
          ]
        },
        {
          name: "Scale",
          price: "$3,000",
          description: "Ideal for marketing and performance teams running ads.",
          features: [
            "Short-form ads (agreed volume)",
            "Multiple hook variations",
            "AI-supported iteration",
            "Priority delivery"
          ]
        }
      ]
    },
    finalCta: {
      headline: "Looking for clean, retention-focused video editing?",
      subheadline: "Let's discuss how Speeditors can help you convert attention into results.",
      cta: "Let's talk"
    },
    footer: {
      tagline: "Professional video editing studio"
    }
  },
  es: {
    nav: {
      youtube: "YouTube",
      b2b: "B2B",
      ads: "Anuncios",
      pricing: "Precios",
      bookCall: "Agenda una llamada"
    },
    hero: {
      headline: "Edicion de video que convierte atencion en resultados",
      subheadline: "Edicion clara y enfocada en retencion para marcas, creadores y equipos de crecimiento.",
      cta: "Agenda una llamada",
      viewPricing: "Ver precios"
    },
    youtube: {
      badge: "YouTube Automatizado",
      headline: "Escala tu canal de YouTube sin saturarte",
      description: "Speeditors ayuda a canales de YouTube a crecer mediante sistemas de edicion escalables. Enfatizamos ritmo, claridad, retencion y consistencia.",
      features: [
        "Edicion de videos largos y cortos para YouTube",
        "Ritmo enfocado en retencion",
        "Plantillas para produccion escalable",
        "Estilo consistente entre videos"
      ],
      closing: "Pensado para creadores que quieren escalar sin saturarse.",
      cta: "Solicitar propuesta"
    },
    b2b: {
      badge: "Video B2B",
      headline: "Edicion de video profesional para empresas",
      description: "Dirigido a empresas, startups y agencias. Enfatizamos confiabilidad, claridad del mensaje y procesos profesionales.",
      features: [
        "Videos corporativos y explicativos",
        "Contenido para redes sociales",
        "Videos internos y presentaciones",
        "Flujos de trabajo compatibles con agencias"
      ],
      closing: "Edicion confiable que se adapta a procesos reales de negocio.",
      cta: "Agendar llamada"
    },
    ads: {
      badge: "Anuncios con IA",
      headline: "Edicion de anuncios enfocada en performance con IA",
      description: "Speeditors edita anuncios enfocados en performance, combinando criterio humano con flujos de trabajo apoyados en inteligencia artificial. Enfatizamos testing, velocidad e iteracion.",
      features: [
        "Anuncios cortos (Meta, TikTok, YouTube)",
        "Variaciones de hooks y mensajes",
        "Entregas rapidas para testing",
        "Estructura enfocada en resultados"
      ],
      closing: "Para equipos que priorizan resultados, no solo estetica.",
      cta: "Hablemos de performance"
    },
    pricing: {
      headline: "Precios transparentes",
      subheadline: "Elige un plan que se ajuste a tus necesidades de produccion. Todos los planes pueden personalizarse.",
      popular: "Mas Popular",
      perMonth: "USD / mes",
      requestProposal: "Solicitar propuesta",
      note: "Los precios pueden variar segun volumen, complejidad y necesidades especificas. Todos los planes pueden personalizarse.",
      plans: [
        {
          name: "Starter",
          price: "$750",
          description: "Ideal para creadores o negocios que comienzan a publicar de forma constante.",
          features: [
            "Hasta 4 videos al mes",
            "Edicion limpia",
            "Ritmo enfocado en retencion",
            "1 ronda de cambios"
          ]
        },
        {
          name: "Growth",
          price: "$1,800",
          description: "Ideal para empresas, startups o agencias que necesitan contenido recurrente.",
          features: [
            "10-12 piezas al mes",
            "Storytelling enfocado en marca",
            "Workflows profesionales",
            "Hasta 2 rondas de cambios"
          ]
        },
        {
          name: "Scale",
          price: "$3,000",
          description: "Ideal para equipos de marketing y performance.",
          features: [
            "Anuncios cortos (volumen acordado)",
            "Multiples variaciones de hooks",
            "Iteracion apoyada en IA",
            "Prioridad en entregas"
          ]
        }
      ]
    },
    finalCta: {
      headline: "Buscas edicion de video clara y enfocada en resultados?",
      subheadline: "Hablemos de como Speeditors puede ayudarte a convertir atencion en resultados.",
      cta: "Hablemos"
    },
    footer: {
      tagline: "Estudio profesional de edicion de video"
    }
  }
};

const LanguageContext = createContext<{
  lang: Language;
  setLang: (lang: Language) => void;
  t: typeof translations.en;
}>({
  lang: "en",
  setLang: () => {},
  t: translations.en
});

function useLanguage() {
  return useContext(LanguageContext);
}

function LanguageToggle() {
  const { lang, setLang } = useLanguage();
  
  return (
    <button
      onClick={() => setLang(lang === "en" ? "es" : "en")}
      className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium border border-gray-200 rounded-full hover:bg-gray-50 transition-colors"
      data-testid="button-language-toggle"
    >
      <Globe className="w-4 h-4" />
      {lang === "en" ? "ES" : "EN"}
    </button>
  );
}

function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useLanguage();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <a href="#" className="font-display text-xl font-semibold tracking-tight" data-testid="link-home">
            Speeditors
          </a>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#youtube" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-youtube">{t.nav.youtube}</a>
            <a href="#b2b" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-b2b">{t.nav.b2b}</a>
            <a href="#ads" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-ads">{t.nav.ads}</a>
            <a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-pricing">{t.nav.pricing}</a>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <LanguageToggle />
            <Button asChild data-testid="button-nav-cta">
              <a href="#contact">{t.nav.bookCall}</a>
            </Button>
          </div>

          <div className="md:hidden flex items-center gap-2">
            <LanguageToggle />
            <button 
              className="p-2" 
              onClick={() => setIsOpen(!isOpen)}
              data-testid="button-mobile-menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden pt-4 pb-2 space-y-3">
            <a href="#youtube" className="block text-sm text-muted-foreground hover:text-foreground" data-testid="link-youtube-mobile">{t.nav.youtube}</a>
            <a href="#b2b" className="block text-sm text-muted-foreground hover:text-foreground" data-testid="link-b2b-mobile">{t.nav.b2b}</a>
            <a href="#ads" className="block text-sm text-muted-foreground hover:text-foreground" data-testid="link-ads-mobile">{t.nav.ads}</a>
            <a href="#pricing" className="block text-sm text-muted-foreground hover:text-foreground" data-testid="link-pricing-mobile">{t.nav.pricing}</a>
            <Button asChild className="w-full mt-3" data-testid="button-nav-cta-mobile">
              <a href="#contact">{t.nav.bookCall}</a>
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}

function Hero() {
  const { t } = useLanguage();
  
  return (
    <section className="pt-32 pb-20 md:pt-40 md:pb-32 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-display text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-balance leading-[1.1]"
          data-testid="text-hero-headline"
        >
          {t.hero.headline}
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
          data-testid="text-hero-subheadline"
        >
          {t.hero.subheadline}
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button size="lg" asChild className="text-base px-8" data-testid="button-hero-cta-primary">
            <a href="#contact">{t.hero.cta}</a>
          </Button>
          <Button size="lg" variant="outline" asChild className="text-base px-8" data-testid="button-hero-cta-secondary">
            <a href="#pricing">{t.hero.viewPricing}</a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

function YouTubeSection() {
  const { t } = useLanguage();

  return (
    <section id="youtube" className="py-20 md:py-32 px-6 bg-gray-50/50">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-black text-white text-xs font-medium rounded-full mb-6">
              <Play className="w-3 h-3" />
              {t.youtube.badge}
            </div>
            
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight" data-testid="text-youtube-headline">
              {t.youtube.headline}
            </h2>
            
            <p className="mt-4 text-muted-foreground text-lg">
              {t.youtube.description}
            </p>

            <ul className="mt-8 space-y-4">
              {t.youtube.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3" data-testid={`text-youtube-feature-${index}`}>
                  <Check className="w-5 h-5 text-black mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">{feature}</span>
                </li>
              ))}
            </ul>

            <p className="mt-8 text-muted-foreground italic">
              {t.youtube.closing}
            </p>

            <Button variant="outline" size="lg" className="mt-8" asChild data-testid="button-youtube-cta">
              <a href="#contact">
                {t.youtube.cta}
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </div>

          <div className="relative">
            <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center">
              <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center">
                <Play className="w-6 h-6 text-white ml-1" />
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-black/5 rounded-2xl -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function B2BSection() {
  const { t } = useLanguage();

  return (
    <section id="b2b" className="py-20 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="order-2 md:order-1 relative">
            <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl flex items-center justify-center">
              <Users className="w-20 h-20 text-gray-300" />
            </div>
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-black/5 rounded-2xl -z-10"></div>
          </div>

          <div className="order-1 md:order-2">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-black text-white text-xs font-medium rounded-full mb-6">
              <Users className="w-3 h-3" />
              {t.b2b.badge}
            </div>
            
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight" data-testid="text-b2b-headline">
              {t.b2b.headline}
            </h2>
            
            <p className="mt-4 text-muted-foreground text-lg">
              {t.b2b.description}
            </p>

            <ul className="mt-8 space-y-4">
              {t.b2b.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3" data-testid={`text-b2b-feature-${index}`}>
                  <Check className="w-5 h-5 text-black mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">{feature}</span>
                </li>
              ))}
            </ul>

            <p className="mt-8 text-muted-foreground italic">
              {t.b2b.closing}
            </p>

            <Button variant="outline" size="lg" className="mt-8" asChild data-testid="button-b2b-cta">
              <a href="#contact">
                {t.b2b.cta}
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function AdsSection() {
  const { t } = useLanguage();

  return (
    <section id="ads" className="py-20 md:py-32 px-6 bg-gray-50/50">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-black text-white text-xs font-medium rounded-full mb-6">
              <Zap className="w-3 h-3" />
              {t.ads.badge}
            </div>
            
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight" data-testid="text-ads-headline">
              {t.ads.headline}
            </h2>
            
            <p className="mt-4 text-muted-foreground text-lg">
              {t.ads.description}
            </p>

            <ul className="mt-8 space-y-4">
              {t.ads.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3" data-testid={`text-ads-feature-${index}`}>
                  <Check className="w-5 h-5 text-black mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">{feature}</span>
                </li>
              ))}
            </ul>

            <p className="mt-8 text-muted-foreground italic">
              {t.ads.closing}
            </p>

            <Button variant="outline" size="lg" className="mt-8" asChild data-testid="button-ads-cta">
              <a href="#contact">
                {t.ads.cta}
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </div>

          <div className="relative">
            <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center">
              <BarChart3 className="w-20 h-20 text-gray-300" />
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-black/5 rounded-2xl -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  const { t } = useLanguage();
  const plans = t.pricing.plans;

  return (
    <section id="pricing" className="py-20 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight" data-testid="text-pricing-headline">
            {t.pricing.headline}
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto">
            {t.pricing.subheadline}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {plans.map((plan, index) => {
            const isFeatured = index === 1;
            return (
              <Card 
                key={plan.name} 
                className={`relative overflow-hidden ${isFeatured ? 'border-black border-2' : 'border-gray-200'}`}
                data-testid={`card-pricing-${plan.name.toLowerCase()}`}
              >
                {isFeatured && (
                  <div className="absolute top-0 left-0 right-0 bg-black text-white text-xs font-medium text-center py-1.5">
                    {t.pricing.popular}
                  </div>
                )}
                <CardHeader className={isFeatured ? 'pt-10' : ''}>
                  <h3 className="font-display text-xl font-semibold">{plan.name}</h3>
                  <div className="mt-4">
                    <span className="text-4xl font-display font-semibold">{plan.price}</span>
                    <span className="text-muted-foreground"> {t.pricing.perMonth}</span>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">{plan.description}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3 text-sm">
                        <Check className="w-4 h-4 text-black mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className="w-full mt-8" 
                    variant={isFeatured ? "default" : "outline"}
                    asChild
                    data-testid={`button-pricing-cta-${plan.name.toLowerCase()}`}
                  >
                    <a href="#contact">{t.pricing.requestProposal}</a>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <p className="mt-10 text-center text-sm text-muted-foreground">
          {t.pricing.note}
        </p>
      </div>
    </section>
  );
}

function FinalCTA() {
  const { t } = useLanguage();
  
  return (
    <section id="contact" className="py-20 md:py-32 px-6 bg-black text-white">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight" data-testid="text-final-cta-headline">
          {t.finalCta.headline}
        </h2>
        <p className="mt-6 text-gray-400 text-lg">
          {t.finalCta.subheadline}
        </p>
        <Button 
          size="lg" 
          className="mt-10 bg-white text-black hover:bg-gray-100 text-base px-10"
          asChild
          data-testid="button-final-cta"
        >
          <a href="mailto:hello@speeditors.com">
            {t.finalCta.cta}
            <ArrowRight className="w-4 h-4 ml-2" />
          </a>
        </Button>
      </div>
    </section>
  );
}

function Footer() {
  const { t } = useLanguage();
  
  return (
    <footer className="py-8 px-6 border-t border-gray-100">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-display text-lg font-semibold tracking-tight">
          Speeditors
        </div>
        <p className="text-sm text-muted-foreground">
          {t.footer.tagline}
        </p>
      </div>
    </footer>
  );
}

export default function Home() {
  const [lang, setLang] = useState<Language>("en");
  const t = translations[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      <div className="min-h-screen">
        <Navigation />
        <main>
          <Hero />
          <YouTubeSection />
          <B2BSection />
          <AdsSection />
          <PricingSection />
          <FinalCTA />
        </main>
        <Footer />
      </div>
    </LanguageContext.Provider>
  );
}