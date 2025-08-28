import React from "react";

const NoticeBoard = () => {
  const notices = [
    {
      title: "New Syllabus Instructions",
      date: "21 Apr 2025",
      daysRemaining: 20,
      badgeColor: "bg-green-500",
    },
    {
      title: "World Environment Day program..!!",
      date: "21 Apr 2025",
      daysRemaining: 15,
      badgeColor: "bg-blue-500",
    },
    {
      title: "Exam Preparation Notification!",
      date: "21 Apr 2025",
      daysRemaining: 12,
      badgeColor: "bg-yellow-500",
    },
    {
      title: "Online Classes Preparation",
      date: "21 Apr 2025",
      daysRemaining: 2,
      badgeColor: "bg-red-500",
    },
    {
      title: "Exam Time Table Release",
      date: "21 Apr 2025",
      daysRemaining: 6,
      badgeColor: "bg-orange-500",
    },
  ];

  return (
    <div className="w-[733px] h-[388px] bg-white border border-[#F2F2F2] rounded-lg shadow-md p-4">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-[#F2F2F2] pb-2 mb-4">
        <h2 className="text-lg font-bold">Notice Board</h2>
        <button className="text-blue-500 text-sm font-semibold">
          View All
        </button>
      </div>

      {/* Notices */}
      <div className="space-y-4">
        {notices.map((notice, index) => (
          <div
            key={index}
            className="flex items-center justify-between bg-gray-50 p-3 rounded-md shadow-sm"
          >
            <div>
              <h3 className="text-sm font-semibold text-gray-800">
                {notice.title}
              </h3>
              <p className="text-xs text-gray-500">Added On: {notice.date}</p>
            </div>
            <div
              className={`text-xs font-semibold text-white px-2 py-1 rounded ${notice.badgeColor}`}
            >
              {notice.daysRemaining} Days
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NoticeBoard;
