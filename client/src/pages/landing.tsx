import { useState } from "react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { AuthDialog } from "@/components/auth-dialog";
import { ArrowRight, Sparkles, Zap, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function Landing() {
  const [showAuth, setShowAuth] = useState(false);

  return (
    <Layout>
      {/* Auth Dialog */}
      <AuthDialog open={showAuth} onOpenChange={setShowAuth} />

      {/* Hero Section */}
      <section className="relative pt-12 pb-24 lg:pt-24 lg:pb-32 overflow-hidden">
        <div className="container mx-auto px-4 text-center max-w-4xl relative z-10">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-bold mb-6 tracking-wide">
              AI-POWERED BUSINESS ANALYSIS
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-extrabold tracking-tight mb-8 leading-[1.1]">
              Validate Your <span className="text-gradient">Small Business</span> Idea in Seconds
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Stop guessing. Get a structured feasibility report with cost estimates, risks, and next steps for your startup idea.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                size="lg" 
                className="h-14 px-8 text-lg btn-gradient rounded-full"
                onClick={() => setShowAuth(true)}
              >
                Start Analysis <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="h-14 px-8 text-lg rounded-full border-2 hover:bg-muted/50"
                asChild
              >
                <a href="https://xiaohongshu.com" target="_blank" rel="noopener noreferrer">
                  Purchase Access
                </a>
              </Button>
            </div>
            
            <p className="mt-6 text-sm text-muted-foreground/80">
              Already purchased? Use your Order ID to login instantly.
            </p>
          </motion.div>

        </div>

        {/* Background Decorative Blobs */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-full h-full max-w-6xl opacity-30 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500 rounded-full blur-[100px] mix-blend-multiply animate-pulse" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500 rounded-full blur-[100px] mix-blend-multiply animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500 rounded-full blur-[100px] mix-blend-multiply animate-pulse delay-2000" />
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-20 bg-white/50 backdrop-blur-sm border-t border-b border-white/20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={Sparkles} 
              title="Instant AI Analysis" 
              desc="Our advanced AI model breaks down your idea into 4 core dimensions instantly."
            />
            <FeatureCard 
              icon={ShieldCheck} 
              title="Risk Assessment" 
              desc="Identify potential pitfalls before you invest a single penny into your idea."
            />
            <FeatureCard 
              icon={Zap} 
              title="Actionable Steps" 
              desc="Get a concrete roadmap. We don't just give you theory, we give you a plan."
            />
          </div>
        </div>
      </section>
    </Layout>
  );
}

function FeatureCard({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) {
  return (
    <div className="p-8 rounded-2xl bg-white border border-gray-100 shadow-lg shadow-gray-200/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6">
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-xl font-bold font-display mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">
        {desc}
      </p>
    </div>
  );
}
