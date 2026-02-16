import { motion } from "framer-motion";
import { CheckCircle2, AlertTriangle, TrendingUp, ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { type Report } from "@shared/schema";

interface ReportViewerProps {
  report: Report;
}

export function ReportViewer({ report }: ReportViewerProps) {
  const content = report.content as any;
  
  if (!content) return null;

  const sections = [
    {
      title: "Core Advantages",
      icon: CheckCircle2,
      color: "text-green-500",
      bg: "bg-green-500/10",
      items: content.advantages || []
    },
    {
      title: "Potential Risks",
      icon: AlertTriangle,
      color: "text-orange-500",
      bg: "bg-orange-500/10",
      items: content.risks || []
    },
    {
      title: "Next Steps",
      icon: ArrowRight,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      items: content.next_steps || []
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header Section */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h2 className="text-3xl font-display font-bold text-foreground">Analysis Report</h2>
        <p className="text-lg text-muted-foreground italic">"{report.idea}"</p>
        <div className="flex justify-center gap-4 text-sm font-medium">
          <span className="px-3 py-1 rounded-full bg-primary/10 text-primary">
            Generated {new Date(report.createdAt!).toLocaleDateString()}
          </span>
        </div>
      </div>

      {/* Cost Estimate Card - Hero Metric */}
      {content.cost_estimate && (
        <Card className="bg-gradient-to-br from-primary to-accent text-white border-none shadow-xl">
          <CardContent className="p-8">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <TrendingUp className="w-6 h-6" /> Resource Estimation
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-1">
                <p className="text-primary-foreground/80 text-sm font-medium uppercase tracking-wider">Budget Range</p>
                <p className="text-3xl font-bold">{content.cost_estimate.money || "N/A"}</p>
              </div>
              <div className="space-y-1">
                <p className="text-primary-foreground/80 text-sm font-medium uppercase tracking-wider">Time to Launch</p>
                <p className="text-3xl font-bold">{content.cost_estimate.time || "N/A"}</p>
              </div>
              <div className="space-y-1">
                <p className="text-primary-foreground/80 text-sm font-medium uppercase tracking-wider">Team Size</p>
                <p className="text-3xl font-bold">{content.cost_estimate.people || "N/A"}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Detail Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {sections.map((section, idx) => (
          <motion.div 
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={section.title === "Next Steps" ? "md:col-span-2" : ""}
          >
            <Card className="h-full border-muted hover:shadow-lg transition-all duration-300">
              <CardHeader className="flex flex-row items-center gap-3 space-y-0">
                <div className={`p-2 rounded-lg ${section.bg}`}>
                  <section.icon className={`w-5 h-5 ${section.color}`} />
                </div>
                <CardTitle className="text-xl font-bold">{section.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {section.items.map((item: string, i: number) => (
                    <li key={i} className="flex items-start gap-3 text-muted-foreground leading-relaxed">
                      <span className={`mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0 ${section.color.replace('text', 'bg')}`} />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Action Footer */}
      <div className="flex justify-center pt-8">
        <Button size="lg" className="gap-2 shadow-lg" onClick={() => window.open(report.pdfUrl || "#", "_blank")}>
          <Download className="w-5 h-5" />
          Download Full PDF Report
        </Button>
      </div>
    </div>
  );
}
