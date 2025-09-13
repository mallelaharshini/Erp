import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Home as HomeIcon,
  AssignmentInd as AssignmentIndIcon,
  Engineering as EngineeringIcon,
  Add as AddIcon,
  Boy as BoyIcon,
  Delete as DeleteIcon,
  MenuBook as MenuBookIcon,
} from "@mui/icons-material";
import { useDispatch } from "react-redux";
import decode from "jwt-decode";

const isNotActiveStyle =
  "flex items-center px-4 py-2 my-1 gap-3 text-gray-500 hover:text-black hover:bg-gray-200 rounded transition-all duration-200";
const isActiveStyle =
  "flex items-center px-4 py-2 my-1 gap-3 text-blue-600 font-semibold bg-gray-100 rounded transition-all duration-200";

const Sidebar = () => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logout = () => {
    alert("OOPS! Your session expired. Please login again.");
    dispatch({ type: "LOGOUT" });
    navigate("/login/adminLogin");
  };

  useEffect(() => {
    const token = user?.token;
    if (token) {
      const decodedToken = decode(token);
      if (decodedToken.exp * 1000 < new Date().getTime()) logout();
    }

    // Refresh user from localStorage
    setUser(JSON.parse(localStorage.getItem("user")));
  }, [navigate]);

  const sections = [
    {
      title: "Dashboard",
      links: [
        { to: "/admin/home", icon: <HomeIcon />, label: "Dashboard" },
        { to: "/admin/profile", icon: <AssignmentIndIcon />, label: "Profile" },
      ],
    },
    {
      title: "Notices",
      links: [
        { to: "/admin/createNotice", icon: <AddIcon />, label: "Create Notice" },
      ],
    },
    {
      title: "Admin Management",
      links: [
        { to: "/admin/addadmin", icon: <AddIcon />, label: "Add Admin" },
        { to: "/admin/deleteadmin", icon: <DeleteIcon />, label: "Delete Admin" },
      ],
    },
    {
      title: "Departments",
      links: [
        { to: "/admin/adddepartment", icon: <AddIcon />, label: "Add Department" },
        { to: "/admin/deletedepartment", icon: <DeleteIcon />, label: "Delete Department" },
      ],
    },
    {
      title: "Faculty Management",
      links: [
        { to: "/admin/allfaculty", icon: <EngineeringIcon />, label: "Our Faculty" },
        { to: "/admin/addfaculty", icon: <AddIcon />, label: "Add Faculty" },
        { to: "/admin/deletefaculty", icon: <DeleteIcon />, label: "Delete Faculty" },
      ],
    },
    {
      title: "Student Management",
      links: [
        { to: "/admin/allstudent", icon: <BoyIcon />, label: "Our Students" },
        { to: "/admin/addstudent", icon: <AddIcon />, label: "Add Students" },
        { to: "/admin/deletestudent", icon: <DeleteIcon />, label: "Delete Student" },
      ],
    },
    {
      title: "Subjects",
      links: [
        { to: "/admin/allsubject", icon: <MenuBookIcon />, label: "Subjects" },
        { to: "/admin/addsubject", icon: <AddIcon />, label: "Add Subject" },
        { to: "/admin/deletesubject", icon: <DeleteIcon />, label: "Delete Subject" },
      ],
    },
  ];

  return (
    <div className="flex-[0.2] bg-white shadow-lg rounded-lg overflow-hidden">
      <div className="h-[90vh] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-white p-2">
        {sections.map((section, idx) => (
          <div key={idx} className="mb-6">
            {section.links.map((link, index) => (
              <NavLink
                key={index}
                to={link.to}
                className={({ isActive }) => (isActive ? isActiveStyle : isNotActiveStyle)}
              >
                {link.icon}
                <span className="font-normal">{link.label}</span>
              </NavLink>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
