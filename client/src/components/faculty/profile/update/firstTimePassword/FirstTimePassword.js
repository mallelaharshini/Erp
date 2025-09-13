import React from "react";
import Body from "./Body";
import Header from "../../../Header";

const FirstTimePassword = () => {
  return (
    <div className="bg-[#d6d9e0] h-screen flex items-center justify-center p-4">
      <div className="flex flex-col bg-[#f4f6fa] h-[90%] w-full max-w-5xl rounded-2xl shadow-2xl space-y-6 overflow-hidden">
        {/* Header */}
        <Header />

        {/* Body */}
        <div className="flex flex-1 w-full px-6 py-4">
          <Body />
        </div>
      </div>
    </div>
  );
};

export default FirstTimePassword;
