import React, { useEffect, useState, useRef } from "react";
import AddIcon from "@mui/icons-material/Add";
import { useDispatch, useSelector } from "react-redux";
import FileBase from "react-file-base64";
import { addStudent } from "../../../redux/actions/adminActions";
import { MenuItem, Select } from "@mui/material";
import Spinner from "../../../utils/Spinner";
import { ADD_STUDENT, SET_ERRORS } from "../../../redux/actionTypes";
import * as classes from "../../../utils/styles";

const Body = () => {
  const dispatch = useDispatch();
  const store = useSelector((state) => state);
  const departments = useSelector((state) => state.admin.allDepartment);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState({});
  const errorRef = useRef();

  const initialValue = {
    name: "",
    dob: "",
    email: "",
    department: "",
    contactNumber: "",
    avatar: "",
    batch: "",
    gender: "",
    year: "",
    fatherName: "",
    motherName: "",
    section: "",
    fatherContactNumber: "",
    motherContactNumber: "",
  };

  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    if (Object.keys(store.errors).length !== 0) {
      setError(store.errors);
      errorRef.current.scrollIntoView({ behavior: "smooth" });
      setValue({ ...value, email: "" });
    }
  }, [store.errors]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addStudent(value));
    setError({});
    setLoading(true);
  };

  useEffect(() => {
    if (store.errors || store.admin.studentAdded) {
      setLoading(false);
      if (store.admin.studentAdded) {
        setValue(initialValue);
        dispatch({ type: SET_ERRORS, payload: {} });
        dispatch({ type: ADD_STUDENT, payload: false });
      }
    }
  }, [store.errors, store.admin.studentAdded]);

  useEffect(() => {
    dispatch({ type: SET_ERRORS, payload: {} });
  }, []);

  return (
    <div className="flex-[0.8] mt-3">
      <div className="space-y-5">
        <div className="flex items-center text-gray-600 space-x-2">
          <AddIcon className="text-blue-500" />
          <h1 className="text-xl font-semibold">Add Student</h1>
        </div>

        <div className="mr-10 bg-white flex flex-col rounded-xl shadow-sm p-6">
          <form
            className="flex flex-col space-y-4 h-[30rem] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200"
            onSubmit={handleSubmit}
          >
            <div className="flex flex-wrap gap-6">
              {/* Left Column */}
              <div className="flex-1 min-w-[280px] space-y-3">
                {["Name", "DOB", "Email", "Batch", "Father's Name", "Mother's Name", "Year"].map((label, idx) => (
                  <div key={idx} className={classes.adminForm3}>
                    <h1 className={classes.adminLabel}>{label} :</h1>
                    {label === "Year" ? (
                      <Select
                        required
                        displayEmpty
                        sx={{ height: 36 }}
                        value={value.year}
                        onChange={(e) => setValue({ ...value, year: e.target.value })}
                      >
                        <MenuItem value="">None</MenuItem>
                        {[1, 2, 3, 4].map((yr) => (
                          <MenuItem key={yr} value={yr}>
                            {yr}
                          </MenuItem>
                        ))}
                      </Select>
                    ) : (
                      <input
                        required
                        placeholder={label}
                        className={classes.adminInput}
                        type={label === "DOB" ? "date" : "text"}
                        value={value[label.replace(/\s/g, "").toLowerCase()]}
                        onChange={(e) => setValue({ ...value, [label.replace(/\s/g, "").toLowerCase()]: e.target.value })}
                      />
                    )}
                  </div>
                ))}
              </div>

              {/* Right Column */}
              <div className="flex-1 min-w-[280px] space-y-3">
                {["Department", "Gender", "Contact Number", "Father's Contact Number", "Mother's Contact Number", "Section", "Avatar"].map(
                  (label, idx) => (
                    <div key={idx} className={classes.adminForm3}>
                      <h1 className={classes.adminLabel}>{label} :</h1>
                      {label === "Department" ? (
                        <Select
                          required
                          displayEmpty
                          sx={{ height: 36 }}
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
                      ) : label === "Gender" ? (
                        <Select
                          required
                          displayEmpty
                          sx={{ height: 36 }}
                          value={value.gender}
                          onChange={(e) => setValue({ ...value, gender: e.target.value })}
                        >
                          <MenuItem value="">None</MenuItem>
                          {["Male", "Female", "Other"].map((g) => (
                            <MenuItem key={g} value={g}>
                              {g}
                            </MenuItem>
                          ))}
                        </Select>
                      ) : label === "Section" ? (
                        <Select
                          required
                          displayEmpty
                          sx={{ height: 36 }}
                          value={value.section}
                          onChange={(e) => setValue({ ...value, section: e.target.value })}
                        >
                          <MenuItem value="">None</MenuItem>
                          {[1, 2, 3].map((s) => (
                            <MenuItem key={s} value={s}>
                              {s}
                            </MenuItem>
                          ))}
                        </Select>
                      ) : label === "Avatar" ? (
                        <FileBase
                          type="file"
                          multiple={false}
                          onDone={({ base64 }) => setValue({ ...value, avatar: base64 })}
                        />
                      ) : (
                        <input
                          required
                          placeholder={label}
                          className={classes.adminInput}
                          type="number"
                          value={value[label.replace(/\s/g, "").toLowerCase()]}
                          onChange={(e) => setValue({ ...value, [label.replace(/\s/g, "").toLowerCase()]: e.target.value })}
                        />
                      )}
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Buttons */}
            <div className={classes.adminFormButton}>
              <button className={classes.adminFormSubmitButton} type="submit">
                Submit
              </button>
              <button
                type="button"
                className={classes.adminFormClearButton}
                onClick={() => {
                  setValue(initialValue);
                  setError({});
                }}
              >
                Clear
              </button>
            </div>

            {/* Error & Loading */}
            <div ref={errorRef} className={classes.loadingAndError}>
              {loading && <Spinner message="Adding Student" height={30} width={150} color="#111" messageColor="blue" />}
              {(error.emailError || error.backendError) && <p className="text-red-500">{error.emailError || error.backendError}</p>}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Body;
