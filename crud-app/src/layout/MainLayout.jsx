import React from "react";
import Navbar from "../components/Navbar/Navbar";
import { Outlet } from "react-router";

const MainLayout = () => {
  return (
    <>
      <nav>
        <Navbar></Navbar>
        <div className="p-4">
          <Outlet />
        </div>
      </nav>
    </>
  );
};

export default MainLayout;
