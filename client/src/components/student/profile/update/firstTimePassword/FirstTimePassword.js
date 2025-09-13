import React from "react";
import Header from "../../../../student/Header";
import Body from "./Body";

const FirstTimePassword = () => {
  return (
    <div className="bg-gray-200 h-screen flex items-center justify-center px-4">
      <div className="flex flex-col bg-white h-[90%] max-h-[90vh] w-full max-w-3xl rounded-2xl shadow-xl space-y-6 overflow-hidden">
        <Header />
        <div className="flex flex-1 w-full px-6 py-4">
          <Body />
        </div>
      </div>
    </div>
  );
};

export default FirstTimePassword;
