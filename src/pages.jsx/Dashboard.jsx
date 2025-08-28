import React from "react";
import Welcome from "../components/Dashboard/Welcome";
import Stats from "../components/Dashboard/Stats";
import QuickLinks from "../components/Dashboard/QuickLinks";
import Attendance from "../components/Dashboard/Attendance";
import Calendar from "../components/Dashboard/Calendar";
import Perfomance from "../components/Dashboard/Perfomance";
import FeesCollection from "../components/Dashboard/FeesCollection";
import QuickLinks2 from "../components/Dashboard/QuickLinks2";
import NoticeBoard from "../components/Dashboard/NoticeBoard";
import FeesNotification from "../components/Dashboard/FeesNotification";

const Dashboard = () => {
  return (
    <div className="flex flex-col">
      <div className="">
        <Welcome name={"MR. Zaid"} />
        <Stats />
      </div>
      {/* <div className="flex mt-4 gap-4">
        <div className="flex flex-col">
          <QuickLinks />
          <Perfomance />
        </div>
        <Attendance />
        <Calendar />
      </div> */}

      <div className="flex mt-4 gap-4 ">
        <div className="flex flex-col gap-4 ">
          <div className="flex gap-4 ">
            <div className="flex flex-col">
              <QuickLinks />
              <Perfomance />
            </div>
            <Attendance />
          </div>
          <div className="flex">
            <FeesCollection />
          </div>
        </div>
        <div className="flex">
          <Calendar />
        </div>
      </div>

      <div className="flex flex-col mt-4">
        <QuickLinks2 />
        <div className="flex mt-4 gap-4">
          <NoticeBoard />
          <FeesNotification />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
