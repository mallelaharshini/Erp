import React, { useEffect } from "react";
import Body from "./Body";
import Header from "../../Header";
import Sidebar from "../../Sidebar";
import { useDispatch } from "react-redux";
import { getAllDepartment } from "../../../../redux/actions/adminActions";

const Update = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getAllDepartment());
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

export default Update;
