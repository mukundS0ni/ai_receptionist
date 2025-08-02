import React from 'react';
import { format, isBefore, startOfMonth, endOfMonth, eachDayOfInterval, startOfDay, subDays, isSameDay } from 'date-fns';



interface CalendarProps {
  selectedDates: Date[];
  highlightedDates: Date[];
  onDateClick: (date: Date) => void; // Added prop for handling date click
}

const Calendar: React.FC<CalendarProps> = ({ selectedDates, highlightedDates, onDateClick }) => {
  const currentDate = new Date();
  const currentMonthDates = eachDayOfInterval({ start: startOfMonth(currentDate), end: endOfMonth(currentDate) });
  const nextMonthDates = eachDayOfInterval({
    start: startOfMonth(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1)),
    end: endOfMonth(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1)),
  });

  const isDateBeforeToday = (date: Date) => isBefore(date, startOfDay(subDays(new Date(), 0)));

  return (
    <div className='flex flex-col items-center justify-start h-full'>
      <p className='m-10 text-4xl font-bold'>ROOMS AVAILABILITY</p>
      <div className="flex flex-col gap-8 sm:flex-row">
        <div className="flex-grow p-2 bg-yellow-200 rounded-xl">
          <h2 className="mb-2 text-lg font-bold">Current Month</h2>
          <div className="grid grid-cols-7 gap-2">
            {currentMonthDates.map(date => (
              <div
                key={date.toString()}
                className={`cursor-pointer text-center p-2 rounded ${
                  isDateBeforeToday(date) ? 'text-white bg-red-500' : 'text-black'
                } ${selectedDates.some(selectedDate => isSameDay(selectedDate, date)) ? 'bg-blue-500 text-white' : ''} ${
                  highlightedDates.some(highlightedDate => isSameDay(highlightedDate, date)) ? 'bg-red-500 text-white' : ''
                }`}
                onClick={() => onDateClick(date)} // Handle date click
              >
                {format(date, 'dd')}
              </div>
            ))}
          </div>
        </div>
        <div className="flex-grow p-2 bg-yellow-200 rounded-xl">
          <h2 className="mb-2 text-lg font-bold">Next Month</h2>
          <div className="grid grid-cols-7 gap-2">
            {nextMonthDates.map(date => (
              <div
                key={date.toString()}
                className={`cursor-pointer text-center p-2 rounded ${
                  isDateBeforeToday(date) ? 'text-gray-400' : 'text-black'
                } ${selectedDates.some(selectedDate => isSameDay(selectedDate, date)) ? 'bg-blue-500 text-white' : ''} ${
                  highlightedDates.some(highlightedDate => isSameDay(highlightedDate, date)) ? 'bg-red-500 text-white' : ''
                }`}
                onClick={() => onDateClick(date)} // Handle date click
              >
                {format(date, 'dd')}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calendar;
