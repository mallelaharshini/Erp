import React from "react";
import Header from "../Header";
import Sidebar from "../Sidebar";
import Body from "./Body";

const AddDepartment = () => {
  return (
    <div className="bg-[#d6d9e0] min-h-screen flex items-center justify-center p-4">
      <div className="flex flex-col bg-[#f4f6fa] w-full max-w-[1200px] h-[90%] rounded-2xl shadow-2xl space-y-6 overflow-hidden">
        <Header />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />
          <Body />
        </div>
      </div>
    </div>
  );
};

export default AddDepartment;
