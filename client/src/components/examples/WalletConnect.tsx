import WalletConnect from '../WalletConnect';

export default function WalletConnectExample() {
  return (
    <div className="max-w-md mx-auto p-4">
      <WalletConnect onConnectionChange={(connected, address) => {
        console.log('Wallet connection changed:', { connected, address });
      }} />
    </div>
  );
}
