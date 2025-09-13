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
    navigate("/login/studentlogin");
  };

  return (
    <div className="flex justify-between items-center bg-white shadow-md rounded-lg p-3 mx-4 my-2">
      {/* Logo Section */}
      <div className="flex items-center space-x-2">
        <img
          src="https://t4.ftcdn.net/jpg/05/23/57/61/360_F_523576164_gn6YfEv3zm2tZdR8sSzt89NmTnxdrY8d.jpg"
          alt="ERP Logo"
          className="h-8 w-8 object-cover rounded"
        />
        <h1 className="text-blue-600 font-bold text-lg">ERP</h1>
      </div>

      {/* Welcome Text */}
      <h1 className="text-gray-700 font-semibold text-base hidden sm:block">
        Welcome
      </h1>

      {/* User Info & Logout */}
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-2 p-1 hover:bg-gray-100 rounded-md transition-colors duration-200 cursor-pointer">
          <Avatar
            src={user.result.avatar}
            alt={user.result.name.charAt(0)}
            sx={{ width: 32, height: 32 }}
            className="border-2 border-blue-600"
          />
          <h1 className="text-gray-800 font-medium text-sm">
            {user.result.name.split(" ")[0]}
          </h1>
        </div>
        <LogoutIcon
          onClick={logout}
          className="text-gray-600 hover:text-red-500 hover:scale-110 transition-transform duration-200 cursor-pointer"
          fontSize="medium"
          titleAccess="Logout"
        />
      </div>
    </div>
  );
};

export default Header;
