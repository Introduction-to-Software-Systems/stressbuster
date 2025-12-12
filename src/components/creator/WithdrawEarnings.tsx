import { useState } from 'react';
import { X, DollarSign, CreditCard, Building2, Smartphone, CheckCircle } from 'lucide-react';

interface WithdrawEarningsProps {
  availableEarnings: number;
  onComplete: (amount: number) => void;
  onClose: () => void;
}

const paymentMethods = [
  { id: 'bank', name: 'Bank Transfer', icon: Building2, fee: 0, processingTime: '2-3 days' },
  { id: 'paypal', name: 'PayPal', icon: CreditCard, fee: 2.5, processingTime: 'Instant' },
  { id: 'upi', name: 'UPI (India)', icon: Smartphone, fee: 0, processingTime: 'Instant' },
];

export function WithdrawEarnings({ availableEarnings, onComplete, onClose }: WithdrawEarningsProps) {
  const [amount, setAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState(paymentMethods[0]);
  const [showSuccess, setShowSuccess] = useState(false);

  const withdrawAmount = parseFloat(amount) || 0;
  const fee = (withdrawAmount * selectedMethod.fee) / 100;
  const receiveAmount = withdrawAmount - fee;
  const minWithdraw = 10;

  const handleWithdraw = () => {
    if (withdrawAmount >= minWithdraw && withdrawAmount <= availableEarnings) {
      setShowSuccess(true);
      setTimeout(() => {
        onComplete(withdrawAmount);
      }, 2000);
    }
  };

  if (showSuccess) {
    return (
      <div className="flex flex-col h-full bg-gradient-to-br from-green-500 to-emerald-600 relative overflow-hidden">
        {/* Success Animation */}
        <div className="flex-1 flex flex-col items-center justify-center p-6">
          <div className="w-24 h-24 bg-white rounded-full mb-6 flex items-center justify-center animate-bounce">
            <CheckCircle className="w-16 h-16 text-green-500" />
          </div>

          <h1 className="text-3xl text-white mb-4 text-center">Withdrawal Requested!</h1>
          
          <div className="bg-white/20 backdrop-blur-lg rounded-3xl px-8 py-6 mb-6 border-2 border-white/40 text-center">
            <p className="text-white/90 mb-2">Amount</p>
            <p className="text-5xl text-white">${receiveAmount.toFixed(2)}</p>
          </div>

          <p className="text-white text-center mb-2">
            Your request has been submitted successfully!
          </p>
          <p className="text-white/80 text-sm text-center">
            Processing time: {selectedMethod.processingTime}
          </p>
        </div>
      </div>
    );
  }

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
            <DollarSign className="w-8 h-8" />
          </div>
          <h2 className="text-2xl text-center mb-2">Withdraw Earnings</h2>
          <p className="text-purple-200 text-center text-sm">
            Available: ${availableEarnings.toFixed(2)}
          </p>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Amount Input */}
          <div>
            <label className="block text-sm text-gray-700 mb-2">Withdrawal Amount</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-xl">
                $
              </span>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                step="0.01"
                min={minWithdraw}
                max={availableEarnings}
                className="w-full bg-gray-100 rounded-xl pl-10 pr-4 py-4 text-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div className="flex justify-between items-center mt-2">
              <p className="text-xs text-gray-500">Min: ${minWithdraw}</p>
              <button
                onClick={() => setAmount(availableEarnings.toString())}
                className="text-xs text-purple-600 hover:underline"
              >
                Withdraw All
              </button>
            </div>
          </div>

          {/* Payment Methods */}
          <div>
            <label className="block text-sm text-gray-700 mb-3">Payment Method</label>
            <div className="space-y-2">
              {paymentMethods.map((method) => {
                const Icon = method.icon;
                return (
                  <button
                    key={method.id}
                    onClick={() => setSelectedMethod(method)}
                    className={`w-full border-2 rounded-xl p-4 text-left transition-all ${
                      selectedMethod.id === method.id
                        ? 'border-purple-600 bg-purple-50'
                        : 'border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                          <Icon className="w-5 h-5 text-purple-600" />
                        </div>
                        <div>
                          <p className="text-sm">{method.name}</p>
                          <p className="text-xs text-gray-500">{method.processingTime}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        {method.fee > 0 ? (
                          <p className="text-xs text-gray-500">{method.fee}% fee</p>
                        ) : (
                          <p className="text-xs text-green-600">No fee</p>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Summary */}
          {withdrawAmount > 0 && (
            <div className="bg-purple-50 rounded-xl p-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Withdrawal Amount</span>
                <span>${withdrawAmount.toFixed(2)}</span>
              </div>
              {fee > 0 && (
                <div className="flex justify-between text-red-600">
                  <span>Processing Fee ({selectedMethod.fee}%)</span>
                  <span>-${fee.toFixed(2)}</span>
                </div>
              )}
              <div className="border-t border-purple-200 pt-2 flex justify-between">
                <span>You'll Receive</span>
                <span className="text-lg text-purple-600">${receiveAmount.toFixed(2)}</span>
              </div>
            </div>
          )}

          {/* Warning */}
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
            <p className="text-sm text-orange-800">
              ⚠️ Make sure your payment details are verified before withdrawing.
            </p>
          </div>
        </div>
      </div>

      {/* Withdraw Button */}
      <div className="border-t border-gray-200 p-6">
        <button
          onClick={handleWithdraw}
          disabled={withdrawAmount < minWithdraw || withdrawAmount > availableEarnings}
          className="w-full bg-gradient-to-r from-purple-500 to-purple-700 text-white py-4 rounded-2xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Withdraw ${receiveAmount.toFixed(2)}
        </button>
      </div>
    </div>
  );
}
