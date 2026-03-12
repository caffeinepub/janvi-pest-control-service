import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import {
  Award,
  BedDouble,
  Bug,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Clock,
  Eye,
  HeartHandshake,
  Leaf,
  Mail,
  MapPin,
  Menu,
  Phone,
  Rat,
  Shield,
  Star,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { useActor } from "./hooks/useActor";

const SERVICES = [
  {
    icon: Bug,
    title: "Cockroach Control",
    description:
      "Complete elimination of cockroach infestations using safe gel baits and residual sprays that target all lifecycle stages.",
  },
  {
    icon: Rat,
    title: "Rodent Control",
    description:
      "Humane and effective rodent removal with tamper-resistant bait stations and full entry-point sealing.",
  },
  {
    icon: Leaf,
    title: "Termite Treatment",
    description:
      "Pre- and post-construction termite solutions including soil treatment and baiting systems to protect your property.",
  },
  {
    icon: BedDouble,
    title: "Bed Bug Elimination",
    description:
      "Heat treatment and chemical protocols that eradicate bed bugs at every stage — eggs, nymphs, and adults.",
  },
  {
    icon: Zap,
    title: "Mosquito Control",
    description:
      "Larvicidal and adulticidal treatments targeting breeding sites, providing long-lasting protection for your space.",
  },
  {
    icon: Shield,
    title: "General Pest Control",
    description:
      "Comprehensive annual pest management plans covering ants, spiders, silverfish, and other common household pests.",
  },
];

const WHY_US = [
  {
    icon: Award,
    stat: "10+",
    title: "Years of Experience",
    description:
      "Over a decade serving thousands of satisfied homes and businesses across the region.",
  },
  {
    icon: Leaf,
    stat: "100%",
    title: "Eco-Friendly Products",
    description:
      "WHO-approved, child and pet-safe formulations that are effective without harming the environment.",
  },
  {
    icon: HeartHandshake,
    stat: "✓",
    title: "Satisfaction Guarantee",
    description:
      "Not happy with the results? We return and re-treat at no additional charge — always.",
  },
  {
    icon: Clock,
    stat: "24/7",
    title: "Emergency Service",
    description:
      "Pest problems don't follow business hours. Our team is available around the clock for urgent calls.",
  },
];

const STEPS = [
  {
    number: "01",
    icon: Eye,
    title: "Free Inspection",
    description:
      "Our certified technician visits your property, conducts a thorough assessment, and identifies the pest species and extent of infestation.",
  },
  {
    number: "02",
    icon: ClipboardList,
    title: "Customized Treatment",
    description:
      "We design a targeted treatment plan using the most effective and safest methods for your specific situation and property type.",
  },
  {
    number: "03",
    icon: Wrench,
    title: "Follow-Up & Prevention",
    description:
      "We schedule follow-up visits to monitor effectiveness and put preventive measures in place to keep pests out for good.",
  },
];

const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    location: "Mumbai, MH",
    rating: 5,
    quote:
      "Janvi Pest Control completely solved our cockroach problem in just one visit. The technician was professional, thorough, and explained everything clearly. Highly recommended!",
    initial: "P",
  },
  {
    name: "Rajesh Patel",
    location: "Ahmedabad, GJ",
    rating: 5,
    quote:
      "We had a severe termite infestation in our newly built home. The team treated the entire property methodically and gave us a 1-year warranty. Absolutely worth every rupee.",
    initial: "R",
  },
  {
    name: "Meena Desai",
    location: "Surat, GJ",
    rating: 5,
    quote:
      "Their mosquito control service is outstanding. We used to dread evenings in our garden, but now it's a pleasure. They come on time and the products are safe for our kids.",
    initial: "M",
  },
];

const SERVICE_OPTIONS = SERVICES.map((s) => s.title);

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.1,
      ease: "easeOut" as const,
    },
  }),
};

