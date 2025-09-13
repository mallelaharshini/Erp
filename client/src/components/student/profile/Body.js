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
    <div className="flex-[0.8] mt-4 px-4">
      <div className="space-y-6">
        {/* Header Section */}
        <div className="flex items-center justify-between px-4">
          <div className="flex items-center space-x-2 text-gray-600">
            <AssignmentIndIcon />
            <h1 className="text-lg font-semibold">Profile</h1>
          </div>
          <div
            onClick={() => navigate("/student/update")}
            className="flex items-center space-x-2 cursor-pointer text-blue-600 hover:text-blue-800 transition-all">
            <SecurityUpdateIcon />
            <h1 className="font-semibold">Update</h1>
          </div>
        </div>

        {/* Profile Card */}
        <div className="relative bg-white rounded-xl shadow-md w-full max-w-4xl mx-auto p-6 pt-16">
          {/* Avatar */}
          <div className="absolute left-1/2 transform -translate-x-1/2 -top-8">
            <Avatar
              src={user.result.avatar}
              sx={{ width: 80, height: 80 }}
              className="border-4 border-white shadow-lg"
            />
          </div>

          {/* Data Section */}
          <div className="overflow-y-auto max-h-[28rem] px-4">
            <div className="flex flex-col md:flex-row md:space-x-16 space-y-8 md:space-y-0">
              {/* Left Column */}
              <div className="flex-1 space-y-6">
                <Data label="Name" value={user.result.name} />
                <Data label="Email" value={user.result.email} />
                <Data label="Username" value={user.result.username} />
                <Data label="Department" value={user.result.department} />
                <Data label="Father's Name" value={user.result.fatherName} />
                <Data label="Mother's Name" value={user.result.motherName} />
              </div>

              {/* Right Column */}
              <div className="flex-1 space-y-6">
                <Data label="DOB" value={user.result.dob} />
                <Data label="Year" value={user.result.year} />
                <Data label="Contact Number" value={user.result.contactNumber} />
                <Data label="Section" value={user.result.section} />
                <Data
                  label="Father's Contact Number"
                  value={user.result.fatherContactNumber}
                />
                <Data label="Batch" value={user.result.batch} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Body;
