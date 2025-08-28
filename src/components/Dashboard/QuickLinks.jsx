import React from "react";
import attendance from "../../assets/icons/attendance.svg";
import calendar from "../../assets/icons/calendar.svg";
import examresult from "../../assets/icons/examresult.svg";
import fees from "../../assets/icons/fees.svg";
import reports from "../../assets/icons/reports.svg";
import homework from "../../assets/icons/homework.svg";

const QuickLinks = () => {
  const linksData = [
    { label: "Calendar", icon: calendar, bgColor: "bg-green-100" },
    { label: "Exam Result", icon: examresult, bgColor: "bg-blue-100" },
    {
      label: "Attendance",
      icon: attendance,
      bgColor: "bg-yellow-100",
    },
    { label: "Fees", icon: fees, bgColor: "bg-gray-100" },
    { label: "Home Works", icon: homework, bgColor: "bg-red-100" },
    { label: "Reports", icon: reports, bgColor: "bg-pink-100" },
  ];

  return (
    <div className="w-[379px] h-[236px] bg-white rounded shadow p-4 mt-4">
      <h2 className="text-base font-bold mb-4">Quick Links</h2>
      <div className="grid grid-cols-3 gap-4">
        {linksData.map((link, index) => (
          <div
            key={index}
            className={`flex flex-col items-center justify-center p-2 rounded ${link.bgColor}`}
          >
            <img src={link.icon} alt={link.label} className=" mb-2" />
            <p className="text-sm font-medium">{link.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuickLinks;
