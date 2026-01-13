import React from "react";
import Sidebar from "../sidebar/Sidebar";

const Header = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto py-4 px-6">
        {/* <h1 className="text-xl font-bold text-gray-800">AccerPro</h1> */}
        <Sidebar />
      </div>
    </header>
  );
};

export default Header;
