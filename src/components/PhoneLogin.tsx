import { useState } from 'react';
import { Phone } from 'lucide-react';

interface PhoneLoginProps {
  onSubmit: (phone: string) => void;
}

export function PhoneLogin({ onSubmit }: PhoneLoginProps) {
  const [phone, setPhone] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length >= 10) {
      onSubmit(phone);
    }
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
              <Phone className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl mb-2">Welcome Back!</h1>
            <p className="text-gray-600">Enter your phone number to continue</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm text-gray-700 mb-2">Phone Number</label>
              <div className="flex gap-2">
                <div className="w-16 bg-gray-100 rounded-xl px-3 py-4 text-center">+1</div>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="(555) 000-0000"
                  className="flex-1 bg-gray-100 rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={phone.length < 10}
              className="w-full bg-gradient-to-r from-purple-500 to-purple-700 text-white py-4 rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
            >
              Send OTP
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            By continuing, you agree to our Terms & Privacy Policy
          </p>
        </div>
      </div>
    </div>
  );
}
