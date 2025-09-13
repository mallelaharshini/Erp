import React, { useEffect, useState } from "react";
import EngineeringIcon from "@mui/icons-material/Engineering";
import { useDispatch, useSelector } from "react-redux";
import { deleteDepartment, getAllDepartment } from "../../../redux/actions/adminActions";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Spinner from "../../../utils/Spinner";
import * as classes from "../../../utils/styles";
import { DELETE_DEPARTMENT, SET_ERRORS } from "../../../redux/actionTypes";

const Body = () => {
  const dispatch = useDispatch();
  const [department, setDepartment] = useState("");
  const [error, setError] = useState({});
  const [loading, setLoading] = useState(false);
  const departments = useSelector((state) => state.admin.allDepartment);
  const store = useSelector((state) => state);

  // Handle errors from store
  useEffect(() => {
    if (Object.keys(store.errors).length !== 0) {
      setError(store.errors);
      setLoading(false);
    }
  }, [store.errors]);

  // Delete department
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError({});
    dispatch(deleteDepartment({ department }));
  };

  // Refresh departments after deletion
  useEffect(() => {
    if (store.admin.departmentDeleted) {
      setLoading(false);
      setDepartment("");
      dispatch(getAllDepartment());
      dispatch({ type: DELETE_DEPARTMENT, payload: false });
    }
  }, [store.admin.departmentDeleted, dispatch]);

  useEffect(() => {
    dispatch({ type: SET_ERRORS, payload: {} });
  }, [dispatch]);

  return (
    <div className="flex-1 mt-4 px-4">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center space-x-3 text-gray-600">
          <EngineeringIcon fontSize="large" />
          <h1 className="text-xl font-semibold">Delete Department</h1>
        </div>

        {/* Form & Actions */}
        <div className="bg-white rounded-xl shadow-md p-6 grid grid-cols-1 md:grid-cols-3 gap-6 h-[28rem]">
          {/* Form */}
          <form className="flex flex-col space-y-4 md:col-span-1" onSubmit={handleSubmit}>
            <label htmlFor="department" className="font-medium text-gray-700">
              Department
            </label>
            <Select
              required
              displayEmpty
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              sx={{ height: 40, width: "100%" }}
              inputProps={{ "aria-label": "Select department" }}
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
              className={`${classes.adminFormSubmitButton} w-full mt-4`}
            >
              Delete
            </button>
          </form>

          {/* Loading & Error */}
          <div className="md:col-span-2 flex items-center justify-center">
            {loading && (
              <Spinner
                message="Deleting..."
                height={50}
                width={150}
                color="#111111"
                messageColor="blue"
              />
            )}
            {(error.noFacultyError || error.backendError) && (
              <p className="text-red-500 text-lg font-semibold text-center">
                {error.noFacultyError || error.backendError}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Body;
