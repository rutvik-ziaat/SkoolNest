import React from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages.jsx/Dashboard";

const App = () => {
  return (
    <div className="flex h-screen">
      {/* Sidebar: fixed width */}
      <Sidebar />

      {/* Right side: navbar on top and content below */}
      <div className="flex-1 flex flex-col">
        <Navbar />
        {/* Main content area */}
        <div className="flex-1 bg-[#F8F9FA] p-4">
          <Dashboard/>
        </div>
      </div>
    </div>
  );
};

export default App;
