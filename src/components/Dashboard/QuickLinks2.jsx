import React from "react";
import attendanceIcon from "../../assets/icons/view-attendance.svg";
import arrow from "../../assets/icons/arrow.svg";

const QuickLinks2 = () => {
  return (
    <div className="flex justify-between items-center rounded-lg gap-4">
      {/* Card 1 */}
      <div className="flex items-center bg-[#FFF9E6] p-4 rounded-lg shadow-md w-1/4 gap-4 broder-solid-4px">
        <img src={attendanceIcon} alt="View Attendance" />
        <p>View Attendance</p>
        <img src={arrow} alt="Arrow" className="ml-16" />
      </div>

      <div className="flex items-center bg-[#FFF9E6] p-4 rounded-lg shadow-md w-1/4 gap-4 broder-solid-4px">
        <img src={attendanceIcon} alt="View Attendance" />
        <p>View Attendance</p>
        <img src={arrow} alt="Arrow" className="ml-16" />
      </div>

      <div className="flex items-center bg-[#FFF9E6] p-4 rounded-lg shadow-md w-1/4 gap-4 broder-solid-4px">
        <img src={attendanceIcon} alt="View Attendance" />
        <p>View Attendance</p>
        <img src={arrow} alt="Arrow" className="ml-16" />
      </div>

      <div className="flex items-center bg-[#FFF9E6] p-4 rounded-lg shadow-md w-1/4 gap-4 broder-solid-4px">
        <img src={attendanceIcon} alt="View Attendance" />
        <p>View Attendance</p>
        <img src={arrow} alt="Arrow" className="ml-16" />
      </div>
    </div>
  );
};

export default QuickLinks2;
