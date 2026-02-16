import { Layout } from "@/components/layout";
import { useReports } from "@/hooks/use-reports";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Loader2, FileText } from "lucide-react";
import { Link } from "wouter";

export default function History() {
  const { data: reports, isLoading } = useReports();

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-3xl md:text-4xl font-display font-bold">Past Reports</h1>
            <p className="text-muted-foreground">Access your previous business idea analyses.</p>
          </div>
          <Link href="/dashboard">
            <Button>New Analysis</Button>
          </Link>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : !reports?.length ? (
          <Card className="text-center py-20 bg-muted/20 border-dashed">
            <CardContent className="space-y-4">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto text-muted-foreground">
                <FileText className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-muted-foreground">No reports yet</h3>
              <p className="text-muted-foreground max-w-sm mx-auto">
                Start your first analysis to see your business insights here.
              </p>
              <Link href="/dashboard">
                <Button variant="outline" className="mt-4">Create First Report</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {reports.map((report) => (
              <Card key={report.id} className="hover:shadow-md transition-shadow group overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="font-bold text-lg line-clamp-1 flex-1 pr-4">
                    {report.idea}
                  </CardTitle>
                  <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                    View Details <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {new Date(report.createdAt!).toLocaleDateString()}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-primary/5 text-primary text-xs font-medium border border-primary/10">
                      Completed
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
