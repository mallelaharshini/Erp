import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import HomeIcon from "@mui/icons-material/Home";
import AssignmentIndIcon from "@mui/icons-material/AssignmentInd";
import EngineeringIcon from "@mui/icons-material/Engineering";
import AddIcon from "@mui/icons-material/Add";
import { useDispatch } from "react-redux";
import decode from "jwt-decode";

const Sidebar = () => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logout = () => {
    alert("OOPS! Your session expired. Please login again.");
    dispatch({ type: "LOGOUT" });
    navigate("/login/facultylogin");
  };

  useEffect(() => {
    const token = user?.token;
    if (token) {
      const decodedToken = decode(token);
      if (decodedToken.exp * 1000 < Date.now()) logout();
    }
    setUser(JSON.parse(localStorage.getItem("faculty")));
  }, [navigate]);

  const navLinkStyle = ({ isActive }) =>
    isActive
      ? "flex items-center px-5 gap-3 py-2 my-1 bg-blue-100 text-blue-600 rounded-lg transition-all duration-200 ease-in-out"
      : "flex items-center px-5 gap-3 py-2 my-1 text-gray-600 hover:text-blue-600 hover:bg-gray-100 rounded-lg transition-all duration-200 ease-in-out";

  return (
    <div className="flex-[0.2] bg-white rounded-l-2xl shadow-md h-full">
      <div className="space-y-6 overflow-y-auto h-[calc(100vh-2rem)] p-4 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
        {/* Dashboard Links */}
        <div className="space-y-2">
          <NavLink to="/faculty/home" className={navLinkStyle}>
            <HomeIcon />
            <span className="font-medium">Dashboard</span>
          </NavLink>
          <NavLink to="/faculty/profile" className={navLinkStyle}>
            <AssignmentIndIcon />
            <span className="font-medium">Profile</span>
          </NavLink>
        </div>

        {/* Test Links */}
        <div className="space-y-2 mt-4">
          <NavLink to="/faculty/createtest" className={navLinkStyle}>
            <AddIcon />
            <span className="font-medium">Create Test</span>
          </NavLink>
          <NavLink to="/faculty/uploadmarks" className={navLinkStyle}>
            <AddIcon />
            <span className="font-medium">Upload Marks</span>
          </NavLink>
        </div>

        {/* Attendance Links */}
        <div className="space-y-2 mt-4">
          <NavLink to="/faculty/markattendance" className={navLinkStyle}>
            <EngineeringIcon />
            <span className="font-medium">Mark Attendance</span>
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
