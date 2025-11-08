import { Store, ShoppingCart } from 'lucide-react';
import { SellerRegistration } from './components/SellerRegistration';
import { SellerDashboard } from './components/SellerDashboard';
import { BuyerDashboard } from './components/BuyerDashboard';
import { useState, useEffect } from 'react';
import { useWeb3 } from './hooks/useWeb3';

function App() {
  const { isConnected, connect, address } = useWeb3();
  const [showSellerReg, setShowSellerReg] = useState(false);
  const [showSellerDash, setShowSellerDash] = useState(false);
  const [showBuyerDash, setShowBuyerDash] = useState(false);

  useEffect(() => {
    if (isConnected && address) {
      // Optionally, set a default view after connection, e.g., seller dashboard
      // setShowSellerDash(true);
    }
  }, [isConnected, address]);

  const handleSellerRegistrationSuccess = () => {
    setShowSellerReg(false);
    setShowSellerDash(true);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-800">Authentix</h1>
          <nav className="flex space-x-4">
            {isConnected && (
              <>
                <button
                  onClick={() => { setShowSellerReg(true); setShowSellerDash(false); setShowBuyerDash(false); }}
                  className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
                >
                  <Store className="w-5 h-5" />
                  <span>Seller Register</span>
                </button>
                <button
                  onClick={() => { setShowSellerDash(true); setShowSellerReg(false); setShowBuyerDash(false); }}
                  className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
                >
                  <Store className="w-5 h-5" />
                  <span>Seller Dashboard</span>
                </button>
                <button
                  onClick={() => { setShowBuyerDash(true); setShowSellerReg(false); setShowSellerDash(false); }}
                  className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>Buyer Dashboard</span>
                </button>
              </>
            )}
          </nav>
          {!isConnected && (
            <button
              onClick={connect}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              Connect Wallet
            </button>
          )}
          {isConnected && address && (
            <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-lg border border-blue-200">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm font-medium text-slate-700">{`${address.substring(0, 6)}...${address.substring(address.length - 4)}`}</span>
            </div>
          )}
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {!isConnected && (
          <div className="text-center text-gray-600 text-lg">
            Please connect your MetaMask wallet to use Authentix.
          </div>
        )}
        {isConnected && showSellerReg && <SellerRegistration onSuccess={handleSellerRegistrationSuccess} />}
        {isConnected && showSellerDash && <SellerDashboard />}
        {isConnected && showBuyerDash && <BuyerDashboard />}
      </main>
    </div>
  );
}

export default App;