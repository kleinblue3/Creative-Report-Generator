import { Link, useLocation } from "wouter";
import { Sparkles, History, LogOut } from "lucide-react";
import { useLogout, getToken } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const logout = useLogout();
  const isAuthenticated = !!getToken();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href={isAuthenticated ? "/dashboard" : "/"} className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight hidden sm:block">
              Idea<span className="text-primary">Validator</span>
            </span>
          </Link>

          {isAuthenticated && (
            <nav className="flex items-center gap-2 sm:gap-6">
              <Link href="/dashboard">
                <Button 
                  variant={location === "/dashboard" ? "secondary" : "ghost"}
                  className="gap-2 font-medium"
                >
                  <Sparkles className="w-4 h-4" />
                  <span className="hidden sm:inline">New Test</span>
                </Button>
              </Link>
              
              <Link href="/history">
                <Button 
                  variant={location === "/history" ? "secondary" : "ghost"}
                  className="gap-2 font-medium"
                >
                  <History className="w-4 h-4" />
                  <span className="hidden sm:inline">History</span>
                </Button>
              </Link>

              <div className="h-6 w-px bg-border mx-2 hidden sm:block" />

              <Button 
                variant="ghost" 
                size="icon"
                onClick={logout}
                className="text-muted-foreground hover:text-destructive transition-colors"
                title="Log out"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </nav>
          )}
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8 md:py-12">
        {children}
      </main>

      <footer className="border-t py-8 mt-auto bg-muted/30">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Small and Beautiful Business Thinking Test Site.</p>
          <p className="mt-2">Powered by AI Analysis</p>
        </div>
      </footer>
    </div>
  );
}
