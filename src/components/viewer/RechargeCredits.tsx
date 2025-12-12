import { useState } from 'react';
import { X, CreditCard, Check } from 'lucide-react';

interface RechargeCreditsProps {
  onComplete: (amount: number) => void;
  onClose: () => void;
}

const packages = [
  { id: '1', credits: 100, price: 4.99, bonus: 0 },
  { id: '2', credits: 250, price: 9.99, bonus: 25, popular: true },
  { id: '3', credits: 500, price: 19.99, bonus: 100 },
  { id: '4', credits: 1000, price: 34.99, bonus: 250, bestValue: true },
];

export function RechargeCredits({ onComplete, onClose }: RechargeCreditsProps) {
  const [selectedPackage, setSelectedPackage] = useState(packages[1]);

  const handlePurchase = () => {
    // Simulate payment
    const totalCredits = selectedPackage.credits + selectedPackage.bonus;
    onComplete(totalCredits);
  };

  return (
    <div className="flex flex-col h-full bg-white relative">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 p-2 hover:bg-gray-100 rounded-full"
      >
        <X className="w-5 h-5" />
      </button>

      <div className="flex-1 overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-br from-purple-500 to-purple-700 px-6 pt-6 pb-8 text-white">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-full mx-auto mb-4 flex items-center justify-center">
            <CreditCard className="w-8 h-8" />
          </div>
          <h2 className="text-2xl text-center mb-2">Recharge Credits</h2>
          <p className="text-purple-200 text-center text-sm">
            Choose a package that suits you best
          </p>
        </div>

        {/* Packages */}
        <div className="p-6 space-y-3">
          {packages.map((pkg) => (
            <button
              key={pkg.id}
              onClick={() => setSelectedPackage(pkg)}
              className={`w-full border-2 rounded-2xl p-4 text-left transition-all ${
                selectedPackage.id === pkg.id
                  ? 'border-purple-600 bg-purple-50'
                  : 'border-gray-200 hover:border-purple-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">{pkg.credits} Credits</span>
                    {pkg.bonus > 0 && (
                      <span className="text-xs bg-green-100 text-green-600 px-2 py-0.5 rounded-full">
                        +{pkg.bonus} Bonus
                      </span>
                    )}
                    {pkg.popular && (
                      <span className="text-xs bg-purple-600 text-white px-2 py-0.5 rounded-full">
                        Popular
                      </span>
                    )}
                    {pkg.bestValue && (
                      <span className="text-xs bg-orange-500 text-white px-2 py-0.5 rounded-full">
                        Best Value
                      </span>
                    )}
                  </div>
                  <p className="text-2xl text-purple-600">${pkg.price}</p>
                </div>
                <div
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    selectedPackage.id === pkg.id
                      ? 'border-purple-600 bg-purple-600'
                      : 'border-gray-300'
                  }`}
                >
                  {selectedPackage.id === pkg.id && <Check className="w-4 h-4 text-white" />}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Selected Summary */}
        <div className="px-6 pb-6">
          <div className="bg-purple-50 rounded-2xl p-4">
            <h3 className="text-sm mb-2">Order Summary</h3>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Credits</span>
                <span>{selectedPackage.credits}</span>
              </div>
              {selectedPackage.bonus > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Bonus</span>
                  <span>+{selectedPackage.bonus}</span>
                </div>
              )}
              <div className="border-t border-purple-200 pt-1 mt-1 flex justify-between">
                <span>Total Credits</span>
                <span className="text-purple-600">
                  {selectedPackage.credits + selectedPackage.bonus}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Purchase Button */}
      <div className="border-t border-gray-200 p-6">
        <button
          onClick={handlePurchase}
          className="w-full bg-gradient-to-r from-purple-500 to-purple-700 text-white py-4 rounded-2xl hover:shadow-lg transition-all"
        >
          Purchase ${selectedPackage.price}
        </button>
        <p className="text-xs text-center text-gray-500 mt-3">
          Secure payment powered by Stripe
        </p>
      </div>
    </div>
  );
}
