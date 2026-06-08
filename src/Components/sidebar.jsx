import { PanelLeft } from "lucide-react";
import { NavLink } from "react-router-dom";

export const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const navItems = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Explore billboards", path: "/explore-billboard" },
    { name: "Campaigns", path: "/campaign-detail" },
    { name: "Saved Listings", path: "/save-listing" },
    // { name: "Settings", path: "/settings" }, // Added path for consistency
    { name: "Messages", path: "/message" },
  ];

  return (
    <div
      className={`fixed block top-0 left-0 bg-white w-64 min-h-screen shadow pt-[10px] flex flex-col transition-transform duration-300 ${
        sidebarOpen ? "translate-x-0" : "-translate-x-64"
      } lg:translate-x-0`}
    >
      <div className="flex justify-between p-[10px] items-center ">
        <div className=" w-35 items-center  ">
          <img className=" " src="/images/logo.png" alt="Logo" />
        </div>
        <button
          className="cursor-pointer pr-[10px] lg:hidden"
          onClick={() => setSidebarOpen(false)}
        >
          <PanelLeft className="ml-2" />
        </button>
      </div>

      {/* {navigation bar} */}
      <div className="p-4 flex flex-col space-y-1">
        {navItems.map((item, index) => (
          <NavLink
            to={item.path}
            key={index}
            className={({ isActive }) =>
              `flex items-center px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
                isActive
                  ? "bg-[#FF6B00]/10 text-[#FF6B00]" // Active state styling (Light orange tint background with orange text)
                  : "text-gray-600 hover:bg-gray-100 hover:text-black" // Hover & Default state styling
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </div>

      <div className="flex w-full px-2 mt-auto mb-4">
        <div className="flex bg-white rounded-md w-full h-16 overflow-hidden pr-0.5">
          <div className="flex w-full items-center gap-2">
            <img
              className="h-9 w-9 shrink-0 p-1"
              src="/images/Ellipse-7.png"
              alt="Avatar"
            />
            <div className=" font-regular py-0.5 overflow-hidden space-y-1">
              <h3 className="text-xs truncate font-medium">Emmanuel Alabi</h3>
              <p className="text-xs truncate text-gray-500">
                Emmanuelomoniyi@gmail.com
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
