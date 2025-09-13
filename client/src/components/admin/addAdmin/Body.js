import React, { useEffect, useState } from "react";
import EngineeringIcon from "@mui/icons-material/Engineering";
import { useDispatch, useSelector } from "react-redux";
import FileBase from "react-file-base64";
import { addAdmin } from "../../../redux/actions/adminActions";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Spinner from "../../../utils/Spinner";
import * as classes from "../../../utils/styles";
import { ADD_ADMIN, SET_ERRORS } from "../../../redux/actionTypes";

const Body = () => {
  const dispatch = useDispatch();
  const store = useSelector((state) => state);
  const departments = useSelector((state) => state.admin.allDepartment);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState({});
  const [value, setValue] = useState({
    name: "",
    dob: "",
    email: "",
    department: "",
    contactNumber: "",
    avatar: "",
    joiningYear: new Date().getFullYear(),
  });

  useEffect(() => {
    if (Object.keys(store.errors).length !== 0) {
      setError(store.errors);
      setValue({ ...value, email: "" });
    }
  }, [store.errors]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError({});
    setLoading(true);
    dispatch(addAdmin(value));
  };

  useEffect(() => {
    if (store.errors || store.admin.adminAdded) {
      setLoading(false);
      if (store.admin.adminAdded) {
        setValue({
          name: "",
          dob: "",
          email: "",
          department: "",
          contactNumber: "",
          avatar: "",
          joiningYear: new Date().getFullYear(),
          password: "",
          username: "",
        });
        dispatch({ type: SET_ERRORS, payload: {} });
        dispatch({ type: ADD_ADMIN, payload: false });
      }
    }
  }, [store.errors, store.admin.adminAdded]);

  useEffect(() => {
    dispatch({ type: SET_ERRORS, payload: {} });
  }, []);

  return (
    <div className="flex-[0.8] mt-3">
      <div className="space-y-5">
        <div className="flex items-center space-x-2 text-gray-600">
          <EngineeringIcon />
          <h1 className="text-xl font-semibold">Add Admin</h1>
        </div>
        <div className="bg-white rounded-xl p-6 mr-10 flex flex-col h-[32rem] overflow-y-auto">
          <form className="flex flex-col space-y-6" onSubmit={handleSubmit}>
            <div className="flex space-x-6">
              {/* Left Column */}
              <div className="flex-1 space-y-4">
                <div className="flex flex-col">
                  <label className={classes.adminLabel}>Name :</label>
                  <input
                    placeholder="Full Name"
                    required
                    className={classes.adminInput}
                    type="text"
                    value={value.name}
                    onChange={(e) => setValue({ ...value, name: e.target.value })}
                  />
                </div>

                <div className="flex flex-col">
                  <label className={classes.adminLabel}>DOB :</label>
                  <input
                    placeholder="DD/MM/YYYY"
                    required
                    className={classes.adminInput}
                    type="date"
                    value={value.dob}
                    onChange={(e) => setValue({ ...value, dob: e.target.value })}
                  />
                </div>

                <div className="flex flex-col">
                  <label className={classes.adminLabel}>Email :</label>
                  <input
                    placeholder="Email"
                    required
                    className={classes.adminInput}
                    type="email"
                    value={value.email}
                    onChange={(e) => setValue({ ...value, email: e.target.value })}
                  />
                </div>
              </div>

              {/* Right Column */}
              <div className="flex-1 space-y-4">
                <div className="flex flex-col">
                  <label className={classes.adminLabel}>Department :</label>
                  <Select
                    required
                    displayEmpty
                    value={value.department}
                    onChange={(e) => setValue({ ...value, department: e.target.value })}
                    sx={{ height: 36 }}
                  >
                    <MenuItem value="">None</MenuItem>
                    {departments?.map((dp, idx) => (
                      <MenuItem key={idx} value={dp.department}>
                        {dp.department}
                      </MenuItem>
                    ))}
                  </Select>
                </div>

                <div className="flex flex-col">
                  <label className={classes.adminLabel}>Contact Number :</label>
                  <input
                    required
                    placeholder="Contact Number"
                    className={classes.adminInput}
                    type="number"
                    value={value.contactNumber}
                    onChange={(e) =>
                      setValue({ ...value, contactNumber: e.target.value })
                    }
                  />
                </div>

                <div className="flex flex-col">
                  <label className={classes.adminLabel}>Avatar :</label>
                  <FileBase
                    type="file"
                    multiple={false}
                    onDone={({ base64 }) => setValue({ ...value, avatar: base64 })}
                  />
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex space-x-4 mt-4">
              <button className={classes.adminFormSubmitButton} type="submit">
                Submit
              </button>
              <button
                type="button"
                className={classes.adminFormClearButton}
                onClick={() => {
                  setValue({
                    name: "",
                    dob: "",
                    email: "",
                    department: "",
                    contactNumber: "",
                    avatar: "",
                    joiningYear: new Date().getFullYear(),
                    password: "",
                    username: "",
                  });
                  setError({});
                }}
              >
                Clear
              </button>
            </div>

            {/* Loading & Errors */}
            <div className={classes.loadingAndError}>
              {loading && (
                <Spinner
                  message="Adding Admin"
                  height={30}
                  width={150}
                  color="#111111"
                  messageColor="blue"
                />
              )}
              {(error.emailError || error.backendError) && (
                <p className="text-red-500 mt-2">
                  {error.emailError || error.backendError}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Body;
