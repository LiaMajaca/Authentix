import { useState } from 'react';
import { ShoppingCart, Truck, CheckCircle, Package, Clock, Shield, Award, AlertCircle, TrendingUp } from 'lucide-react';
import { useWeb3 } from '../hooks/useWeb3';

interface Product {
  id: string;
  name: string;
  seller: string;
  sellerVerified: boolean;
  sellerTrustScore: number;
  price: number;
  description: string;
  deliveryDays: number;
  reviewCount: number;
  rating: number;
}

const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Handmade Leather Wallet',
    seller: 'Creative Khanyi Jewelry',
    sellerVerified: true,
    sellerTrustScore: 95,
    price: 0.05,
    description: 'Authentic handcrafted leather wallet with unique African patterns',
    deliveryDays: 2,
    reviewCount: 47,
    rating: 4.8,
  },
  {
    id: '2',
    name: 'Artisan Coffee Beans (1kg)',
    seller: 'Roast Masters SA',
    sellerVerified: true,
    sellerTrustScore: 92,
    price: 0.02,
    description: 'Premium single-origin coffee beans, locally roasted',
    deliveryDays: 1,
    reviewCount: 128,
    rating: 4.9,
  },
  {
    id: '3',
    name: 'Organic Skincare Set',
    seller: 'Natural Beauty Co',
    sellerVerified: true,
    sellerTrustScore: 88,
    price: 0.04,
    description: 'All-natural skincare products made with indigenous ingredients',
    deliveryDays: 2,
    reviewCount: 63,
    rating: 4.7,
  },
  {
    id: '4',
    name: 'Beaded Table Runner',
    seller: 'Ubuntu Crafts',
    sellerVerified: false,
    sellerTrustScore: 45,
    price: 0.03,
    description: 'Traditional beaded table runner, handmade by local artisans',
    deliveryDays: 3,
    reviewCount: 12,
    rating: 4.2,
  },
  {
    id: '5',
    name: 'Ceramic Mug Set (4pc)',
    seller: 'Clay & Co Studios',
    sellerVerified: true,
    sellerTrustScore: 90,
    price: 0.035,
    description: 'Hand-thrown ceramic mugs with contemporary African designs',
    deliveryDays: 2,
    reviewCount: 85,
    rating: 4.8,
  },
  {
    id: '6',
    name: 'Woven Basket Collection',
    seller: 'Heritage Weavers',
    sellerVerified: true,
    sellerTrustScore: 94,
    price: 0.045,
    description: 'Set of 3 traditional handwoven baskets in various sizes',
    deliveryDays: 2,
    reviewCount: 91,
    rating: 4.9,
  },
];

