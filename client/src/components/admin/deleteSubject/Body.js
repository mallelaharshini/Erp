import React, { useEffect, useState } from "react";
import DeleteIcon from "@mui/icons-material/Delete";
import { useDispatch, useSelector } from "react-redux";
import { getSubject, deleteSubject } from "../../../redux/actions/adminActions";
import { MenuItem, Select } from "@mui/material";
import Spinner from "../../../utils/Spinner";
import * as classes from "../../../utils/styles";
import { DELETE_SUBJECT, SET_ERRORS } from "../../../redux/actionTypes";

const Body = () => {
  const dispatch = useDispatch();
  const departments = useSelector((state) => state.admin.allDepartment);
  const [error, setError] = useState({});
  const [loading, setLoading] = useState(false);
  const store = useSelector((state) => state);
  const [checkedValue, setCheckedValue] = useState([]);
  const [value, setValue] = useState({ department: "", year: "" });
  const [search, setSearch] = useState(false);

  useEffect(() => {
    if (Object.keys(store.errors).length !== 0) {
      setError(store.errors);
      setLoading(false);
    }
  }, [store.errors]);

  const handleInputChange = (e) => {
    const tempCheck = [...checkedValue];
    const index = tempCheck.indexOf(e.target.value);
    if (e.target.checked) {
      if (index === -1) tempCheck.push(e.target.value);
    } else {
      if (index !== -1) tempCheck.splice(index, 1);
    }
    setCheckedValue(tempCheck);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearch(true);
    setLoading(true);
    setError({});
    dispatch(getSubject(value));
  };

  const subjects = useSelector((state) => state.admin.subjects.result);

  const dltSubject = () => {
    setError({});
    setLoading(true);
    dispatch(deleteSubject(checkedValue));
  };

  useEffect(() => {
    if (store.admin.subjectDeleted) {
      setValue({ department: "", year: "" });
      setSearch(false);
      setLoading(false);
      setCheckedValue([]);
      dispatch({ type: DELETE_SUBJECT, payload: false });
    }
  }, [store.admin.subjectDeleted, dispatch]);

  useEffect(() => {
    if (subjects?.length !== 0) setLoading(false);
  }, [subjects]);

  useEffect(() => {
    dispatch({ type: SET_ERRORS, payload: {} });
  }, [dispatch]);

  return (
    <div className="flex-[0.8] mt-3">
      <div className="space-y-5">
        <div className="flex items-center space-x-2 text-gray-400">
          <DeleteIcon />
          <h1>Delete Subject</h1>
        </div>

        <div className="mr-10 bg-white grid grid-cols-4 rounded-xl pt-6 pl-6 h-[29.5rem]">
          {/* Filter Form */}
          <form className="flex flex-col space-y-4 col-span-1" onSubmit={handleSubmit}>
            <label htmlFor="department">Department</label>
            <Select
              required
              displayEmpty
              sx={{ height: 36, width: 224 }}
              inputProps={{ "aria-label": "Department" }}
              value={value.department}
              onChange={(e) => setValue({ ...value, department: e.target.value })}>
              <MenuItem value="">None</MenuItem>
              {departments?.map((dp, idx) => (
                <MenuItem key={idx} value={dp.department}>{dp.department}</MenuItem>
              ))}
            </Select>

            <label htmlFor="year">Year</label>
            <Select
              required
              displayEmpty
              sx={{ height: 36, width: 224 }}
              inputProps={{ "aria-label": "Year" }}
              value={value.year}
              onChange={(e) => setValue({ ...value, year: e.target.value })}>
              <MenuItem value="">None</MenuItem>
              <MenuItem value="1">1</MenuItem>
              <MenuItem value="2">2</MenuItem>
              <MenuItem value="3">3</MenuItem>
              <MenuItem value="4">4</MenuItem>
            </Select>

            <button
              type="submit"
              className={`${classes.adminFormSubmitButton} w-56`}
            >
              Search
            </button>
          </form>

          {/* Subject List */}
          <div className="col-span-3 mr-6 flex flex-col">
            <div className={`${classes.loadingAndError} mb-4`}>
              {loading && <Spinner message="Loading" height={50} width={150} color="#111111" messageColor="blue" />}
              {(error.noSubjectError || error.backendError) && (
                <p className="text-red-500 text-lg font-bold">
                  {error.noSubjectError || error.backendError}
                </p>
              )}
            </div>

            {search && !loading && Object.keys(error).length === 0 && subjects?.length !== 0 && (
              <div className={`${classes.adminData} overflow-y-auto max-h-[20rem]`}>
                <div className="grid grid-cols-8 bg-gray-100 rounded-t-lg p-2 font-semibold text-gray-700">
                  <span className="col-span-1">Select</span>
                  <span className="col-span-1">Sr no.</span>
                  <span className="col-span-2">Subject Code</span>
                  <span className="col-span-2">Subject Name</span>
                  <span className="col-span-2">Total Lectures</span>
                </div>

                {subjects?.map((sub, idx) => (
                  <div key={sub._id} className="grid grid-cols-8 items-center border-b p-2 hover:bg-gray-50">
                    <input
                      type="checkbox"
                      value={sub._id}
                      onChange={handleInputChange}
                      className="col-span-1 h-5 w-5 mx-auto"
                    />
                    <span className="col-span-1 text-center">{idx + 1}</span>
                    <span className="col-span-2">{sub.subjectCode}</span>
                    <span className="col-span-2">{sub.subjectName}</span>
                    <span className="col-span-2">{sub.totalLectures}</span>
                  </div>
                ))}
              </div>
            )}

            {search && Object.keys(error).length === 0 && subjects?.length !== 0 && (
              <div className="flex justify-center mt-4">
                <button
                  onClick={dltSubject}
                  className={`${classes.adminFormSubmitButton} bg-red-500 hover:bg-red-600`}
                >
                  Delete Selected
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Body;
