import React, { useState } from "react";
import HomeIcon from "@mui/icons-material/Home";
import Calendar from "react-calendar";
import EngineeringIcon from "@mui/icons-material/Engineering";
import BoyIcon from "@mui/icons-material/Boy";
import SupervisorAccountIcon from "@mui/icons-material/SupervisorAccount";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import "react-calendar/dist/Calendar.css";
import ShowNotice from "../notices/ShowNotice";
import { useSelector } from "react-redux";
import ReplyIcon from "@mui/icons-material/Reply";
import Notice from "../notices/Notice";

const Body = () => {
  const [open, setOpen] = useState(false);
  const [openNotice, setOpenNotice] = useState({});
  const notices = useSelector((state) => state.admin.notices.result);
  const testResult = useSelector((state) => state.student.testResult.result);
  const attendance = useSelector((state) => state.student.attendance.result);
  const user = JSON.parse(localStorage.getItem("user"));
  const subjects = useSelector((state) => state.admin.subjects.result);

  let totalAttendance = 0;
  attendance?.forEach((att) => (totalAttendance += att.attended));

  const [value, onChange] = useState(new Date());

  return (
    <div className="flex-[0.8] mt-3 px-4 md:px-8">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center space-x-2 text-gray-600 border-b border-gray-200 pb-2">
          <HomeIcon />
          <h1 className="font-semibold text-lg">Dashboard</h1>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: <EngineeringIcon className="rounded-full p-2 bg-orange-300" sx={{ fontSize: 40 }} />, title: "Subjects", value: subjects?.length },
            { icon: <BoyIcon className="rounded-full p-2 bg-orange-300" sx={{ fontSize: 40 }} />, title: "Test", value: testResult?.length },
            { icon: <SupervisorAccountIcon className="rounded-full p-2 bg-orange-300" sx={{ fontSize: 40 }} />, title: "Attendance", value: totalAttendance },
            { icon: <MenuBookIcon className="rounded-full p-2 bg-orange-300" sx={{ fontSize: 40 }} />, title: "Year", value: user.result.year },
          ].map((item, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 p-4 flex items-center space-x-4">
              {item.icon}
              <div>
                <h2 className="text-gray-600">{item.title}</h2>
                <p className="text-2xl font-bold">{item.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Calendar and Notices */}
        <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
          {/* Calendar */}
          <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition-shadow duration-300 md:w-1/3">
            <Calendar onChange={onChange} value={value} />
          </div>

          {/* Notices */}
          <div className="bg-white rounded-xl shadow-md flex flex-col p-4 hover:shadow-lg transition-shadow duration-300 md:w-2/3">
            <div className="flex items-center mb-4">
              {open && (
                <ReplyIcon
                  onClick={() => setOpen(false)}
                  className="cursor-pointer hover:text-red-500 transition-colors duration-200"
                />
              )}
              <h2 className="text-xl font-bold w-full text-center">Notices</h2>
            </div>
            <div className="space-y-3 overflow-y-auto h-[12rem] scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100">
              {!open ? (
                notices?.map((notice, idx) => (
                  <div
                    key={idx}
                    role="button"
                    tabIndex="0"
                    onClick={() => {
                      setOpen(true);
                      setOpenNotice(notice);
                    }}
                    className="cursor-pointer hover:bg-gray-100 transition-colors duration-200 p-2 rounded-md"
                  >
                    <Notice idx={idx} notice={notice} notFor="faculty" />
                  </div>
                ))
              ) : (
                <ShowNotice notice={openNotice} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Body;