export default function App() {
  const { actor } = useActor();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    email: "",
    serviceType: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const contactRef = useRef<HTMLElement>(null);

  const scrollToContact = () => {
    contactRef.current?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.serviceType) {
      toast.error("Please select a service type.");
      return;
    }
    setSubmitting(true);
    try {
      if (actor) {
        await actor.submitInquiry(
          formState.name,
          formState.phone,
          formState.email,
          formState.serviceType,
          formState.message,
        );
      }
      setSubmitted(true);
      toast.success(
        "Your inquiry has been submitted! We'll contact you shortly.",
      );
    } catch {
      toast.error(
        "Something went wrong. Please try again or call us directly.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const navLinks = [
    { label: "Services", id: "services" },
    { label: "Why Us", id: "why-us" },
    { label: "How It Works", id: "how-it-works" },
    { label: "Testimonials", id: "testimonials" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-right" />

      {/* ── Navigation ── */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-border shadow-xs">
        <div className="container mx-auto flex items-center justify-between h-16 px-4 md:px-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img
              src="/assets/generated/janvi-logo-transparent.dim_200x200.png"
              alt="Janvi Pest Control"
              className="h-10 w-10 object-contain"
            />
            <div>
              <p className="font-display text-lg leading-tight text-forest-700">
                Janvi
              </p>
              <p className="text-xs text-muted-foreground leading-tight font-medium tracking-wide">
                PEST CONTROL SERVICE
              </p>
            </div>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.id}
                data-ocid={`nav.${link.id}.link`}
                onClick={() => scrollToSection(link.id)}
                className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Button
              data-ocid="nav.book_now.primary_button"
              onClick={scrollToContact}
              className="hidden md:inline-flex bg-primary text-primary-foreground hover:bg-primary/90"
              size="sm"
            >
              Book Now
              <ChevronRight className="ml-1 h-3 w-3" />
            </Button>

            <button
              type="button"
              data-ocid="nav.mobile_menu.toggle"
              className="md:hidden p-2 rounded-md text-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden overflow-hidden bg-white border-t border-border"
            >
              <div className="container mx-auto px-4 py-4 flex flex-col gap-3">
                {navLinks.map((link) => (
                  <button
                    type="button"
                    key={link.id}
                    data-ocid={`nav.mobile_${link.id}.link`}
                    onClick={() => scrollToSection(link.id)}
                    className="text-left py-2 text-sm font-medium text-foreground/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </button>
                ))}
                <Button
                  data-ocid="nav.mobile_book.primary_button"
                  onClick={scrollToContact}
                  className="bg-primary text-primary-foreground w-full mt-2"
                >
                  Book a Free Inspection
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── Hero ── */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
      >
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-pest-control.dim_1600x900.jpg')",
          }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 hero-gradient" />

        {/* Decorative elements */}
        <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute bottom-1/3 left-1/4 w-48 h-48 rounded-full bg-primary/10 blur-2xl" />

        <div className="relative container mx-auto px-4 md:px-8 text-center text-white">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.15 } },
            }}
          >
            <motion.div variants={fadeUp} className="mb-4">
              <span className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-sm font-medium">
                <CheckCircle2 className="h-4 w-4 text-green-300" />
                Trusted by 5,000+ Families & Businesses
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="font-display text-4xl md:text-6xl lg:text-7xl leading-tight mb-6 max-w-4xl mx-auto"
            >
              Your Trusted Partner in
              <span className="block text-gradient">Pest-Free Living</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              Professional, eco-friendly pest control solutions for homes and
              businesses. Fast response, guaranteed results, and zero compromise
              on safety.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button
                data-ocid="hero.book_inspection.primary_button"
                size="lg"
                onClick={scrollToContact}
                className="bg-primary hover:bg-primary/90 text-white text-base px-8 py-6 rounded-xl shadow-green-lg"
              >
                Book a Free Inspection
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                data-ocid="hero.call_now.secondary_button"
                size="lg"
                variant="outline"
                asChild
                className="border-white/50 text-white hover:bg-white/15 text-base px-8 py-6 rounded-xl backdrop-blur-sm"
              >
                <a href="tel:+919876543210">
                  <Phone className="mr-2 h-4 w-4" />
                  Call Us Now
                </a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
          >
            {[
              { value: "5,000+", label: "Happy Clients" },
              { value: "10+", label: "Years Experience" },
              { value: "15+", label: "Cities Covered" },
              { value: "98%", label: "Success Rate" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20"
              >
                <p className="font-display text-3xl text-white">{stat.value}</p>
                <p className="text-sm text-white/70 mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ── Services ── */}
      <section id="services" className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.1 } },
            }}
          >
            <motion.div variants={fadeUp} className="text-center mb-16">
              <span className="text-sm font-semibold text-primary uppercase tracking-widest">
                What We Do
              </span>
              <h2 className="font-display text-4xl md:text-5xl mt-3 mb-4 text-foreground">
                Our Services
              </h2>
              <p className="text-muted-foreground text-lg max-w-xl mx-auto">
                Comprehensive pest management solutions tailored to your needs
              </p>
              <div className="section-divider mt-6 max-w-xs mx-auto" />
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((service, i) => (
                <motion.div
                  key={service.title}
                  custom={i}
                  variants={fadeUp}
                  data-ocid={`services.item.${i + 1}`}
                  className="group bg-card rounded-2xl p-8 border border-border hover:border-primary/40 hover:shadow-green transition-all duration-300 cursor-default"
                >
                  <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center mb-5 group-hover:bg-primary/10 transition-colors">
                    <service.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-display text-xl mb-3 text-foreground">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {service.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section id="why-us" className="py-24 bg-forest-700">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12 } },
            }}
          >
            <motion.div variants={fadeUp} className="text-center mb-16">
              <span className="text-sm font-semibold text-green-300 uppercase tracking-widest">
                Our Promise
              </span>
              <h2 className="font-display text-4xl md:text-5xl mt-3 mb-4 text-white">
                Why Choose Janvi?
              </h2>
              <p className="text-green-100/70 text-lg max-w-xl mx-auto">
                Four pillars that set us apart from the competition
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {WHY_US.map((item, i) => (
                <motion.div
                  key={item.title}
                  custom={i}
                  variants={fadeUp}
                  data-ocid={`why-us.item.${i + 1}`}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 text-center hover:bg-white/15 transition-colors"
                >
                  <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="h-8 w-8 text-green-300" />
                  </div>
                  <p className="font-display text-4xl text-white mb-2">
                    {item.stat}
                  </p>
                  <h3 className="font-semibold text-white mb-3 text-base">
                    {item.title}
                  </h3>
                  <p className="text-green-100/70 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section id="how-it-works" className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.15 } },
            }}
          >
            <motion.div variants={fadeUp} className="text-center mb-16">
              <span className="text-sm font-semibold text-primary uppercase tracking-widest">
                Simple Process
              </span>
              <h2 className="font-display text-4xl md:text-5xl mt-3 mb-4 text-foreground">
                How It Works
              </h2>
              <p className="text-muted-foreground text-lg max-w-xl mx-auto">
                From your first call to a pest-free home — we make it effortless
              </p>
              <div className="section-divider mt-6 max-w-xs mx-auto" />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              {/* connector line */}
              <div className="hidden md:block absolute top-16 left-1/6 right-1/6 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

              {STEPS.map((step, i) => (
                <motion.div
                  key={step.title}
                  custom={i}
                  variants={fadeUp}
                  data-ocid={`how-it-works.item.${i + 1}`}
                  className="relative bg-white rounded-2xl p-8 border border-border shadow-xs text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-6">
                    <step.icon className="h-8 w-8 text-white" />
                  </div>
                  <span className="absolute top-4 right-6 font-display text-6xl text-primary/8 select-none">
                    {step.number}
                  </span>
                  <h3 className="font-display text-2xl mb-3 text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section id="testimonials" className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.15 } },
            }}
          >
            <motion.div variants={fadeUp} className="text-center mb-16">
              <span className="text-sm font-semibold text-primary uppercase tracking-widest">
                Real Stories
              </span>
              <h2 className="font-display text-4xl md:text-5xl mt-3 mb-4 text-foreground">
                What Our Clients Say
              </h2>
              <p className="text-muted-foreground text-lg max-w-xl mx-auto">
                Don't just take our word for it
              </p>
              <div className="section-divider mt-6 max-w-xs mx-auto" />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((t, i) => (
                <motion.div
                  key={t.name}
                  custom={i}
                  variants={fadeUp}
                  data-ocid={`testimonials.item.${i + 1}`}
                  className="bg-card rounded-2xl p-8 border border-border relative overflow-hidden"
                >
                  {/* quote mark */}
                  <span className="absolute top-4 right-6 font-display text-8xl text-primary/10 leading-none select-none">
                    &ldquo;
                  </span>
                  {/* Stars */}
                  <div className="flex gap-1 mb-5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={`${t.name}-star-${n}`}
                        className={`h-4 w-4 ${n <= t.rating ? "fill-amber-400 text-amber-400" : "fill-gray-200 text-gray-200"}`}
                      />
                    ))}
                  </div>
                  <p className="text-foreground/80 text-sm leading-relaxed mb-6 italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm">
                      {t.initial}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-sm">
                        {t.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {t.location}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Contact / Booking ── */}
      <section id="contact" ref={contactRef} className="py-24 bg-forest-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Info side */}
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-sm font-semibold text-primary uppercase tracking-widest">
                Get In Touch
              </span>
              <h2 className="font-display text-4xl md:text-5xl mt-3 mb-6 text-foreground">
                Book Your Free Inspection
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Fill in the form and our team will contact you within 2 hours to
                confirm your appointment. All inspections are completely free
                with no obligation.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-border">
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Call Us</p>
                    <a
                      href="tel:+919876543210"
                      data-ocid="contact.phone.link"
                      className="font-semibold text-foreground hover:text-primary transition-colors"
                    >
                      +91 98765 43210
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-border">
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Email Us</p>
                    <a
                      href="mailto:info@janvipestcontrol.in"
                      data-ocid="contact.email.link"
                      className="font-semibold text-foreground hover:text-primary transition-colors"
                    >
                      info@janvipestcontrol.in
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-border">
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Working Hours
                    </p>
                    <p className="font-semibold text-foreground">
                      24/7 Emergency • Mon–Sat 8am–8pm
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Form side */}
            <motion.div
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl p-8 border border-border shadow-green"
            >
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    data-ocid="contact.success_state"
                    className="text-center py-8"
                  >
                    <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="h-10 w-10 text-primary" />
                    </div>
                    <h3 className="font-display text-3xl mb-3 text-foreground">
                      Thank You!
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Your inquiry has been received. Our team will call you
                      within 2 hours to schedule your free inspection.
                    </p>
                    <Button
                      data-ocid="contact.new_inquiry.secondary_button"
                      variant="outline"
                      className="mt-6"
                      onClick={() => {
                        setSubmitted(false);
                        setFormState({
                          name: "",
                          phone: "",
                          email: "",
                          serviceType: "",
                          message: "",
                        });
                      }}
                    >
                      Submit Another Inquiry
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <h3 className="font-display text-2xl text-foreground mb-2">
                      Request a Free Inspection
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          data-ocid="contact.name.input"
                          required
                          placeholder="e.g. Priya Sharma"
                          value={formState.name}
                          onChange={(e) =>
                            setFormState((p) => ({
                              ...p,
                              name: e.target.value,
                            }))
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          data-ocid="contact.phone.input"
                          required
                          type="tel"
                          placeholder="+91 98765 43210"
                          value={formState.phone}
                          onChange={(e) =>
                            setFormState((p) => ({
                              ...p,
                              phone: e.target.value,
                            }))
                          }
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        data-ocid="contact.email.input"
                        type="email"
                        placeholder="priya@example.com"
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((p) => ({ ...p, email: e.target.value }))
                        }
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="service">Service Type *</Label>
                      <Select
                        value={formState.serviceType}
                        onValueChange={(val) =>
                          setFormState((p) => ({ ...p, serviceType: val }))
                        }
                      >
                        <SelectTrigger
                          data-ocid="contact.service.select"
                          id="service"
                        >
                          <SelectValue placeholder="Select a service..." />
                        </SelectTrigger>
                        <SelectContent>
                          {SERVICE_OPTIONS.map((opt) => (
                            <SelectItem key={opt} value={opt}>
                              {opt}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Additional Details</Label>
                      <Textarea
                        id="message"
                        data-ocid="contact.message.textarea"
                        placeholder="Tell us about your pest problem, property size, urgency..."
                        rows={4}
                        value={formState.message}
                        onChange={(e) =>
                          setFormState((p) => ({
                            ...p,
                            message: e.target.value,
                          }))
                        }
                      />
                    </div>

                    <Button
                      type="submit"
                      data-ocid="contact.submit.submit_button"
                      disabled={submitting}
                      className="w-full bg-primary text-white hover:bg-primary/90 py-6 text-base rounded-xl"
                    >
                      {submitting ? (
                        <span className="flex items-center gap-2">
                          <svg
                            className="animate-spin h-4 w-4"
                            viewBox="0 0 24 24"
                            fill="none"
                            aria-hidden="true"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8v8z"
                            />
                          </svg>
                          Submitting...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          Book Free Inspection
                          <ChevronRight className="h-4 w-4" />
                        </span>
                      )}
                    </Button>

                    <p className="text-xs text-muted-foreground text-center">
                      By submitting, you agree to be contacted by our team. We
                      respect your privacy.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-forest-800 text-white py-16">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img
                  src="/assets/generated/janvi-logo-transparent.dim_200x200.png"
                  alt="Janvi Pest Control"
                  className="h-10 w-10 object-contain"
                />
                <div>
                  <p className="font-display text-xl text-white">Janvi</p>
                  <p className="text-xs text-green-300 tracking-widest font-medium">
                    PEST CONTROL SERVICE
                  </p>
                </div>
              </div>
              <p className="text-green-100/60 text-sm leading-relaxed">
                Professional, eco-friendly pest control trusted by thousands of
                families and businesses.
              </p>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold text-white mb-4 uppercase tracking-wide text-sm">
                Contact Us
              </h4>
              <div className="space-y-3 text-sm text-green-100/70">
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 mt-0.5 text-green-400 shrink-0" />
                  <span>123 Green Nagar, Surat, Gujarat 395001</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-green-400 shrink-0" />
                  <a
                    href="tel:+919876543210"
                    className="hover:text-white transition-colors"
                  >
                    +91 98765 43210
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-green-400 shrink-0" />
                  <a
                    href="mailto:info@janvipestcontrol.in"
                    className="hover:text-white transition-colors"
                  >
                    info@janvipestcontrol.in
                  </a>
                </div>
              </div>
            </div>

            {/* Quick links */}
            <div>
              <h4 className="font-semibold text-white mb-4 uppercase tracking-wide text-sm">
                Quick Links
              </h4>
              <div className="space-y-2">
                {navLinks.map((link) => (
                  <button
                    type="button"
                    key={link.id}
                    data-ocid={`footer.${link.id}.link`}
                    onClick={() => scrollToSection(link.id)}
                    className="block text-sm text-green-100/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-white/15 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-green-100/50">
            <p>
              &copy; {new Date().getFullYear()} Janvi Pest Control Service. All
              rights reserved.
            </p>
            <p>
              Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors underline underline-offset-2"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
