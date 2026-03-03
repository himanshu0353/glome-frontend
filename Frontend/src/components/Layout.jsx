import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const Layout = () => {
    return (
        <div className="flex flex-col bg-[#050505] min-h-screen text-gray-200 font-sans">
            <Navbar />
            <div className="flex flex-1 pt-0">
                <Sidebar />
                <main className="flex-1 ml-64 overflow-y-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;
