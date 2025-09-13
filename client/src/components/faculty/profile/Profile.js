import React from "react";
import Body from "./Body";
import Header from "../Header";
import Sidebar from "../Sidebar";

const Profile = () => {
  return (
    <div className="bg-gray-200 min-h-screen flex items-center justify-center p-4">
      <div className="flex flex-col bg-white h-[90%] w-full max-w-6xl rounded-2xl shadow-2xl space-y-6 overflow-hidden">
        {/* Header */}
        <Header />

        {/* Main Content */}
        <div className="flex flex-1">
          {/* Sidebar */}
          <div className="flex-[0.2] border-r border-gray-300">
            <Sidebar />
          </div>

          {/* Body */}
          <div className="flex-[0.8] overflow-y-auto p-6">
            <Body />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
