import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getAttendance } from "../../../redux/actions/studentActions";

import Header from "../Header";
import Sidebar from "../Sidebar";
import Body from "./Body";

const Attendance = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(
      getAttendance(
        user.result.department,
        user.result.year,
        user.result.section
      )
    );
  }, [dispatch]);

  return (
    <div className="bg-gray-200 min-h-screen flex items-center justify-center px-4 py-6">
      <div className="flex flex-col bg-white h-[90vh] max-w-[1200px] w-full rounded-2xl shadow-lg space-y-6 overflow-hidden">
        <Header />
        <div className="flex flex-1 overflow-hidden rounded-xl">
          <Sidebar />
          <Body />
        </div>
      </div>
    </div>
  );
};

export default Attendance;
