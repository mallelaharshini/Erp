import React, { useEffect, useState } from "react";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import { useDispatch, useSelector } from "react-redux";
import Spinner from "../../../utils/Spinner";
import { SET_ERRORS } from "../../../redux/actionTypes";
import * as classes from "../../../utils/styles";

const Body = () => {
  const dispatch = useDispatch();
  const [error, setError] = useState({});
  const testResult = useSelector((state) => state.student.testResult.result);
  const [loading, setLoading] = useState(false);
  const store = useSelector((state) => state);

  useEffect(() => {
    if (Object.keys(store.errors).length !== 0) {
      setError(store.errors);
      setLoading(false);
    }
  }, [store.errors]);

  useEffect(() => {
    if (testResult?.length) setLoading(false);
  }, [testResult]);

  useEffect(() => {
    dispatch({ type: SET_ERRORS, payload: {} });
  }, [dispatch]);

  return (
    <div className="flex-[0.8] mt-3">
      <div className="space-y-5">
        <div className="flex items-center text-gray-500 space-x-2 text-lg font-medium">
          <MenuBookIcon className="text-blue-600" />
          <h1>All Subjects & Tests</h1>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 h-[29.5rem] overflow-y-auto">
          <div className={classes.loadingAndError}>
            {loading && (
              <Spinner
                message="Loading"
                height={50}
                width={150}
                color="#111111"
                messageColor="blue"
              />
            )}
            {error.noSubjectError && (
              <p className="text-red-500 text-xl font-semibold">
                {error.noSubjectError}
              </p>
            )}
          </div>

          {!loading && Object.keys(error).length === 0 && testResult?.length > 0 && (
            <div className="space-y-2">
              <div className="grid grid-cols-8 bg-gray-100 text-gray-600 font-semibold rounded-md p-2">
                <h1 className="col-span-1">Sr no.</h1>
                <h1 className="col-span-1">Subject Code</h1>
                <h1 className="col-span-2">Subject Name</h1>
                <h1 className="col-span-2">Test</h1>
                <h1 className="col-span-1">Marks Obtained</h1>
                <h1 className="col-span-1">Total Marks</h1>
              </div>

              {testResult.map((res, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-8 p-2 hover:bg-gray-50 rounded transition-all duration-150">
                  <h1 className="col-span-1">{idx + 1}</h1>
                  <h1 className="col-span-1">{res.subjectCode}</h1>
                  <h1 className="col-span-2">{res.subjectName}</h1>
                  <h1 className="col-span-2">{res.test}</h1>
                  <h1 className="col-span-1">{res.marks}</h1>
                  <h1 className="col-span-1">{res.totalMarks}</h1>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Body;
