import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getNotice } from "../../redux/actions/adminActions";
import Body from "./Body";
import Header from "./Header";
import Sidebar from "./Sidebar";

const FacultyHome = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getNotice());
  }, [dispatch]);

  return (
    <div className="bg-[#d6d9e0] h-screen flex items-center justify-center p-4">
      <div className="flex flex-col bg-[#f4f6fa] h-[95%] w-full lg:w-[95%] rounded-2xl shadow-2xl space-y-6 overflow-hidden">
        {/* Header */}
        <Header />

        {/* Main Content */}
        <div className="flex flex-1 overflow-hidden">
          <Sidebar className="flex-none" />
          <Body className="flex-1 overflow-y-auto p-4" />
        </div>
      </div>
    </div>
  );
};

export default FacultyHome;
