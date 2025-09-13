import React, { useState } from "react";
import HomeIcon from "@mui/icons-material/Home";
import Calendar from "react-calendar";
import EngineeringIcon from "@mui/icons-material/Engineering";
import BoyIcon from "@mui/icons-material/Boy";
import SupervisorAccountIcon from "@mui/icons-material/SupervisorAccount";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import "react-calendar/dist/Calendar.css";
import { useSelector } from "react-redux";
import Notice from "../notices/Notice";
import ReplyIcon from "@mui/icons-material/Reply";
import ShowNotice from "../notices/ShowNotice";

const Body = () => {
  const [value, onChange] = useState(new Date());
  const [open, setOpen] = useState(false);
  const [openNotice, setOpenNotice] = useState({});
  const notices = useSelector((state) => state.admin.notices.result);

  return (
    <div className="flex-1 mt-4 p-4 overflow-hidden">
      {/* Header */}
      <div className="flex items-center text-gray-500 space-x-2 mb-4">
        <HomeIcon />
        <h1 className="text-lg font-semibold">Dashboard</h1>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
        {[
          { icon: EngineeringIcon, label: "Class", value: 12 },
          { icon: BoyIcon, label: "Student", value: 10 },
          { icon: SupervisorAccountIcon, label: "Subject", value: 5 },
          { icon: MenuBookIcon, label: "Test", value: 3 },
        ].map(({ icon: Icon, label, value }, idx) => (
          <div
            key={idx}
            className="flex items-center p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow"
          >
            <Icon
              className="p-2 rounded-full bg-orange-300 text-white"
              sx={{ fontSize: 40 }}
            />
            <div className="ml-4">
              <h2 className="text-gray-500">{label}</h2>
              <h1 className="text-2xl font-bold">{value}</h1>
            </div>
          </div>
        ))}
      </div>

      {/* Calendar & Notices */}
      <div className="flex flex-col lg:flex-row gap-4 h-[30rem]">
        {/* Calendar */}
        <div className="w-full lg:w-1/3 bg-white rounded-xl shadow-md p-4">
          <Calendar onChange={onChange} value={value} />
        </div>

        {/* Notices */}
        <div className="flex-1 bg-white rounded-xl shadow-md flex flex-col">
          <div className="flex items-center justify-between px-4 py-2 border-b">
            {open && (
              <ReplyIcon
                onClick={() => setOpen(false)}
                className="cursor-pointer text-gray-500"
              />
            )}
            <h1 className="font-bold text-xl text-center flex-1">
              Notices
            </h1>
          </div>
          <div className="p-4 overflow-y-auto flex-1 space-y-3">
            {!open
              ? notices?.map((notice, idx) => (
                  <div
                    key={idx}
                    onClick={() => {
                      setOpen(true);
                      setOpenNotice(notice);
                    }}
                    className="cursor-pointer hover:bg-gray-100 rounded-md transition-colors"
                  >
                    <Notice idx={idx} notice={notice} notFor="student" />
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
