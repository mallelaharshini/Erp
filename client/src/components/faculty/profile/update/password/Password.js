import React from "react";
import Header from "../../../Header";
import Sidebar from "../../../Sidebar";
import Body from "./Body";

const Password = () => {
  return (
    <div className="bg-[#d6d9e0] h-screen flex items-center justify-center">
      <div className="flex flex-col bg-[#f4f6fa] h-5/6 w-[95%] max-w-[1400px] rounded-2xl shadow-2xl space-y-6 overflow-hidden">
        {/* Header */}
        <Header />

        {/* Main Content */}
        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar */}
          <div className="flex-[0.2] h-full overflow-y-auto">
            <Sidebar />
          </div>

          {/* Body */}
          <div className="flex-[0.8] h-full overflow-y-auto p-6">
            <Body />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Password;
