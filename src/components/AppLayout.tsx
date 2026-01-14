import React, { useState } from "react";
import DaySelector from "./DaySelector";
import LoadingSequence from "./LoadingSequence";
import PredictionResult from "./PredictionResult";

const dayOrder = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const getNextDay = (currentDay: string): string => {
  const currentIndex = dayOrder.indexOf(currentDay);
  const nextIndex = (currentIndex + 1) % dayOrder.length;
  return dayOrder[nextIndex];
};

export default function AppLayout() {
  const [selectedDay, setSelectedDay] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [nextDay, setNextDay] = useState("");

  const handlePredict = () => {
    if (!selectedDay) return;

    setIsLoading(true);
    setShowResult(false);
    setNextDay(getNextDay(selectedDay));
  };

  const handleLoadingComplete = () => {
    setIsLoading(false);
    setShowResult(true);
  };

  const handleReset = () => {
    setSelectedDay("");
    setShowResult(false);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold text-gray-900">
            Tomorrow Predictor™
          </h1>
          <p className="text-gray-600 mt-1">
            Advanced temporal forecasting technology
          </p>
        </div>
      </header>

      {/* Hero Section */}
      <section
        className="relative py-20 px-4"
        style={{
          backgroundImage: `url('https://d64gsuwffb70l.cloudfront.net/68ae348aa12baf1b44dfe56d_1756247216538_d5b47bc0.webp')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-white bg-opacity-90"></div>
        <div className="relative max-w-2xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Predict Tomorrow
          </h2>
          <p className="text-xl text-gray-600 mb-12">
            Using cutting-edge calendar technology and astronomical calculations
          </p>

          {/* Main Predictor Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            {!isLoading && !showResult && (
              <div className="space-y-6">
                <DaySelector
                  selectedDay={selectedDay}
                  onDayChange={setSelectedDay}
                />

                <button
                  onClick={handlePredict}
                  disabled={!selectedDay}
                  className="w-full px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105 disabled:transform-none text-lg"
                >
                  Predict Tomorrow
                </button>
              </div>
            )}

            <LoadingSequence
              isVisible={isLoading}
              onComplete={handleLoadingComplete}
            />

            <PredictionResult
              nextDay={nextDay}
              isVisible={showResult}
              onReset={handleReset}
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2024 Tommorow Predictor™ - 99.9% accuracy guaranteed*
          </p>
          <p className="text-xs text-gray-500 mt-2">
            *Accuracy may vary depending on planetary alignment and coffee
            intake
          </p>
        </div>
      </footer>
    </div>
  );
}
