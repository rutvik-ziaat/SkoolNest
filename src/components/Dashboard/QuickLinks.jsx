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
    <div className="w-[379px] h-[236px] bg-white rounded shadow  ">
      <div className="p-4 border-b border-[#F2F2F2]">
        <h2 className="text-base font-bold font-nunito ">
          Quick Links
        </h2>
      </div>
      <div className="grid grid-cols-3 gap-3 p-3">
        {linksData.map((link, index) => (
          <div
            key={index}
            className={`flex flex-col items-center justify-center p-2 rounded ${link.bgColor}`}
          >
            <img src={link.icon} alt={link.label} className=" mb-2" />
            <p className="text-xs font-semibold font-nunito">{link.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuickLinks;
