import { PartyPopper } from 'lucide-react';

interface CongratulationsProps {
  amount: number;
  onClose: () => void;
}

export function Congratulations({ amount, onClose }: CongratulationsProps) {
  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 relative overflow-hidden">
      {/* Confetti Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${Math.random() * 20 + 20}px`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          >
            {['🎉', '🎊', '✨', '⭐', '💫'][Math.floor(Math.random() * 5)]}
          </div>
        ))}
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-6 relative z-10">
        <div className="w-24 h-24 bg-white/20 backdrop-blur-lg rounded-full mb-6 flex items-center justify-center animate-bounce">
          <PartyPopper className="w-12 h-12 text-white" />
        </div>

        <h1 className="text-4xl text-white mb-4 text-center">Congratulations!</h1>
        
        <div className="bg-white/20 backdrop-blur-lg rounded-3xl px-8 py-6 mb-6 border-4 border-white/40">
          <p className="text-white/90 text-center mb-2">You Received</p>
          <p className="text-6xl text-white text-center">{amount}</p>
          <p className="text-white/90 text-center mt-2">Credits</p>
        </div>

        <p className="text-white text-center mb-8 px-4">
          Your credits have been added to your account. Enjoy watching amazing content!
        </p>

        <button
          onClick={onClose}
          className="bg-white text-purple-600 px-12 py-4 rounded-2xl hover:shadow-2xl transition-all"
        >
          Awesome!
        </button>
      </div>
    </div>
  );
}
