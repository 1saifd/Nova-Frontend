import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, AlertCircle, Check, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import WalletConnect from "./WalletConnect";

export default function TransferForm() {
  const [isWalletConnected, setIsWalletConnected] = useState(false);
  const [amount, setAmount] = useState("");
  const [recipientAddress, setRecipientAddress] = useState("");
  const [usdValue, setUsdValue] = useState<number | null>(null);
  const [isTransferring, setIsTransferring] = useState(false);
  const [isAddressValid, setIsAddressValid] = useState<boolean | null>(null);
  const { toast } = useToast();

  // todo: remove mock functionality - replace with real SOL price API
  const mockSolPrice = 235.42;

  useEffect(() => {
    if (amount && !isNaN(parseFloat(amount))) {
      const solAmount = parseFloat(amount);
      setUsdValue(solAmount * mockSolPrice);
    } else {
      setUsdValue(null);
    }
  }, [amount]);

  useEffect(() => {
    if (recipientAddress.length === 0) {
      setIsAddressValid(null);
    } else if (recipientAddress.length >= 32 && recipientAddress.length <= 44) {
      // Basic Solana address validation (base58, 32-44 chars)
      setIsAddressValid(/^[1-9A-HJ-NP-Za-km-z]+$/.test(recipientAddress));
    } else {
      setIsAddressValid(false);
    }
  }, [recipientAddress]);

  const handleTransfer = async () => {
    if (!isWalletConnected || !amount || !recipientAddress || !isAddressValid) {
      return;
    }

    setIsTransferring(true);
    
    // todo: remove mock functionality - replace with real Solana transaction
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast({
      title: "Transfer Successful",
      description: `Successfully sent ${amount} SOL to ${recipientAddress.slice(0, 8)}...`,
    });

    setAmount("");
    setRecipientAddress("");
    setIsTransferring(false);
  };

  const isFormValid = isWalletConnected && amount && parseFloat(amount) > 0 && isAddressValid;

  return (
    <Card className="w-full max-w-lg mx-auto border-primary/20 purple-glow-sm bg-card/80 backdrop-blur-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-2xl font-bold text-center bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
          Transfer SOL
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <WalletConnect
          onConnectionChange={(connected) => setIsWalletConnected(connected)}
        />

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="amount" className="text-sm font-medium text-foreground">
              Amount to Send
            </Label>
            <div className="relative">
              <Input
                id="amount"
                type="number"
                step="0.001"
                min="0"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                disabled={!isWalletConnected}
                className="h-14 text-2xl font-mono pr-16 bg-background/50 border-border focus:border-primary focus:ring-primary"
                data-testid="input-amount"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
                SOL
              </span>
            </div>
            {usdValue !== null && (
              <p className="text-sm text-muted-foreground flex items-center gap-1" data-testid="text-usd-value">
                <span className="text-primary">≈</span>
                <span className="font-mono">${usdValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                <span>USD</span>
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="recipient" className="text-sm font-medium text-foreground">
              Recipient Address
            </Label>
            <div className="relative">
              <Input
                id="recipient"
                type="text"
                placeholder="Enter Solana wallet address"
                value={recipientAddress}
                onChange={(e) => setRecipientAddress(e.target.value)}
                disabled={!isWalletConnected}
                className={`h-12 font-mono text-sm bg-background/50 pr-10 ${
                  isAddressValid === false
                    ? "border-destructive focus:border-destructive focus:ring-destructive"
                    : isAddressValid === true
                    ? "border-green-500 focus:border-green-500 focus:ring-green-500"
                    : "border-border focus:border-primary focus:ring-primary"
                }`}
                data-testid="input-recipient"
              />
              {isAddressValid !== null && (
                <span className="absolute right-3 top-1/2 -translate-y-1/2">
                  {isAddressValid ? (
                    <Check className="w-5 h-5 text-green-500" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-destructive" />
                  )}
                </span>
              )}
            </div>
            {isAddressValid === false && (
              <p className="text-sm text-destructive flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                Invalid Solana address format
              </p>
            )}
          </div>

          <Button
            onClick={handleTransfer}
            disabled={!isFormValid || isTransferring}
            className="w-full h-14 text-lg font-semibold gradient-purple border-0 purple-glow disabled:opacity-50 disabled:cursor-not-allowed"
            data-testid="button-transfer"
          >
            {isTransferring ? (
              <div className="flex items-center gap-3">
                <Loader2 className="w-5 h-5 animate-spin" />
                Processing Transfer...
              </div>
            ) : (
              <div className="flex items-center gap-3">
                Transfer
                <ArrowRight className="w-5 h-5" />
              </div>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
