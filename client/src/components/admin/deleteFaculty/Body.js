import React, { useEffect, useState } from "react";
import DeleteIcon from "@mui/icons-material/Delete";
import { useDispatch, useSelector } from "react-redux";
import { deleteFaculty, getFaculty } from "../../../redux/actions/adminActions";
import { MenuItem, Select } from "@mui/material";
import Spinner from "../../../utils/Spinner";
import * as classes from "../../../utils/styles";
import { DELETE_FACULTY, SET_ERRORS } from "../../../redux/actionTypes";

const Body = () => {
  const dispatch = useDispatch();
  const departments = useSelector((state) => state.admin.allDepartment);
  const faculties = useSelector((state) => state.admin.faculties.result);
  const store = useSelector((state) => state);

  const [value, setValue] = useState({ department: "" });
  const [checkedValue, setCheckedValue] = useState([]);
  const [search, setSearch] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState({});

  useEffect(() => {
    if (Object.keys(store.errors).length !== 0) {
      setError(store.errors);
      setLoading(false);
    }
  }, [store.errors]);

  useEffect(() => {
    if (faculties?.length !== 0) setLoading(false);
  }, [faculties]);

  useEffect(() => {
    if (store.admin.facultyDeleted) {
      setValue({ department: "" });
      setSearch(false);
      setCheckedValue([]);
      setLoading(false);
      dispatch({ type: DELETE_FACULTY, payload: false });
    }
  }, [store.admin.facultyDeleted, dispatch]);

  useEffect(() => {
    dispatch({ type: SET_ERRORS, payload: {} });
  }, [dispatch]);

  const handleInputChange = (e) => {
    const temp = [...checkedValue];
    if (e.target.checked) {
      temp.push(e.target.value);
    } else {
      const index = temp.indexOf(e.target.value);
      temp.splice(index, 1);
    }
    setCheckedValue(temp);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearch(true);
    setLoading(true);
    setError({});
    dispatch(getFaculty(value));
  };

  const handleDelete = () => {
    setLoading(true);
    setError({});
    dispatch(deleteFaculty(checkedValue));
  };

  return (
    <div className="flex-1 mt-4">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center text-gray-500 space-x-2">
          <DeleteIcon />
          <h1 className="text-xl font-semibold">Delete Faculty</h1>
        </div>

        <div className="bg-white grid grid-cols-4 rounded-xl p-6 h-[29.5rem] overflow-hidden">
          {/* Filter Form */}
          <form className="flex flex-col space-y-4 col-span-1" onSubmit={handleSubmit}>
            <label className="font-medium text-gray-600">Department</label>
            <Select
              required
              displayEmpty
              sx={{ height: 40, width: "100%" }}
              value={value.department}
              onChange={(e) => setValue({ department: e.target.value })}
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
              className="mt-4 py-2 px-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition duration-150"
            >
              Search
            </button>
          </form>

          {/* Faculty List */}
          <div className="col-span-3 ml-6 flex flex-col overflow-y-auto">
            {/* Loading & Errors */}
            <div className="flex justify-center mb-4">
              {loading && <Spinner message="Loading" height={50} width={150} color="#111" messageColor="blue" />}
            </div>
            {(error.noFacultyError || error.backendError) && (
              <p className="text-red-500 text-lg font-semibold mb-4 text-center">
                {error.noFacultyError || error.backendError}
              </p>
            )}

            {/* Faculty Table */}
            {search && !loading && Object.keys(error).length === 0 && faculties?.length > 0 && (
              <div className="space-y-2">
                <div className="grid grid-cols-8 bg-gray-100 p-2 rounded-t-lg font-semibold text-gray-700">
                  <span>Select</span>
                  <span>Sr No.</span>
                  <span className="col-span-2">Name</span>
                  <span className="col-span-2">Username</span>
                  <span className="col-span-2">Email</span>
                </div>

                {faculties.map((fac, idx) => (
                  <div
                    key={fac._id}
                    className="grid grid-cols-8 items-center border-b border-gray-200 p-2 hover:bg-gray-50"
                  >
                    <input
                      type="checkbox"
                      value={fac._id}
                      onChange={handleInputChange}
                      className="col-span-1 mx-auto"
                    />
                    <span className="col-span-1 text-center">{idx + 1}</span>
                    <span className="col-span-2">{fac.name}</span>
                    <span className="col-span-2">{fac.username}</span>
                    <span className="col-span-2">{fac.email}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Delete Button */}
            {search && Object.keys(error).length === 0 && checkedValue.length > 0 && (
              <div className="flex justify-center mt-4">
                <button
                  onClick={handleDelete}
                  className="py-2 px-6 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition duration-150"
                >
                  Delete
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
