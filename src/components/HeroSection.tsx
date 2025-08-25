import { Button } from "@/components/ui/button";
import { Shield, Zap, Users, Bot } from "lucide-react";
import heroImage from "../assets/cyber-hero.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#1A0B2E]">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 lockspace-grid opacity-10"></div>
      
      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-[#2CA874] rounded-full floating animate-pulse-glow"></div>
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-[#9B59B6] rounded-full floating-delayed animate-pulse-glow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-3 h-3 bg-[#2CA874] rounded-full floating animate-pulse-glow"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left space-y-12">
            {/* 🔰 Title */}
      <h2 className=" text-center text-6xl lg:text-7xl font-orbitron font-extrabold text-[#2CA874] drop-shadow-[0_0_18px_rgba(44,168,116,0.8)] tracking-widest animate-fade-in-up">
        CYBERSHIELD
      </h2>
            <div className="space-y-4 animate-fade-in-up">
              <h1 className="text-5xl lg:text-7xl font-orbitron font-bold leading-tight text-[#EAEAEA]">
                Your{" "}
                <span className="text-[#2CA874] drop-shadow-[0_0_12px_rgba(44,168,116,0.7)]">
                  Shield
                </span>{" "}
                Against{" "}
                <span className="text-[#9B59B6] drop-shadow-[0_0_15px_rgba(155,89,182,0.8)]">
                  Cybercrime
                </span>{" "}
                & Fake News
              </h1>
              <p className="text-xl lg:text-2xl text-[#EAEAEA]/80 leading-relaxed">
                One secure platform for complaints, fact-checking, and awareness.
                <br />
                <span className="text-[#2CA874] drop-shadow-[0_0_10px_rgba(44,168,116,0.7)]">
                  Protect yourself. Protect others.
                </span>
              </p>
            </div>

            {/* Call-to-Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up">
              {/* Primary Button */}
              <Button
                size="lg"
                className="group bg-[#2CA874] hover:bg-[#22865d] text-white shadow-lg shadow-[#2CA874]/40 transition-transform"
              >
                <Shield className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                Report Now
              </Button>

              {/* Secondary Button */}
              <Button
                size="lg"
                variant="outline"
                className="group border-2 border-[#9B59B6] bg-transparent text-[#9B59B6] hover:bg-[#9B59B6]/15 hover:text-[#EAEAEA] transition-all"
              >
                <Zap className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                Check Misinformation
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center justify-center lg:justify-start gap-8 text-sm text-[#EAEAEA]/70 animate-fade-in-up">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-[#2CA874]" />
                <span>500+ Cases Resolved</span>
              </div>
              <div className="flex items-center gap-2">
                <Bot className="w-4 h-4 text-[#9B59B6]" />
                <span>24/7 AI Support</span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#9B59B6]/30">
              <img
                src={heroImage}
                alt="CyberShield protection visualization"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A0B2E]/80 via-transparent to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
