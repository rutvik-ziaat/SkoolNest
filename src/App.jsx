// import React from "react";
// import Sidebar from "./components/Sidebar";
// import Navbar from "./components/Navbar";
// import Dashboard from "./pages.jsx/Dashboard";

// const App = () => {
//   return (
//     <div className="flex h-screen ">
//       {/* Sidebar: fixed width */}
//       <Sidebar />

//       {/* Right side: navbar on top and content below */}
//       <div className="flex-1 flex flex-col">
//         <Navbar />
//         {/* Main content area */}
//         <div className="flex-1 bg-[#F8F9FA] p-4">
//           <Dashboard/>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default App;

import React from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages.jsx/Dashboard";

const App = () => {
  return (
    <div className="flex h-screen">
      {/* Sidebar: fixed position */}
      <div className="fixed top-0 left-0 h-screen w-[240px]">
        <Sidebar />
      </div>

      {/* Right side: navbar fixed at top and content below */}
      <div className="ml-[240px] flex-1 flex flex-col">
        <div className="fixed top-0 left-[240px] right-0 h-[50px] z-10">
          <Navbar />
        </div>
        {/* Main content area */}
        <div className="mt-[50px] flex-1 bg-[#F8F9FA] p-4">
          <Dashboard />
        </div>
      </div>
    </div>
  );
};

export default App;
