import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Wallet, Check, Copy, LogOut } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface WalletConnectProps {
  onConnectionChange?: (connected: boolean, address: string | null) => void;
}

export default function WalletConnect({ onConnectionChange }: WalletConnectProps) {
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  // todo: remove mock functionality - replace with real Phantom wallet integration
  const mockAddress = "8xH2kP4Bn9mR3vCwT7eF5aL1qZ6yS0dN2jX4";

  const handleConnect = async () => {
    setIsConnecting(true);
    
    // todo: remove mock functionality - simulate connection delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // todo: replace with actual Phantom wallet connection
    // Check if Phantom is installed
    const phantom = (window as any).solana;
    if (phantom?.isPhantom) {
      try {
        const response = await phantom.connect();
        const address = response.publicKey.toString();
        setWalletAddress(address);
        setIsConnected(true);
        onConnectionChange?.(true, address);
        toast({
          title: "Wallet Connected",
          description: "Your Phantom wallet has been connected successfully.",
        });
      } catch (err) {
        toast({
          title: "Connection Failed",
          description: "Failed to connect to Phantom wallet.",
          variant: "destructive",
        });
      }
    } else {
      // Fallback to mock for demo
      setWalletAddress(mockAddress);
      setIsConnected(true);
      onConnectionChange?.(true, mockAddress);
      toast({
        title: "Demo Mode",
        description: "Phantom wallet not detected. Using demo mode.",
      });
    }
    
    setIsConnecting(false);
  };

  const handleDisconnect = () => {
    setIsConnected(false);
    setWalletAddress(null);
    onConnectionChange?.(false, null);
    toast({
      title: "Wallet Disconnected",
      description: "Your wallet has been disconnected.",
    });
  };

  const copyAddress = () => {
    if (walletAddress) {
      navigator.clipboard.writeText(walletAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast({
        title: "Address Copied",
        description: "Wallet address copied to clipboard.",
      });
    }
  };

  const truncateAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  if (isConnected && walletAddress) {
    return (
      <div className="flex items-center gap-3 p-4 rounded-xl bg-card border border-primary/30 purple-glow-sm">
        <div className="w-10 h-10 rounded-full gradient-purple flex items-center justify-center">
          <Wallet className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1">
          <p className="text-sm text-muted-foreground">Connected Wallet</p>
          <p className="font-mono text-sm text-foreground" data-testid="text-wallet-address">
            {truncateAddress(walletAddress)}
          </p>
        </div>
        <Button
          size="icon"
          variant="ghost"
          onClick={copyAddress}
          data-testid="button-copy-address"
        >
          {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
        </Button>
        <Button
          size="icon"
          variant="ghost"
          onClick={handleDisconnect}
          data-testid="button-disconnect"
        >
          <LogOut className="w-4 h-4" />
        </Button>
      </div>
    );
  }

  return (
    <Button
      onClick={handleConnect}
      disabled={isConnecting}
      className="w-full h-14 text-lg font-semibold gradient-purple border-0 purple-glow"
      data-testid="button-connect-wallet"
    >
      {isConnecting ? (
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          Connecting...
        </div>
      ) : (
        <div className="flex items-center gap-3">
          <Wallet className="w-5 h-5" />
          Connect Phantom Wallet
        </div>
      )}
    </Button>
  );
}
