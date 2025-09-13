import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import HomeIcon from "@mui/icons-material/Home";
import AssignmentIndIcon from "@mui/icons-material/AssignmentInd";
import EngineeringIcon from "@mui/icons-material/Engineering";
import AddIcon from "@mui/icons-material/Add";
import { useDispatch } from "react-redux";
import decode from "jwt-decode";

const isNotActiveStyle =
  "flex items-center px-5 gap-3 text-gray-600 hover:text-blue-600 hover:bg-gray-100 transition-all duration-200 ease-in-out rounded-lg py-2 my-1";
const isActiveStyle =
  "flex items-center px-5 gap-3 text-blue-600 bg-gray-100 transition-all duration-200 ease-in-out rounded-lg py-2 my-1";

const Sidebar = () => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logout = () => {
    alert("OOPS! Your session expired. Please login again.");
    dispatch({ type: "LOGOUT" });
    navigate("/login/studentlogin");
  };

  useEffect(() => {
    const token = user?.token;
    if (token) {
      const decodedToken = decode(token);
      if (decodedToken.exp * 1000 < new Date().getTime()) logout();
    }
    // Update user from localStorage if changed elsewhere
    setUser(JSON.parse(localStorage.getItem("user")));
  }, [navigate]);

  return (
    <div className="flex-[0.2] bg-white shadow-md rounded-lg p-4">
      <div className="space-y-6 overflow-y-auto scrollbar-thin scrollbar-track-white scrollbar-thumb-gray-300 h-[33rem]">
        {/* Main Navigation */}
        <div>
          <NavLink
            to="/student/home"
            className={({ isActive }) =>
              isActive ? isActiveStyle : isNotActiveStyle
            }
          >
            <HomeIcon />
            <span className="font-medium">Dashboard</span>
          </NavLink>

          <NavLink
            to="/student/profile"
            className={({ isActive }) =>
              isActive ? isActiveStyle : isNotActiveStyle
            }
          >
            <AssignmentIndIcon />
            <span className="font-medium">Profile</span>
          </NavLink>
        </div>

        {/* Academic Section */}
        <div>
          <NavLink
            to="/student/testresult"
            className={({ isActive }) =>
              isActive ? isActiveStyle : isNotActiveStyle
            }
          >
            <AddIcon />
            <span className="font-medium">Test Results</span>
          </NavLink>

          <NavLink
            to="/student/attendance"
            className={({ isActive }) =>
              isActive ? isActiveStyle : isNotActiveStyle
            }
          >
            <AddIcon />
            <span className="font-medium">Attendance</span>
          </NavLink>
        </div>

        {/* Additional Links */}
        <div>
          <NavLink
            to="/student/subjectlist"
            className={({ isActive }) =>
              isActive ? isActiveStyle : isNotActiveStyle
            }
          >
            <EngineeringIcon />
            <span className="font-medium">Subject List</span>
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
