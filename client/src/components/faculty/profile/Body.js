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
    <div className="flex-1 mt-6 px-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2 text-gray-500">
          <AssignmentIndIcon />
          <h1 className="text-lg font-medium">Profile</h1>
        </div>
        <div
          onClick={() => navigate("/faculty/update")}
          className="flex items-center space-x-2 cursor-pointer hover:text-blue-600 transition-colors">
          <SecurityUpdateIcon />
          <h1 className="font-semibold text-blue-600">Update</h1>
        </div>
      </div>

      {/* Profile Card */}
      <div className="relative bg-white rounded-xl shadow-lg p-10 pt-16">
        {/* Avatar */}
        <div className="absolute left-1/2 transform -translate-x-1/2 -top-10">
          <Avatar
            src={user.result.avatar}
            alt={user.result.name}
            sx={{ width: 80, height: 80 }}
            className="border-2 border-blue-500"
          />
        </div>

        {/* Profile Details */}
        <div className="flex flex-col md:flex-row md:justify-between mt-10 gap-10">
          <div className="flex flex-col space-y-6">
            <Data label="Name" value={user.result.name} />
            <Data label="Email" value={user.result.email} />
            <Data label="Username" value={user.result.username} />
            <Data label="Department" value={user.result.department} />
          </div>
          <div className="flex flex-col space-y-6">
            <Data label="DOB" value={user.result.dob} />
            <Data label="Joining Year" value={user.result.joiningYear} />
            <Data label="Contact Number" value={user.result.contactNumber} />
            <Data label="Designation" value={user.result.designation} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Body;
