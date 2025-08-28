import React from "react";

const FeesNotification = () => {
  const feesData = [
    {
      label: "Total Fees Collected",
      value: "₹ 25,000,00",
      badge: "1.2%",
      badgeColor: "bg-green-500",
    },
    {
      label: "Fine Collected till Date",
      value: "₹ 4,56,450",
      badge: "1.2%",
      badgeColor: "bg-red-500",
    },
    {
      label: "Student Not Paid",
      value: "₹ 545",
      badge: "1.2%",
      badgeColor: "bg-blue-500",
    },
    {
      label: "Total Outstanding",
      value: "₹ 4,56,640",
      badge: "1.2%",
      badgeColor: "bg-red-500",
    },
  ];

  return (
    <div className="w-[378px] h-[388px] bg-white border border-[#F2F2F2] rounded-lg shadow-md p-4">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-[#F2F2F2] pb-2 mb-4">
        <h2 className="text-lg font-bold">Fees Notification</h2>
      </div>

      {/* Fees Data */}
      <div className="space-y-4">
        {feesData.map((fee, index) => (
          <div
            key={index}
            className="flex items-center justify-between bg-gray-50 p-3 rounded-md shadow-sm"
          >
            <div>
              <h3 className="text-sm font-semibold text-gray-800">
                {fee.label}
              </h3>
              <p className="text-lg font-bold text-black">{fee.value}</p>
            </div>
            <div
              className={`text-xs font-semibold text-white px-2 py-1 rounded ${fee.badgeColor}`}
            >
              {fee.badge}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeesNotification;
