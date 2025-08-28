import React from "react";
import searchIcon from "../assets/icons/searchicon.svg";
import bellIcon from "../assets/icons/notificationicon.svg";
import userIcon from "../assets/icons/profile.svg";

const Navbar = () => {
  return (
    <nav className="w-full h-[50px] bg-white shadow-md flex items-center justify-end px-4 py-4">
      {/* Right Icons */}
      <div className="flex items-center gap-4">
        <button>
          <img src={searchIcon} alt="Search" className="w-7.5 h-7.5" />
        </button>
        <button>
          <img src={bellIcon} alt="Notifications" className="w-7.5 h-7.5" />
        </button>
        <button>
          <img src={userIcon} alt="Profile" className="w-7.5 h-7.5" />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
