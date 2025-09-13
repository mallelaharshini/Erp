import React from "react";

const Data = ({ label, value }) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center space-y-1 md:space-y-0 md:space-x-4">
      <h1 className="text-gray-600 font-semibold min-w-[120px]">{label}:</h1>
      <div className="bg-gray-50 text-gray-800 font-normal px-3 py-1 rounded-lg shadow-sm border border-gray-200 w-full md:w-auto">
        {value}
      </div>
    </div>
  );
};

export default Data;
