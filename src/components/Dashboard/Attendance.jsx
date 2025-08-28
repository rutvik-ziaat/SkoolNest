import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const Attendance = () => {
  const data = [
    { name: "Present", value: 470, color: "#063F6C" },
    { name: "Absent", value: 30, color: "#0A7EC2" },
  ];

  return (
    <div className="w-[378px] h-[470px] bg-white  rounded-md shadow-sm flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center  border-b p-3 border border-[#F2F2F2] ">
        <h2 className="text-base font-semibold">Attendance</h2>
        <select className="border border-[#F2F2F2] rounded px-2 py-1  text-sm">
          <option>Today</option>
          <option>This Week</option>
          <option>This Month</option>
        </select>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-[#F2F2F2] text-sm m-2 ">
        <button className="p-1.5 text-[#ADB5BD] font-semibold hover:text-[#063F6C] hover:border-b-2 hover:border-[#063F6C]">
          Student
        </button>
        <button className="p-2 text-[#ADB5BD] font-semibold hover:text-[#063F6C] hover:border-b-2 hover:border-[#063F6C]">
          Teacher
        </button>
        <button className="p-2 text-[#ADB5BD] font-semibold hover:text-[#063F6C] hover:border-b-2 hover:border-[#063F6C]">
          Staff
        </button>
      </div>

      {/* Stats row */}
      <div className="flex justify-around text-center mb-4 font-nunito">
        <div className="bg-[#F8FAFC] px-10 py-2 rounded-sm">
          <p className="text-sm font-bold">28</p>
          <p className="text-xs text-[#6B7280]">Present</p>
        </div>
        <div className="bg-[#F8FAFC] px-10 py-2 rounded-sm">
          <p className="text-sm font-bold">28</p>
          <p className="text-xs text-[#6B7280]">Absent</p>
        </div>
        <div className="bg-[#F8FAFC] px-10 py-2 rounded-sm">
          <p className="text-sm font-bold">28</p>
          <p className="text-xs text-[#6B7280]">Late</p>
        </div>
      </div>

      {/* Donut Chart */}
      <div className="flex-1 flex flex-col items-center justify-center">
        <ResponsiveContainer width={200} height={200}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={3}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute text-center">
          <p className="text-2xl font-bold">500</p>
          <p className="text-gray-500 text-sm">Total Student</p>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-3 text-right">
        <button className="p-2 text-xs">
          View All
        </button>
      </div>
    </div>
  );
};

export default Attendance;
