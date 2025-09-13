import React from "react";
import Body from "./Body";
import Header from "../Header";
import Sidebar from "../Sidebar";

const Profile = () => {
  return (
    <div className="bg-gray-200 min-h-screen flex items-center justify-center px-4 py-6">
      <div className="flex flex-col bg-white w-full max-w-6xl h-[90vh] rounded-2xl shadow-lg space-y-6 overflow-hidden">
        <Header />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />
          <Body />
        </div>
      </div>
    </div>
  );
};

export default Profile;
