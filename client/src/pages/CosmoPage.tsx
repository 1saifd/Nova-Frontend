import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Shield, Zap, Globe, Sparkles } from "lucide-react";

export default function CosmoPage() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-dark-purple" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />
        
        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Powered by Solana</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              <span className="text-foreground">Transfer SOL with </span>
              <span className="bg-gradient-to-r from-purple-400 via-purple-500 to-purple-600 bg-clip-text text-transparent">
                Cosmo
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              The fastest and most secure way to send Solana. Connect your Phantom wallet and transfer SOL anywhere in seconds.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/transfer">
                <Button className="h-14 px-8 text-lg font-semibold gradient-purple border-0 purple-glow" data-testid="button-start-transfer">
                  Start Transfer
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Button variant="outline" className="h-14 px-8 text-lg font-semibold border-primary/30" data-testid="button-learn-more">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-features-title">
              Why Choose <span className="text-primary">Cosmo</span>?
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Built for speed, security, and simplicity. Everything you need for seamless SOL transfers.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-card/50 border-primary/10 hover:border-primary/30 transition-colors duration-300">
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-xl gradient-purple flex items-center justify-center mb-6 purple-glow-sm">
                  <Zap className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3" data-testid="text-feature-fast">Lightning Fast</h3>
                <p className="text-muted-foreground">
                  Transactions complete in under 400 milliseconds. The fastest way to move your SOL.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-primary/10 hover:border-primary/30 transition-colors duration-300">
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-xl gradient-purple flex items-center justify-center mb-6 purple-glow-sm">
                  <Shield className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3" data-testid="text-feature-secure">Bank-Level Security</h3>
                <p className="text-muted-foreground">
                  Your keys never leave your wallet. We use end-to-end encryption for all transactions.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-primary/10 hover:border-primary/30 transition-colors duration-300">
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-xl gradient-purple flex items-center justify-center mb-6 purple-glow-sm">
                  <Globe className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3" data-testid="text-feature-global">Global Reach</h3>
                <p className="text-muted-foreground">
                  Send SOL to anyone, anywhere in the world. No borders, no limits, no delays.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-t border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl md:text-4xl font-bold text-primary mb-2" data-testid="text-stat-transactions">$2.4B+</p>
              <p className="text-muted-foreground">Total Volume</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-primary mb-2" data-testid="text-stat-users">150K+</p>
              <p className="text-muted-foreground">Active Users</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-primary mb-2" data-testid="text-stat-time">&lt;1s</p>
              <p className="text-muted-foreground">Avg. Transfer Time</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-primary mb-2" data-testid="text-stat-uptime">99.9%</p>
              <p className="text-muted-foreground">Uptime</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <Card className="border-primary/20 bg-gradient-to-br from-card via-card to-primary/5 purple-glow-sm">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
                Connect your Phantom wallet and make your first transfer in seconds.
              </p>
              <Link href="/transfer">
                <Button className="h-14 px-10 text-lg font-semibold gradient-purple border-0 purple-glow" data-testid="button-cta-transfer">
                  Transfer Now
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm text-muted-foreground">
            Built with Solana. Secured by Phantom.
          </p>
        </div>
      </footer>
    </div>
  );
}
