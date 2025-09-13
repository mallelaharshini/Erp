import React, { useEffect, useState } from "react";
import DeleteIcon from "@mui/icons-material/Delete";
import { useDispatch, useSelector } from "react-redux";
import { getAdmin, deleteAdmin } from "../../../redux/actions/adminActions";
import { MenuItem, Select } from "@mui/material";
import Spinner from "../../../utils/Spinner";
import * as classes from "../../../utils/styles";
import { DELETE_ADMIN, SET_ERRORS } from "../../../redux/actionTypes";

const Body = () => {
  const dispatch = useDispatch();
  const departments = useSelector((state) => state.admin.allDepartment);
  const [error, setError] = useState({});
  const [loading, setLoading] = useState(false);
  const store = useSelector((state) => state);
  const [checkedValue, setCheckedValue] = useState([]);
  const [value, setValue] = useState({ department: "" });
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
    if (e.target.checked) tempCheck.push(e.target.value);
    else if (index > -1) tempCheck.splice(index, 1);
    setCheckedValue(tempCheck);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearch(true);
    setLoading(true);
    setError({});
    dispatch(getAdmin(value));
  };

  const admins = useSelector((state) => store.admin.students.result || []);

  const dltAdmin = () => {
    setError({});
    setLoading(true);
    dispatch(deleteAdmin(checkedValue));
  };

  useEffect(() => {
    if (store.admin.adminDeleted) {
      setValue({ department: "" });
      setLoading(false);
      setSearch(false);
      dispatch({ type: DELETE_ADMIN, payload: false });
    }
  }, [store.admin.adminDeleted]);

  useEffect(() => {
    dispatch({ type: SET_ERRORS, payload: {} });
  }, []);

  return (
    <div className="flex-1 mt-3 overflow-hidden">
      <div className="space-y-5 h-full flex flex-col">
        <div className="flex items-center space-x-2 text-gray-500">
          <DeleteIcon />
          <h1 className="text-lg font-semibold">All Admins</h1>
        </div>

        <div className="bg-white rounded-xl shadow p-6 flex-1 flex overflow-hidden">
          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col space-y-4 w-[250px] flex-shrink-0"
          >
            <label className="font-medium" htmlFor="department">
              Department
            </label>
            <Select
              required
              displayEmpty
              sx={{ height: 40 }}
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

            <button
              type="submit"
              className={`${classes.adminFormSubmitButton} w-full mt-4`}
            >
              Search
            </button>
          </form>

          {/* Admin List */}
          <div className="flex-1 ml-6 flex flex-col overflow-y-auto">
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
              {(error.noAdminError || error.backendError) && (
                <p className="text-red-500 text-lg font-bold">
                  {error.noAdminError || error.backendError}
                </p>
              )}
            </div>

            {search && !loading && Object.keys(error).length === 0 && admins?.length > 0 && (
              <div className={`${classes.adminData} flex-1 overflow-y-auto`}>
                <div className="grid grid-cols-8 gap-2 font-semibold text-gray-600 py-2 border-b">
                  <span className="col-span-1">Select</span>
                  <span className="col-span-1">Sr no.</span>
                  <span className="col-span-2">Name</span>
                  <span className="col-span-2">Username</span>
                  <span className="col-span-2">Email</span>
                </div>
                {admins.map((adm, idx) => (
                  <div
                    key={adm._id}
                    className="grid grid-cols-8 gap-2 py-2 border-b items-center"
                  >
                    <input
                      type="checkbox"
                      className="col-span-1 h-4 w-4"
                      value={adm._id}
                      onChange={handleInputChange}
                    />
                    <span className="col-span-1">{idx + 1}</span>
                    <span className="col-span-2">{adm.name}</span>
                    <span className="col-span-2">{adm.username}</span>
                    <span className="col-span-2">{adm.email}</span>
                  </div>
                ))}
              </div>
            )}

            {search && Object.keys(error).length === 0 && admins?.length > 0 && (
              <div className="mt-4 flex justify-center">
                <button
                  onClick={dltAdmin}
                  className={`${classes.adminFormSubmitButton} bg-blue-500 w-48`}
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
