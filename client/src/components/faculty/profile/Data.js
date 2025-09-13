import React from "react";

const Data = ({ label, value }) => {
  return (
    <div className="flex flex-col space-y-1">
      <h1 className="text-gray-500 font-medium">{label}:</h1>
      <div className="text-gray-800 font-normal text-lg bg-gray-100 shadow-sm px-3 py-2 rounded-lg">
        {value}
      </div>
    </div>
  );
};

export default Data;
