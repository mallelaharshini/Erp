import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getAllDepartment } from "../../../redux/actions/adminActions";
import Header from "../Header";
import Sidebar from "../Sidebar";
import Body from "./Body";

const GetSubject = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getAllDepartment());
  }, [dispatch]);

  return (
    <div className="bg-[#d6d9e0] min-h-screen flex justify-center items-start py-6">
      <div className="flex flex-col bg-[#f4f6fa] w-full max-w-[1200px] h-[95%] rounded-2xl shadow-2xl space-y-6 overflow-hidden">
        {/* Header */}
        <Header />

        {/* Main Content */}
        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar */}
          <Sidebar />

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6">
            <Body />
          </div>
        </div>
      </div>
    </div>
  );
};

export default GetSubject;
