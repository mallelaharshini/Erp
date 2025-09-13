import React, { useEffect, useState } from "react";
import DeleteIcon from "@mui/icons-material/Delete";
import { useDispatch, useSelector } from "react-redux";
import { getStudent, deleteStudent } from "../../../redux/actions/adminActions";
import { MenuItem, Select } from "@mui/material";
import Spinner from "../../../utils/Spinner";
import * as classes from "../../../utils/styles";
import { DELETE_STUDENT, SET_ERRORS } from "../../../redux/actionTypes";

const Body = () => {
  const dispatch = useDispatch();
  const departments = useSelector((state) => state.admin.allDepartment);
  const students = useSelector((state) => state.admin.students.result);
  const store = useSelector((state) => state);

  const [value, setValue] = useState({ department: "", year: "" });
  const [checkedValue, setCheckedValue] = useState([]);
  const [error, setError] = useState({});
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState(false);

  useEffect(() => {
    if (Object.keys(store.errors).length !== 0) {
      setError(store.errors);
      setLoading(false);
    }
  }, [store.errors]);

  useEffect(() => {
    if (students?.length !== 0) setLoading(false);
  }, [students]);

  useEffect(() => {
    if (store.admin.studentDeleted) {
      setValue({ department: "", year: "" });
      setSearch(false);
      setLoading(false);
      dispatch({ type: DELETE_STUDENT, payload: false });
    }
  }, [store.admin.studentDeleted, dispatch]);

  useEffect(() => {
    dispatch({ type: SET_ERRORS, payload: {} });
  }, [dispatch]);

  const handleInputChange = (e) => {
    const tempCheck = [...checkedValue];
    if (e.target.checked) {
      tempCheck.push(e.target.value);
    } else {
      const index = tempCheck.indexOf(e.target.value);
      tempCheck.splice(index, 1);
    }
    setCheckedValue(tempCheck);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearch(true);
    setLoading(true);
    setError({});
    dispatch(getStudent(value));
  };

  const dltStudent = () => {
    setError({});
    setLoading(true);
    dispatch(deleteStudent(checkedValue));
  };

  return (
    <div className="flex-[0.8] mt-4">
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-center space-x-2 text-gray-500">
          <DeleteIcon />
          <h1 className="text-xl font-semibold">Delete Students</h1>
        </div>

        <div className="bg-white rounded-xl p-6 grid grid-cols-4 gap-6 h-[29.5rem]">
          {/* Form */}
          <form className="flex flex-col space-y-4 col-span-1" onSubmit={handleSubmit}>
            <label htmlFor="department" className="font-medium">Department</label>
            <Select
              required
              displayEmpty
              sx={{ height: 40, width: 224 }}
              value={value.department}
              onChange={(e) => setValue({ ...value, department: e.target.value })}
            >
              <MenuItem value="">None</MenuItem>
              {departments?.map((dp, idx) => (
                <MenuItem key={idx} value={dp.department}>
                  {dp.department}
                </MenuItem>
              ))}
            </Select>

            <label htmlFor="year" className="font-medium">Year</label>
            <Select
              required
              displayEmpty
              sx={{ height: 40, width: 224 }}
              value={value.year}
              onChange={(e) => setValue({ ...value, year: e.target.value })}
            >
              <MenuItem value="">None</MenuItem>
              {[1, 2, 3, 4].map((y) => (
                <MenuItem key={y} value={y}>{y}</MenuItem>
              ))}
            </Select>

            <button
              type="submit"
              className={`${classes.adminFormSubmitButton} w-56 mt-2`}
            >
              Search
            </button>
          </form>

          {/* Student List */}
          <div className="col-span-3 mr-6 overflow-y-auto">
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
              {(error.noStudentError || error.backendError) && (
                <p className="text-red-500 text-xl font-bold">
                  {error.noStudentError || error.backendError}
                </p>
              )}
            </div>

            {search && !loading && Object.keys(error).length === 0 && students?.length > 0 && (
              <div className={`${classes.adminData} max-h-[20rem] overflow-y-auto`}>
                <div className="grid grid-cols-8 font-semibold bg-gray-100 p-2 rounded-t-lg">
                  <span className="col-span-1">Select</span>
                  <span className="col-span-1">Sr no.</span>
                  <span className="col-span-2">Name</span>
                  <span className="col-span-2">Username</span>
                  <span className="col-span-2">Section</span>
                </div>
                {students.map((stu, idx) => (
                  <div
                    key={stu._id}
                    className={`${classes.adminDataBody} grid grid-cols-8 items-center p-2 border-b`}
                  >
                    <input
                      type="checkbox"
                      value={stu._id}
                      onChange={handleInputChange}
                      className="col-span-1"
                    />
                    <span className="col-span-1">{idx + 1}</span>
                    <span className="col-span-2">{stu.name}</span>
                    <span className="col-span-2">{stu.username}</span>
                    <span className="col-span-2">{stu.section}</span>
                  </div>
                ))}
              </div>
            )}

            {search && Object.keys(error).length === 0 && students?.length > 0 && (
              <div className="flex justify-center mt-4">
                <button
                  onClick={dltStudent}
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
