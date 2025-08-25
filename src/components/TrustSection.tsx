import { Star, Shield, Users, CheckCircle } from "lucide-react";

const stats = [
  {
    number: "500+",
    label: "Complaints Resolved",
    icon: CheckCircle,
    color: "primary"
  },
  {
    number: "1,200+",
    label: "Fake News Verified",
    icon: Shield,
    color: "accent"
  },
  {
    number: "10,000+",
    label: "Active Users",
    icon: Users,
    color: "secondary"
  },
  {
    number: "24/7",
    label: "Support Available",
    icon: Star,
    color: "primary"
  }
];

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Cybersecurity Analyst",
    content: "CyberShield helped me report a sophisticated phishing attack quickly and anonymously. Their response was professional and effective.",
    rating: 5
  },
  {
    name: "Dr. Michael Rodriguez",
    role: "Digital Rights Advocate",
    content: "The misinformation detection feature is incredibly accurate. It's become an essential tool for our fact-checking initiatives.",
    rating: 5
  },
  {
    name: "Priya Patel",
    role: "Journalist",
    content: "The awareness hub is a goldmine of information. It's helped me stay updated on the latest cyber threats and protection methods.",
    rating: 5
  }
];

const partners = [
  "CyberSecure NGO",
  "Digital Rights Foundation",
  "TechSafety Alliance",
  "Global Fact-Check Network",
  "Cyber Law Institute"
];

const TrustSection = () => {
  return (
    <section className="py-20 px-6 bg-muted/10">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-orbitron font-bold">
            Trusted by Citizens,{" "}
            <span className="text-[#2CA874] drop-shadow-[0_0_10px_#2CA874]">NGOs & Experts</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join thousands who trust CyberShield for their digital safety and security needs
          </p>
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="text-center p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors group"
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl mb-4 ${
                  stat.color === 'primary' ? 'bg-primary/10 text-primary' :
                  stat.color === 'secondary' ? 'bg-secondary/10 text-secondary' :
                  'bg-accent/10 text-accent'
                } group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8" />
                </div>
                <div className="text-3xl font-orbitron font-bold mb-2 text-primary-glow">
                  {stat.number}
                </div>
                <div className="text-muted-foreground font-medium">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Testimonials */}
        <div className="mb-16 bg-[#1A0B2E] py-16 px-6 rounded-2xl">
  <h3 className="text-2xl font-orbitron font-semibold text-center mb-10 text-[#2CA874] drop-shadow-[0_0_10px_#2CA874]">
    What Our Users Say
  </h3>

  <div className="grid lg:grid-cols-3 gap-8">
    {testimonials.map((testimonial, index) => (
      <div
        key={index}
        className="rounded-xl p-6 space-y-4 bg-[#24123D] shadow-[0_0_15px_#2CA87444] hover:shadow-[0_0_20px_#9B59B6AA] transition-all duration-300"
      >
        {/* Rating Stars */}
        <div className="flex gap-1 mb-4">
          {[...Array(testimonial.rating)].map((_, i) => (
            <Star
              key={i}
              className="w-4 h-4 fill-[#2CA874] text-[#2CA874] hover:fill-[#9B59B6] hover:text-[#9B59B6] transition-colors"
            />
          ))}
        </div>

        {/* Testimonial Text */}
        <p className="text-[#EAEAEA]/80 leading-relaxed italic">
          "{testimonial.content}"
        </p>

        {/* User Info */}
        <div className="pt-4 border-t border-[#9B59B633]">
          <div className="font-semibold text-[#2CA874] drop-shadow-[0_0_8px_#2CA874]">
            {testimonial.name}
          </div>
          <div className="text-sm text-[#EAEAEA]/60">{testimonial.role}</div>
        </div>
      </div>
    ))}
  </div>
</div>


        {/* Partners */}
        <div className="text-center">
          <h3 className="text-2xl font-orbitron font-semibold mb-8">
            Trusted Partners
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-8 text-muted-foreground">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="px-6 py-3 rounded-lg bg-card border border-border hover:border-primary/30 hover:text-primary transition-colors cursor-pointer"
              >
                <span className="font-medium">{partner}</span>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <div className="inline-block p-6 rounded-2xl bg-gradient-primary/10 border border-primary/20">
              <p className="text-lg font-medium mb-2">
                Certified and Verified Platform
              </p>
              <p className="text-primary-glow font-semibold">
                ISO 27001 Compliant • GDPR Certified • SOC 2 Type II
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;