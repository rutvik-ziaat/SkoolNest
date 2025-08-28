import React from "react";
import { CalendarDays, Plus } from "lucide-react";
import CustomCalendar from "./CustomCalendar";

const Calendar = () => {
  return (
    <div className="w-[379px] h-[840px] bg-white border border-[#F2F2F2] rounded-md shadow-sm flex flex-col gap-[15px]">
      {/* Header */}
      <div className="flex justify-between items-center border-b p-3 border-[#F2F2F2]">
        <h2 className="text-base font-semibold text-[#1E293B] flex items-center gap-2 p-1">
         
          Calendar
        </h2>
        <button className="w-6.5 h-6.5 flex items-center justify-center rounded bg-[#063F6C] text-[#FFFFFF]   ">
          <Plus className="w-4 h-4" />
        </button>
      </div>

      
      <CustomCalendar />
   

    <h3 className="text-sm font-semibold text-gray-700">Upcoming Events</h3>

      {/* Upcoming Events */}
      <div className="flex flex-col gap-3 mt-4 flex-1 overflow-y-auto">
       
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="border-l-4 border-blue-500 bg-gray-50 p-3 rounded-md text-sm"
          >
            <p className="font-medium text-gray-800">
              Parents, Teacher Meet
            </p>
            <p className="text-gray-500 text-xs">15 July 2025 - 10:30 AM</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Calendar;
