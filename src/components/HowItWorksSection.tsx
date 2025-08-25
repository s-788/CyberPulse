import { FileText, Search, CheckCircle, Bell, Upload, Eye, AlertTriangle, Flag } from "lucide-react";

const crimeReportingSteps = [
  {
    icon: FileText,
    title: "Sign Up or Go Anonymous",
    description: "Create an account or report anonymously for sensitive cases"
  },
  {
    icon: Upload,
    title: "Select Crime Type & Upload Evidence",
    description: "Choose from various cybercrime categories and provide supporting evidence"
  },
  {
    icon: Eye,
    title: "Moderator Verification",
    description: "Our trained moderators review and verify your complaint"
  },
  {
    icon: Bell,
    title: "Stay Updated",
    description: "Receive notifications about your case progress and resolution"
  }
];

const misinfoDetectionSteps = [
  {
    icon: Search,
    title: "Submit Content",
    description: "Share text, links, or images you want to verify"
  },
  {
    icon: CheckCircle,
    title: "AI Analysis",
    description: "Our AI checks against verified sources and databases"
  },
  {
    icon: AlertTriangle,
    title: "Get Credibility Score",
    description: "Receive instant credibility rating and detailed analysis"
  },
  {
    icon: Flag,
    title: "Flag Suspicious Content",
    description: "High-risk content is flagged for human expert review"
  }
];

const HowItWorksSection = () => {
  return (
    <section className="py-20 px-6 bg-muted/20">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-orbitron font-bold">
            How It <span className="text-[#2CA874] drop-shadow-[0_0_10px_#2CA874]">Works</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Simple, secure, and effective processes designed with your safety in mind
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Cyber Crime Reporting Flow */}
          <div className="space-y-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-orbitron font-semibold text-primary-glow mb-2">
                Cyber Crime Reporting
              </h3>
              <p className="text-muted-foreground">
                Safe and confidential reporting process
              </p>
            </div>

            <div className="space-y-6">
              {crimeReportingSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={index} className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border-2 border-primary/20">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-lg mb-2">{step.title}</h4>
                      <p className="text-muted-foreground">{step.description}</p>
                    </div>
                    
                  </div>
                );
              })}
            </div>
          </div>

          {/* Misinformation Detection Flow */}
          <div className="space-y-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-orbitron font-semibold text-primary-glow mb-2">
                Misinformation Detection
              </h3>
              <p className="text-muted-foreground">
                AI-powered fact-checking in real-time
              </p>
            </div>

            <div className="space-y-6">
              {misinfoDetectionSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={index} className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border-2 border-primary/20">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-lg mb-2">{step.title}</h4>
                      <p className="text-muted-foreground">{step.description}</p>
                    </div>
                    
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Timeline Connector */}
        <div className="mt-16 text-center">
          <div className="inline-block p-6 rounded-2xl bg-gradient-secondary/10 border border-secondary/20">
            <p className="text-lg font-medium text-secondary-glow">
              Both processes are designed for maximum security and user privacy
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;