import React, { useEffect, useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import { useDispatch, useSelector } from "react-redux";
import { addSubject } from "../../../redux/actions/adminActions";
import { MenuItem, Select } from "@mui/material";
import Spinner from "../../../utils/Spinner";
import * as classes from "../../../utils/styles";
import { ADD_SUBJECT, SET_ERRORS } from "../../../redux/actionTypes";

const Body = () => {
  const dispatch = useDispatch();
  const store = useSelector((state) => state);
  const departments = useSelector((state) => state.admin.allDepartment);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState({});
  const [value, setValue] = useState({
    subjectName: "",
    subjectCode: "",
    year: "",
    totalLectures: "",
    department: "",
  });

  useEffect(() => {
    if (Object.keys(store.errors).length !== 0) {
      setError(store.errors);
      setValue({
        subjectName: "",
        subjectCode: "",
        year: "",
        totalLectures: "",
        department: "",
      });
    }
  }, [store.errors]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError({});
    setLoading(true);
    dispatch(addSubject(value));
  };

  useEffect(() => {
    if (store.admin.subjectAdded) {
      setLoading(false);
      setValue({
        subjectName: "",
        subjectCode: "",
        year: "",
        totalLectures: "",
        department: "",
      });
      dispatch({ type: SET_ERRORS, payload: {} });
      dispatch({ type: ADD_SUBJECT, payload: false });
    } else if (store.errors) {
      setLoading(false);
    }
  }, [store.errors, store.admin.subjectAdded]);

  useEffect(() => {
    dispatch({ type: SET_ERRORS, payload: {} });
  }, []);

  return (
    <div className="flex-1 mt-3 overflow-auto">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center text-gray-600 space-x-2">
          <AddIcon />
          <h1 className="text-xl font-semibold">Add Subject</h1>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-xl shadow p-6 flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-6">
          <form
            className="flex-1 flex flex-col space-y-4"
            onSubmit={handleSubmit}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col">
                <label className={classes.adminLabel}>Subject Name:</label>
                <input
                  type="text"
                  placeholder="Subject Name"
                  required
                  className={classes.adminInput}
                  value={value.subjectName}
                  onChange={(e) =>
                    setValue({ ...value, subjectName: e.target.value })
                  }
                />
              </div>

              <div className="flex flex-col">
                <label className={classes.adminLabel}>Subject Code:</label>
                <input
                  type="text"
                  placeholder="Subject Code"
                  required
                  className={classes.adminInput}
                  value={value.subjectCode}
                  onChange={(e) =>
                    setValue({ ...value, subjectCode: e.target.value })
                  }
                />
              </div>

              <div className="flex flex-col">
                <label className={classes.adminLabel}>Year:</label>
                <Select
                  required
                  displayEmpty
                  sx={{ height: 40 }}
                  value={value.year}
                  onChange={(e) => setValue({ ...value, year: e.target.value })}
                >
                  <MenuItem value="">None</MenuItem>
                  <MenuItem value="1">1</MenuItem>
                  <MenuItem value="2">2</MenuItem>
                  <MenuItem value="3">3</MenuItem>
                  <MenuItem value="4">4</MenuItem>
                </Select>
              </div>

              <div className="flex flex-col">
                <label className={classes.adminLabel}>Total Lectures:</label>
                <input
                  type="number"
                  placeholder="Total Lectures"
                  required
                  className={classes.adminInput}
                  value={value.totalLectures}
                  onChange={(e) =>
                    setValue({ ...value, totalLectures: e.target.value })
                  }
                />
              </div>

              <div className="flex flex-col md:col-span-2">
                <label className={classes.adminLabel}>Department:</label>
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
              </div>
            </div>

            {/* Buttons */}
            <div className="flex space-x-4 mt-4">
              <button
                type="submit"
                className={`${classes.adminFormSubmitButton} flex-1`}
              >
                Submit
              </button>
              <button
                type="button"
                className={`${classes.adminFormClearButton} flex-1`}
                onClick={() => {
                  setValue({
                    subjectName: "",
                    subjectCode: "",
                    year: "",
                    totalLectures: "",
                    department: "",
                  });
                  setError({});
                }}
              >
                Clear
              </button>
            </div>

            {/* Loading & Error */}
            {loading && (
              <div className="mt-4">
                <Spinner
                  message="Adding Subject"
                  height={40}
                  width={160}
                  color="#111"
                  messageColor="blue"
                />
              </div>
            )}
            {(error.subjectError || error.backendError) && (
              <p className="text-red-500 mt-2">
                {error.subjectError || error.backendError}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Body;
