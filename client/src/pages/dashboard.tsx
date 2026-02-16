import { useState } from "react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { useGenerateReport } from "@/hooks/use-reports";
import { ReportViewer } from "@/components/report-viewer";
import { Loader2, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Dashboard() {
  const [idea, setIdea] = useState("");
  const generateReport = useGenerateReport();
  const [latestReport, setLatestReport] = useState<any>(null);

  const handleSubmit = async () => {
    if (!idea.trim()) return;
    try {
      const result = await generateReport.mutateAsync({ 
        idea, 
        options: { depth: "detailed" } 
      });
      setLatestReport(result.report);
    } catch (e) {
      // Error handled by hook
    }
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-display font-bold">New Analysis</h1>
          <p className="text-muted-foreground">Describe your business idea in detail to get the best results.</p>
        </div>

        {/* Input Area */}
        <Card className="bg-gradient-card p-6 md:p-8">
          <div className="space-y-4">
            <Textarea 
              placeholder="E.g., I want to open a cat cafe in a university town that doubles as a study space. We'll charge by the hour..."
              className="min-h-[200px] text-lg p-4 bg-white/50 border-primary/10 focus:border-primary/50 resize-y rounded-xl shadow-inner"
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              disabled={generateReport.isPending}
            />
            
            <div className="flex justify-between items-center pt-2">
              <p className="text-xs text-muted-foreground">
                {idea.length} characters (min 10)
              </p>
              <Button 
                size="lg" 
                className="btn-gradient px-8"
                onClick={handleSubmit}
                disabled={generateReport.isPending || idea.length < 10}
              >
                {generateReport.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Generate Report
                  </>
                )}
              </Button>
            </div>
          </div>
        </Card>

        {/* Results Area */}
        <AnimatePresence>
          {generateReport.isPending && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-12 text-center space-y-4"
            >
              <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto" />
              <h3 className="text-xl font-bold font-display animate-pulse">Consulting AI Knowledge Base...</h3>
              <p className="text-muted-foreground">This usually takes about 30 seconds.</p>
            </motion.div>
          )}

          {latestReport && !generateReport.isPending && (
            <ReportViewer report={latestReport} />
          )}
        </AnimatePresence>

      </div>
    </Layout>
  );
}
