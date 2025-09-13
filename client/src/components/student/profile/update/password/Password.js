import React from "react";
import Header from "../../../Header";
import Sidebar from "../../../Sidebar";
import Body from "./Body";

const Password = () => {
  return (
    <div className="bg-gray-200 h-screen flex items-center justify-center">
      <div className="flex flex-col bg-white h-[90%] w-[95%] max-w-5xl rounded-2xl shadow-xl space-y-6 overflow-hidden">
        <Header />
        <div className="flex flex-1 min-h-0">
          <Sidebar />
          <div className="flex-1 overflow-y-auto">
            <Body />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Password;
