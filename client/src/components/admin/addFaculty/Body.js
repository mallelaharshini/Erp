import React, { useEffect, useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import { useDispatch, useSelector } from "react-redux";
import FileBase from "react-file-base64";
import { addFaculty } from "../../../redux/actions/adminActions";
import { Select, MenuItem } from "@mui/material";
import Spinner from "../../../utils/Spinner";
import { ADD_FACULTY, SET_ERRORS } from "../../../redux/actionTypes";
import * as classes from "../../../utils/styles";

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
    gender: "",
    designation: "",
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
    dispatch(addFaculty(value));
  };

  useEffect(() => {
    if (store.errors || store.admin.facultyAdded) {
      setLoading(false);
      if (store.admin.facultyAdded) {
        setValue({
          name: "",
          dob: "",
          email: "",
          department: "",
          contactNumber: "",
          avatar: "",
          joiningYear: new Date().getFullYear(),
          gender: "",
          designation: "",
        });
        dispatch({ type: SET_ERRORS, payload: {} });
        dispatch({ type: ADD_FACULTY, payload: false });
      }
    } else {
      setLoading(true);
    }
  }, [store.errors, store.admin.facultyAdded]);

  useEffect(() => {
    dispatch({ type: SET_ERRORS, payload: {} });
  }, []);

  return (
    <div className="flex-1 mt-3 flex flex-col space-y-5">
      <div className="flex items-center text-gray-600 space-x-2 text-lg font-semibold">
        <AddIcon />
        <span>Add Faculty</span>
      </div>
      <div className="bg-white rounded-xl shadow-lg p-6 overflow-y-auto max-h-[75vh] scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100">
        <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit}>
          {/* Left Column */}
          <div className="flex flex-col space-y-4">
            <label className={classes.adminLabel}>Name :</label>
            <input
              type="text"
              required
              className={classes.adminInput}
              placeholder="Full Name"
              value={value.name}
              onChange={(e) => setValue({ ...value, name: e.target.value })}
            />

            <label className={classes.adminLabel}>DOB :</label>
            <input
              type="date"
              required
              className={classes.adminInput}
              value={value.dob}
              onChange={(e) => setValue({ ...value, dob: e.target.value })}
            />

            <label className={classes.adminLabel}>Email :</label>
            <input
              type="email"
              required
              className={classes.adminInput}
              placeholder="Email"
              value={value.email}
              onChange={(e) => setValue({ ...value, email: e.target.value })}
            />

            <label className={classes.adminLabel}>Designation :</label>
            <input
              type="text"
              required
              className={classes.adminInput}
              placeholder="Designation"
              value={value.designation}
              onChange={(e) => setValue({ ...value, designation: e.target.value })}
            />
          </div>

          {/* Right Column */}
          <div className="flex flex-col space-y-4">
            <label className={classes.adminLabel}>Department :</label>
            <Select
              required
              displayEmpty
              sx={{ height: 40 }}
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

            <label className={classes.adminLabel}>Gender :</label>
            <Select
              required
              displayEmpty
              sx={{ height: 40 }}
              value={value.gender}
              onChange={(e) => setValue({ ...value, gender: e.target.value })}
            >
              <MenuItem value="">None</MenuItem>
              <MenuItem value="Male">Male</MenuItem>
              <MenuItem value="Female">Female</MenuItem>
              <MenuItem value="Other">Other</MenuItem>
            </Select>

            <label className={classes.adminLabel}>Contact Number :</label>
            <input
              type="number"
              required
              className={classes.adminInput}
              placeholder="Contact Number"
              value={value.contactNumber}
              onChange={(e) => setValue({ ...value, contactNumber: e.target.value })}
            />

            <label className={classes.adminLabel}>Avatar :</label>
            <FileBase
              type="file"
              multiple={false}
              onDone={({ base64 }) => setValue({ ...value, avatar: base64 })}
            />
          </div>

          {/* Buttons */}
          <div className="col-span-1 md:col-span-2 flex justify-start space-x-4 mt-4">
            <button className={classes.adminFormSubmitButton} type="submit">
              Submit
            </button>
            <button
              type="button"
              className={classes.adminFormClearButton}
              onClick={() =>
                setValue({
                  name: "",
                  dob: "",
                  email: "",
                  department: "",
                  contactNumber: "",
                  avatar: "",
                  joiningYear: new Date().getFullYear(),
                  gender: "",
                  designation: "",
                })
              }
            >
              Clear
            </button>
          </div>

          {/* Loading and Error */}
          <div className="col-span-1 md:col-span-2 mt-2">
            {loading && <Spinner message="Adding Faculty" height={30} width={150} />}
            {(error.emailError || error.backendError) && (
              <p className="text-red-500 mt-2">{error.emailError || error.backendError}</p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default Body;
