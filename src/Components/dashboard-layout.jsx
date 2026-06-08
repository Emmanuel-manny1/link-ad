import { useState } from "react";
import { Sidebar } from "./sidebar";
import { Header } from "./header-d";
import { Outlet } from "react-router-dom";

export const DashboardLayout = ({ title }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <section className="flex relative">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <main className="flex-1 ml-64">
        <Header title={title} setSidebarOpen={setSidebarOpen} />
        <Outlet />
      </main>
    </section>
  );
};


