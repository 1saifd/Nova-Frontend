import { Link, useLocation } from "wouter";
import { Sparkles, ArrowRightLeft } from "lucide-react";

export default function Navbar() {
  const [location] = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-primary/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16 gap-4">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer" data-testid="link-logo">
              <div className="w-8 h-8 rounded-lg gradient-purple flex items-center justify-center purple-glow-sm">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
                Cosmo
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-1">
            <Link href="/">
              <button
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center gap-2 ${
                  location === "/"
                    ? "bg-primary/20 text-primary purple-glow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
                data-testid="link-cosmo"
              >
                <Sparkles className="w-4 h-4" />
                Cosmo
              </button>
            </Link>
            <Link href="/transfer">
              <button
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center gap-2 ${
                  location === "/transfer"
                    ? "bg-primary/20 text-primary purple-glow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
                data-testid="link-transfer"
              >
                <ArrowRightLeft className="w-4 h-4" />
                Transfer
              </button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