export const BuyerDashboard = () => {
  const { address, isConnected } = useWeb3();
  const [purchases, setPurchases] = useState<any[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showOnlyVerified, setShowOnlyVerified] = useState(false);

  const filteredProducts = showOnlyVerified 
    ? MOCK_PRODUCTS.filter(p => p.sellerVerified)
    : MOCK_PRODUCTS;

  const handlePurchase = (product: Product) => {
    setSelectedProduct(product);
    setShowCheckout(true);
  };

  const confirmPurchase = () => {
    if (selectedProduct) {
      const newPurchase = {
        id: Date.now(),
        product: selectedProduct,
        buyer: address,
        status: 'pending',
        deliveryConfirmed: false,
        purchasedAt: new Date(),
        vttRewardPending: selectedProduct.sellerVerified,
      };
      setPurchases([newPurchase, ...purchases]);
      setShowCheckout(false);
      setSelectedProduct(null);
    }
  };

  const confirmDelivery = (purchaseId: number) => {
    setPurchases(
      purchases.map((p) =>
        p.id === purchaseId 
          ? { ...p, deliveryConfirmed: true, status: 'completed', vttRewardEarned: p.vttRewardPending ? 10 : 0 } 
          : p
      )
    );
  };

  if (!isConnected) {
    return (
      <div className="max-w-2xl mx-auto text-center">
        <div className="bg-white rounded-2xl shadow-xl p-12 border border-gray-100">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingCart className="w-10 h-10 text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Connect Your Wallet</h2>
          <p className="text-gray-600 mb-4">
            Connect your wallet to browse verified products and start shopping securely on the blockchain.
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-blue-600 bg-blue-50 px-4 py-3 rounded-lg">
            <Shield className="w-4 h-4" />
            <span className="font-medium">100% Fraud-Proof Transactions</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Trust Stats Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Shield className="w-6 h-6" />
              <span className="text-3xl font-bold">{MOCK_PRODUCTS.filter(p => p.sellerVerified).length}</span>
            </div>
            <p className="text-blue-100">VeriChain Verified Sellers</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <TrendingUp className="w-6 h-6" />
              <span className="text-3xl font-bold">30%</span>
            </div>
            <p className="text-blue-100">Fraud Reduction Rate</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Award className="w-6 h-6" />
              <span className="text-3xl font-bold">{purchases.reduce((sum, p) => sum + (p.vttRewardEarned || 0), 0)}</span>
            </div>
            <p className="text-blue-100">VTT Tokens Earned</p>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Trusted Marketplace</h2>
            <p className="text-sm text-gray-500 mt-1">Supporting South African SME sellers</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowOnlyVerified(!showOnlyVerified)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                showOnlyVerified 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Shield className="w-4 h-4" />
              <span className="text-sm">Verified Only</span>
            </button>
            <span className="text-sm text-gray-500">{filteredProducts.length} products</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div 
              key={product.id} 
              className="group border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative"
            >
              {product.sellerVerified && (
                <div className="absolute top-3 right-3 z-10 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
                  <Shield className="w-3 h-3" />
                  VERIFIED
                </div>
              )}
              
              {!product.sellerVerified && (
                <div className="absolute top-3 right-3 z-10 bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
                  <AlertCircle className="w-3 h-3" />
                  UNVERIFIED
                </div>
              )}
              
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 h-40 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-indigo-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <Package className="w-16 h-16 text-blue-400 relative z-10" />
              </div>
              
              <div className="p-5">
                <h3 className="font-bold text-gray-800 text-lg mb-2">{product.name}</h3>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
                
                <div className="flex items-center gap-2 mb-3 pb-3 border-b border-gray-100">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    product.sellerVerified 
                      ? 'bg-gradient-to-br from-green-100 to-emerald-100' 
                      : 'bg-gradient-to-br from-gray-100 to-gray-200'
                  }`}>
                    <span className={`text-xs font-bold ${
                      product.sellerVerified ? 'text-green-600' : 'text-gray-600'
                    }`}>
                      {product.seller.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-700 font-medium truncate">{product.seller}</p>
                    {product.sellerVerified && (
                      <div className="flex items-center gap-1 mt-0.5">
                        <div className="h-1.5 w-16 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
                            style={{ width: `${product.sellerTrustScore}%` }}
                          ></div>
                        </div>
                        <span className="text-xs text-green-600 font-bold">{product.sellerTrustScore}%</span>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-xs text-gray-600 mb-3">
                  <div className="flex items-center gap-1">
                    <span className="text-yellow-500">★</span>
                    <span className="font-semibold text-gray-800">{product.rating}</span>
                    <span>({product.reviewCount})</span>
                  </div>
                  <div className="flex items-center gap-1 bg-blue-50 text-blue-700 px-2 py-1 rounded">
                    <Clock className="w-3 h-3" />
                    <span className="font-medium">{product.deliveryDays}d</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    {product.price} ETH
                  </span>
                  {product.sellerVerified && (
                    <div className="flex items-center gap-1 text-xs bg-green-50 text-green-700 px-2 py-1 rounded">
                      <Award className="w-3 h-3" />
                      <span className="font-bold">+10 VTT</span>
                    </div>
                  )}
                </div>
                
                <button
                  onClick={() => handlePurchase(product)}
                  className={`w-full py-3 rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center justify-center gap-2 ${
                    product.sellerVerified
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white'
                      : 'bg-gray-600 hover:bg-gray-700 text-white'
                  }`}
                >
                  <ShoppingCart className="w-4 h-4" />
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Purchases Section */}
      <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">My Purchases & Rewards</h2>
        
        {purchases.length > 0 ? (
          <div className="space-y-4">
            {purchases.map((purchase) => (
              <div 
                key={purchase.id} 
                className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-gray-800 text-lg">{purchase.product.name}</h3>
                      {purchase.product.sellerVerified && (
                        <Shield className="w-4 h-4 text-green-500" />
                      )}
                    </div>
                    <p className="text-sm text-gray-600">Seller: {purchase.product.seller}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Purchased: {new Date(purchase.purchasedAt).toLocaleDateString()}
                    </p>
                  </div>
                  
                  <div className="flex flex-col items-end gap-2">
                    <span className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap ${
                      purchase.status === 'completed'
                        ? 'bg-green-100 text-green-700 border border-green-200'
                        : 'bg-yellow-100 text-yellow-700 border border-yellow-200'
                    }`}>
                      {purchase.status === 'completed' ? '✓ Completed' : '⟳ In Transit'}
                    </span>
                    
                    {purchase.vttRewardEarned > 0 && (
                      <div className="flex items-center gap-1 bg-green-50 text-green-700 px-3 py-1 rounded-lg border border-green-200">
                        <Award className="w-4 h-4" />
                        <span className="text-sm font-bold">+{purchase.vttRewardEarned} VTT</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-6 mb-4 text-sm bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Truck className="w-5 h-5 text-blue-600" />
                    <span className="text-gray-700">Est. delivery: <span className="font-semibold">{purchase.product.deliveryDays} days</span></span>
                  </div>
                  <div className="h-4 w-px bg-gray-300"></div>
                  <span className="font-bold text-gray-800">{purchase.product.price} ETH</span>
                  {purchase.product.sellerVerified && !purchase.deliveryConfirmed && (
                    <>
                      <div className="h-4 w-px bg-gray-300"></div>
                      <div className="flex items-center gap-1 text-green-600">
                        <Award className="w-4 h-4" />
                        <span className="font-semibold">Earn 10 VTT on delivery</span>
                      </div>
                    </>
                  )}
                </div>

                {!purchase.deliveryConfirmed && purchase.status !== 'completed' && (
                  <button
                    onClick={() => confirmDelivery(purchase.id)}
                    className="flex items-center justify-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 w-full shadow-md hover:shadow-lg"
                  >
                    <CheckCircle className="w-5 h-5" />
                    Confirm Delivery & Claim Rewards
                  </button>
                )}

                {purchase.deliveryConfirmed && (
                  <div className="flex items-center gap-3 bg-gradient-to-r from-green-50 to-emerald-50 text-green-700 px-6 py-4 rounded-lg border-2 border-green-200">
                    <CheckCircle className="w-5 h-5 flex-shrink-0" />
                    <div className="flex-1">
                      <span className="font-medium">Delivery confirmed</span>
                      {purchase.product.sellerVerified && (
                        <p className="text-sm text-green-600 mt-1">
                          Seller received payment • You earned {purchase.vttRewardEarned} VTT tokens
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingCart className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-600 mb-2">No purchases yet</p>
            <p className="text-sm text-gray-500 mb-4">Browse verified products above to make your first purchase!</p>
            <div className="inline-flex items-center gap-2 text-sm text-blue-600 bg-blue-50 px-4 py-2 rounded-lg">
              <Award className="w-4 h-4" />
              <span className="font-medium">Earn VTT tokens with every verified purchase</span>
            </div>
          </div>
        )}
      </div>

      {/* Checkout Modal */}
      {showCheckout && selectedProduct && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl transform transition-all">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Complete Purchase</h3>

            <div className="space-y-4 mb-8 p-6 bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl border border-gray-200">
              <div className="flex justify-between items-start">
                <span className="text-gray-600 font-medium">Product</span>
                <span className="font-bold text-gray-800 text-right">{selectedProduct.name}</span>
              </div>
              
              <div className="flex justify-between items-start">
                <span className="text-gray-600 font-medium">Seller</span>
                <div className="text-right">
                  <span className="font-semibold text-gray-700 block">{selectedProduct.seller}</span>
                  {selectedProduct.sellerVerified && (
                    <span className="text-xs text-green-600 flex items-center gap-1 justify-end mt-1">
                      <Shield className="w-3 h-3" />
                      VeriChain Verified
                    </span>
                  )}
                </div>
              </div>
              
              <div className="flex justify-between items-start">
                <span className="text-gray-600 font-medium">Delivery</span>
                <span className="font-semibold text-gray-700">{selectedProduct.deliveryDays} days</span>
              </div>
              
              {selectedProduct.sellerVerified && (
                <div className="flex justify-between items-start bg-green-50 -mx-6 -mb-6 mt-4 p-4 rounded-b-xl border-t border-green-200">
                  <span className="text-green-700 font-medium flex items-center gap-2">
                    <Award className="w-4 h-4" />
                    Reward
                  </span>
                  <span className="font-bold text-green-700">+10 VTT Tokens</span>
                </div>
              )}
              
              <div className="border-t-2 border-gray-200 pt-4 flex justify-between items-center">
                <span className="font-bold text-gray-800 text-lg">Total Amount</span>
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  {selectedProduct.price} ETH
                </span>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setShowCheckout(false)}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 py-3 rounded-lg font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmPurchase}
                className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-3 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl"
              >
                Confirm Purchase
              </button>
            </div>
          </div>
        </div>
      )}
      
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};