import { useState } from 'react';
import { ChevronRight } from 'lucide-react';

interface CreatorOnboardingProps {
  onComplete: () => void;
}

const onboardingSteps = [
  {
    emoji: '📋',
    title: 'Content Guidelines',
    description: 'Create original comedy content that makes people laugh. Keep it fun and family-friendly!',
    color: 'from-amber-500 to-orange-600',
  },
  {
    emoji: '⚖️',
    title: 'Follow the Rules',
    description: 'No copyrighted material, hate speech, or misleading content. Quality over quantity!',
    color: 'from-orange-500 to-red-600',
  },
  {
    emoji: '🎯',
    title: 'Fair Play',
    description: 'Earn based on genuine engagement. Views, likes, and completion rates matter!',
    color: 'from-red-500 to-pink-600',
  },
];

export function CreatorOnboarding({ onComplete }: CreatorOnboardingProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleNext = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else if (agreedToTerms) {
      onComplete();
    }
  };

  const handleSkip = () => {
    if (agreedToTerms) {
      onComplete();
    }
  };

  const step = onboardingSteps[currentStep];
  const isLastStep = currentStep === onboardingSteps.length - 1;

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

        <div className="p-8 flex flex-col h-[640px]">
          {/* Skip button */}
          <div className="flex justify-end mb-4">
            <button
              onClick={handleSkip}
              disabled={!agreedToTerms}
              className="text-purple-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Skip
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 flex flex-col items-center justify-center text-center">
            <div className={`w-32 h-32 bg-gradient-to-br ${step.color} rounded-3xl mb-8 flex items-center justify-center shadow-lg`}>
              <span className="text-6xl">{step.emoji}</span>
            </div>

            <h2 className="text-2xl mb-4">{step.title}</h2>
            <p className="text-gray-600 px-4">{step.description}</p>

            {isLastStep && (
              <div className="mt-6">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreedToTerms}
                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                    className="w-5 h-5 rounded border-2 border-purple-300 text-purple-600 focus:ring-2 focus:ring-purple-500"
                  />
                  <span className="text-sm text-gray-700">
                    I agree to the creator guidelines
                  </span>
                </label>
              </div>
            )}
          </div>

          {/* Progress and navigation */}
          <div className="space-y-4">
            <div className="flex gap-2 justify-center">
              {onboardingSteps.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 rounded-full transition-all ${
                    index === currentStep
                      ? 'w-8 bg-purple-600'
                      : 'w-2 bg-purple-200'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              disabled={isLastStep && !agreedToTerms}
              className="w-full bg-gradient-to-r from-purple-500 to-purple-700 text-white py-4 rounded-2xl hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLastStep ? 'Start Creating!' : 'Next'}
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
