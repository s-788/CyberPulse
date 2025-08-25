import { Shield, Zap, BookOpen, HeartHandshake } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Anonymous Reporting",
    description:
      "Report crimes without revealing your identity. Your safety and privacy are our top priorities.",
    color: "primary",
  },
  {
    icon: Zap,
    title: "Real-Time Detection",
    description:
      "Instantly verify text, links & images using advanced AI technology and verified databases.",
    color: "primary",
  },
  {
    icon: BookOpen,
    title: "Awareness Hub",
    description:
      "Access cyber safety guides, tips, and resources to stay informed and protected.",
    color: "primary",
  },
  {
    icon: HeartHandshake,
    title: "24/7 Helpdesk",
    description:
      "Get support from our AI chatbot and real volunteers whenever you need assistance.",
    color: "primary",
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-20 px-6 relative bg-[#1A0B2E] text-[#EAEAEA]">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-orbitron font-bold">
            Why Choose{" "}
            <span className="text-[#2CA874] drop-shadow-[0_0_12px_rgba(44,168,116,0.8)]">
              CyberShield
            </span>
            ?
          </h2>
          <p className="text-xl text-[#EAEAEA]/70 max-w-3xl mx-auto">
            Comprehensive protection powered by cutting-edge technology and human expertise
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="rounded-xl p-6 text-center group bg-[#241036] hover:bg-[#2C1247] transition-colors duration-300 shadow-lg shadow-black/40"
              >
                <div
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-xl mb-6 
                  ${
                    feature.color === "primary"
                      ? "bg-[#2CA874]/15 text-[#2CA874]"
                      : "bg-[#9B59B6]/15 text-[#9B59B6]"
                  } group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className="w-8 h-8" />
                </div>

                <h3 className="text-xl font-orbitron font-semibold mb-3 text-[#2CA874]">
                  {feature.title}
                </h3>

                <p className="text-[#EAEAEA]/80 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-block p-6 rounded-2xl bg-[#2CA874]/10 border border-[#2CA874]/30 shadow-[0_0_20px_rgba(44,168,116,0.4)]">
            <p className="text-lg font-medium mb-2 text-[#EAEAEA]">
              Join thousands of users protecting themselves and others
            </p>
            <p className="text-[#2CA874] font-semibold drop-shadow-[0_0_10px_rgba(44,168,116,0.8)]">
              Together, we make the internet safer
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
