import { Button } from "@/components/ui/button";
import { BookOpen, Download, Video, FileText, Shield, AlertTriangle } from "lucide-react";

const resources = [
  {
    icon: Shield,
    title: "Cyber Security Basics",
    description: "Learn fundamental cybersecurity practices to protect yourself online",
    type: "Guide",
    color: "primary"
  },
  {
    icon: AlertTriangle,
    title: "Scam Prevention",
    description: "Identify and avoid common online scams and fraudulent activities",
    type: "Infographic",
    color: "warning"
  },
  {
    icon: FileText,
    title: "Spotting Fake News",
    description: "Master the art of identifying misinformation and verifying sources",
    type: "PDF",
    color: "accent"
  },
  {
    icon: Video,
    title: "Digital Privacy 101",
    description: "Comprehensive video series on protecting your digital footprint",
    type: "Video",
    color: "secondary"
  }
];

const AwarenessSection = () => {
  return (
    <section className="py-20 px-6 bg-[#1A0B2E] text-[#EAEAEA]">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-orbitron font-bold text-[#2CA874]">
            Awareness & Education{" "}
            <span className="text-[#9B59B6]">Hub</span>
          </h2>
          <p className="text-xl max-w-3xl mx-auto">
            <span className="text-[#2CA874] font-semibold">Stay Informed. Stay Safe.</span>
            <br />
            Access our comprehensive library of cybersecurity resources
          </p>
        </div>

        {/* Resources Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {resources.map((resource, index) => {
            const Icon = resource.icon;
            const colorClasses = {
              primary: "bg-[#2CA874]/10 text-[#2CA874] border-[#2CA874]/30",
              accent: "bg-[#9B59B6]/10 text-[#9B59B6] border-[#9B59B6]/30",
              secondary: "bg-[#EAEAEA]/10 text-[#EAEAEA] border-[#EAEAEA]/30",
              warning: "bg-[#2CA874]/10 text-[#2CA874] border-[#2CA874]/30"
            };

            return (
              <div
                key={index}
                className="rounded-xl p-6 border border-[#2CA874]/20 bg-[#24123D] hover:shadow-[0_0_20px_#2CA87455] transition-all duration-300 group cursor-pointer"
              >
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl mb-4 ${colorClasses[resource.color]} group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-7 h-7" />
                </div>

                <div className="mb-3">
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    resource.color === 'primary' ? 'bg-[#2CA874]/20 text-[#2CA874]' :
                    resource.color === 'accent' ? 'bg-[#9B59B6]/20 text-[#9B59B6]' :
                    resource.color === 'secondary' ? 'bg-[#EAEAEA]/20 text-[#EAEAEA]' :
                    'bg-[#2CA874]/20 text-white'
                  }`}>
                    {resource.type}
                  </span>
                </div>

                <h3 className="text-lg font-semibold mb-3 group-hover:text-[#2CA874] transition-colors">
                  {resource.title}
                </h3>

                <p className="text-sm leading-relaxed text-[#EAEAEA]/80">
                  {resource.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Featured Content */}
        <div className="bg-gradient-to-r from-[#2CA874]/10 via-[#9B59B6]/10 to-[#2CA874]/10 rounded-2xl p-8 border border-[#2CA874]/20 shadow-lg">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <h3 className="text-2xl font-orbitron font-bold text-[#2CA874]">
                Latest Cybersecurity Report
              </h3>
              <p className="text-[#EAEAEA]/80 leading-relaxed">
                Download our comprehensive 2025 Cybersecurity Landscape Report featuring the latest threats, 
                trends, and protection strategies. Compiled by industry experts and updated monthly.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button className="bg-[#2CA874] text-black hover:bg-[#2CA874]/80 transition-all">
                  <Download className="w-4 h-4 mr-2 group-hover:translate-y-1 transition-transform" />
                  Download PDF
                </Button>
                <Button className="bg-[#9B59B6] text-white hover:bg-[#9B59B6]/80 transition-all">
                  <BookOpen className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform" />
                  Read Online
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-[#24123D] rounded-lg p-6 border border-[#9B59B6]/30 shadow-[0_0_20px_#9B59B655]">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-[#9B59B6] rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium">Updated Monthly</span>
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 bg-[#2CA874]/20 rounded-full overflow-hidden">
                      <div className="h-full bg-[#2CA874] rounded-full w-4/5 animate-pulse"></div>
                    </div>
                    <p className="text-xs text-[#EAEAEA]/70">85% threat detection accuracy</p>
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 bg-[#9B59B6]/20 rounded-full overflow-hidden">
                      <div className="h-full bg-[#9B59B6] rounded-full w-3/5 animate-pulse"></div>
                    </div>
                    <p className="text-xs text-[#EAEAEA]/70">60% faster response time</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AwarenessSection;
