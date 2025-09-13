import React from "react";
import Header from "../Header";
import Sidebar from "../Sidebar";
import Body from "./Body";

const CreateNotice = () => {
  return (
    <div className="bg-[#d6d9e0] min-h-screen flex items-center justify-center p-4">
      <div className="flex flex-col bg-[#f4f6fa] h-[95%] w-full max-w-[1200px] rounded-2xl shadow-2xl space-y-6 overflow-hidden">
        {/* Header */}
        <Header />

        {/* Main content: Sidebar + Body */}
        <div className="flex flex-1 overflow-hidden">
          <Sidebar className="flex-shrink-0" />
          <div className="flex-1 overflow-y-auto p-4">
            <Body />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateNotice;
