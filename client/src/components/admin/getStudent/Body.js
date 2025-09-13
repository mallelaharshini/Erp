import React, { useEffect, useState } from "react";
import BoyIcon from "@mui/icons-material/Boy";
import { useDispatch, useSelector } from "react-redux";
import { getStudent } from "../../../redux/actions/adminActions";
import { MenuItem, Select } from "@mui/material";
import Spinner from "../../../utils/Spinner";
import * as classes from "../../../utils/styles";
import { SET_ERRORS } from "../../../redux/actionTypes";

const Body = () => {
  const dispatch = useDispatch();
  const [error, setError] = useState({});
  const departments = useSelector((state) => state.admin.allDepartment);
  const [loading, setLoading] = useState(false);
  const store = useSelector((state) => state);
  const [value, setValue] = useState({ department: "", year: "" });
  const [search, setSearch] = useState(false);

  useEffect(() => {
    if (Object.keys(store.errors).length !== 0) {
      setError(store.errors);
      setLoading(false);
    }
  }, [store.errors]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearch(true);
    setLoading(true);
    setError({});
    dispatch(getStudent(value));
  };

  const students = useSelector((state) => state.admin.students.result);

  useEffect(() => {
    if (students?.length !== 0) setLoading(false);
  }, [students]);

  useEffect(() => {
    dispatch({ type: SET_ERRORS, payload: {} });
  }, [dispatch]);

  return (
    <div className="flex-1 mt-4 px-6">
      <div className="space-y-6">
        <div className="flex items-center text-gray-500 space-x-2">
          <BoyIcon className="text-blue-600" />
          <h1 className="text-xl font-semibold">All Students</h1>
        </div>

        <div className="bg-white rounded-xl shadow-lg grid grid-cols-4 gap-6 p-6 min-h-[28rem]">
          {/* Filter Form */}
          <form
            className="flex flex-col space-y-4 col-span-1"
            onSubmit={handleSubmit}
          >
            <label className="font-medium">Department</label>
            <Select
              required
              displayEmpty
              sx={{ height: 36, width: "100%" }}
              value={value.department}
              onChange={(e) =>
                setValue({ ...value, department: e.target.value })
              }
            >
              <MenuItem value="">None</MenuItem>
              {departments?.map((dp, idx) => (
                <MenuItem key={idx} value={dp.department}>
                  {dp.department}
                </MenuItem>
              ))}
            </Select>

            <label className="font-medium">Year</label>
            <Select
              required
              displayEmpty
              sx={{ height: 36, width: "100%" }}
              value={value.year}
              onChange={(e) => setValue({ ...value, year: e.target.value })}
            >
              <MenuItem value="">None</MenuItem>
              <MenuItem value="1">1</MenuItem>
              <MenuItem value="2">2</MenuItem>
              <MenuItem value="3">3</MenuItem>
              <MenuItem value="4">4</MenuItem>
            </Select>

            <button
              type="submit"
              className={`${classes.adminFormSubmitButton} w-full`}
            >
              Search
            </button>
          </form>

          {/* Student Data */}
          <div className="col-span-3">
            <div className="flex justify-center items-center h-24">
              {loading && (
                <Spinner
                  message="Loading"
                  height={50}
                  width={150}
                  color="#111111"
                  messageColor="blue"
                />
              )}
              {(error.noStudentError || error.backendError) && (
                <p className="text-red-500 text-lg font-semibold">
                  {error.noStudentError || error.backendError}
                </p>
              )}
            </div>

            {search &&
              !loading &&
              Object.keys(error).length === 0 &&
              students?.length !== 0 && (
                <div className="overflow-x-auto mt-4">
                  <div className="grid grid-cols-10 bg-gray-100 p-2 rounded-t-lg font-semibold text-gray-700">
                    <span className="col-span-1 text-center">Sr no.</span>
                    <span className="col-span-2 text-center">Name</span>
                    <span className="col-span-2 text-center">Username</span>
                    <span className="col-span-2 text-center">Email</span>
                    <span className="col-span-1 text-center">Section</span>
                    <span className="col-span-2 text-center">Batch</span>
                  </div>

                  {students.map((stu, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-10 p-2 border-b border-gray-200 hover:bg-gray-50"
                    >
                      <span className="col-span-1 text-center">{idx + 1}</span>
                      <span className="col-span-2 text-center">{stu.name}</span>
                      <span className="col-span-2 text-center">{stu.username}</span>
                      <span className="col-span-2 text-center">{stu.email}</span>
                      <span className="col-span-1 text-center">{stu.section}</span>
                      <span className="col-span-2 text-center">{stu.batch}</span>
                    </div>
                  ))}
                </div>
              )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Body;
