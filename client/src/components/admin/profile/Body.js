import React from "react";
import AssignmentIndIcon from "@mui/icons-material/AssignmentInd";
import SecurityUpdateIcon from "@mui/icons-material/SecurityUpdate";
import { Avatar } from "@mui/material";
import Data from "./Data";
import { useNavigate } from "react-router-dom";

const Body = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  return (
    <div className="flex-[0.8] mt-6 px-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2 text-gray-500">
          <AssignmentIndIcon className="text-gray-500" />
          <h1 className="text-lg font-semibold">Profile</h1>
        </div>
        <div
          onClick={() => navigate("/admin/update")}
          className="flex items-center space-x-2 cursor-pointer text-blue-600 hover:text-blue-800 transition-all"
        >
          <SecurityUpdateIcon />
          <h1 className="font-bold">Update</h1>
        </div>
      </div>

      {/* Profile Card */}
      <div className="relative bg-white rounded-xl shadow-lg p-6 pt-16">
        {/* Avatar */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <Avatar
            src={user.result.avatar}
            alt={user.result.name.charAt(0)}
            sx={{ width: 80, height: 80 }}
            className="border-2 border-blue-500"
          />
        </div>

        {/* Profile Data */}
        <div className="flex flex-col md:flex-row justify-between mt-10 gap-10">
          {/* Left Column */}
          <div className="flex flex-col space-y-6">
            <Data label="Name" value={user.result.name} />
            <Data label="Email" value={user.result.email} />
            <Data label="Username" value={user.result.username} />
            <Data label="Department" value={user.result.department} />
          </div>

          {/* Right Column */}
          <div className="flex flex-col space-y-6">
            <Data label="DOB" value={user.result.dob} />
            <Data label="Joining Year" value={user.result.joiningYear} />
            <Data label="Contact Number" value={user.result.contactNumber} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Body;
