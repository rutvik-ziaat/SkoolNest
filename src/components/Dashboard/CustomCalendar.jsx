import React, { useState } from "react";
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  addMonths,
  subMonths,
  addYears,
  subYears,
  format,
  isSameMonth,
  isSameDay,
} from "date-fns";

const CustomCalendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const renderHeader = () => {
    return (
      <div className="flex justify-between items-center mb-4">
        <button
          className="text-gray-600 hover:text-black"
          onClick={() => setCurrentDate(subMonths(currentDate, 1))}
        >
          &lt;
        </button>
        <h2 className="text-lg font-bold">
          {format(currentDate, "MMMM yyyy")}
        </h2>
        <button
          className="text-gray-600 hover:text-black"
          onClick={() => setCurrentDate(addMonths(currentDate, 1))}
        >
          &gt;
        </button>
      </div>
    );
  };

  const renderDays = () => {
    const days = [];
    const date = startOfWeek(currentDate, { weekStartsOn: 0 });
    for (let i = 0; i < 7; i++) {
      days.push(
        <div key={i} className="text-center text-sm font-medium text-gray-500">
          {format(addDays(date, i), "EEE")}
        </div>
      );
    }
    return <div className="grid grid-cols-7 mb-2">{days}</div>;
  };

  const renderCells = () => {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart, { weekStartsOn: 0 });
    const endDate = endOfWeek(monthEnd, { weekStartsOn: 0 });

    const rows = [];
    let days = [];
    let day = startDate;

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        const cloneDay = day;
        days.push(
          <div
            key={day}
            className={`p-2 text-center rounded-lg cursor-pointer
              ${!isSameMonth(day, monthStart) ? "text-gray-300" : "text-black"}
              ${
                isSameDay(day, selectedDate)
                  ? "bg-blue-500 text-white"
                  : "hover:bg-gray-200"
              }
            `}
            onClick={() => setSelectedDate(cloneDay)}
          >
            {format(day, "d")}
          </div>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div key={day} className="grid grid-cols-7 gap-1">
          {days}
        </div>
      );
      days = [];
    }

    return <div>{rows}</div>;
  };

  return (
    <div className="w-[378px] h-[402px] bg-white  rounded-lg p-4 relative">
      {renderHeader()}
      {renderDays()}
      {renderCells()}
      <div className="absolute bottom-4 left-4 flex text-sm space-x-4">
        <span className="flex items-center">
          <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>{" "}
          Meeting
        </span>
        <span className="flex items-center">
          <span className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>{" "}
          Events
        </span>
        <span className="flex items-center">
          <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>{" "}
          Birthday
        </span>
      </div>
       
    </div>
  );
};

export default CustomCalendar;
