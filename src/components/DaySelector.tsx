import React from 'react';

interface DaySelectorProps {
  selectedDay: string;
  onDayChange: (day: string) => void;
  disabled?: boolean;
}

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export default function DaySelector({ selectedDay, onDayChange, disabled }: DaySelectorProps) {
  return (
    <div className="relative">
      <label htmlFor="day-select" className="block text-sm font-medium text-gray-700 mb-2">
        Select a Day
      </label>
      <select
        id="day-select"
        value={selectedDay}
        onChange={(e) => onDayChange(e.target.value)}
        disabled={disabled}
        className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed transition-all duration-200 text-lg font-medium"
      >
        <option value="">Choose a day...</option>
        {days.map((day) => (
          <option key={day} value={day}>
            {day}
          </option>
        ))}
      </select>
    </div>
  );
}