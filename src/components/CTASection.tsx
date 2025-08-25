import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Zap } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-20 px-6 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5"></div>
      <div className="absolute inset-0 lockspace-grid opacity-10"></div>
      
      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/6 w-2 h-2 bg-primary rounded-full floating animate-pulse-glow"></div>
        <div className="absolute top-1/2 right-1/4 w-1 h-1 bg-secondary rounded-full floating-delayed animate-pulse-glow"></div>
        <div className="absolute bottom-1/3 left-1/3 w-3 h-3 bg-accent rounded-full floating animate-pulse-glow"></div>
      </div>

      <div className="container mx-auto relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Main CTA Content */}
          <div className="space-y-6">
            <h2 className="text-4xl lg:text-6xl font-orbitron font-bold leading-tight">
              Join the Fight Against{" "}
              <span className="text-[#2CA874] drop-shadow-[0_0_10px_#2CA874]">Cybercrime</span>{" "}
              & Fake News
            </h2>
            
            <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              Be part of a community that stands against digital threats.{" "}
              <span className="text-primary-glow font-semibold">
                Your security matters. Your voice counts.
              </span>
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
           <Button
  size="lg"
  className="group text-lg px-10 py-4 flex items-center gap-3 
             bg-[#2CA874] text-[#EAEAEA] rounded-2xl 
             shadow-[0_0_15px_#2CA874AA] 
             hover:bg-[#9B59B6] hover:shadow-[0_0_20px_#9B59B6AA] 
             transition-all duration-300 border-0"
>
  <Shield className="w-6 h-6 group-hover:rotate-12 transition-transform" />
  Get Started Now
  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
</Button>


            
            <Button variant="hero-secondary" size="lg" className="group text-lg px-10 py-4 border-2 border-[#2CA874] ">
              <Zap className="w-6 h-6 group-hover:scale-110 transition-transform" />
              Learn More
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6 text-sm text-muted-foreground pt-8">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              <span>Free to use</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-secondary rounded-full animate-pulse"></div>
              <span>100% Secure</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
              <span>Anonymous options available</span>
            </div>
          </div>

          {/* Urgency Element */}
          <div className="mt-12 inline-block p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border border-primary/20">
            <div className="flex items-center justify-center gap-3 text-lg font-medium">
              <div className="w-3 h-3 bg-accent rounded-full animate-pulse"></div>
              <span>
                Join{" "}
                <span className="text-primary-glow font-bold">10,000+</span>{" "}
                users already protected
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;