import React from "react";
import Header from "../../../Header";
import Sidebar from "../../../Sidebar";
import Body from "./Body";

const Password = () => {
  return (
    <div className="bg-[#d6d9e0] min-h-screen flex items-center justify-center p-4">
      <div className="flex flex-col bg-[#f4f6fa] w-full max-w-[1200px] h-[95%] rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <Header />

        {/* Main content */}
        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar */}
          <Sidebar />

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6">
            <Body />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Password;
