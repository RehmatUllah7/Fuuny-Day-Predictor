import React from "react";

interface PredictionResultProps {
  nextDay: string;
  isVisible: boolean;
  onReset: () => void;
}

export default function PredictionResult({
  nextDay,
  isVisible,
  onReset,
}: PredictionResultProps) {
  if (!isVisible) return null;

  return (
    <div className="text-center space-y-6 animate-fade-in">
      <div className="bg-green-50 border border-green-200 rounded-lg p-6">
        <div className="text-2xl font-bold text-green-800 mb-2">
          Just kidding… it's {nextDay}! 🎉
        </div>
        <div className="text-gray-600">
          Our advanced AI algorithms have successfully predicted Tomorrow.
        </div>
      </div>

      <button
        onClick={onReset}
        className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
      >
        Predict Another Tomorrow
      </button>
    </div>
  );
}
