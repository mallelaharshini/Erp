import React from "react";
import { Avatar } from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logout = () => {
    dispatch({ type: "LOGOUT" });
    navigate("/login/facultylogin");
  };

  return (
    <div className="flex justify-between items-center px-6 py-3 bg-white rounded-t-2xl shadow-md">
      {/* Logo Section */}
      <div className="flex items-center space-x-2">
        <img
          src="https://t4.ftcdn.net/jpg/05/23/57/61/360_F_523576164_gn6YfEv3zm2tZdR8sSzt89NmTnxdrY8d.jpg"
          alt="ERP Logo"
          className="h-8 w-8 object-contain"
        />
        <h1 className="font-bold text-blue-600 text-lg">ERP</h1>
      </div>

      {/* Welcome Text */}
      <h1 className="text-gray-700 font-medium text-sm md:text-base">
        Welcome, {user.result.name.split(" ")[0]}
      </h1>

      {/* User Info & Logout */}
      <div className="flex items-center space-x-3">
        <Avatar
          src={user.result.avatar}
          alt={user.result.name.charAt(0)}
          sx={{ width: 32, height: 32 }}
          className="border-2 border-blue-600"
        />
        <span className="font-medium text-gray-800 hidden sm:inline">
          {user.result.name.split(" ")[0]}
        </span>
        <LogoutIcon
          onClick={logout}
          className="cursor-pointer text-gray-600 hover:text-red-500 hover:scale-110 transition-transform duration-200"
        />
      </div>
    </div>
  );
};

export default Header;
