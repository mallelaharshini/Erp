import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getAllDepartment } from "../../../redux/actions/adminActions";
import Header from "../Header";
import Sidebar from "../Sidebar";
import Body from "./Body";

const DeleteSubject = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getAllDepartment());
  }, [dispatch]);

  return (
    <div className="bg-[#d6d9e0] h-screen flex items-center justify-center p-4">
      <div className="flex flex-col bg-[#f4f6fa] h-[90%] w-full max-w-[1400px] rounded-2xl shadow-2xl space-y-6 overflow-hidden">
        {/* Header */}
        <Header />

        {/* Main Content */}
        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar */}
          <div className="flex-[0.2] h-full overflow-y-auto">
            <Sidebar />
          </div>

          {/* Body */}
          <div className="flex-[0.8] h-full overflow-y-auto p-4">
            <Body />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteSubject;
