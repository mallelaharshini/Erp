import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getAllDepartment } from "../../../redux/actions/adminActions";
import Header from "../Header";
import Sidebar from "../Sidebar";
import Body from "./Body";

const AddStudent = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getAllDepartment());
  }, [dispatch]);

  return (
    <div className="bg-gray-200 h-screen flex items-center justify-center p-4">
      <div className="flex flex-col bg-white h-[95%] w-full max-w-[1400px] rounded-2xl shadow-xl space-y-6 overflow-hidden">
        {/* Header */}
        <Header />

        {/* Main content with Sidebar and Body */}
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />
          <div className="flex-1 overflow-y-auto p-4">
            <Body />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddStudent;
