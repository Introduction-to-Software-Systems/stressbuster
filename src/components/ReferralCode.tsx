import { useState } from 'react';
import { Gift } from 'lucide-react';

interface ReferralCodeProps {
  onSubmit: (code: string) => void;
}

export function ReferralCode({ onSubmit }: ReferralCodeProps) {
  const [code, setCode] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(code);
  };

  const handleSkip = () => {
    onSubmit('');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Status Bar */}
        <div className="bg-purple-600 text-white px-6 py-3 flex justify-between items-center">
          <span>9:41</span>
          <div className="flex gap-1 items-center">
            <div className="w-4 h-4">📶</div>
            <div className="w-4 h-4">📡</div>
            <div className="w-6 h-3 border border-white rounded-sm relative">
              <div className="absolute right-0 top-0 bottom-0 left-1/4 bg-white rounded-sm"></div>
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Gift className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl mb-2">Referral Code</h1>
            <p className="text-gray-600">
              Have a referral code? Get <span className="text-purple-600">+50 bonus credits!</span>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm text-gray-700 mb-2">Enter Code (Optional)</label>
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="WELCOME2024"
                className="w-full bg-gray-100 rounded-xl px-4 py-4 text-center uppercase focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div className="space-y-3">
              {code && (
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-500 to-purple-700 text-white py-4 rounded-2xl hover:shadow-lg transition-all"
                >
                  Apply Code
                </button>
              )}
              
              <button
                type="button"
                onClick={handleSkip}
                className="w-full border-2 border-purple-300 text-purple-600 py-4 rounded-2xl hover:bg-purple-50 transition-all"
              >
                Skip for Now
              </button>
            </div>
          </form>

          <div className="mt-8 bg-purple-50 rounded-2xl p-4">
            <p className="text-sm text-center text-gray-700">
              💰 Starting with <span className="text-purple-600">100 free credits</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
