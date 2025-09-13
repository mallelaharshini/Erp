import React, { useEffect, useState } from "react";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import { useDispatch, useSelector } from "react-redux";
import { getSubject } from "../../../redux/actions/adminActions";
import { MenuItem, Select } from "@mui/material";
import Spinner from "../../../utils/Spinner";
import { SET_ERRORS } from "../../../redux/actionTypes";

const Body = () => {
  const dispatch = useDispatch();
  const [error, setError] = useState({});
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState(false);
  const [value, setValue] = useState({ department: "", year: "" });

  const departments = useSelector((state) => state.admin.allDepartment);
  const subjects = useSelector((state) => state.admin.subjects.result);
  const store = useSelector((state) => state);

  useEffect(() => {
    if (Object.keys(store.errors).length !== 0) {
      setError(store.errors);
      setLoading(false);
    }
  }, [store.errors]);

  useEffect(() => {
    if (subjects?.length !== 0) setLoading(false);
  }, [subjects]);

  useEffect(() => {
    dispatch({ type: SET_ERRORS, payload: {} });
  }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearch(true);
    setLoading(true);
    setError({});
    dispatch(getSubject(value));
  };

  return (
    <div className="flex-1 mt-6 px-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center space-x-2 text-gray-400">
          <MenuBookIcon />
          <h1 className="text-lg font-semibold">All Subjects</h1>
        </div>

        {/* Main Container */}
        <div className="bg-white rounded-xl shadow p-6 grid grid-cols-1 md:grid-cols-4 gap-6 h-[32rem]">
          {/* Search Form */}
          <form
            className="flex flex-col space-y-4 md:col-span-1"
            onSubmit={handleSubmit}
          >
            <label>Department</label>
            <Select
              required
              displayEmpty
              value={value.department}
              onChange={(e) =>
                setValue({ ...value, department: e.target.value })
              }
              sx={{ height: 36, width: "100%" }}
            >
              <MenuItem value="">None</MenuItem>
              {departments?.map((dp, idx) => (
                <MenuItem key={idx} value={dp.department}>
                  {dp.department}
                </MenuItem>
              ))}
            </Select>

            <label>Year</label>
            <Select
              required
              displayEmpty
              value={value.year}
              onChange={(e) => setValue({ ...value, year: e.target.value })}
              sx={{ height: 36, width: "100%" }}
            >
              <MenuItem value="">None</MenuItem>
              {[1, 2, 3, 4].map((y) => (
                <MenuItem key={y} value={y}>
                  {y}
                </MenuItem>
              ))}
            </Select>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition-all duration-200"
            >
              Search
            </button>
          </form>

          {/* Subjects List */}
          <div className="md:col-span-3 flex flex-col overflow-y-auto">
            {/* Loading & Error */}
            {loading && (
              <div className="flex justify-center mt-4">
                <Spinner message="Loading" height={50} width={150} color="#111" messageColor="blue" />
              </div>
            )}
            {(error.noSubjectError || error.backendError) && (
              <p className="text-red-500 font-bold text-center mt-4 text-lg">
                {error.noSubjectError || error.backendError}
              </p>
            )}

            {/* Subjects Table */}
            {search && !loading && !Object.keys(error).length && subjects?.length > 0 && (
              <div className="mt-4 w-full border rounded-lg overflow-hidden">
                {/* Header */}
                <div className="grid grid-cols-7 bg-gray-100 p-2 font-semibold text-gray-700">
                  <span className="col-span-1 text-center">Sr no.</span>
                  <span className="col-span-2 text-center">Subject Code</span>
                  <span className="col-span-3 text-center">Subject Name</span>
                  <span className="col-span-1 text-center">Total Lectures</span>
                </div>
                {/* Body */}
                {subjects.map((sub, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-7 p-2 border-b hover:bg-gray-50 transition-all"
                  >
                    <span className="col-span-1 text-center">{idx + 1}</span>
                    <span className="col-span-2 text-center">{sub.subjectCode}</span>
                    <span className="col-span-3 text-center">{sub.subjectName}</span>
                    <span className="col-span-1 text-center">{sub.totalLectures}</span>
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
