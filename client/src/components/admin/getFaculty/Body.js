import React, { useEffect, useState } from "react";
import EngineeringIcon from "@mui/icons-material/Engineering";
import { useDispatch, useSelector } from "react-redux";
import { getFaculty } from "../../../redux/actions/adminActions";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Spinner from "../../../utils/Spinner";
import * as classes from "../../../utils/styles";
import { SET_ERRORS } from "../../../redux/actionTypes";

const Body = () => {
  const dispatch = useDispatch();
  const [department, setDepartment] = useState("");
  const [error, setError] = useState({});
  const departments = useSelector((state) => state.admin.allDepartment);
  const [search, setSearch] = useState(false);
  const [loading, setLoading] = useState(false);
  const store = useSelector((state) => state);

  useEffect(() => {
    if (Object.keys(store.errors).length !== 0) {
      setError(store.errors);
      setLoading(false);
    }
  }, [store.errors]);

  useEffect(() => {
    dispatch({ type: SET_ERRORS, payload: {} });
  }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearch(true);
    setLoading(true);
    setError({});
    dispatch(getFaculty({ department }));
  };

  const faculties = useSelector((state) => state.admin.faculties.result);

  useEffect(() => {
    if (faculties?.length !== 0) setLoading(false);
  }, [faculties]);

  return (
    <div className="flex-[0.8] mt-3">
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-center space-x-2 text-gray-500">
          <EngineeringIcon />
          <h1 className="font-semibold text-lg">All Faculty</h1>
        </div>

        {/* Form & Data */}
        <div className="bg-white rounded-xl shadow p-6 grid grid-cols-4 gap-6 h-[30rem]">
          {/* Department Select Form */}
          <form className="flex flex-col space-y-4 col-span-1" onSubmit={handleSubmit}>
            <label className="font-medium">Department</label>
            <Select
              required
              displayEmpty
              sx={{ height: 40, width: 240 }}
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            >
              <MenuItem value="">None</MenuItem>
              {departments?.map((dp, idx) => (
                <MenuItem key={idx} value={dp.department}>
                  {dp.department}
                </MenuItem>
              ))}
            </Select>
            <button
              type="submit"
              className={`${classes.adminFormSubmitButton} w-full py-2 mt-2`}
            >
              Search
            </button>
          </form>

          {/* Faculty Table */}
          <div className="col-span-3 overflow-y-auto">
            {/* Loading & Error */}
            <div className={classes.loadingAndError}>
              {loading && <Spinner message="Loading" height={50} width={150} color="#111" messageColor="blue" />}
              {(error.noFacultyError || error.backendError) && (
                <p className="text-red-500 text-xl font-bold">
                  {error.noFacultyError || error.backendError}
                </p>
              )}
            </div>

            {/* Faculty List */}
            {search && !loading && Object.keys(error).length === 0 && faculties?.length !== 0 && (
              <div className={`${classes.adminData} mt-4`}>
                {/* Table Header */}
                <div className="grid grid-cols-12 bg-gray-100 py-2 rounded-t-lg font-semibold text-gray-700">
                  <span className="col-span-1 text-center">#</span>
                  <span className="col-span-3 text-center">Name</span>
                  <span className="col-span-2 text-center">Username</span>
                  <span className="col-span-3 text-center">Email</span>
                  <span className="col-span-3 text-center">Designation</span>
                </div>

                {/* Table Rows */}
                {faculties.map((fac, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-12 border-b border-gray-200 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <span className="col-span-1 text-center font-medium">{idx + 1}</span>
                    <span className="col-span-3 text-center">{fac.name}</span>
                    <span className="col-span-2 text-center">{fac.username}</span>
                    <span className="col-span-3 text-center">{fac.email}</span>
                    <span className="col-span-3 text-center">{fac.designation}</span>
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
