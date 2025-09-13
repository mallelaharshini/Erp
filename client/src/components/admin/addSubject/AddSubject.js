import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getAllDepartment } from "../../../redux/actions/adminActions";
import Header from "../Header";
import Sidebar from "../Sidebar";
import Body from "./Body";

const AddSubject = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getAllDepartment());
  }, [dispatch]);

  return (
    <div className="bg-gray-200 min-h-screen flex items-center justify-center p-4">
      <div className="flex flex-col bg-white h-[90vh] w-full max-w-[1200px] rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <Header />

        {/* Main content: Sidebar + Body */}
        <div className="flex flex-1 overflow-hidden">
          <Sidebar className="flex-shrink-0" />
          <div className="flex-1 overflow-auto p-4">
            <Body />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddSubject;
