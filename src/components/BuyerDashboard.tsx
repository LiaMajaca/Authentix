import { useState } from 'react';
import { ShoppingCart, Truck, CheckCircle } from 'lucide-react';
import { useWeb3 } from '../hooks/useWeb3';

interface Product {
  id: string;
  name: string;
  seller: string;
  price: number;
  description: string;
  deliveryDays: number;
}

const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Premium Headphones',
    seller: 'ElectroHub Store',
    price: 0.05,
    description: 'High-quality wireless headphones with noise cancellation',
    deliveryDays: 2,
  },
  {
    id: '2',
    name: 'Smartphone Case',
    seller: 'Tech Accessories Co',
    price: 0.02,
    description: 'Durable protective case for smartphones',
    deliveryDays: 1,
  },
  {
    id: '3',
    name: 'USB-C Cable Pack',
    seller: 'Cable Masters',
    price: 0.01,
    description: 'Set of 3 high-speed USB-C cables',
    deliveryDays: 1,
  },
];

export const BuyerDashboard = () => {
  const { address, isConnected } = useWeb3();
  const [purchases, setPurchases] = useState<any[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showCheckout, setShowCheckout] = useState(false);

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
      };
      setPurchases([newPurchase, ...purchases]);
      setShowCheckout(false);
      setSelectedProduct(null);
    }
  };

  const confirmDelivery = (purchaseId: number) => {
    setPurchases(
      purchases.map((p) =>
        p.id === purchaseId ? { ...p, deliveryConfirmed: true, status: 'completed' } : p
      )
    );
  };

  if (!isConnected) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-600">Connect your wallet to start shopping</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Available Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {MOCK_PRODUCTS.map((product) => (
            <div key={product.id} className="border border-slate-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className="bg-gradient-to-br from-slate-100 to-slate-200 h-32 flex items-center justify-center">
                <ShoppingCart className="w-12 h-12 text-slate-400" />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-slate-800 mb-1">{product.name}</h3>
                <p className="text-sm text-slate-600 mb-2">{product.description}</p>
                <p className="text-xs text-slate-500 mb-3">Seller: {product.seller}</p>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-lg font-bold text-blue-600">{product.price} ETH</span>
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                    {product.deliveryDays}d delivery
                  </span>
                </div>
                <button
                  onClick={() => handlePurchase(product)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition-colors"
                >
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">My Purchases</h2>
        {purchases.length > 0 ? (
          <div className="space-y-3">
            {purchases.map((purchase) => (
              <div key={purchase.id} className="border border-slate-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-slate-800">{purchase.product.name}</h3>
                    <p className="text-sm text-slate-600">Seller: {purchase.product.seller}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    purchase.status === 'completed'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {purchase.status === 'completed' ? 'Completed' : 'In Transit'}
                  </span>
                </div>

                <div className="flex items-center gap-4 mb-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-slate-600" />
                    <span className="text-slate-600">Est. delivery: {purchase.product.deliveryDays}d</span>
                  </div>
                  <span className="font-bold text-slate-800">{purchase.product.price} ETH</span>
                </div>

                {!purchase.deliveryConfirmed && purchase.status !== 'completed' && (
                  <button
                    onClick={() => confirmDelivery(purchase.id)}
                    className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors w-full justify-center"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Confirm Delivery
                  </button>
                )}

                {purchase.deliveryConfirmed && (
                  <div className="flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-lg border border-green-200">
                    <CheckCircle className="w-4 h-4" />
                    Delivery confirmed - Seller paid & VTT rewards sent
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-slate-600">No purchases yet. Browse products to get started!</p>
        )}
      </div>

      {showCheckout && selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <h3 className="text-xl font-bold text-slate-800 mb-4">Checkout</h3>

            <div className="space-y-3 mb-6 p-4 bg-slate-50 rounded-lg">
              <div className="flex justify-between">
                <span className="text-slate-600">Product</span>
                <span className="font-medium text-slate-800">{selectedProduct.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Seller</span>
                <span className="font-medium text-slate-800">{selectedProduct.seller}</span>
              </div>
              <div className="border-t border-slate-200 pt-3 flex justify-between">
                <span className="font-bold text-slate-800">Total</span>
                <span className="text-lg font-bold text-blue-600">{selectedProduct.price} ETH</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowCheckout(false)}
                className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-800 py-2 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmPurchase}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition-colors"
              >
                Confirm Purchase
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
