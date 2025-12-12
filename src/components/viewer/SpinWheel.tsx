import { useState } from 'react';
import { X, Play } from 'lucide-react';

interface SpinWheelProps {
  onComplete: (amount: number) => void;
  onClose: () => void;
}

const prizes = [10, 25, 50, 5, 100, 15, 30, 20];

export function SpinWheel({ onComplete, onClose }: SpinWheelProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [watchedAd, setWatchedAd] = useState(false);
  const [rotation, setRotation] = useState(0);

  const handleWatchAd = () => {
    // Simulate watching an ad
    setTimeout(() => {
      setWatchedAd(true);
    }, 2000);
  };

  const handleSpin = () => {
    if (!watchedAd) return;

    setIsSpinning(true);
    const randomPrizeIndex = Math.floor(Math.random() * prizes.length);
    const baseRotation = 360 * 5; // 5 full rotations
    const prizeRotation = (360 / prizes.length) * randomPrizeIndex;
    const finalRotation = baseRotation + prizeRotation;

    setRotation(finalRotation);

    setTimeout(() => {
      setIsSpinning(false);
      onComplete(prizes[randomPrizeIndex]);
    }, 3000);
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-purple-100 to-pink-100 relative">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg"
      >
        <X className="w-5 h-5" />
      </button>

      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <h2 className="text-2xl mb-2 text-center">Spin & Win Credits!</h2>
        <p className="text-gray-600 text-center mb-8">Watch an ad to spin the wheel</p>

        {/* Wheel */}
        <div className="relative mb-8">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[20px] border-t-red-500"></div>
          </div>

          <div
            className="w-64 h-64 rounded-full border-8 border-white shadow-2xl relative overflow-hidden transition-transform duration-3000 ease-out"
            style={{ transform: `rotate(${rotation}deg)` }}
          >
            {prizes.map((prize, index) => {
              const rotation = (360 / prizes.length) * index;
              const hue = (360 / prizes.length) * index;
              return (
                <div
                  key={index}
                  className="absolute w-full h-full top-0 left-0"
                  style={{
                    transform: `rotate(${rotation}deg)`,
                    transformOrigin: 'center',
                  }}
                >
                  <div
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 flex items-start justify-center pt-4"
                    style={{
                      clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
                      backgroundColor: `hsl(${hue}, 70%, 60%)`,
                    }}
                  >
                    <span className="text-white text-xl">{prize}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center border-4 border-purple-600">
            <span className="text-2xl">🎁</span>
          </div>
        </div>

        {/* Actions */}
        <div className="w-full max-w-xs space-y-3">
          {!watchedAd ? (
            <button
              onClick={handleWatchAd}
              className="w-full bg-gradient-to-r from-purple-500 to-purple-700 text-white py-4 rounded-2xl hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Play className="w-5 h-5" />
              Watch Ad (2s)
            </button>
          ) : (
            <button
              onClick={handleSpin}
              disabled={isSpinning}
              className="w-full bg-gradient-to-r from-green-500 to-green-700 text-white py-4 rounded-2xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSpinning ? 'Spinning...' : 'Spin Now!'}
            </button>
          )}
        </div>

        <p className="text-sm text-gray-500 mt-4 text-center">
          You can spin once every 24 hours
        </p>
      </div>
    </div>
  );
}
