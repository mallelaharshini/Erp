import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getTestResult } from "../../../redux/actions/studentActions";

import Header from "../Header";
import Sidebar from "../Sidebar";
import Body from "./Body";

const TestResult = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(
      getTestResult(
        user.result.department,
        user.result.year,
        user.result.section
      )
    );
  }, [dispatch, user.result.department, user.result.year, user.result.section]);

  return (
    <div className="bg-[#d6d9e0] min-h-screen flex items-center justify-center p-4">
      <div className="flex flex-col bg-[#f4f6fa] w-full max-w-[1200px] h-[90vh] rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <Header />

        {/* Main Content */}
        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar */}
          <Sidebar />

          {/* Body */}
          <div className="flex-1 overflow-auto p-6">
            <Body />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestResult;
