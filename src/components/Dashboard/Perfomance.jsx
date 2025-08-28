import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";
import excellentIcon from "../../assets/icons/excellent.svg";
import goodIcon from "../../assets/icons/good.svg";
import averageIcon from "../../assets/icons/average.svg";

const data = [
  { name: "Excellent", value: 45, color: "#3B82F6" }, // Blue
  { name: "Good", value: 11, color: "#F59E0B" },      // Yellow
  { name: "Average", value: 2, color: "#EF4444" },    // Red
];

const Performance = () => {
  return (
    <div className="w-[379px] h-[218px] bg-white border border-[#F2F2F2] rounded-md shadow-sm flex flex-col mt-4">
      {/* Header */}
      <div className="flex justify-between items-center p-3 border-b border-[#F2F2F2]">
        <h2 className="text-base font-semibold text-[#1E293B]">
          Class wise Performance
        </h2>
        <select className="border border-gray-300 text-sm rounded px-2 py-1">
          <option>Class</option>
          <option>Class 1</option>
          <option>Class 2</option>
        </select>
      </div>

      <div className="flex p-3 h-31 font-nunito gap-12">
        <div className="flex flex-col gap-1">
          <div className="text-xs w-30 flex border border-[#F2F2F2] px-2 py-3 gap-4 justify-between">
            <div className="flex gap-1">
              <img src={excellentIcon} alt="Excellent" />
              <p className="text-[#6B7280]">Excellent</p>
            </div>
            <p className="text-[#000000] font-semibold">45</p>
          </div>

          <div className="text-xs flex border border-[#F2F2F2] px-2 py-3 gap-1 justify-between">
            <div className="flex gap-1">
              <img src={goodIcon} alt="Good" />
              <p className="text-[#6B7280]">Good</p>
            </div>
            <p className="text-[#000000] font-semibold">11</p>
          </div>

          <div className="text-xs flex border border-[#F2F2F2] px-2 py-3   gap-1 justify-between">
            <div className="flex gap-1">
              <img src={averageIcon} alt="Average" />
              <p className="text-[#6B7280]">Average</p>
            </div>
            <p className="text-[#000000] font-semibold ">02</p>
          </div>
        </div>

          {/* Right Chart */}
        <div className=" flex justify-center items-center mt-4 ">
          <ResponsiveContainer width={170} height={150}>
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius={45}
                outerRadius={65}
                paddingAngle={2}
                label={({ name, value }) => `${name} : ${value}`}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            
            </PieChart>
          </ResponsiveContainer>
        </div>  
      </div>
    </div>
  );
};

export default Performance;
