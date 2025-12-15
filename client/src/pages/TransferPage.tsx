import TransferForm from "@/components/TransferForm";

export default function TransferPage() {
  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent pointer-events-none" />
      
      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent" data-testid="text-page-title">
            Transfer SOL
          </h1>
          <p className="text-muted-foreground text-lg" data-testid="text-page-subtitle">
            Send Solana to any wallet address instantly
          </p>
        </div>

        <TransferForm />

        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            Network fees are calculated automatically and may vary based on network conditions.
          </p>
        </div>
      </div>
    </div>
  );
}
