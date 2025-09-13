import React from "react";
import * as classes from "../../../utils/styles";

const Data = ({ label, value }) => {
  return (
    <div className={`${classes.adminForm3} items-center`}>
      <h1 className={classes.adminLabel}>{label}:</h1>
      <h2 className="font-normal text-base bg-gray-100 shadow-inner px-3 py-2 rounded-lg border border-gray-200">
        {value}
      </h2>
    </div>
  );
};

export default Data;
