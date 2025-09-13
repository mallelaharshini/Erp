import React from "react";
import Body from "./Body";
import Header from "../Header";
import Sidebar from "../Sidebar";

const UploadMarks = () => {
  return (
    <div className="bg-[#d6d9e0] min-h-screen flex items-center justify-center p-4">
      <div className="flex flex-col bg-[#f4f6fa] w-full max-w-[1200px] h-[90vh] rounded-2xl shadow-2xl space-y-6 overflow-hidden">
        {/* Header */}
        <Header />

        {/* Main Content */}
        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar */}
          <div className="flex-[0.2] overflow-y-auto">
            <Sidebar />
          </div>

          {/* Body */}
          <div className="flex-[0.8] overflow-y-auto p-4">
            <Body />
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadMarks;
