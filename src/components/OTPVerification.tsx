import { useState, useRef, useEffect } from 'react';
import { Shield } from 'lucide-react';

interface OTPVerificationProps {
  phone: string;
  onVerify: () => void;
}

export function OTPVerification({ phone, onVerify }: OTPVerificationProps) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.every((digit) => digit !== '')) {
      onVerify();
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
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl mb-2">Verify OTP</h1>
            <p className="text-gray-600">
              Enter the code sent to +1 {phone}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex gap-2 justify-center">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className="w-12 h-14 bg-gray-100 rounded-xl text-center text-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              ))}
            </div>

            <button
              type="submit"
              disabled={!otp.every((digit) => digit !== '')}
              className="w-full bg-gradient-to-r from-purple-500 to-purple-700 text-white py-4 rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
            >
              Verify & Continue
            </button>
          </form>

          <button className="w-full text-center text-purple-600 mt-4">
            Resend OTP
          </button>
        </div>
      </div>
    </div>
  );
}
