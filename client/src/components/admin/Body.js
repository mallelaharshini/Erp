import React, { useState } from "react";
import HomeIcon from "@mui/icons-material/Home";
import Calendar from "react-calendar";
import EngineeringIcon from "@mui/icons-material/Engineering";
import BoyIcon from "@mui/icons-material/Boy";
import SupervisorAccountIcon from "@mui/icons-material/SupervisorAccount";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import ReplyIcon from "@mui/icons-material/Reply";
import "react-calendar/dist/Calendar.css";
import { useSelector } from "react-redux";
import Notice from "../notices/Notice";
import ShowNotice from "../notices/ShowNotice";

const Body = () => {
  const [open, setOpen] = useState(false);
  const [openNotice, setOpenNotice] = useState({});
  const [value, onChange] = useState(new Date());

  const notices = useSelector((state) => state.admin.notices.result);
  const students = useSelector((state) => state.admin.allStudent);
  const faculties = useSelector((state) => state.admin.allFaculty);
  const admins = useSelector((state) => state.admin.allAdmin);
  const departments = useSelector((state) => state.admin.allDepartment);

  return (
    <div className="flex-1 mt-3 flex flex-col space-y-6 overflow-hidden">
      {/* Dashboard Header */}
      <div className="flex items-center space-x-2 text-gray-400">
        <HomeIcon />
        <h1 className="text-lg font-semibold">Dashboard</h1>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-4 bg-white rounded-xl shadow-lg p-6">
        {[
          { icon: <EngineeringIcon sx={{ fontSize: 40 }} />, label: "Faculty", count: faculties?.length },
          { icon: <BoyIcon sx={{ fontSize: 40 }} />, label: "Student", count: students?.length },
          { icon: <SupervisorAccountIcon sx={{ fontSize: 40 }} />, label: "Admin", count: admins?.length },
          { icon: <MenuBookIcon sx={{ fontSize: 40 }} />, label: "Department", count: departments?.length },
        ].map((item, idx) => (
          <div
            key={idx}
            className={`flex items-center space-x-4 p-4 rounded-lg ${
              idx !== 3 ? "border-r-2 border-gray-200" : ""
            }`}
          >
            <div className="bg-orange-300 rounded-full p-2">{item.icon}</div>
            <div className="flex flex-col">
              <h1 className="text-gray-600">{item.label}</h1>
              <h2 className="text-2xl font-bold">{item.count}</h2>
            </div>
          </div>
        ))}
      </div>

      {/* Calendar & Notices */}
      <div className="flex space-x-4 overflow-hidden">
        {/* Calendar */}
        <div className="w-2/6 bg-white rounded-xl shadow-lg p-4">
          <Calendar onChange={onChange} value={value} />
        </div>

        {/* Notices */}
        <div className="flex-1 bg-white rounded-xl shadow-lg flex flex-col overflow-hidden">
          {/* Notices Header */}
          <div className="flex items-center justify-between px-4 py-2 border-b border-gray-200">
            {open && (
              <ReplyIcon
                onClick={() => setOpen(false)}
                className="cursor-pointer"
              />
            )}
            <h1 className="text-center font-bold text-xl flex-1">
              Notices
            </h1>
          </div>

          {/* Notices List / Detail */}
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
            {!open
              ? notices?.map((notice, idx) => (
                  <div
                    key={idx}
                    onClick={() => {
                      setOpen(true);
                      setOpenNotice(notice);
                    }}
                    className="cursor-pointer hover:bg-gray-100 rounded-lg transition"
                  >
                    <Notice idx={idx} notice={notice} notFor="" />
                  </div>
                ))
              : <ShowNotice notice={openNotice} />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Body;
