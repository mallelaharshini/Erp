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
    navigate("/login/adminLogin");
  };

  return (
    <div className="flex items-center justify-between mx-5 my-2">
      {/* Logo */}
      <div className="flex items-center space-x-2">
        <img
          src="https://t4.ftcdn.net/jpg/05/23/57/61/360_F_523576164_gn6YfEv3zm2tZdR8sSzt89NmTnxdrY8d.jpg"
          alt="ERP Logo"
          className="h-7 w-7 object-cover"
        />
        <h1 className="font-bold text-blue-600 text-sm">ERP</h1>
      </div>

      {/* Welcome Text */}
      <h1 className="font-semibold text-black">Welcome</h1>

      {/* User Info & Logout */}
      <div className="flex items-center space-x-3">
        <Avatar
          src={user.result.avatar}
          alt={user.result.name.charAt(0)}
          sx={{ width: 28, height: 28 }}
          className="border-2 border-blue-600"
        />
        <h1 className="font-medium text-gray-700">{user.result.name.split(" ")[0]}</h1>
        <LogoutIcon
          onClick={logout}
          className="cursor-pointer text-gray-600 hover:text-red-500 hover:scale-125 transition-all duration-150"
        />
      </div>
    </div>
  );
};

export default Header;
