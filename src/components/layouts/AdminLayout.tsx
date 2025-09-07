// AdminLayout.jsx
import { useState } from "react";
import SidebarComponent from "../sidebar/SidebarComponent";
import { Outlet } from "react-router-dom";
// import { Menu } from "luc/ide-react";

const AdminLayout = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex h-screen">
      {/* Sidebar (desktop) */}
      <section className="hidden md:block md:w-1/6 h-full border-r">
        <SidebarComponent />
      </section>

      {/* Mobile Sidebar */}
      <section
        className={`fixed top-0 left-0 h-full w-2/3 sm:w-1/2 bg-white dark:bg-gray-900 border-r transform 
        ${isOpen ? "translate-x-0" : "-translate-x-full"} 
        transition-transform duration-300 ease-in-out md:hidden z-50`}
      >
        <SidebarComponent />
      </section>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Main Content */}
      <section className="flex-1 h-full overflow-auto">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center p-4 border-b">
          <button onClick={() => setIsOpen(!isOpen)}>
            {/* <Menu size={28} /> */}
            <span className="text-2xl">&#9776;</span>
          </button>
          <h1 className="ml-4 font-semibold">Admin Dashboard</h1>
        </div>

        <div className="p-4">
            <Outlet />
        </div>
      </section>
    </div>
  );
};

export default AdminLayout;
